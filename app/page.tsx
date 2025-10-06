'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { RocketLaunchIcon, CpuChipIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { HIGHLIGHTS, SKILL_CATEGORIES } from '@/lib/data/homepage';
import { fadeInUp, stagger, floatingAnimation, floatingTransition } from '@/lib/animations';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="container-custom">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            {/* Left: Text content */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="space-y-4">
                <p className="text-lg font-medium text-primary-600 dark:text-primary-400">
                  Hi, I&apos;m
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white">
                  Mehdi Akbari Zarkesh
                </h1>
                <p className="text-2xl md:text-3xl font-semibold gradient-text">
                  AI Product Manager & System Architect
                </p>
                <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-200 max-w-2xl">
                  AI-focused Technical Product Manager building <strong className="text-primary-600 dark:text-primary-400">multi-agent systems</strong> at Co-Planet.
                  Expert in modern AI product stack with experience spanning <strong className="text-primary-600 dark:text-primary-400">0→1 ventures and growth-stage startups</strong>.
                  Architected <strong className="text-primary-600 dark:text-primary-400">10K+ RPS systems</strong> with Golang and Kubernetes,
                  worked on products with <strong className="text-primary-600 dark:text-primary-400">51M+ users</strong> at Cafe Bazaar.
                </p>
              </div>

              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" aria-hidden="true"></span>
                <span className="text-sm font-medium text-green-700 dark:text-green-300">
                  Available for consulting and full-time opportunities
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all duration-200 shadow-lg shadow-primary-600/20 hover:shadow-xl hover:shadow-primary-600/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 min-h-[52px]"
                >
                  <span>Get in Touch</span>
                  <ArrowRightIcon className="w-5 h-5 ml-2" aria-hidden="true" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 font-medium rounded-xl border-2 border-neutral-300 dark:border-neutral-600 hover:border-primary-500 dark:hover:border-primary-500 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 min-h-[48px]"
                >
                  View Portfolio
                </Link>
              </div>
            </motion.div>

            {/* Right: Visual Element */}
            <motion.div
              variants={fadeInUp}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md aspect-square">
                <div className="glass rounded-3xl p-8 h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-6xl font-bold">
                      MA
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">
                      Add your photo to
                      <br />
                      <code className="text-xs bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded">
                        public/images/profile.jpg
                      </code>
                    </p>
                  </div>
                </div>

                <motion.div
                  className="absolute -top-4 -right-4 glass rounded-2xl p-4"
                  animate={floatingAnimation}
                  transition={floatingTransition}
                  aria-hidden="true"
                  role="presentation"
                >
                  <RocketLaunchIcon className="w-8 h-8 text-primary-600" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 glass rounded-2xl p-4"
                  animate={floatingAnimation}
                  transition={{ ...floatingTransition, delay: 1 }}
                  aria-hidden="true"
                  role="presentation"
                >
                  <CpuChipIcon className="w-8 h-8 text-accent-500" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-sm bg-white dark:bg-neutral-950">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
            Proven Track Record
          </h2>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            {HIGHLIGHTS.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                className="glass rounded-2xl p-6 text-center hover:shadow-lg transition-all group"
              >
                <item.icon
                  className="w-10 h-10 mx-auto mb-3 text-primary-600 group-hover:scale-110 transition-transform"
                  aria-hidden="true"
                />
                <div className="text-4xl font-bold text-primary-600 mb-3">{item.metric}</div>
                <div className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">
                  {item.label}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-300">
                  {item.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="section bg-neutral-50 dark:bg-neutral-900">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-neutral-900 dark:text-white">
              Technical Expertise
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-200 max-w-3xl mx-auto">
              Converting ideas into scalable running products. AI product stack expertise, production-ready
              Golang code, Kubernetes orchestration, and strategic product leadership for 0→1 product-market fit
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            {SKILL_CATEGORIES.map((category) => (
              <motion.div
                key={category.id}
                variants={fadeInUp}
                className="glass rounded-2xl p-6 hover:shadow-xl transition-all group"
              >
                <h3 className="text-xl font-semibold mb-4 text-primary-600 group-hover:text-accent-500 transition-colors">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-accent-500 mr-2 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <title>Checkmark</title>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-neutral-700 dark:text-neutral-300">{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog & Content */}
      <section className="section bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Learn & Connect
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300">
              Technical insights, tutorials, and engineering discussions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.a
              href="https://t.me/mahdi_akbari_zarkesh"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-8 hover:shadow-xl transition-all group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.248-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.142.121.1.155.232.171.326.016.095.038.312.022.481z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    Telegram Channel
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    @mahdi_akbari_zarkesh
                  </p>
                </div>
              </div>
              <p className="text-neutral-600 dark:text-neutral-300">
                Technical notes, system design insights, and engineering best practices in Persian and English.
              </p>
            </motion.a>

            <motion.div
              className="glass rounded-2xl p-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-600 to-accent-500 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                    Blog & Articles
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    Coming Soon
                  </p>
                </div>
              </div>
              <p className="text-neutral-600 dark:text-neutral-300 mb-4">
                In-depth articles on distributed systems, product management, and engineering leadership.
              </p>
              <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                Subscribe to be notified when new content is published
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto space-y-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Let&apos;s Build Systems That Scale
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              Whether you need to <strong>scale to millions of users</strong>,{' '}
              <strong>build high-performing engineering teams</strong>, or{' '}
              <strong>architect distributed systems</strong> - I bring 7 years of hands-on
              experience from code to product leadership.
            </p>

            {/* Social Proof */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm opacity-80">
              <span>✓ 10K RPS Systems</span>
              <span>✓ Cafe Bazaar (51M+ Users)</span>
              <span>✓ Perfect GPA</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-neutral-100 transition-all shadow-lg hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-h-[52px]"
              >
                Schedule a Call
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-primary-600 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-h-[52px]"
              >
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
