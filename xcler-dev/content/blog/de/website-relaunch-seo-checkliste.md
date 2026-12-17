---
id: website-relaunch-seo-2026
slug: website-relaunch-seo-checkliste
slug_en: website-relaunch-seo-checklist
slug_de: website-relaunch-seo-checkliste
title: "Website-Relaunch ohne Rankingverlust: Die SEO-Checkliste, die wir in jedem Projekt nutzen"
excerpt: "Eine neue Website soll mehr Besucher bringen, nicht weniger. Trotzdem verlieren viele Relaunches über Nacht einen großen Teil ihrer organischen Sichtbarkeit. Die vier Phasen eines SEO-sicheren Relaunchs, der Weiterleitungsplan, die Prüfungen am Launch-Tag und die Fehler hinter den meisten Rankingverlusten."
seoTitle: "SEO-Checkliste für den Website-Relaunch 2026"
seoDescription: "So gelingt der Website-Relaunch ohne Google-Rankingverlust: Crawl und Bestandsaufnahme, Weiterleitungsplan, Inhaltsmigration, Prüfungen am Launch-Tag und Monitoring."
publishedAt: "2026-10-21T09:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-relaunch-seo-cover.webp
coverAlt: "301-Weiterleitung von einer alten auf eine neue URL mit erhaltenem Ranking"
readingTime: 12
tags:
  - Website-Relaunch
  - SEO-Migration
  - 301-Weiterleitungen
  - Technisches SEO
  - Google Search Console
  - Webentwicklung
---

Das neue Design ist schön, das CMS modern, die Seiten laden schnell. Zwei Wochen nach dem Launch ist der organische Traffic deutlich eingebrochen, und das Telefon bleibt still. Das passiert viel häufiger, als Agenturen zugeben, und lässt sich fast immer vermeiden.

**Rankings gehören zu URLs und ihren Inhalten, nicht zu Ihrer Marke.** Ändern sich URLs ohne Weiterleitung, verschwinden Inhalte oder brechen technische Signale, muss Google Ihre Website neu entdecken und bewerten. Diese Checkliste ist der Ablauf, den wir bei jedem Relaunch nutzen, ob beim Wechsel von WordPress zu Next.js, beim Zusammenlegen von Domains oder beim Neubau eines Shops.

![SEO-sicherer Relaunch in vier Phasen: vorher, umsetzen, Livegang, danach](/blog/blog-relaunch-seo-phases-de.webp)

## Phase 1: Bevor Sie bauen

### Alte Website crawlen und Ausgangslage sichern

- **Die gesamte Website crawlen** (Screaming Frog, Sitebulb oder ähnlich) und jede URL mit Statuscode, Title, Meta-Description, H1, Canonical und Wortanzahl exportieren.
- **Search-Console-Daten exportieren** für die letzten 12 bis 16 Monate: Seiten, Suchanfragen, Klicks, Impressionen. Die Search Console speichert 16 Monate. Exportieren Sie jetzt, denn in manchen Szenarien kommen Sie später nicht mehr an die Daten der alten Domain.
- **Webanalyse exportieren**: Top-Einstiegsseiten nach organischen Sitzungen und Conversions.
- **Seiten mit Backlinks erfassen**, aus einem Backlink-Tool oder dem Linkbericht der Search Console.

### Entscheiden, was zählt

Markieren Sie jede URL:

- **Behalten**: gleicher Inhalt, idealerweise gleiche URL.
- **Zusammenführen**: mehrere schwache Seiten zu einer starken Seite (alle auf die neue weiterleiten).
- **Entfernen**: kein Traffic, keine Links, kein geschäftlicher Wert (410 zurückgeben oder auf die thematisch nächste Seite weiterleiten).

Entfernen oder kürzen Sie nie ohne bewusste Entscheidung Seiten, die Traffic oder Links bringen.

## Phase 2: Während der Umsetzung

### URLs wo möglich behalten

Die sicherste Weiterleitung ist die, die Sie nicht brauchen. Erlaubt es die neue Plattform, **behalten Sie die URL-Pfade identisch**. Wenn nicht, erstellen Sie einen **Weiterleitungsplan**: eine Zeile pro alter URL, eine Ziel-URL, keine Ketten.

### Inhalte migrieren, nicht nur das Design

- **Titles, Meta-Descriptions, H1 und Fließtext** wichtiger Seiten übernehmen. Verbessern ist gut, den rankenden Text löschen nicht.
- **Strukturierte Daten** erhalten (Organization, Product, Article, FAQ, Breadcrumb).
- **Interne Verlinkung** stark halten: Navigation, Breadcrumbs, verwandte Inhalte.
- Bei mehrsprachigen Websites **hreflang** zwischen den Sprachversionen korrekt umsetzen.

### Technische Grundlagen

- **Staging muss auf noindex stehen und passwortgeschützt sein**, damit es nie indexiert wird.
- **Inhalte serverseitig oder statisch rendern.** Inhalte, die erst nach clientseitigem JavaScript erscheinen, sind ein Risiko.
- **Performance**: Core Web Vitals auf Staging mit realistischen Inhalten und Skripten testen.
- **XML-Sitemap** automatisch aus echten, indexierbaren URLs erzeugen.

## Phase 3: Der Launch-Tag

