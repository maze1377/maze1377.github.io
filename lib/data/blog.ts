export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  readTime: string;
  tags: readonly string[];
  externalLink?: string;
  platform?: 'LinkedIn' | 'Medium' | 'Blog';
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    id: 'scalability-challenges-llm-systems',
    title: 'چالش‌های مقیاس‌پذیری سیستم‌های مبتنی بر LLM',
    excerpt: 'تجربیات واقعی از توسعه سیستم‌های چند-عاملی مبتنی بر هوش مصنوعی و چالش‌های مقیاس‌پذیری آن‌ها در محیط تولید.',
    content: `# چالش‌های مقیاس‌پذیری سیستم‌های مبتنی بر LLM

## مقدمه

در فرآیند توسعه سیستم‌های چند-عاملی مبتنی بر LLM، با چالش‌های منحصربه‌فردی در زمینه مقیاس‌پذیری مواجه شدیم که تجربه‌های ارزشمندی را برای ما به ارمغان آورد.

## چالش‌های اصلی

### ۱. مدیریت هزینه‌های API
- کنترل هزینه‌های فراخوانی API در مقیاس بالا
- بهینه‌سازی استفاده از توکن‌ها
- استراتژی‌های کش‌سازی هوشمند

### ۲. زمان پاسخ‌دهی
- کاهش تاخیر در سیستم‌های چند-عاملی
- مدیریت timeout و retry logic
- بهینه‌سازی prompt engineering

### ۳. قابلیت اطمینان
- مدیریت خطاهای مدل
- استراتژی‌های fallback
- monitoring و observability

## نتیجه‌گیری

توسعه سیستم‌های تولیدی مبتنی بر LLM نیازمند توجه ویژه به معماری مقیاس‌پذیر و مدیریت دقیق منابع است.

---

*این مطلب اولین بار در [LinkedIn](https://www.linkedin.com/posts/mahdiakbarizarkesh_aevaewaecabraetaedaeuaewaehahy-aeuaewaekaewaezahy-activity-7361681540059230208-lQM7) منتشر شد.*
`,
    publishedAt: '2024-12-30',
    readTime: '3 min read',
    tags: ['AI', 'LLM', 'Scalability', 'Multi-Agent Systems', 'Production'],
    externalLink: 'https://www.linkedin.com/posts/mahdiakbarizarkesh_aevaewaecabraetaedaeuaewaehahy-aeuaewaekaewaezahy-activity-7361681540059230208-lQM7',
    platform: 'LinkedIn',
  },
] as const;
