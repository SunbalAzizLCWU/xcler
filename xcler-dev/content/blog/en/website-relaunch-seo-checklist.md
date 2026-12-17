---
id: website-relaunch-seo-2026
slug: website-relaunch-seo-checklist
slug_en: website-relaunch-seo-checklist
slug_de: website-relaunch-seo-checkliste
title: "Website Relaunch Without Losing Rankings: The SEO Checklist We Use on Every Project"
excerpt: "A new website should bring more traffic, not less. Yet many relaunches lose a large share of organic visibility overnight. The four phases of an SEO-safe relaunch, the redirect map, launch-day checks and the mistakes that cause most ranking losses."
seoTitle: "Website Relaunch SEO Checklist: Keep Your Rankings"
seoDescription: "How to relaunch a website without losing Google rankings: crawl and benchmark, redirect mapping, content migration, launch-day checks and post-launch monitoring."
publishedAt: "2026-10-21T09:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-relaunch-seo-cover.webp
coverAlt: "301 redirect from an old URL to a new URL with rankings kept"
readingTime: 12
tags:
  - website relaunch
  - SEO migration
  - 301 redirects
  - technical SEO
  - Google Search Console
  - web development
---

The new design is beautiful, the CMS is modern, the pages load fast. Two weeks after launch, organic traffic is down sharply and the phone is quiet. This happens far more often than agencies admit, and it is almost always avoidable.

**Rankings belong to URLs and their content, not to your brand.** When URLs change without redirects, when content disappears, or when technical signals break, Google has to rediscover and re-evaluate your site. This checklist is the process we follow on every relaunch, whether moving from WordPress to Next.js, merging domains or rebuilding a shop.

![SEO-safe relaunch in four phases: before, build, launch, after](/blog/blog-relaunch-seo-phases-en.webp)

## Phase 1: Before you build

### Crawl and benchmark the old site

- **Crawl the entire site** (Screaming Frog, Sitebulb or similar) and export every URL with status code, title, meta description, H1, canonical and word count.
- **Export Search Console data** for the last 12 to 16 months: pages, queries, clicks, impressions. Search Console keeps 16 months; export it now, as you cannot get old-domain data back later in some scenarios.
- **Export analytics**: top landing pages by organic sessions and conversions.
- **List pages with backlinks** from a backlink tool or the Search Console links report.

### Decide what matters

Mark each URL:

- **Keep**: same content, ideally same URL.
- **Merge**: several weak pages into one strong page (redirect all to the new one).
- **Drop**: no traffic, no links, no business value (return 410 or redirect to the closest relevant page).

Never drop or shorten pages that bring traffic or links without a conscious decision.

## Phase 2: During the build

### Keep URLs where possible

The safest redirect is the one you do not need. If the new platform allows it, **keep URL paths identical**. If not, create a **redirect map**: one row per old URL, one target URL, no chains.

### Migrate content, not just design

- Carry over **titles, meta descriptions, H1s and body content** of important pages. Improving them is fine; deleting the text that ranked is not.
- Keep **structured data** (Organization, Product, Article, FAQ, Breadcrumb).
- Keep **internal linking** strong: navigation, breadcrumbs, related content.
- For multilingual sites, implement **hreflang** correctly between language versions.

### Technical foundations

- **Staging must be noindex and password-protected**, so it never gets indexed.
- **Render content server-side** or statically. Content that only appears after client-side JavaScript is a risk.
- **Performance**: test Core Web Vitals on staging with realistic content and scripts.
- **XML sitemap** generated automatically from real, indexable URLs.

## Phase 3: Launch day

Run this list in order:

1. **Deploy the redirect map** and test it: crawl the list of old URLs and confirm every one returns **301** to the correct target with **200** status, without chains.
2. **Remove noindex** and password protection from production. This is the single most common launch mistake.
3. Check **robots.txt** does not block important paths or resources.
4. Check **canonical tags** point to the production domain, not staging.
5. **Submit the new sitemap** in Google Search Console and Bing Webmaster Tools. If the domain changed, use Search Console's **Change of Address** tool.
6. Check **tracking**: analytics and conversion tracking fire correctly with consent.
7. Spot-check **key pages** with the URL Inspection tool and request indexing for the most important ones.

## Phase 4: After launch

- **Daily for two weeks**: check 404 reports in Search Console and server logs; add missing redirects.
- **Weekly for two to three months**: compare rankings, clicks and impressions for your top pages and queries against the benchmark.
- **Expect some fluctuation** in the first weeks. A well-executed relaunch usually stabilises quickly; a sustained drop on specific pages points to a specific problem you can find in the data.
- Keep the **redirects in place permanently**, or at least for well over a year. Old links on other websites keep sending visitors and signals.

![Most common relaunch mistakes](/blog/blog-relaunch-seo-mistakes-en.webp)

## The mistakes behind most ranking losses

| Mistake | Effect | Prevention |
| --- | --- | --- |
| Missing or wrong redirects | Old URLs return 404, link value lost | Complete redirect map, tested crawl |
| noindex left on production | Pages drop out of the index | Launch checklist, monitoring |
| Content shortened for design | Rankings for detailed queries disappear | Content inventory, keep ranking text |
| Redirect chains | Slower crawling, diluted signals | Point old URLs directly to final targets |
| Client-side-only rendering | Crawlers see thin or empty pages | Server-side or static rendering |
| Changed internal links and navigation | Important pages lose internal authority | Plan information architecture with SEO data |
| Broken hreflang | Wrong language version ranks | Validate hreflang pairs |

## Choosing the platform for your relaunch

A relaunch is the right moment to question the platform. Content-heavy sites with editorial teams often stay on WordPress; sites where speed, security and custom functionality matter often move to a modern stack like Next.js. We compare both in [Next.js vs WordPress for business websites](/en/blog/nextjs-vs-wordpress-business-website), and our [website cost guide](/en/blog/website-cost-germany-2026) helps with budgeting.

## FAQ

**Will we lose rankings after a relaunch?**
Not necessarily. With complete redirects, preserved content and clean technical signals, most well-executed relaunches stabilise within a few weeks and often improve afterwards.

**How long do redirects need to stay?**
Ideally permanently. At minimum well over a year, and longer for URLs with external backlinks.

**Should we change URLs at all?**
Only if there is a real benefit, such as a cleaner structure or a platform that forces it. Every changed URL carries some risk.

**What about changing the domain?**
Possible with the same discipline plus Search Console's Change of Address tool. Expect a longer settling period than for a same-domain relaunch.

**Can we improve SEO during the relaunch?**
Yes. A relaunch is a good moment to fix technical issues, merge thin pages and improve content. Just do it deliberately, based on data, not by accident.

We plan and build relaunches with SEO migration included: crawl, redirect map, content migration and post-launch monitoring. See our [web development service](/en/services/web-development) or [tell us about your relaunch](/en/contact).
