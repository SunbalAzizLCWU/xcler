---
id: e-invoicing-germany-2027
slug: e-rechnung-pflicht-2027-automatisieren
slug_en: e-invoicing-germany-2027-automation
slug_de: e-rechnung-pflicht-2027-automatisieren
title: "E-Rechnungspflicht 2027: Fristen, Formate und wie Sie den Rechnungsprozess jetzt automatisieren"
excerpt: "Seit 2025 muss jedes Unternehmen E-Rechnungen empfangen können. Ab Januar 2027 müssen Firmen über 800.000 € Umsatz sie auch ausstellen. Was XRechnung und ZUGFeRD bedeuten, welche Fristen gelten und wie aus der Pflicht ein automatisierter Rechnungsprozess wird."
seoTitle: "E-Rechnungspflicht 2027: Fristen und Automatisierung"
seoDescription: "E-Rechnung erklärt: Empfang seit 2025, Ausstellung ab 2027 und 2028, XRechnung vs. ZUGFeRD und wie Sie Eingangs- und Ausgangsrechnungen automatisieren."
publishedAt: "2026-01-21T09:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-e-invoicing-cover.webp
coverAlt: "Rechnungsprozess von XML oder PDF über Extraktion, Prüfung und Freigabe bis zur Buchung"
readingTime: 12
tags:
  - E-Rechnung
  - XRechnung
  - ZUGFeRD
  - Rechnungsautomatisierung
  - Buchhaltung
  - Workflow-Automatisierung
---

Jahrelang hieß „digitale Rechnung" in Deutschland: ein PDF im E-Mail-Anhang. Diese Zeit endet. Mit dem **Wachstumschancengesetz** führt Deutschland schrittweise die **verpflichtende strukturierte E-Rechnung für inländische B2B-Umsätze** ein. Die erste Stufe gilt bereits, die nächste kommt am **1. Januar 2027**.

Viele Unternehmen sehen darin nur eine lästige Pflicht. Klüger ist eine andere Sicht: **Eine strukturierte Rechnung ist per Definition maschinenlesbar** und damit der ideale Ausgangspunkt, um Kreditoren- und Debitorenbuchhaltung zu automatisieren. Dieser Leitfaden erklärt die Regeln und zeigt, wie Sie damit manuelle Rechnungsarbeit abschaffen.

![Fristen der E-Rechnung in Deutschland: Empfang seit 2025, Ausstellung ab 2027 und 2028](/blog/blog-e-invoicing-timeline-de.webp)

## Was als E-Rechnung gilt

Eine E-Rechnung im Sinne der neuen Regeln ist eine Rechnung, die **in einem strukturierten elektronischen Format ausgestellt, übermittelt und empfangen** wird, eine automatische Verarbeitung ermöglicht und der europäischen Norm **EN 16931** entspricht. Praktisch heißt das zwei Formate:

- **XRechnung**: ein reines XML-Format, bei Rechnungen an öffentliche Auftraggeber bereits Standard.
- **ZUGFeRD (ab Version 2.0.1, außer den Profilen MINIMUM und BASIC-WL)**: ein hybrides PDF mit eingebettetem XML. Menschen lesen das PDF, Software liest das XML.

**Ein reines PDF, eine eingescannte Papierrechnung oder eine Word-Datei ist keine E-Rechnung mehr.** Sie gelten als „sonstige Rechnungen" und sind nur noch in der Übergangszeit erlaubt.

## Die Fristen

| Datum | Was gilt |
| --- | --- |
| **Seit 1. Jan 2025** | Alle Unternehmen müssen E-Rechnungen von inländischen Unternehmen **empfangen** können |
| **2025 und 2026** | Papier- oder PDF-Rechnungen dürfen weiter ausgestellt werden (PDF mit Zustimmung des Empfängers) |
| **Ab 1. Jan 2027** | Unternehmen mit **Vorjahresumsatz über 800.000 €** müssen E-Rechnungen **ausstellen** |
| **Bis Ende 2027** | Kleinere Unternehmen dürfen noch Papier oder PDF nutzen, EDI-Verfahren bleiben erlaubt |
| **Ab 1. Jan 2028** | **Alle Unternehmen** müssen für inländische B2B-Umsätze E-Rechnungen ausstellen |