Arbeiten Sie diese Liste der Reihe nach ab:

1. **Weiterleitungsplan ausrollen** und testen: Liste der alten URLs crawlen und sicherstellen, dass jede mit **301** auf das richtige Ziel mit Status **200** führt, ohne Ketten.
2. **noindex** und Passwortschutz in der Produktion **entfernen**. Das ist der häufigste Fehler beim Launch überhaupt.
3. **robots.txt** prüfen: keine wichtigen Pfade oder Ressourcen blockiert.
4. **Canonical-Tags** prüfen: Sie zeigen auf die Produktionsdomain, nicht auf Staging.
5. **Neue Sitemap einreichen**, in der Google Search Console und den Bing Webmaster Tools. Bei Domainwechsel das Tool **Adressänderung** der Search Console nutzen.
6. **Tracking** prüfen: Webanalyse und Conversion-Tracking feuern korrekt mit Einwilligung.
7. **Wichtige Seiten** stichprobenartig mit der URL-Prüfung testen und für die wichtigsten die Indexierung beantragen.

## Phase 4: Nach dem Launch

- **Täglich in den ersten zwei Wochen**: 404-Berichte in der Search Console und Server-Logs prüfen, fehlende Weiterleitungen ergänzen.
- **Wöchentlich über zwei bis drei Monate**: Rankings, Klicks und Impressionen der wichtigsten Seiten und Suchanfragen mit der Ausgangslage vergleichen.
- **Mit Schwankungen rechnen** in den ersten Wochen. Ein sauber umgesetzter Relaunch stabilisiert sich meist schnell. Ein anhaltender Einbruch bei bestimmten Seiten deutet auf ein konkretes Problem, das Sie in den Daten finden.
- **Weiterleitungen dauerhaft bestehen lassen**, mindestens aber deutlich länger als ein Jahr. Alte Links auf anderen Websites schicken weiter Besucher und Signale.

![Die häufigsten Relaunch-Fehler](/blog/blog-relaunch-seo-mistakes-de.webp)

## Die Fehler hinter den meisten Rankingverlusten

| Fehler | Folge | Vorbeugung |
| --- | --- | --- |
| Fehlende oder falsche Weiterleitungen | Alte URLs liefern 404, Linkwert geht verloren | Vollständiger Weiterleitungsplan, getesteter Crawl |
| noindex in der Produktion | Seiten fallen aus dem Index | Launch-Checkliste, Überwachung |
| Inhalte fürs Design gekürzt | Rankings für detaillierte Suchanfragen verschwinden | Inhaltsinventur, rankende Texte behalten |
| Weiterleitungsketten | Langsameres Crawling, verwässerte Signale | Alte URLs direkt auf das finale Ziel leiten |
| Rendering nur im Client | Crawler sehen dünne oder leere Seiten | Serverseitiges oder statisches Rendering |
| Geänderte interne Links und Navigation | Wichtige Seiten verlieren interne Stärke | Informationsarchitektur mit SEO-Daten planen |
| Fehlerhaftes hreflang | Falsche Sprachversion rankt | hreflang-Paare validieren |

## Die Plattform für den Relaunch wählen

Ein Relaunch ist der richtige Moment, die Plattform zu hinterfragen. Inhaltsreiche Websites mit Redaktionsteam bleiben oft bei WordPress, Websites, bei denen Geschwindigkeit, Sicherheit und individuelle Funktionen zählen, wechseln oft zu einem modernen Stack wie Next.js. Beides vergleichen wir in [Next.js vs. WordPress für Unternehmenswebsites](/blog/nextjs-vs-wordpress-unternehmenswebsite), bei der Budgetplanung hilft [Was kostet eine Website 2026?](/blog/was-kostet-eine-website-2026).

## FAQ

**Verlieren wir nach einem Relaunch Rankings?**
Nicht zwangsläufig. Mit vollständigen Weiterleitungen, erhaltenen Inhalten und sauberen technischen Signalen stabilisieren sich die meisten gut umgesetzten Relaunches innerhalb weniger Wochen und verbessern sich danach oft.

**Wie lange müssen Weiterleitungen bestehen bleiben?**
Am besten dauerhaft. Mindestens deutlich länger als ein Jahr, bei URLs mit externen Backlinks noch länger.

**Sollten wir überhaupt URLs ändern?**
Nur bei echtem Nutzen, etwa einer saubereren Struktur oder einer Plattform, die es erzwingt. Jede geänderte URL birgt ein gewisses Risiko.

**Und wenn wir die Domain wechseln?**
Möglich, mit derselben Sorgfalt plus dem Tool „Adressänderung" der Search Console. Rechnen Sie mit einer längeren Einschwingphase als beim Relaunch auf derselben Domain.

**Können wir SEO beim Relaunch verbessern?**
Ja. Ein Relaunch ist ein guter Moment, technische Probleme zu beheben, dünne Seiten zusammenzuführen und Inhalte zu verbessern. Nur bewusst und datenbasiert, nicht nebenbei.

Wir planen und bauen Relaunches inklusive SEO-Migration: Crawl, Weiterleitungsplan, Inhaltsmigration und Monitoring nach dem Launch. Mehr zu unserer [Webentwicklung](/leistungen/webentwicklung), oder [erzählen Sie uns von Ihrem Relaunch](/kontakt).
