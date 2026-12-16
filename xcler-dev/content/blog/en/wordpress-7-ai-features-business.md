---
id: wordpress-7-ai-2026
slug: wordpress-7-ai-features-business
slug_en: wordpress-7-ai-features-business
slug_de: wordpress-7-ki-funktionen-unternehmen
title: "WordPress 7 and AI: What the AI Client, Abilities API and MCP Adapter Mean for Your Business Website"
excerpt: "WordPress 7.0 put AI into core: a provider-agnostic AI Client, Connectors for API keys, an Abilities API and an MCP Adapter that lets AI agents work with your site. What changed, what to switch on, and what to watch."
seoTitle: "WordPress 7 AI Features: What Businesses Need to Know"
seoDescription: "WordPress 7.0 adds an AI Client, Connectors, the Abilities API and an MCP Adapter. What each does, the risks, how to opt out, and an upgrade plan for business sites."
publishedAt: "2026-12-12T08:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-wordpress-7-ai-cover.webp
coverAlt: "Stacked layers representing WordPress 7 core with the new AI Client, Abilities API and MCP Adapter"
readingTime: 12
tags:
  - WordPress 7
  - WordPress AI
  - Abilities API
  - MCP
  - website development
  - CMS
---

WordPress runs a large share of all websites, so when its core changes, millions of business sites change with it. **WordPress 7.0 "Armstrong", released on 20 May 2026**, is the first release to build **AI infrastructure directly into core**. It does not ship a chatbot or write your pages by itself. What it does is more important: it gives every plugin and theme **one standard way to talk to AI models**, and gives AI agents **a standard way to work with your site**.

If you own or run a WordPress site, here is what that means in practice and what you should decide before your next update.

![WordPress 7 AI building blocks: AI Client, Connectors, Abilities API and MCP Adapter](/blog/blog-wordpress-7-ai-apis-en.webp)

## The four new building blocks

### 1. AI Client

A **provider-agnostic PHP API** for calling AI models. A plugin asks core for "a text completion" or "an image description", and core sends it to whichever provider the site owner configured. Before 7.0, every AI plugin bundled its own SDK, its own settings screen and its own API key handling. Now they can share one.

### 2. Connectors

A central place in the admin to **store and manage credentials for AI providers** and other external services. One key, configured once, used by every plugin that is allowed to. For agencies managing many client sites, this alone removes a lot of chaos.

### 3. Abilities API

A registry where core and plugins **declare what the site can do**: "create a draft post", "list products", "update an order status", each with a name, input schema, output schema and the permission it requires. Abilities are the bridge between WordPress and anything automated, whether that is a workflow tool or an AI agent.

### 4. MCP Adapter

The **MCP Adapter** exposes registered abilities through the **Model Context Protocol**, the standard way AI assistants and agents connect to software (explained in our [MCP guide](/en/blog/mcp-model-context-protocol-business)). In practice, an authorised AI assistant can then draft posts, look up content or run site tasks, within the permissions of the user it acts for.

### What did not make it

Real-time collaborative editing, long planned for this phase of the block editor, **was pulled from 7.0**. If a plugin or agency promised it as part of the upgrade, check again.

### Opting out

Site owners and hosts can disable the core AI features with the **`WP_AI_SUPPORT`** constant. That is useful for regulated environments or sites where you simply do not want AI calls happening.

## What this means for business websites

| Situation | What WordPress 7 changes | Our advice |
| --- | --- | --- |
| You use one or two AI plugins (SEO, alt text, translation) | They can share one provider and key | Move keys to Connectors and remove duplicates |
| You want AI to help editors | Drafting, summarising and alt text can use one configured model | Start with drafts that a human always reviews |
| You want AI agents to run site tasks | Abilities plus the MCP Adapter make this standard | Allow read abilities first, add write abilities one by one |
| You have strict data rules | Provider choice is central | Choose an EU-hosted or contractually covered provider, or opt out |
| You run WooCommerce | Store abilities can be exposed to agents | Never allow refunds, price changes or deletions without approval |

## Risks to manage

- **Plugin quality.** The new APIs make it easier to build AI plugins, so expect many. Vet them like any plugin: maintenance, reviews, security history.
- **Permissions.** An ability exposed via MCP runs with the rights of the acting user. If that user is an administrator, so is the agent. Use dedicated, restricted users for agents.
- **Costs.** AI calls cost money per use. A plugin that generates descriptions for 5,000 products on save can produce a surprising invoice. Set limits at the provider.
- **Data protection.** Content sent to an AI provider may contain personal data (comments, orders, form entries). Check the provider's data processing agreement and region. Our [GDPR chatbot guide](/en/blog/gdpr-compliant-ai-chatbot) covers the same principles.
- **Prompt injection.** If an agent reads comments or form entries and can also publish, a malicious comment could try to steer it. Keep publishing behind human approval.

![Decision guide: when to use WordPress 7 AI, when to opt out, when to consider a headless or custom build](/blog/blog-wordpress-7-ai-decision-en.webp)

## A safe upgrade plan for 7.0

1. **Back up and stage.** Clone the site to staging, update core, theme and plugins there first.
2. **Check plugin compatibility**, especially page builders, WooCommerce extensions and anything that already bundles AI.
3. **Decide your AI policy**: which provider, which use cases, who approves. If the answer is "none for now", set `WP_AI_SUPPORT` to disable it.
4. **Consolidate keys in Connectors** and delete old keys stored in plugin settings.
5. **Review registered abilities** and turn off the ones you do not need exposed.
6. **If you enable the MCP Adapter**, create a dedicated user with the minimum role, use application passwords or OAuth, and log activity.
7. **Test performance and Core Web Vitals** after the update. AI features should never block page rendering for visitors.
8. **Update production** in a quiet window, with the backup ready.

## WordPress 7 or a different stack?

WordPress 7 makes WordPress a stronger choice for content-heavy sites with editorial teams, because AI-assisted editing now has a standard foundation. For sites where **speed, security and custom functionality** matter more than plugin variety, a headless setup or a custom Next.js build can still be the better option. We compare both in [Next.js vs WordPress for business websites](/en/blog/nextjs-vs-wordpress-business-website).

## FAQ

**Does WordPress 7 include a built-in AI chatbot?**
No. Core provides infrastructure (AI Client, Connectors, Abilities, MCP Adapter). Chatbots and writing assistants come from plugins or custom development that use it.

**Do I have to pay for AI to use WordPress 7?**
No. The AI features only run when you configure a provider. Without one, WordPress works as before, and you can disable AI support entirely with `WP_AI_SUPPORT`.

**Can AI agents edit my site without my permission?**
Only if you install and enable the MCP Adapter, expose abilities, and give the agent a user account. Each step is your decision, and the agent is limited to that user's permissions.

**Is updating to 7.0 risky?**
Like any major update, test it on staging first. Most risk sits in older plugins and themes, not in core.

**Should we change our AI plugins?**
Prefer plugins that use the core AI Client and Connectors. They are easier to manage and let you switch provider in one place.

We build and maintain WordPress sites for businesses in Germany and beyond, including upgrades, AI integrations and security hardening. See our [WordPress development service](/en/services/wordpress-development-germany) or [ask us to review your site before you update](/en/contact).