**Ausnahmen** gelten unter anderem für Kleinbetragsrechnungen bis **250 €** und Fahrausweise. Rechnungen an Verbraucher (B2C) sind nicht betroffen. Klären Sie Ihre konkrete Situation immer mit Ihrer Steuerberatung.

## Warum „nur empfangen" schon ein Problem ist

Viele Unternehmen erfüllen die Empfangspflicht mit einer E-Mail-Adresse, die XML-Dateien annimmt. Dann öffnet jemand die XML in einem Viewer, druckt sie aus und tippt sie in die Buchhaltung. Das erfüllt das Gesetz und verschenkt den gesamten Nutzen.

Die manuelle Rechnungsbearbeitung kostet pro Rechnung viel Zeit: öffnen, prüfen, Bestellung zuordnen, Freigabe einholen, in DATEV oder ERP erfassen, archivieren. Bei Hunderten Rechnungen im Monat sind die versteckten Kosten erheblich. **E-Rechnungen beseitigen den fehleranfälligsten Schritt, die Datenerfassung, weil die Daten bereits strukturiert ankommen.**

## Der automatisierte Rechnungseingang

![Automatisierter Rechnungseingang: empfangen, prüfen, freigeben, buchen](/blog/blog-e-invoicing-workflow-de.webp)

### 1. An einer Stelle empfangen

Richten Sie **ein eigenes Rechnungspostfach** ein (etwa rechnung@ihrefirma.de) und empfangen Sie, wo Lieferanten es unterstützen, über Portale oder das **Peppol-Netzwerk**. Ein Workflow-Tool wie n8n oder Make überwacht das Postfach und greift jeden Anhang ab.

### 2. Daten auslesen

- **XRechnung und ZUGFeRD**: XML direkt auslesen. Keine KI nötig, keine OCR-Fehler.
- **PDFs und Papierrechnungen**, die in der Übergangszeit weiter kommen: **KI-Dokumentenextraktion** liest Lieferant, Rechnungsnummer, Daten, Beträge, Umsatzsteuer und Positionen. Moderne Modelle machen das zuverlässig, besonders mit nachgelagerter Prüfung.

### 3. Automatisch prüfen

Prüfen Sie, was Ihre Buchhaltung heute von Hand prüft:

- **Format und Pflichtangaben** nach EN 16931.
- **USt-IdNr. und Bankverbindung** gegen Ihre Lieferantenstammdaten. Geänderte Bankdaten sind ein klassisches Betrugssignal.
- **Dubletten** anhand von Lieferant, Rechnungsnummer und Betrag.
- **Abgleich mit Bestellung oder Lieferschein**, wo vorhanden.

### 4. Nach Regeln freigeben

Leiten Sie Rechnungen nach **Betrag, Kostenstelle und Lieferant** weiter. Kleine, abgeglichene Rechnungen laufen automatisch durch, andere gehen an die zuständige Person zur Freigabe per E-Mail, Teams oder Slack, mit Ein-Klick-Freigabe und angehängter Ansicht.

### 5. Buchen und archivieren

Übergeben Sie die Buchungsdaten an **DATEV, lexoffice, sevDesk oder Ihr ERP**, archivieren Sie das Original-XML **GoBD-konform** (das XML ist das rechtlich maßgebliche Original) und bereiten Sie den Zahllauf vor.

## Ausgangsrechnungen: bereit für 2027

Liegt Ihr Unternehmen über der Grenze von 800.000 €, müssen Sie ab Januar 2027 E-Rechnungen ausstellen. So gehen Sie vor:

