---
id: core-web-vitals-inp-2026
slug: core-web-vitals-inp-optimieren
slug_en: core-web-vitals-inp-optimization
slug_de: core-web-vitals-inp-optimieren
title: "INP erklärt: So verbessern Sie Interaction to Next Paint und bestehen die Core Web Vitals 2026"
excerpt: "Interaction to Next Paint ist der Core Web Vital, an dem viele Websites scheitern, ohne es zu wissen. Was INP misst, warum Tag Manager, Chat-Widgets und schweres JavaScript ihn verschlechtern, und ein praktischer Plan, um unter 200 ms zu kommen."
seoTitle: "INP optimieren: Interaction to Next Paint verbessern"
seoDescription: "Was Interaction to Next Paint misst, die Grenzwerte, wie Sie langsame Interaktionen finden und bewährte Lösungen für lange Tasks und Drittanbieter-Skripte."
publishedAt: "2026-07-15T09:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-inp-cover.webp
coverAlt: "Raster farbiger Blöcke als Sinnbild für Interaktionen, die INP misst"
readingTime: 12
tags:
  - Core Web Vitals
  - INP
  - Ladezeit
  - Technisches SEO
  - JavaScript
  - Page Experience
---

Sie klicken auf „In den Warenkorb", und eine halbe Sekunde passiert nichts. Sie tippen auf das Menü, und es öffnet sich mit spürbarer Pause. Sie schreiben ins Suchfeld, und die Buchstaben hinken den Fingern hinterher. Nutzer nennen das nicht „schlechter INP-Wert", aber sie spüren es, und sie gehen.

**Interaction to Next Paint (INP)** ist der Core Web Vital, der genau das misst: **wie schnell eine Seite sichtbar reagiert, nachdem jemand mit ihr interagiert**. Seit INP im **März 2024** den First Input Delay (FID) als Core Web Vital abgelöst hat, fallen viele Websites durch, die vorher bestanden, weil INP **jede** Interaktion eines Besuchs misst, nicht nur die erste.

![Grenzwerte der Core Web Vitals für LCP, INP und CLS](/blog/blog-inp-thresholds-de.webp)

## Was INP misst

INP betrachtet Klicks, Taps und Tastendrücke während eines Seitenbesuchs und meldet einen Wert nahe der **langsamsten Interaktion** (bei Seiten mit vielen Interaktionen ein hohes Perzentil, damit ein einzelner Ausreißer nicht dominiert). Gemessen wird jeweils von der Eingabe bis zu dem Moment, in dem der Browser **das nächste Bild mit einer Reaktion zeichnet**.

Die Grenzwerte, bewertet am **75. Perzentil** echter Besuche:

| Bewertung | INP |
| --- | --- |
| Gut | **200 ms oder weniger** |
| Verbesserungswürdig | 200 bis 500 ms |
| Schlecht | **über 500 ms** |

Zusammen mit **LCP** (Laden, gut bei 2,5 s oder weniger) und **CLS** (visuelle Stabilität, gut bei 0,1 oder weniger) bildet INP die Core Web Vitals, die in Googles Page-Experience-Signale einfließen.

## Warum INP für Unternehmen zählt

- **Conversion**: Langsame Interaktionen bei Produktfiltern, Warenkorb-Buttons und Checkout-Schritten kosten Umsatz.
- **SEO**: Core Web Vitals gehören zu Googles Bewertung der Nutzererfahrung. Sie sind nicht der stärkste Rankingfaktor, können bei vergleichbaren Seiten aber den Ausschlag geben.
- **Vertrauen**: Träge Seiten wirken kaputt, besonders auf Android-Geräten der Mittelklasse, die einen großen Teil echter Nutzer ausmachen.

## Anatomie einer langsamen Interaktion

![Anatomie einer Interaktion: Eingabeverzögerung, Verarbeitung, Darstellung](/blog/blog-inp-anatomy-de.webp)

Jede Interaktion hat drei Teile:

1. **Eingabeverzögerung**: Der Hauptthread des Browsers ist beschäftigt, wenn getippt wird, und der Event-Handler kann nicht starten. Typische Ursachen: lange JavaScript-Tasks, Drittanbieter-Skripte, Hydration.
2. **Verarbeitungszeit**: Ihre Event-Handler laufen. Typische Ursachen: aufwendige Logik beim Klick, synchrone Zustandsänderungen, die große Seitenteile neu rendern, Analytics-Aufrufe im Handler.
3. **Darstellungsverzögerung**: Der Browser berechnet Styles und Layout neu und zeichnet. Typische Ursachen: riesige DOM-Bäume, teures CSS, Layout-Thrashing.

INP verbessern heißt herausfinden, welcher der drei Teile bei Ihren langsamsten Interaktionen dominiert.

## Schritt 1: Langsame Interaktionen mit Felddaten finden

Labor-Tools wie Lighthouse können INP kaum messen, weil sie nicht wie echte Nutzer mit der Seite interagieren. Nutzen Sie **Felddaten**:

- **Google Search Console** → Bericht „Core Web Vitals" zeigt, welche URL-Gruppen auf Mobil und Desktop durchfallen.
- **PageSpeed Insights** zeigt CrUX-Felddaten für Ihre URL oder Domain.
- **Real User Monitoring** mit der JavaScript-Bibliothek `web-vitals` (Attribution-Build) verrät, **welches Element** angeklickt wurde und welcher Teil der Interaktion langsam war. Senden Sie das an Ihre Webanalyse.

