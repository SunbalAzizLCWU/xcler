---
id: accessibility-act-bfsg-2026
slug: barrierefreiheitsstaerkungsgesetz-website-onlineshop
slug_en: accessibility-act-websites-online-shops
slug_de: barrierefreiheitsstaerkungsgesetz-website-onlineshop
title: "Barrierefreiheitsstärkungsgesetz (BFSG): Was Websites und Onlineshops jetzt tun müssen"
excerpt: "Seit dem 28. Juni 2025 müssen viele verbraucherorientierte Websites, Shops und Apps barrierefrei sein. Wer unter das BFSG fällt, wer ausgenommen ist, was WCAG 2.1 AA praktisch bedeutet und ein Schritt-für-Schritt-Plan zur Umsetzung."
seoTitle: "BFSG 2026: Leitfaden für Websites und Onlineshops"
seoDescription: "Wer das Barrierefreiheitsstärkungsgesetz (BFSG) erfüllen muss, wer ausgenommen ist, was WCAG 2.1 AA verlangt, die Risiken und ein Plan zur Umsetzung."
publishedAt: "2026-02-11T09:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-accessibility-act-cover.webp
coverAlt: "Schild mit Häkchen und der Aufschrift WCAG 2.1 AA als Sinnbild für Barrierefreiheit"
readingTime: 12
tags:
  - Barrierefreiheit
  - BFSG
  - European Accessibility Act
  - WCAG
  - Onlineshop
  - Webentwicklung
---

Rund jeder zehnte Mensch in der EU lebt mit einer anerkannten Behinderung, und viele mehr haben vorübergehende oder altersbedingte Einschränkungen: schlechte Augen, ein gebrochener Arm, ein lauter Zug, ein kleines Display in der Sonne. Lange war digitale Barrierefreiheit für die meisten Privatunternehmen ein „Nice to have". Das hat sich am **28. Juni 2025** geändert. Seitdem gilt der **European Accessibility Act (EAA)**, in Deutschland umgesetzt durch das **Barrierefreiheitsstärkungsgesetz (BFSG)**.

Viele Onlineshops und Buchungsseiten erfüllen die Anforderungen noch nicht. Dieser Leitfaden erklärt verständlich, **wer betroffen ist, was verlangt wird und wie Sie es umsetzen**, ohne alles neu zu bauen.

![BFSG-Geltungsbereich: wer betroffen ist, wer meist ausgenommen ist und was Sie brauchen](/blog/blog-accessibility-act-scope-de.webp)

## Wer betroffen ist

Das BFSG gilt für bestimmte **Produkte** (etwa Computer, Smartphones, Ticketautomaten und E-Reader) und bestimmte **Dienstleistungen für Verbraucher**. Für die meisten Leser ist die Kategorie **Dienstleistungen im elektronischen Geschäftsverkehr** entscheidend: jede Website oder App, über die Verbraucher **einen Vertrag abschließen** können. Dazu zählen:

- **Onlineshops** für Verbraucher.
- **Buchungs- und Terminsysteme**, über die Verbraucher verbindlich buchen oder bezahlen.
- **Ticketing und Personenbeförderung**, Websites wie Apps.
- **Bankdienstleistungen für Verbraucher**.
- **E-Books** und die Software zum Lesen.
- **Elektronische Kommunikationsdienste**.

Der entscheidende Test lautet: **B2C plus Vertragsschluss online**. Eine reine Unternehmenswebsite ohne Bestell- oder Buchungsfunktion fällt meist nicht darunter. Barrierefrei zu sein, ist trotzdem sinnvoll.

## Wer ausgenommen ist

- **Kleinstunternehmen, die Dienstleistungen erbringen**, sind ausgenommen: Unternehmen mit **weniger als 10 Beschäftigten und höchstens 2 Mio. € Jahresumsatz oder Jahresbilanzsumme**. Beide Bedingungen müssen erfüllt sein.
- **Reine B2B-Angebote**, bei denen nur Unternehmen kaufen können, fallen grundsätzlich nicht darunter.
- Bestimmte Inhalte sind ausgenommen, etwa vor dem Stichtag veröffentlichte aufgezeichnete Medien, seitdem nicht aktualisierte Archivinhalte und Inhalte Dritter, die Sie nicht kontrollieren.

Für einige Dienstleistungen und Produkte, die schon vor Juni 2025 im Einsatz waren, gibt es Übergangsregeln. Weil die Details zählen, holen Sie im Grenzfall rechtlichen Rat ein.

## Was „barrierefrei" praktisch bedeutet

Das Gesetz legt funktionale Anforderungen fest. Praktischer Maßstab ist die harmonisierte Norm **EN 301 549**, die für Websites auf die **WCAG 2.1 in Stufe AA** verweist. Die WCAG beruhen auf vier Prinzipien:

![WCAG in der Praxis: wahrnehmbar, bedienbar, verständlich, robust](/blog/blog-accessibility-act-checklist-de.webp)

| Prinzip | Typische Anforderungen | Typische Fehler |
| --- | --- | --- |
| **Wahrnehmbar** | Textalternativen, Untertitel, ausreichender Kontrast | Produktbilder ohne Alt-Text, hellgraue Schrift |
| **Bedienbar** | Vollständige Tastaturbedienung, sichtbarer Fokus, genug Zeit | Menüs, die nur per Hover öffnen, Cookie-Banner als Fokusfalle |
| **Verständlich** | Klare Beschriftungen, hilfreiche Fehlermeldungen, vorhersehbare Navigation | Formulare nur mit Platzhaltern, Fehler nur in Rot markiert |
| **Robust** | Valider, semantischer Code, den Hilfstechnologien lesen können | Klickbare Divs statt Buttons, fehlerhaftes ARIA |

