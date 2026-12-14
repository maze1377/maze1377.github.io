#!/usr/bin/env python3
"""Check the public URLs and crawl metadata in the GitHub Pages export."""

import argparse
import re
import xml.etree.ElementTree as ET
from functools import cache
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from urllib.robotparser import RobotFileParser


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.anchors = set()
        self.links = set()
        self.canonicals = []
        self.meta = {}
        self.robots = {}
        self.title = ""
        self.in_title = False
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.anchors.add(attrs["id"])
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href"))
        if tag == "meta" and attrs.get("content"):
            name = attrs.get("name") or attrs.get("property")
            if name:
                name = name.lower()
                content = attrs["content"]
                self.meta[name] = content
                if name in {"robots", "googlebot"}:
                    self.robots.setdefault(name, set()).update(content.lower().replace(",", " ").split())
        if tag == "title":
            self.in_title = True

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def check_export(output):
    domain = (output / "CNAME").read_text().strip()
    origin = f"https://{domain}"
    urls = [entry.text for entry in ET.parse(output / "sitemap.xml").findall(".//{*}loc")]
    errors = set()
    names = set()
    descriptions = set()
    html_urls = set()
    internal_links = set()
    site_hosts = {domain, f"www.{domain}", "maze1377.github.io"}
    robots = RobotFileParser()
    robots.parse((output / "robots.txt").read_text().splitlines())
    search_crawlers = ("Googlebot", "OAI-SearchBot", "*")
    sitemap_url = f"{origin}/sitemap.xml"
    if sitemap_url not in (robots.site_maps() or []):
        errors.add("robots.txt must point to the canonical sitemap")
    if not all(robots.can_fetch(crawler, sitemap_url) for crawler in search_crawlers):
        errors.add("robots.txt blocks the sitemap file")
    if not (output / ".nojekyll").is_file():
        errors.add("Export is missing .nojekyll")
    if not urls or len(set(urls)) != len(urls):
        errors.add("sitemap.xml must contain unique URLs")

    @cache
    def read_page(path):
        return Page(path)

    def check_target(url):
        parts = urlsplit(url)
        if parts.scheme != "https" or parts.netloc != domain:
            errors.add(f"Non-canonical site URL: {url}")
            return None
        path = output / unquote(parts.path).lstrip("/")
        if parts.path.endswith("/"):
            path /= "index.html"
        if not path.is_file():
            errors.add(f"URL does not map directly to an exported file: {url}")
            return None
        if path.suffix == ".html":
            if not parts.path.endswith("/"):
                errors.add(f"Use the directory URL for an HTML page: {url}")
            if parts.fragment and unquote(parts.fragment) not in read_page(path).anchors:
                errors.add(f"Broken fragment: {url}")
        return path

    for url in urls:
        if not url or urlsplit(url).query or urlsplit(url).fragment:
            errors.add(f"Invalid sitemap URL: {url}")
            continue
        if not all(robots.can_fetch(crawler, url) for crawler in search_crawlers):
            errors.add(f"robots.txt blocks a sitemap URL: {url}")
        path = check_target(url)
        if not path or path.suffix != ".html":
            continue
        html_urls.add(url)
        page = read_page(path)
        if not url.endswith("/") or page.canonicals != [url] or page.meta.get("og:url") != url:
            errors.add(f"Sitemap, canonical and Open Graph URLs must agree: {url}")
        if any({"noindex", "none"} & directives for directives in page.robots.values()):
            errors.add(f"Sitemap contains a noindex page: {url}")
        title = page.title.strip()
        description = page.meta.get("description", "").strip()
        if not title or title in names or not description or description in descriptions:
            errors.add(f"Missing or duplicate title or description: {url}")
        names.add(title)
        descriptions.add(description)
        for name in ("og:image", "twitter:image"):
            image = page.meta.get(name)
            if not image:
                errors.add(f"Missing {name}: {url}")
            else:
                check_target(image)
                if not robots.can_fetch("*", image) or not robots.can_fetch("Googlebot-Image", image):
                    errors.add(f"robots.txt blocks a social image: {image}")
        for href in page.links:
            target = urljoin(url, href)
            if urlsplit(target).hostname in site_hosts:
                internal_links.add(target)

    for target in internal_links:
        check_target(target)

    guide = output / "llms.txt"
    if not guide.is_file():
        errors.add("Export is missing llms.txt")
    else:
        if not robots.can_fetch("OAI-SearchBot", f"{origin}/llms.txt"):
            errors.add("robots.txt blocks OAI-SearchBot from llms.txt")
        guide_links = re.findall(r"\]\(([^\s)]+)\)", guide.read_text(encoding="utf-8"))
        if not guide_links:
            errors.add("llms.txt is missing source links")
        for target in guide_links:
            check_target(target)

    for file in output.rglob("index.html"):
        route = file.relative_to(output).parent.as_posix()
        if route == "404" or route.startswith("_next/"):
            continue
        url = f"{origin}/{route}/" if route != "." else f"{origin}/"
        if url not in html_urls:
            errors.add(f"Indexable page missing from the sitemap: {url}")
    if not (output / "404.html").is_file():
        errors.add("Export is missing the GitHub Pages 404.html")
    for path in (output / "404.html", output / "404/index.html"):
        if path.is_file() and not {"noindex", "none"} & read_page(path).robots.get("robots", set()):
            errors.add(f"Exported 404 page must include noindex: {path}")

    if errors:
        raise SystemExit("\n".join(sorted(errors)))
    print(f"Verified {len(urls)} sitemap URLs, {len(html_urls)} HTML pages, and {len(internal_links)} internal links.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", nargs="?", type=Path, default=Path("out"))
    check_export(parser.parse_args().output)