Dann lokal nachstellen: Chrome DevTools → Performance, CPU-Drosselung aktivieren (4x oder 6x), die langsame Interaktion aufzeichnen und nach **langen Tasks** suchen (über 50 ms, rot markiert).

## Schritt 2: Die häufigsten Ursachen beheben

### Drittanbieter-Skripte

Tag Manager, Chat-Widgets, A/B-Testing-Tools, Heatmaps, Consent-Banner und Werbeskripte sind die **Ursache Nummer eins** für schlechten INP auf Marketing-Websites und in Shops. Maßnahmen:

- **Jedes Skript prüfen**: Wem gehört es, wird es noch genutzt, was kostet es?
- **Unkritische Skripte erst nach Interaktion oder im Leerlauf laden**, nicht beim Seitenaufruf.
- Wo möglich **schlanke Alternativen** und serverseitiges Tracking bevorzugen.
- Sicherstellen, dass das Consent-Banner selbst kein schweres Framework ist.

### Lange JavaScript-Tasks

- **Lange Tasks aufteilen**, damit der Browser zwischendurch reagieren kann: bei aufwendigen Schleifen an den Hauptthread zurückgeben (etwa mit `scheduler.yield()`, wo unterstützt, oder `setTimeout`).
- **Beim Klick weniger tun**: Erst sichtbares Feedback zeigen (Spinner, gedrückter Zustand), dann die schwere Arbeit erledigen.
- **Aufwendige Berechnungen in einen Web Worker verlagern.**
- **Eingaben entprellen**, etwa bei der Suche während des Tippens.

### Rendering im Framework

- In React nicht die ganze Seite für eine kleine Änderung neu rendern: Zustand lokal halten, teure Komponenten memoisieren und Transitions (`startTransition`) für nicht dringende Updates nutzen.
- **Hydration-Kosten senken**, indem weniger JavaScript an den Client geht: Server Components, partielle Hydration oder Islands, je nach Framework.

### Großes DOM und teures Layout

- DOM schlank halten: keine Tausenden versteckten Knoten rendern (Mega-Menüs, lange Listen). Lange Listen **virtualisieren**.
- Layout-Eigenschaften nicht direkt nach Style-Änderungen in Schleifen lesen (Layout-Thrashing).
- CSS `content-visibility` für Bereiche außerhalb des Sichtfelds nutzen, wo sinnvoll.

## Schritt 3: Prüfen und Rückschritte verhindern

- Felddaten in der Search Console beruhen auf einem **gleitenden 28-Tage-Fenster**, Verbesserungen erscheinen also verzögert. Eigene RUM-Daten zeigen Änderungen nach wenigen Tagen.
- **Performance-Budgets** für die JavaScript-Größe in die Build-Pipeline aufnehmen.
- Jedes neue Drittanbieter-Tool vor dem Livegang prüfen.

## Hinweise je Plattform

- **WordPress**: Page Builder, viele Plugins und schwere Themes verursachen oft schlechten INP. Ungenutzte Plugins entfernen, Skripte verzögern und schlanke Themes wählen. Wann ein anderer Stack sinnvoll ist, zeigt unser [Vergleich Next.js vs. WordPress](/blog/nextjs-vs-wordpress-unternehmenswebsite).
- **Shopify**: Apps fügen Skripte in den Storefront ein. Apps prüfen und Reste deinstallierter Apps aus dem Theme-Code entfernen.
- **Next.js- und React-Apps**: auf die Größe der Client-Komponenten, Hydration und große clientseitige Zustandsänderungen achten.

## FAQ

**Was ist ein guter INP-Wert?**
200 Millisekunden oder weniger am 75. Perzentil echter Seitenbesuche. Über 500 ms gilt als schlecht.

**Warum zeigt Lighthouse gute Werte, die Search Console aber schlechten INP?**
Lighthouse ist ein Labortest ohne echte Interaktionen auf einem schnellen Rechner. INP stammt von echten Nutzern auf echten Geräten, oft Mittelklasse-Smartphones im Mobilfunknetz.

**Beeinflusst INP das Ranking?**
Core Web Vitals gehören zu Googles Page-Experience-Signalen. Relevanz und Inhaltsqualität wiegen schwerer, aber Geschwindigkeit kann bei ähnlichen Seiten den Unterschied machen und beeinflusst die Conversion deutlich.

**Wann zeigt die Search Console Verbesserungen?**
Der Bericht nutzt ein 28-Tage-Fenster mit Felddaten. Rechnen Sie mit einigen Wochen nach dem Livegang der Korrekturen.

**Ist INP nur ein Mobilproblem?**
Mobil ist er wegen langsamerer Prozessoren meist schlechter, aber auch Desktop-Seiten mit vielen Skripten können durchfallen.

Wir prüfen und verbessern Core Web Vitals auf WordPress-, Shopify- und Next.js-Websites und bauen neue Websites, die von Anfang an bestehen. Mehr zu unserer [Webentwicklung](/leistungen/webentwicklung), oder [schicken Sie uns Ihre URL für einen Performance-Check](/kontakt).
