---
id: e-invoicing-germany-2027
slug: e-invoicing-germany-2027-automation
slug_en: e-invoicing-germany-2027-automation
slug_de: e-rechnung-pflicht-2027-automatisieren
title: "E-Invoicing in Germany: The 2027 Deadline and How to Automate Your Invoice Workflow Now"
excerpt: "Since 2025 every German business must be able to receive e-invoices. From January 2027, companies above €800,000 turnover must also send them. What XRechnung and ZUGFeRD mean, the deadlines, and how to turn the obligation into an automated invoice workflow."
seoTitle: "E-Invoicing Germany 2027: Deadlines and Automation"
seoDescription: "German e-invoicing rules explained: receiving since 2025, issuing from 2027 and 2028, XRechnung vs ZUGFeRD, and how to automate incoming and outgoing invoices."
publishedAt: "2026-01-21T09:00:00.000Z"
author: XCLER Editorial Team
cover: /blog/blog-e-invoicing-cover.webp
coverAlt: "Invoice workflow from XML or PDF through extraction, validation and approval to booking"
readingTime: 12
tags:
  - e-invoicing
  - XRechnung
  - ZUGFeRD
  - invoice automation
  - Germany
  - accounting automation
---

For years, "digital invoice" in Germany meant a PDF attached to an email. That era is ending. Under the **Growth Opportunities Act (Wachstumschancengesetz)**, Germany is phasing in **mandatory structured e-invoicing for domestic B2B transactions**. The first step already applies, and the next one arrives on **1 January 2027**.

Most companies treat this as a compliance chore. The smarter view: **a structured invoice is machine-readable by definition**, which makes it the perfect starting point for automating accounts payable and receivable. This guide explains the rules and shows how to use them to remove manual invoice work.

![Germany e-invoicing deadlines: receiving since 2025, issuing from 2027 and 2028](/blog/blog-e-invoicing-timeline-en.webp)

## What counts as an e-invoice

An e-invoice under the new rules is an invoice **issued, transmitted and received in a structured electronic format** that allows automatic processing and complies with the European standard **EN 16931**. In practice, that means two formats:

- **XRechnung**: a pure XML format, already standard for invoices to German public authorities.
- **ZUGFeRD (version 2.0.1 or later, except the MINIMUM and BASIC-WL profiles)**: a hybrid PDF with embedded XML. Humans read the PDF, software reads the XML.

**A plain PDF, a scanned paper invoice or a Word file is no longer an e-invoice.** They become "other invoices", which are allowed only during the transition period.

## The timeline

