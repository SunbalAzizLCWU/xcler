---
id: accessibility-act-bfsg-2026
slug: accessibility-act-websites-online-shops
slug_en: accessibility-act-websites-online-shops
slug_de: barrierefreiheitsstaerkungsgesetz-website-onlineshop
title: "European Accessibility Act and Germany's BFSG: What Websites and Online Shops Must Do Now"
excerpt: "Since 28 June 2025, many consumer-facing websites, shops and apps in the EU must be accessible. Who is covered by Germany's BFSG, who is exempt, what WCAG 2.1 AA means in practice, and a step-by-step plan to get compliant."
seoTitle: "Accessibility Act & BFSG: Guide for Websites and Shops"
seoDescription: "Who must comply with the European Accessibility Act and Germany's BFSG, who is exempt, what WCAG 2.1 AA requires, the risks, and a step-by-step compliance plan."
publishedAt: "2026-02-11T09:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-accessibility-act-cover.webp
coverAlt: "Shield with a check mark and the label WCAG 2.1 AA, symbolising accessibility compliance"
readingTime: 12
tags:
  - accessibility
  - European Accessibility Act
  - BFSG
  - WCAG
  - online shop
  - web development
---

Roughly one in ten people in the EU lives with a recognised disability, and many more have temporary or age-related limitations: poor eyesight, a broken arm, a noisy train, a small screen in bright sunlight. For years, web accessibility was a "nice to have" for most private companies. That changed on **28 June 2025**, when the **European Accessibility Act (EAA)** started to apply across the EU. In Germany it is implemented by the **Barrierefreiheitsstärkungsgesetz (BFSG)**.

Many online shops and booking sites are still not compliant. This guide explains in plain language **who is affected, what is required and how to get there** without rebuilding everything.

![Accessibility Act scope: who is in scope, who is usually exempt, and what you need](/blog/blog-accessibility-act-scope-en.webp)

## Who is affected

The BFSG covers certain **products** (such as computers, smartphones, ticket machines and e-readers) and certain **services for consumers**. For most companies reading this, the relevant category is **services in electronic commerce**: any website or app through which consumers can **conclude a contract**. That includes:

- **Online shops** selling to consumers.
- **Booking and appointment systems** where consumers book and pay or commit.
- **Ticketing and passenger transport** websites and apps.
- **Consumer banking services**.
- **E-books** and the software used to read them.
- **Electronic communication services**.

The key test is **B2C plus contract conclusion online**. A pure company brochure site without any online ordering or booking is usually not covered, although making it accessible is still good practice.

## Who is exempt

- **Micro-enterprises providing services** are exempt: businesses with **fewer than 10 employees and annual turnover or balance sheet total of no more than €2 million**. Both conditions must be met.
- **Pure B2B offers**, where only businesses can buy, are generally outside the scope.
- Certain content is excluded, such as pre-recorded media published before the deadline, archived content not updated since, and third-party content you do not control.

There are also transition rules for some services and products already in use before June 2025. Because the details matter, get legal advice if you are near a boundary.

## What "accessible" means in practice

The law sets functional requirements; in practice, the benchmark is the harmonised standard **EN 301 549**, which for websites refers to **WCAG 2.1 level AA**. WCAG is built around four principles:

![WCAG in practice: perceivable, operable, understandable, robust](/blog/blog-accessibility-act-checklist-en.webp)

| Principle | Typical requirements | Typical failures |
| --- | --- | --- |
| **Perceivable** | Text alternatives, captions, sufficient contrast | Product images without alt text, light grey text |
| **Operable** | Full keyboard use, visible focus, enough time | Menus that only open on hover, cookie banners that trap focus |
| **Understandable** | Clear labels, helpful error messages, predictable navigation | Forms with placeholder-only labels, errors shown only in red |
| **Robust** | Valid, semantic code that assistive technology can read | Clickable divs instead of buttons, broken ARIA |

The **checkout is the most critical part**: if a screen reader user cannot select a size, enter an address or pass the payment step, the service is not accessible, however good the rest is.

## Additional duties beyond the website itself

- **Accessibility statement**: describe how your service meets the requirements, usually on a dedicated page linked from the footer.
- **Information about the service** in an accessible format, often combined with the terms or the statement.
- **Contact for feedback** so users can report barriers.
- **Accessible documents** that are part of the service, such as order confirmations and invoices sent by email.

## Risks of ignoring it

- **Market surveillance**: the German federal states have set up a joint market surveillance authority that can check services, order fixes and, as a last resort, prohibit the service.
- **Fines** of up to **€100,000** for certain violations.
- **Competitor warning letters (Abmahnungen)** are possible under competition law, though how courts will treat them is still developing.
- **Lost revenue**: inaccessible checkouts lose customers, including the growing number of older shoppers.

## A step-by-step plan

1. **Check if you are in scope**: B2C, online contract conclusion, company size.
2. **Audit the critical journeys**: home page, search, product page, cart, checkout, account, contact. Combine **automated scans** (which find only part of the issues) with **manual tests** by keyboard and screen reader (NVDA, VoiceOver).
3. **Fix the theme and components first**: one fixed button component fixes hundreds of pages. Headers, navigation, forms, modals and the cookie banner are the usual suspects.
4. **Fix content**: alt texts, link texts, heading structure, captions. Train editors so new content stays accessible.
5. **Check third-party tools**: payment widgets, chat widgets, review apps, cookie banners. Ask vendors for their accessibility conformance.
6. **Publish the accessibility statement** and a feedback contact.
7. **Retest regularly**, especially after theme updates or new apps.

**A word on overlay tools**: plugins that promise "one line of code compliance" do not fix underlying code problems and are widely criticised by accessibility experts and users. Use them, if at all, as a supplement, never instead of real fixes.

## Shopify, WordPress and custom builds

- **Shopify**: start with an accessible theme, then audit apps and customisations. Many issues come from apps and theme edits, not from Shopify's checkout.
- **WordPress and WooCommerce**: theme and plugin choice decide most of the outcome. Page builders often produce problematic markup.
- **Custom builds** with Next.js or similar give you full control: use semantic HTML, tested component libraries and automated accessibility checks in your build pipeline.

If you are planning a relaunch anyway, build accessibility in from the start; it costs far less than retrofitting. Our comparison of [Next.js and WordPress for business websites](/en/blog/nextjs-vs-wordpress-business-website) covers the platform choice.

## FAQ

**Does the BFSG apply to my company website?**
If consumers can buy, book or sign a contract through it and you are not a micro-enterprise, very likely yes. Pure information sites and B2B-only shops are generally not covered.

**Is WCAG 2.1 AA mandatory?**
The law defines requirements; the harmonised standard EN 301 549 and therefore WCAG 2.1 AA is the practical way to show you meet them.

**Can an accessibility plugin make us compliant?**
No plugin can fix inaccessible code, missing labels or broken keyboard navigation automatically. Real fixes in the theme and content are needed.

**How long does it take?**
For a typical shop, an audit takes days and fixes take a few weeks, depending on the theme and the number of apps. A new build designed for accessibility avoids most of the work.

**Is it only about blind users?**
No. Accessibility helps people with visual, hearing, motor and cognitive impairments, older users and anyone in a difficult situation, and it usually improves SEO and conversion too.

We audit and fix websites and shops for accessibility, and build new sites accessible from day one. See our [web development service](/en/services/web-development) or [request an accessibility check](/en/contact).