**Der Checkout ist der kritischste Teil**: Kann eine Person mit Screenreader keine Größe wählen, keine Adresse eingeben oder den Bezahlschritt nicht abschließen, ist der Dienst nicht barrierefrei, egal wie gut der Rest ist.

## Pflichten über die Website hinaus

- **Erklärung zur Barrierefreiheit**: Beschreiben Sie, wie Ihr Dienst die Anforderungen erfüllt, meist auf einer eigenen Seite im Footer verlinkt.
- **Informationen über die Dienstleistung** in barrierefreier Form, oft kombiniert mit den AGB oder der Erklärung.
- **Kontakt für Rückmeldungen**, damit Nutzer Barrieren melden können.
- **Barrierefreie Dokumente**, die Teil des Dienstes sind, etwa Bestellbestätigungen und Rechnungen per E-Mail.

## Risiken, wenn Sie es ignorieren

- **Marktüberwachung**: Die Bundesländer haben eine gemeinsame Marktüberwachungsstelle eingerichtet, die Dienste prüfen, Nachbesserungen anordnen und als letztes Mittel den Dienst untersagen kann.
- **Bußgelder** von bis zu **100.000 €** für bestimmte Verstöße.
- **Abmahnungen von Wettbewerbern** sind nach Wettbewerbsrecht möglich, wie Gerichte damit umgehen, entwickelt sich noch.
- **Umsatzverluste**: Ein nicht barrierefreier Checkout verliert Kunden, auch die wachsende Zahl älterer Käufer.

## Schritt für Schritt zur Umsetzung

1. **Prüfen, ob Sie betroffen sind**: B2C, Vertragsschluss online, Unternehmensgröße.
2. **Die kritischen Nutzerwege prüfen**: Startseite, Suche, Produktseite, Warenkorb, Checkout, Kundenkonto, Kontakt. Kombinieren Sie **automatische Scans** (die nur einen Teil der Probleme finden) mit **manuellen Tests** per Tastatur und Screenreader (NVDA, VoiceOver).
3. **Zuerst Theme und Komponenten reparieren**: Eine korrigierte Button-Komponente repariert Hunderte Seiten. Header, Navigation, Formulare, Modals und Cookie-Banner sind die üblichen Kandidaten.
4. **Inhalte korrigieren**: Alt-Texte, Linktexte, Überschriftenstruktur, Untertitel. Schulen Sie die Redaktion, damit neue Inhalte barrierefrei bleiben.
5. **Drittanbieter prüfen**: Zahlungs-Widgets, Chat-Widgets, Bewertungs-Apps, Cookie-Banner. Fragen Sie Anbieter nach ihrer Konformität.
6. **Erklärung zur Barrierefreiheit veröffentlichen**, mit Kontakt für Rückmeldungen.
7. **Regelmäßig erneut testen**, vor allem nach Theme-Updates oder neuen Apps.

**Ein Wort zu Overlay-Tools**: Plugins, die „Konformität mit einer Zeile Code" versprechen, beheben keine Probleme im Code und werden von Fachleuten und Betroffenen breit kritisiert. Nutzen Sie sie höchstens als Ergänzung, nie statt echter Korrekturen.

## Shopify, WordPress und Individualentwicklung

- **Shopify**: Mit einem barrierefreien Theme starten, dann Apps und Anpassungen prüfen. Viele Probleme kommen aus Apps und Theme-Änderungen, nicht aus dem Shopify-Checkout.
- **WordPress und WooCommerce**: Die Wahl von Theme und Plugins entscheidet das meiste. Page Builder erzeugen oft problematisches Markup.
- **Individualentwicklungen** mit Next.js oder ähnlichem geben volle Kontrolle: semantisches HTML, getestete Komponentenbibliotheken und automatische Barrierefreiheitstests in der Build-Pipeline.

Steht ohnehin ein Relaunch an, planen Sie Barrierefreiheit von Anfang an ein. Das kostet weit weniger als Nachrüsten. Die Plattformwahl behandeln wir in [Next.js vs. WordPress für Unternehmenswebsites](/blog/nextjs-vs-wordpress-unternehmenswebsite).

## FAQ

**Gilt das BFSG für meine Unternehmenswebsite?**
Wenn Verbraucher darüber kaufen, buchen oder einen Vertrag schließen können und Sie kein Kleinstunternehmen sind, sehr wahrscheinlich ja. Reine Infoseiten und reine B2B-Shops sind grundsätzlich nicht erfasst.

**Ist WCAG 2.1 AA Pflicht?**
Das Gesetz definiert Anforderungen. Die harmonisierte Norm EN 301 549 und damit WCAG 2.1 AA ist der praktische Weg, deren Erfüllung nachzuweisen.

**Macht uns ein Barrierefreiheits-Plugin konform?**
Kein Plugin repariert unzugänglichen Code, fehlende Beschriftungen oder kaputte Tastaturbedienung automatisch. Nötig sind echte Korrekturen in Theme und Inhalten.

**Wie lange dauert die Umsetzung?**
Bei einem typischen Shop dauert die Prüfung Tage und die Korrektur einige Wochen, je nach Theme und Zahl der Apps. Ein barrierefrei geplanter Neubau vermeidet den Großteil der Arbeit.

**Geht es nur um blinde Menschen?**
Nein. Barrierefreiheit hilft Menschen mit Seh-, Hör-, motorischen und kognitiven Einschränkungen, älteren Nutzern und allen in schwierigen Situationen, und sie verbessert meist auch SEO und Conversion.

Wir prüfen und korrigieren Websites und Shops auf Barrierefreiheit und bauen neue Websites von Anfang an barrierefrei. Mehr zu unserer [Webentwicklung](/leistungen/webentwicklung), oder [fordern Sie einen Barrierefreiheits-Check an](/kontakt).
