---
id: ecommerce-order-status-chatbot-2026
slug: onlineshop-bestellstatus-chatbot
slug_en: ecommerce-order-status-chatbot
slug_de: onlineshop-bestellstatus-chatbot
title: "„Wo ist meine Bestellung?\" So beantwortet ein KI-Chatbot Fragen zum Bestellstatus"
excerpt: "Fragen zum Bestellstatus sind im Onlineshop-Support oft die größte Einzelkategorie. Ein KI-Chatbot prüft den Kunden, schlägt die Bestellung in Shopify oder WooCommerce nach, liest die Sendungsverfolgung und antwortet in Sekunden, bei Problemen übernimmt ein Mensch."
seoTitle: "Bestellstatus-Chatbot: „Wo ist meine Bestellung?\" automatisieren"
seoDescription: "Wie ein KI-Chatbot „Wo ist meine Bestellung?\" in Shopify oder WooCommerce beantwortet: Kundenprüfung, Bestell- und Sendungsabfrage, Verzögerungen und Übergabe."
publishedAt: "2026-08-12T09:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-order-status-cover.webp
coverAlt: "Chat-Assistent beantwortet eine Bestellstatus-Frage mit Shop- und Versanddaten"
readingTime: 7
tags:
  - Bestellstatus Chatbot
  - Onlineshop Support
  - Kundenservice
  - Shopify
  - WooCommerce
---

**Ein Bestellstatus-Chatbot prüft den Kunden (zum Beispiel mit Bestellnummer und E-Mail-Adresse), schlägt die Bestellung im Shopsystem nach, liest den Status beim Versanddienstleister und antwortet in Sekunden in verständlicher Sprache. Läuft etwas schief, etwa bei Verzögerung, verlorenem Paket oder beschädigter Ware, legt er ein Ticket mit allen Details an und übergibt an einen Menschen.**

Fragen wie „Wo ist meine Bestellung?" sind wiederkehrend, zeitkritisch und lassen sich aus vorhandenen Daten beantworten. Damit sind sie ein idealer erster Einsatzfall für einen KI-Chatbot im E-Commerce.

![So funktioniert ein Bestellstatus-Chatbot](/blog/blog-order-status-flow-de.webp)

## So funktioniert es, Schritt für Schritt

1. **Anliegen erkennen:** Der Kunde fragt nach Bestellung, Lieferung oder Sendungsnummer, egal wie formuliert.
2. **Prüfen:** Bestellnummer und E-Mail oder Postleitzahl abfragen. Ohne Übereinstimmung werden keine Bestelldaten genannt.
3. **Bestellung nachschlagen:** Status, Artikel und Versand aus Shopify, WooCommerce oder der Warenwirtschaft lesen.
4. **Sendung verfolgen:** den letzten Status bei DHL, DPD, GLS, Hermes oder einem Tracking-Dienst abrufen.
5. **Klar antworten:** „Ihre Bestellung wurde am Dienstag mit DHL verschickt und soll am Freitag ankommen. Hier ist Ihr Sendungslink."
6. **Ausnahmen behandeln:** Bewegt sich die Sendung seit Tagen nicht oder gilt sie als verloren oder retourniert, wird ein Ticket mit Bestell- und Sendungsdaten angelegt und der Kunde erfährt, wie es weitergeht.

## Was er zusätzlich übernehmen kann

- Adressänderung vor dem Versand, wenn Ihr Ablauf das erlaubt.
- Stornowünsche vor dem Versand, zur Freigabe an das Team.
- Fragen zu Rücksendung und Umtausch, mit Link zum Retourenportal.
- Fragen zu Lieferzeiten und Versandkosten aus Ihren Bedingungen.

## Bausteine

| Baustein | Zweck |
|---|---|
| Chat-Widget, WhatsApp oder E-Mail | Wo Kunden fragen |
| KI-Modell mit Regeln | Versteht die Frage und formuliert die Antwort |
| Shop-Schnittstelle (Shopify, WooCommerce) | Bestellstatus und Artikel |
| Versand- oder Tracking-Schnittstelle | Aktuelle Zustellereignisse |
| Helpdesk | Tickets für Ausnahmen mit vollem Kontext |
| Workflow-Tool (n8n oder Make.com) | Verbindet Systeme, wiederholt bei Fehlern, alarmiert |

## Regeln für einen sicheren Betrieb

- **Erst prüfen, dann antworten:** Bestellnummer plus E-Mail oder Postleitzahl.
- **Nur Nötiges nennen:** keine vollständigen Adressen oder Zahlungsdaten im Chat.
- **Ehrlich bei Verzögerungen:** keine Termine versprechen, die der Versender nicht nennt.
- **Immer einen Menschen anbieten** bei Beschwerden und verlorenen Paketen.
- **DSGVO:** Anbieter mit Auftragsverarbeitungsvertrag, Chatprotokolle nur so lange wie nötig, KI-Hinweis im Chat.

## Was Sie messen sollten

- Anteil der Bestellstatus-Fragen ohne menschliche Hilfe
- Antwortzeit
- Tickets für Ausnahmen und wie schnell sie erledigt sind
- Zufriedenheit nach dem Chat

## Häufige Fragen

**Funktioniert das mit Shopify und WooCommerce?**
Ja. Beide bieten Schnittstellen für Bestellungen; Shopify hat zusätzlich Bestellstatusseiten, auf die der Bot verlinken kann.

**Kann er Kunden aktiv über Verzögerungen informieren?**
Ja. Ein Workflow erkennt Bestellungen ohne Sendungsbewegung und schreibt dem Kunden, bevor er fragt.

**Reicht nicht eine Tracking-App?**
Tracking-Apps zeigen den Status gut. Ein Chatbot versteht zusätzlich freie Fragen, behandelt Ausnahmen und übergibt im selben Gespräch.

## Wo XCLER steht

XCLER baut KI-Support-Chatbots für Shopify- und WooCommerce-Shops, verbunden mit Shop, Versanddienstleister und Helpdesk über n8n oder Make.com. KI-Chatbot-Integration ab 300 €, Festpreis nach kostenlosem Erstgespräch. Lesen Sie auch [Shopify-Bestellungen automatisieren](/blog/shopify-bestellungen-automatisieren-flow-n8n) und [Shopify vs. WooCommerce](/blog/shopify-vs-woocommerce-vergleich-2026).
