---
id: core-web-vitals-inp-2026
slug: core-web-vitals-inp-optimization
slug_en: core-web-vitals-inp-optimization
slug_de: core-web-vitals-inp-optimieren
title: "INP Explained: How to Fix Interaction to Next Paint and Pass Core Web Vitals in 2026"
excerpt: "Interaction to Next Paint is the Core Web Vital most sites fail without knowing it. What INP measures, why tag managers, chat widgets and heavy JavaScript ruin it, and a practical, step-by-step plan to get under 200 ms."
seoTitle: "INP Optimization: Fix Interaction to Next Paint (2026)"
seoDescription: "What Interaction to Next Paint measures, its thresholds, how to find slow interactions in field data, and proven fixes for long tasks and third-party scripts."
publishedAt: "2026-07-15T09:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-inp-cover.webp
coverAlt: "Grid of coloured blocks representing page interactions measured by INP"
readingTime: 12
tags:
  - Core Web Vitals
  - INP
  - web performance
  - technical SEO
  - JavaScript
  - page experience
---

You click "Add to cart" and nothing happens for half a second. You tap the menu and it opens after a noticeable pause. You type into a search field and the letters lag behind your fingers. Users do not describe this as "poor INP", but they feel it, and they leave.

**Interaction to Next Paint (INP)** is the Core Web Vital that measures exactly this: **how quickly a page visually responds after a user interacts with it**. Since INP replaced First Input Delay (FID) as a Core Web Vital in **March 2024**, many sites that used to pass now fail, because INP measures **every** interaction during a visit, not just the first.

![Core Web Vitals thresholds for LCP, INP and CLS](/blog/blog-inp-thresholds-en.webp)

## What INP measures

INP looks at the clicks, taps and key presses during a page visit and reports a value close to the **slowest interaction** (for pages with many interactions, a high percentile, so one outlier does not dominate). Each interaction is measured from the user's input until the browser **paints the next frame** showing a response.

The thresholds, assessed at the **75th percentile** of real visits:

| Rating | INP |
| --- | --- |
| Good | **200 ms or less** |
| Needs improvement | 200 to 500 ms |
| Poor | **over 500 ms** |

Together with **LCP** (loading, good at 2.5 s or less) and **CLS** (visual stability, good at 0.1 or less), INP forms the Core Web Vitals that feed into Google's page experience signals.

## Why INP matters for business

- **Conversion**: slow interactions on product filters, add-to-cart buttons and checkout steps cost sales.
- **SEO**: Core Web Vitals are part of how Google evaluates page experience. They are not the strongest ranking factor, but between comparable pages they can tip the balance.
- **Trust**: laggy pages feel broken, especially on mid-range Android phones, which are a large share of real users.

## The anatomy of a slow interaction

![Anatomy of one interaction: input delay, processing time, presentation delay](/blog/blog-inp-anatomy-en.webp)

Every interaction has three parts:

1. **Input delay**: the browser's main thread is busy with something else when the user taps, so the event handler cannot start. Typical causes: long JavaScript tasks, third-party scripts, hydration.
2. **Processing time**: your event handlers run. Typical causes: heavy logic on click, synchronous state updates that re-render large parts of the page, analytics calls inside the handler.
3. **Presentation delay**: the browser recalculates styles and layout and paints. Typical causes: huge DOM trees, expensive CSS, layout thrashing.

Fixing INP means finding which of the three dominates for your slowest interactions.

## Step 1: Find the slow interactions with field data

Lab tools like Lighthouse cannot measure INP well, because they do not interact with the page like real users. Use **field data**:

- **Google Search Console** → Core Web Vitals report shows which URL groups fail on mobile and desktop.
- **PageSpeed Insights** shows CrUX field data for your URL or origin.
- **Real user monitoring** with the `web-vitals` JavaScript library (attribution build) tells you **which element** was clicked and which part of the interaction was slow. Send this to your analytics.

Then reproduce locally: Chrome DevTools → Performance panel, enable CPU throttling (4x or 6x), record the slow interaction and look for **long tasks** (over 50 ms, marked in red).

## Step 2: Fix the most common causes

### Third-party scripts

Tag managers, chat widgets, A/B testing tools, heatmaps, consent banners and ad scripts are the **number one cause** of poor INP on marketing sites and shops. Measures:

- **Audit every script**: who owns it, is it still used, what does it cost?
- **Load non-critical scripts after interaction or idle time**, not on page load.
- Prefer **lightweight alternatives** and server-side tracking where possible.
- Make sure the consent banner itself is not a heavy framework.

### Long JavaScript tasks

- **Break up long tasks** so the browser can respond in between: yield to the main thread (for example with `scheduler.yield()` where supported, or `setTimeout`) during heavy loops.
- **Do less on click**: show visual feedback first (spinner, pressed state), then do the heavy work.
- **Move heavy computation to a Web Worker**.
- **Debounce** inputs like search-as-you-type.

### Framework rendering

- In React, avoid re-rendering the whole page for a small change: keep state local, memoise expensive components, and use transitions (`startTransition`) for non-urgent updates.
- **Reduce hydration cost** by shipping less client JavaScript: server components, partial hydration or islands, depending on your framework.

### Large DOM and expensive layout

- Keep the DOM lean: avoid rendering thousands of hidden nodes (mega menus, long lists). **Virtualise** long lists.
- Avoid reading layout properties right after writing styles in loops (layout thrashing).
- Use CSS `content-visibility` for off-screen sections where appropriate.

## Step 3: Verify and prevent regressions

- Field data in Search Console updates over a **28-day rolling window**, so improvements show with a delay. Your own RUM data shows changes within days.
- Add **performance budgets** for JavaScript size to your build pipeline.
- Review every new third-party tool before it goes live.

## Platform-specific notes

- **WordPress**: page builders, many plugins and heavy themes often cause poor INP. Remove unused plugins, delay scripts, and choose lean themes. Our [Next.js vs WordPress comparison](/en/blog/nextjs-vs-wordpress-business-website) covers when a different stack makes sense.
- **Shopify**: apps inject scripts into the storefront. Audit apps and remove leftovers from uninstalled apps in the theme code.
- **Next.js and React apps**: watch client component size, hydration and large client-side state updates.

## FAQ

**What is a good INP?**
200 milliseconds or less at the 75th percentile of real page visits. Over 500 ms is rated poor.

**Why does Lighthouse show good scores while Search Console shows poor INP?**
Lighthouse runs a lab test without real interactions on a fast machine. INP comes from real users on real devices, often mid-range phones on mobile networks.

**Does INP affect rankings?**
Core Web Vitals are part of Google's page experience signals. Relevance and content quality matter more, but speed can make the difference between similar pages and clearly affects conversion.

**How long until Search Console shows improvement?**
The report uses a 28-day window of field data, so expect a few weeks after deploying fixes.

**Is INP only a mobile problem?**
It is usually worse on mobile because of slower CPUs, but desktop pages with heavy scripts can fail too.

We audit and fix Core Web Vitals on WordPress, Shopify and Next.js sites, and build new sites that pass from day one. See our [web development service](/en/services/web-development) or [send us your URL for a performance review](/en/contact). Planning a new site anyway? Read our [relaunch SEO checklist](/en/blog/website-relaunch-seo-checklist) first.
