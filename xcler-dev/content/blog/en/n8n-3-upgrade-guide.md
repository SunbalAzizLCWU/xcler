---
id: n8n-3-upgrade-2026
slug: n8n-3-upgrade-guide
slug_en: n8n-3-upgrade-guide
slug_de: n8n-3-upgrade-leitfaden
title: "n8n 3 Is the New Default: What Changed and How to Upgrade Without Breaking Production"
excerpt: "n8n 3.4.1 became the default on Cloud, Docker Hub and GitHub on 1 December 2026, and 2.x is now in maintenance mode. What is new, what to test, and a migration plan that keeps your workflows running."
seoTitle: "n8n 3 Upgrade Guide: What Changed and How to Migrate"
seoDescription: "n8n 3 is now the stable default and 2.x gets security fixes only. New agent channels, self-healing workflows, SCIM, and a 4-step migration plan for production."
publishedAt: "2026-12-08T08:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-n8n-3-cover.webp
coverAlt: "n8n 3 workflow nodes from trigger to AI agent, approval, CRM and notification"
readingTime: 12
tags:
  - n8n
  - n8n 3
  - workflow automation
  - AI agents
  - self-hosting
  - migration
---

If you run n8n in production, December 2026 is the month to plan your upgrade. **n8n 3 is now the stable release**: version **3.4.1 became the default on n8n Cloud, Docker Hub and GitHub on 1 December 2026**. The 2.x line moves into **maintenance mode**, which means **security patches and critical bug fixes only**, promised until at least **1 December 2027**.

That gives you a year, not a week. But "we will do it later" is how teams end up upgrading in a panic after a security advisory. This guide covers what changed, what is still in preview, and a four-step migration plan we use for client instances.

![n8n 3 at a glance: stable release, agent channels, self-healing workflows and enterprise provisioning](/blog/blog-n8n-3-whats-new-en.webp)

## What is new in n8n 3

### Agents can now talk on real channels

n8n added three ways for people to reach the **agents** you build: **Microsoft Teams**, the **WhatsApp Business Platform**, and an **API for custom apps**. Before, you had to wire a chat trigger and a messaging node together yourself. Now an agent can sit in a Teams channel or a WhatsApp number directly.

One caveat matters for production: **the channels are stable, but n8n Agents themselves are still in preview**. Treat agent features like any preview: run them on internal use cases first, keep a deterministic workflow as a fallback, and do not put an unreviewed agent in front of customers.

### Self-healing workflows (preview)

The n8n Assistant can now **investigate failed production executions and propose a fix**. The fix is only **published after a human approves it**. For teams that wake up to a red execution log every Monday, this is the most practical new feature. It is a preview and, per n8n, not yet available on the Enterprise plan.

Good practice: let the assistant propose, but review the diff the way you would review a pull request. A "fix" that silences an error by skipping a step is still a bug.

### Enterprise identity: SCIM 2.0

n8n Enterprise now supports **SCIM 2.0 provisioning**. Users are created, updated and deactivated from the identity provider your IT team already manages (Entra ID, Okta and similar). When someone leaves, their n8n access goes with their company account. Auditors like this.

### Scale

n8n reports more than **1,400 enterprise customers** and around **1.7 million monthly active builders**. That matters for one reason: the ecosystem of community nodes, templates and answers keeps growing, which lowers the risk of standardising on it.

## n8n 3 versus staying on 2.x

| Question | Stay on 2.x for now | Move to 3.x |
| --- | --- | --- |
| Security fixes | Yes, until at least Dec 2027 | Yes |
| New features and nodes | No | Yes |
| Agent channels (Teams, WhatsApp, API) | No | Yes |
| Self-healing workflows | No | Preview |
| Risk | Grows over time | One-off migration effort |

If you rely on community nodes that have not been updated, or you have a freeze over the holidays, staying on 2.x until Q1 is reasonable. Waiting until late 2027 is not.

