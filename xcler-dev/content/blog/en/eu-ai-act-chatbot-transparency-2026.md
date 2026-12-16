---
id: eu-ai-act-chatbot-2026
slug: eu-ai-act-chatbot-transparency-2026
slug_en: eu-ai-act-chatbot-transparency-2026
slug_de: eu-ai-act-chatbot-transparenzpflicht-2026
title: "EU AI Act Article 50: What Your Chatbot Must Do Now (December 2026)"
excerpt: "The high-risk rules moved to 2027, but the chatbot transparency duty did not. Article 50 has applied since 2 August 2026, and the grace period for generated content ended on 2 December. Here is the checklist."
seoTitle: "EU AI Act Article 50: Chatbot Rules in Force Now"
seoDescription: "Article 50 of the EU AI Act applies since 2 August 2026. What chatbots, voice agents and AI content must disclose, what moved to 2027, and a 10-point checklist."
publishedAt: "2026-12-07T08:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-eu-ai-act-chatbot-cover.webp
coverAlt: "Shield with a check mark and the label Article 50 on a dark Signal grid"
readingTime: 11
tags:
  - EU AI Act
  - Article 50
  - AI chatbot compliance
  - AI transparency
  - GDPR
  - voice agents
---

Many companies read the headlines about the **Digital Omnibus** in July and concluded that the EU AI Act had been pushed to 2027. That is only half true. The **high-risk** obligations moved. The **transparency duties in Article 50 did not**: they have applied since **2 August 2026**, and for most website chatbots, WhatsApp bots and AI phone agents, Article 50 is the part of the AI Act that matters.

If your company runs a customer-facing assistant in the EU, or serves EU customers from elsewhere, this is the short version: **people must know they are talking to AI, and AI-generated content must be marked**. The fines for getting it wrong reach **€15 million or 3% of global annual turnover**, whichever is higher.

![EU AI Act timeline: what is already live, what applies since August 2026 and what moved to 2027](/blog/blog-eu-ai-act-chatbot-timeline-en.webp)

## What the Digital Omnibus actually changed

The amending act was published as **Regulation (EU) 2026/1744** and entered into force on **27 July 2026**. It changed the calendar for one category of systems:

- **High-risk systems listed in Annex III** (for example AI used in hiring, credit scoring or access to education) now have until **2 December 2027**.
- **AI embedded in regulated products** under Annex I (machinery, medical devices, toys and similar) now has until **2 August 2028**.

Everything else kept its date. The bans on prohibited practices and the AI-literacy duty have applied since **February 2025**. The rules for providers of general-purpose AI models have applied since **August 2025**. And Article 50 went live on **2 August 2026** as originally planned.

One detail caught many teams out: systems that were already on the market before 2 August 2026 got a short grace period for the **machine-readable marking** of generated content. Most legal commentary puts the end of that grace period at **2 December 2026**. In other words, as of this month there is no transition period left for a typical chatbot.

## What Article 50 requires, in plain language

Article 50 sets out four transparency duties. Two of them hit almost every business that uses AI with customers.

**1. Tell people they are interacting with AI.** If a system is designed to interact directly with people, the person must be informed that it is an AI system, unless that is obvious from the context. A chat widget called "Anna" with a stock photo is not obvious. A voice agent that answers your hotline is definitely not obvious.

**2. Mark synthetic content.** Providers of systems that generate audio, images, video or text must mark the output in a **machine-readable** way so it can be detected as AI-generated. If you build or ship the generator, this is on you; if you use a vendor's model, check that their output carries the marks and that your pipeline does not strip them.

**3. Disclose deepfakes.** If you publish images, audio or video that look like real people, places or events and were generated or manipulated with AI, you must disclose that.

**4. Disclose emotion recognition and biometric categorisation** to the people exposed to it. Most marketing and support bots do not do this, but some call-centre analytics products do. Check yours.

Text published to inform the public on matters of public interest also needs disclosure unless a human has editorially reviewed it and someone takes editorial responsibility. For company blogs written with AI help and reviewed by your team, editorial review is the practical safeguard.

## Who is responsible: provider or deployer?

The AI Act splits duties between the **provider** (whoever develops the system and places it on the market) and the **deployer** (whoever uses it under their own authority).

| Duty | Typically falls on | What it means for an SME |
| --- | --- | --- |
| Design the bot so users are told it is AI | Provider | Your agency or vendor must build the disclosure in |
| Show the disclosure in your channels | Deployer in practice | You decide the wording, placement and voice greeting |
| Machine-readable marking of generated media | Provider of the generator | Check vendor terms and that your stack keeps the marks |
| Disclose deepfakes you publish | Deployer | Your marketing team labels AI images of people and events |

