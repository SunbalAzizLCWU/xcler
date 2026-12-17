---
id: local-llm-on-premise-2026
slug: local-llm-on-premise-gdpr
slug_en: local-llm-on-premise-gdpr
slug_de: lokale-llm-on-premise-dsgvo
title: "Running AI on Your Own Servers: Local LLMs for GDPR-Sensitive Companies"
excerpt: "Not every company can send contracts, patient files or engineering drawings to a cloud AI. Open-weight language models now run on your own hardware or a private EU cloud. When that makes sense, what hardware you need, what it costs and how to set it up."
seoTitle: "Local LLMs On-Premise: GDPR-Friendly AI Guide 2026"
seoDescription: "When to run language models on your own servers or a private EU cloud: open-weight models, hardware sizing, costs and a secure local AI stack."
publishedAt: "2026-09-29T09:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-local-llm-cover.webp
coverAlt: "Central LLM box connected to ERP, CRM, documents, mail, wiki and database"
readingTime: 12
tags:
  - local LLM
  - on-premise AI
  - GDPR
  - open-weight models
  - data sovereignty
  - private AI
---

"We would love to use AI, but our data cannot leave the building." We hear this from law firms, medical practices, manufacturers with sensitive engineering data, public-sector suppliers and financial services firms. For them, the default of sending text to a US cloud API is either forbidden by contract, blocked by their data protection officer, or simply not worth the risk.

The good news: **open-weight language models** have become good enough for many business tasks, and they can run **on your own servers or in a private EU cloud**. Here is when that makes sense, what you need, and how to avoid the common traps.

![Where your language model can run: cloud API, private cloud or on-premise](/blog/blog-local-llm-options-en.webp)

## Three ways to run a language model

**1. Cloud API** (OpenAI, Anthropic, Google, Mistral and others)
- Strongest models, fastest start, pay per use.
- Most providers offer EU data processing, no training on your data and data processing agreements.
- Data leaves your network, even if contractually protected.

**2. Private cloud**
- An open-weight model running on **dedicated GPUs in an EU data centre** you or your provider control.
- Fixed monthly costs, no data shared with model vendors.
- You or your partner operate the stack.

**3. On-premise**
- A GPU server in your own building or colocation rack.
- Data never leaves your infrastructure.
- Highest control, highest responsibility: hardware, power, cooling, updates, monitoring.

Many companies end up with a **hybrid**: local models for sensitive documents, cloud APIs for public or low-risk content.

## Which tasks work well with local models

Open-weight models in the 7B to 70B parameter range handle a lot of everyday business work well:

- **Classification and routing** of emails, tickets and documents.
- **Data extraction** from invoices, contracts, forms and reports.
- **Summaries** of meetings, case files and long documents.
- **Internal knowledge chat (RAG)** over handbooks, procedures and wikis.
- **Drafting** standard letters, replies and reports for human review.

They are weaker than the largest cloud models at **complex multi-step reasoning, advanced coding and very long contexts**. Test with your own tasks; the gap depends heavily on the use case. For background on how open models are closing the gap, see our article on [open-weight models catching up](/en/blog/open-weight-frontier-parity-distillation).

## Hardware sizing

![Rough sizing guide for small, medium and large local models](/blog/blog-local-llm-sizing-en.webp)

Memory on the GPU (VRAM) is the main constraint. With **4-bit quantisation**, which keeps quality close to the original for most business tasks, rough orientation:

| Model size | Typical VRAM need | Example hardware | Good for |
| --- | --- | --- | --- |
| **7–14B** | about 6–12 GB | One GPU with 16–24 GB | Classification, extraction, summaries |
| **27–35B** | about 18–24 GB | One 48 GB GPU or two 24 GB GPUs | RAG chat, drafting, most SME needs |
| **70B and larger** | about 40 GB and more | Several GPUs or 80 GB data-centre cards | Complex reasoning, high quality drafting |

Add headroom for **context length and concurrent users**: serving ten people at once needs more memory and throughput than one. For production, inference servers such as **vLLM** handle batching and many users efficiently; **Ollama** is excellent for prototypes and small teams.

## What it costs

- **On-premise**: a workstation-class GPU server for small and medium models costs in the low five figures; data-centre GPU servers for large models cost considerably more. Add power, maintenance and replacement after a few years.
- **Private cloud GPU**: monthly rental of dedicated GPUs, from a few hundred to several thousand euros per month depending on the card and provider.
- **Cloud API**: pay per token; for low or uneven volume, often the cheapest by far.

Rule of thumb: **if your volume is small and your data is not highly sensitive, cloud APIs with an EU DPA are cheaper.** Local models pay off with **high, steady volume** or **strict confidentiality requirements**.

## A secure local AI stack

1. **Model server**: vLLM or Ollama running an open-weight model with a licence that allows your commercial use. Check each licence; they differ.
2. **Retrieval layer**: a vector database (for example pgvector in PostgreSQL) holding your documents, with **access rights mirrored from your source systems** so users only see answers from documents they may read.
3. **Application**: internal chat, document assistant or automation workflows (n8n self-hosted works well here).
4. **Identity and access**: single sign-on, roles, no shared accounts.
5. **Logging and monitoring**: who asked what, which documents were used, response quality, system load.
6. **Updates**: plan model upgrades like software releases, with evaluation on your own test questions before switching.

## GDPR: local is not automatically compliant

Running a model locally removes the third-country transfer question, but the **GDPR still applies**: you need a legal basis, purpose limitation, data minimisation, access controls, retention rules, and a data protection impact assessment where the processing is high-risk. Local deployment makes these easier to demonstrate, not unnecessary. Our [guide to GDPR-compliant AI chatbots](/en/blog/gdpr-compliant-ai-chatbot) covers the core principles.

## Common mistakes

- **Buying hardware before testing**: run a pilot in a rented GPU cloud first, then size hardware from real usage.
- **Choosing the biggest model by default**: a well-prompted 14B or 32B model with good retrieval often beats a 70B model with poor retrieval.
- **Ignoring document permissions** in RAG: the AI must not reveal salary files to everyone.
- **No evaluation set**: without 50 to 100 real test questions with expected answers, you cannot compare models or detect regressions.

## FAQ

**Are local models as good as ChatGPT or Claude?**
For focused business tasks such as extraction, classification, summaries and knowledge chat, often good enough. For complex reasoning and coding, the largest cloud models are still ahead.

**Is a local LLM automatically GDPR-compliant?**
No. It avoids data transfers to model providers, but all GDPR principles still apply to how you process personal data.

**How long does a setup take?**
A pilot with a rented GPU and a knowledge chat can run within two to four weeks. A production on-premise setup with permissions, SSO and monitoring typically takes longer.

**Can we combine local and cloud models?**
Yes. A router can send sensitive requests to the local model and others to a cloud API. Many companies run exactly this hybrid.

**Which open-weight models should we look at?**
Families such as Llama, Mistral, Qwen and Gemma are widely used. Choose based on your languages (German quality varies), licence terms and your own test results.

We plan and build private AI stacks: local or EU-hosted models, secure retrieval over your documents and automations around them. Explore our [AI automation service](/en/services/ai-automation) or [talk to us about your data requirements](/en/contact).