## A four-step migration plan

![n8n 2 to 3 migration path: inventory, staging, test, cut over](/blog/blog-n8n-3-migration-en.webp)

### 1. Inventory

Export every workflow as JSON and commit the export to a private Git repository. Then list:

- **Community nodes** and their versions. These are the most common source of breakage.
- **Credentials** and which workflows use them.
- **Webhooks and their public URLs**, because external systems call these.
- **Workflows with code nodes**, especially ones that use external npm modules.
- **Execution volume and peak times**, so you can choose a quiet cutover window.

### 2. Staging

Clone the production database (Postgres, not SQLite, if you are serious about production) and start n8n 3 next to the existing instance with the same environment variables and a different URL. Read the official release notes and the breaking-changes list for every version between yours and 3.4.1. Do not skip this because the upgrade "looks like a minor bump".

### 3. Test with real data

Replay real payloads through the critical workflows: lead intake, invoice processing, order sync, anything that touches money or customers. Compare the outputs field by field with production. Pay special attention to:

- **AI and agent nodes**, whose parameters and defaults change most between major versions.
- **Date and number handling** in expressions.
- **Error workflows**: make sure failures still alert someone.
- **Sub-workflows** called by ID.

### 4. Cut over

Pick a quiet window. Stop the triggers on 2.x, switch webhooks or DNS to the new instance, watch the first executions closely, and **keep the 2.x instance warm for a few days** so you can roll back by switching DNS. Only then delete the old container.

For a typical SME instance with 30 to 80 workflows, this is two to four days of work, most of it testing.

## Where n8n 3 fits in an AI automation stack

n8n remains the best fit when you want **self-hosting, EU data residency and code-level control**, which is why it is our default for DACH clients. Make.com is still faster for simple SaaS glue, and Zapier for non-technical teams. We compared all three in our [n8n vs Make vs Zapier guide](/en/blog/n8n-vs-make-vs-zapier-2026).

The new agent channels push n8n further into territory that used to need custom code: a WhatsApp assistant that looks up an order in your shop, or a Teams agent that drafts a quote from the CRM. The pattern that works is still the same: **deterministic workflow for the known path, agent only for the ambiguous step, human approval before anything is sent, paid or deleted.** We explain the trade-off in [AI agents vs workflow automation](/en/blog/ai-agents-vs-workflow-automation).

## Self-hosted checklist for the new version

- Run on **Postgres** with daily backups and a tested restore.
- Put n8n behind a reverse proxy with TLS and **restrict the editor** to your VPN or SSO.
- Set **execution data pruning** so the database does not grow forever (and so you do not keep personal data longer than needed under the GDPR).
- Use **queue mode with workers** if you process more than a few thousand executions a day.
- Pin the Docker image to an exact version, not `latest`.
- Subscribe to n8n's security advisories.

## FAQ

**Do we have to upgrade to n8n 3 now?**
No. 2.x receives security and critical fixes until at least December 2027. But plan the upgrade for the first half of 2027 so you are not forced into it later.

**Is n8n 3 free to self-host?**
The Community Edition remains free to self-host under n8n's fair-code licence. Some features, such as SCIM, are Enterprise-only.

**Are n8n Agents production-ready?**
The new channels are stable, but n8n labels Agents as preview. Use them for internal processes first and keep human approval for customer-facing actions.

**Will our workflows break?**
Most will not. Community nodes, code nodes with external modules and AI nodes are the usual suspects, which is why you test them with real payloads in staging.

**How long does a migration take?**
For 30 to 80 workflows, usually two to four working days including testing. Large instances with hundreds of workflows take longer, mainly because of testing.

Want your n8n instance upgraded, hardened and monitored? Our [workflow automation team](/en/services/workflow-automation) runs n8n for clients in Germany, Europe and the US. [Tell us about your setup](/en/contact) and we will give you a fixed-price migration plan.