| Date | What applies |
| --- | --- |
| **Since 1 Jan 2025** | All businesses must be able to **receive** e-invoices from other domestic businesses |
| **2025 and 2026** | Issuing paper or PDF invoices is still allowed (PDF with the recipient's consent) |
| **From 1 Jan 2027** | Companies with **prior-year turnover above €800,000** must **issue** e-invoices |
| **Until end of 2027** | Smaller companies may still issue paper or PDF; EDI procedures still allowed |
| **From 1 Jan 2028** | **All businesses** must issue e-invoices for domestic B2B transactions |

**Exceptions** include small-amount invoices up to **€250** and tickets for passenger transport. B2C invoices to consumers are not affected. Always confirm your situation with your tax adviser.

## Why "just receiving" is already a problem

Many businesses "comply" with the receiving duty by having an email address that accepts XML files. Then someone opens the XML in a viewer, prints it, and types it into the accounting system. That meets the letter of the law and wastes all of the benefit.

Typical manual invoice processing costs a lot of time per invoice: opening, checking, matching to an order, collecting approval, entering into DATEV or the ERP, archiving. Multiply by hundreds of invoices a month and the hidden cost is significant. **E-invoices remove the most error-prone step, data entry, because the data already arrives structured.**

## The automated incoming invoice workflow

![Automated incoming invoice workflow: receive, validate, approve, book](/blog/blog-e-invoicing-workflow-en.webp)

### 1. Receive in one place

Set up **one dedicated invoice inbox** (for example invoices@yourcompany.de) and, where suppliers support it, receive via portals or the **Peppol network**. A workflow tool such as n8n or Make watches the inbox and picks up every attachment.

### 2. Read the data

- **XRechnung and ZUGFeRD**: parse the XML directly. No AI needed, no errors from OCR.
- **PDFs and paper invoices** that still arrive during the transition: use **AI document extraction** to read supplier, invoice number, dates, amounts, VAT and line items. Modern models do this reliably, especially with a validation step behind them.

### 3. Validate automatically

Check the things your accounts team checks by hand today:

- **Format and mandatory fields** according to EN 16931.
- **VAT ID and bank details** against your supplier master data. Changed bank details are a classic fraud signal.
- **Duplicates** by supplier, invoice number and amount.
- **Match to purchase order or delivery note** where you have them.

### 4. Approve by rules

Route invoices by **amount, cost centre and supplier**. Small, matched invoices can pass automatically; others go to the right person for approval in email, Teams or Slack, with a one-click approve button and the PDF view attached.

### 5. Book and archive

Export the booking data to **DATEV, lexoffice, sevDesk or your ERP**, archive the original XML in a **GoBD-compliant** way (the XML is the legally relevant original), and prepare the payment run.

## Outgoing invoices: getting ready for 2027

If your company is above the €800,000 threshold, you must issue e-invoices from January 2027. Steps:

1. **Check your invoicing software.** Most current ERP, accounting and shop systems can generate XRechnung or ZUGFeRD; older versions and custom tools often cannot.
2. **Collect customer data**: correct VAT IDs, invoice email addresses, and for public-sector customers the **Leitweg-ID**.
3. **Decide on the format** per customer group. ZUGFeRD is the easiest transition because customers still see a PDF.
4. **Validate before sending**, using a validator for the format, to avoid rejected invoices.
5. **Automate sending** from your shop, CRM or project tool, so nobody exports and emails invoices by hand.

Shops on Shopify or WooCommerce mostly sell B2C, which is outside the mandate, but **B2B orders from German business customers are in scope**. Check your apps or plugins.

## What it costs and what it saves

For a small or mid-sized company, a solid incoming invoice workflow typically means:

- a **one-off setup** of the workflow, integrations and validation rules,
- **low monthly running costs** for the workflow platform and, for PDFs, AI extraction per document.

The savings come from **less manual entry, faster approvals, fewer late-payment fees, early-payment discounts actually taken, and fewer errors**. Our [guide to calculating the ROI of AI automation](/en/blog/ai-automation-roi-calculation) shows how to put numbers on it before you start.

## Common mistakes

- **Treating XML like a PDF**: printing it or reading it manually.
- **Archiving only the PDF view** instead of the XML original.
- **No supplier master data check**, which leaves you open to invoice fraud.
- **Waiting until December 2026** to test outgoing e-invoices with customers.
- **Building one-off scripts** instead of a maintainable workflow with logging.

## FAQ

**Do I already have to send e-invoices?**
Not yet, unless you invoice public authorities. Issuing becomes mandatory from 1 January 2027 for companies with prior-year turnover above €800,000, and from 1 January 2028 for all businesses.

**Is a PDF invoice by email still allowed?**
During the transition, yes, with the recipient's consent, until the issuing obligation applies to you. Receiving e-invoices is mandatory for everyone already.

**XRechnung or ZUGFeRD?**
Both are valid. ZUGFeRD is often easier for customers because it includes a readable PDF. Public-sector customers usually require XRechnung.

**Do I need AI for e-invoices?**
Not for XML invoices, which can be read directly. AI extraction helps with the PDFs and paper invoices that will keep arriving during the transition, and with free-text fields.

**Which tools work for automation?**
n8n, Make or Zapier for the workflow, connected to DATEV, lexoffice, sevDesk or your ERP. We compare the platforms in [n8n vs Make vs Zapier](/en/blog/n8n-vs-make-vs-zapier-2026).

We build automated invoice workflows for German companies, from the invoice inbox to booking and archive. See our [workflow automation service](/en/services/workflow-automation) or [tell us how many invoices you process each month](/en/contact).