If an agency builds a custom assistant for you, contractually agree who is the provider. In most custom builds the agency builds it and **you** deploy it, so both sides carry part of the duty.

## What "informing" looks like in practice

The law does not prescribe exact wording, but it does say the information must be **clear and distinguishable** and given **at the latest at the first interaction**. These patterns hold up:

- **Website chat:** the first bot message says so: *"Hi, I'm XCLER's AI assistant. I can answer questions about our services or connect you with the team."* Add a permanent "AI assistant" label in the widget header.
- **WhatsApp or Messenger bot:** the opening message names it as an automated AI assistant, and every handoff to a human is announced.
- **Voice agent:** the greeting says it: *"You are speaking with an AI assistant for Müller Dental. I can book appointments or put you through to the practice."* Do not bury it after the menu.
- **Email drafted by AI and sent automatically:** a short line in the footer. If a human reviews and sends it, this is not required by Article 50, but it is still good practice.

What does not work: a disclaimer only in the privacy policy, a tooltip that appears on hover, or a disclosure that comes after the bot has already collected personal data.

![Article 50 chatbot checklist: disclose, mark, log and review](/blog/blog-eu-ai-act-chatbot-checklist-en.webp)

## Article 50 and the GDPR are two different checks

The AI Act does not replace the GDPR. A compliant chatbot needs both:

- **AI Act:** transparency that the user is talking to AI, marking of generated content.
- **GDPR:** legal basis for processing chat data, data processing agreements with your AI vendors, EU hosting or valid transfer mechanisms, retention limits, and a privacy notice that mentions the assistant.

We covered the GDPR side in detail in our [GDPR-compliant chatbot guide](/en/blog/gdpr-compliant-ai-chatbot). The short version: **minimise what the bot stores, use EU-hosted or contractually covered models, and do not keep voice recordings longer than you need them.**

## A 10-point checklist for December 2026

1. **Inventory every AI touchpoint** with customers: web chat, WhatsApp, voice, email, social replies, product descriptions.
2. **Add an AI disclosure to the first message or greeting** of each one.
3. **Label the widget or channel permanently**, not just in the first message.
4. **Check that generated images, audio and video keep their machine-readable marks** through your editing and upload pipeline.
5. **Label AI images of real-looking people, places or events** in marketing.
6. **Write down who is provider and who is deployer** for each system, and update agency contracts.
7. **Make the handoff to a human easy**: a button in chat, a spoken option on the phone.
8. **Log the model and version** behind each assistant and where the disclosure is shown.
9. **Train the team** (AI literacy has been a duty since February 2025): who owns the bot, what it may and may not answer.
10. **Re-test after every release.** A redesign of the chat widget is the most common way disclosures disappear.

## What about the US?

There is no federal equivalent, but several states regulate AI interactions. California has had rules for bots that try to influence purchases or votes since 2019, and Colorado's AI Act targets high-risk decisions. If you serve US customers, the same disclosure pattern works on both sides of the Atlantic and costs nothing extra.

## FAQ

**Is a normal website chatbot "high-risk" under the AI Act?**
No. Customer service, FAQ and lead-qualification bots are not in Annex III. Their duty is transparency under Article 50, plus the general AI-literacy obligation.

**Did the Omnibus delay Article 50?**
No. It delayed the high-risk obligations. Article 50 has applied since 2 August 2026. The short grace period for marking generated content on systems that were already on the market ended in early December 2026.

**Do we need to disclose AI if a human reviews every answer?**
If the person is chatting live with a system that generates the replies, yes. If AI only drafts an email that a person checks and sends, Article 50 does not require it, though many companies disclose anyway.

**What are the fines?**
Up to €15 million or 3% of worldwide annual turnover for breaches of the transparency duties, with lower caps for SMEs and start-ups in practice. National market surveillance authorities enforce them.

**We use a SaaS chatbot. Is that the vendor's problem?**
Partly. The vendor must make disclosure possible and mark generated content. You still decide how the bot is presented in your channels, so check the wording and placement yourself.

Need your chatbot, WhatsApp bot or voice agent checked against Article 50 and the GDPR? Our [AI chatbot team](/en/services/ai-chatbots-agents) builds disclosure, logging and human handoff into every assistant. [Send us a link to your bot](/en/contact) and we will tell you what to change.