1. **Rechnungssoftware prüfen.** Die meisten aktuellen ERP-, Buchhaltungs- und Shopsysteme erzeugen XRechnung oder ZUGFeRD, ältere Versionen und Eigenentwicklungen oft nicht.
2. **Kundendaten sammeln**: korrekte USt-IdNr., Rechnungs-E-Mail-Adressen und für öffentliche Auftraggeber die **Leitweg-ID**.
3. **Format je Kundengruppe festlegen.** ZUGFeRD ist der einfachste Übergang, weil Kunden weiter ein PDF sehen.
4. **Vor dem Versand validieren**, mit einem Validator für das Format, um abgelehnte Rechnungen zu vermeiden.
5. **Versand automatisieren**, aus Shop, CRM oder Projekttool, damit niemand Rechnungen von Hand exportiert und verschickt.

Shops auf Shopify oder WooCommerce verkaufen meist an Verbraucher und fallen damit nicht unter die Pflicht. **B2B-Bestellungen deutscher Geschäftskunden sind aber betroffen.** Prüfen Sie Ihre Apps oder Plugins.

## Was es kostet und was es spart

Für ein kleines oder mittleres Unternehmen bedeutet ein solider Rechnungseingang typischerweise:

- **einmaligen Aufwand** für Workflow, Anbindungen und Prüfregeln,
- **geringe laufende Kosten** für die Workflow-Plattform und, bei PDFs, die KI-Extraktion pro Dokument.

Die Einsparungen entstehen durch **weniger manuelle Erfassung, schnellere Freigaben, weniger Mahngebühren, tatsächlich gezogenes Skonto und weniger Fehler**. Unser [Leitfaden zur ROI-Berechnung von KI-Automatisierung](/blog/roi-ki-automatisierung-berechnen) zeigt, wie Sie das vorab beziffern.

## Häufige Fehler

- **XML wie ein PDF behandeln**: ausdrucken oder von Hand lesen.
- **Nur die PDF-Ansicht archivieren** statt des XML-Originals.
- **Keine Prüfung gegen Lieferantenstammdaten**, was Rechnungsbetrug Tür und Tor öffnet.
- **Bis Dezember 2026 warten**, um ausgehende E-Rechnungen mit Kunden zu testen.
- **Einmal-Skripte bauen** statt eines wartbaren Workflows mit Protokollierung.

## FAQ

**Muss ich schon E-Rechnungen versenden?**
Noch nicht, es sei denn, Sie rechnen mit öffentlichen Auftraggebern ab. Die Ausstellungspflicht gilt ab 1. Januar 2027 für Unternehmen mit über 800.000 € Vorjahresumsatz und ab 1. Januar 2028 für alle.

**Ist die PDF-Rechnung per E-Mail noch erlaubt?**
In der Übergangszeit ja, mit Zustimmung des Empfängers, bis die Ausstellungspflicht für Sie gilt. Der Empfang von E-Rechnungen ist schon jetzt für alle Pflicht.

**XRechnung oder ZUGFeRD?**
Beide sind zulässig. ZUGFeRD ist für Kunden oft einfacher, weil ein lesbares PDF enthalten ist. Öffentliche Auftraggeber verlangen meist XRechnung.

**Brauche ich KI für E-Rechnungen?**
Für XML-Rechnungen nicht, die lassen sich direkt auslesen. KI-Extraktion hilft bei den PDFs und Papierrechnungen, die in der Übergangszeit weiter eintreffen, und bei Freitextfeldern.

**Welche Tools eignen sich zur Automatisierung?**
n8n, Make oder Zapier für den Workflow, angebunden an DATEV, lexoffice, sevDesk oder Ihr ERP. Die Plattformen vergleichen wir in [n8n vs. Make vs. Zapier](/blog/n8n-vs-make-vs-zapier-vergleich-2026).

Wir bauen automatisierte Rechnungsprozesse für deutsche Unternehmen, vom Rechnungspostfach bis zu Buchung und Archiv. Mehr zu unserer [Workflow-Automatisierung](/leistungen/workflow-automatisierung), oder [sagen Sie uns, wie viele Rechnungen Sie pro Monat bearbeiten](/kontakt).
