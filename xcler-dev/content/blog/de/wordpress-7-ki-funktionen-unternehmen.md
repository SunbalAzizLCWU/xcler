---
id: wordpress-7-ai-2026
slug: wordpress-7-ki-funktionen-unternehmen
slug_en: wordpress-7-ai-features-business
slug_de: wordpress-7-ki-funktionen-unternehmen
title: "WordPress 7 und KI: Was AI Client, Abilities API und MCP Adapter für Ihre Unternehmenswebsite bedeuten"
excerpt: "WordPress 7.0 bringt KI in den Core: einen anbieterunabhängigen AI Client, Connectors für API-Schlüssel, eine Abilities API und einen MCP Adapter, über den KI-Agenten mit Ihrer Website arbeiten. Was neu ist, was Sie aktivieren sollten und worauf Sie achten müssen."
seoTitle: "WordPress 7 KI-Funktionen: Was Unternehmen wissen müssen"
seoDescription: "WordPress 7.0 bringt AI Client, Connectors, Abilities API und MCP Adapter. Was sie leisten, welche Risiken es gibt, wie Sie KI abschalten und ein Update-Plan."
publishedAt: "2026-12-12T08:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-wordpress-7-ai-cover.webp
coverAlt: "Gestapelte Ebenen als Sinnbild für den WordPress-7-Core mit AI Client, Abilities API und MCP Adapter"
readingTime: 12
tags:
  - WordPress 7
  - WordPress KI
  - Abilities API
  - MCP
  - Webentwicklung
  - CMS
---

WordPress betreibt einen großen Teil aller Websites. Ändert sich der Core, ändern sich Millionen Unternehmensseiten mit. **WordPress 7.0 „Armstrong", erschienen am 20. Mai 2026**, ist das erste Release, das **KI-Infrastruktur direkt in den Core** einbaut. Es liefert weder einen Chatbot noch schreibt es Ihre Seiten von selbst. Es tut etwas Wichtigeres: Es gibt jedem Plugin und Theme **einen einheitlichen Weg, mit KI-Modellen zu sprechen**, und KI-Agenten **einen einheitlichen Weg, mit Ihrer Website zu arbeiten**.

Wenn Sie eine WordPress-Website besitzen oder betreuen, lesen Sie hier, was das praktisch bedeutet und was Sie vor dem nächsten Update entscheiden sollten.

![KI-Bausteine in WordPress 7: AI Client, Connectors, Abilities API und MCP Adapter](/blog/blog-wordpress-7-ai-apis-de.webp)

## Die vier neuen Bausteine

### 1. AI Client

Eine **anbieterunabhängige PHP-API** für den Aufruf von KI-Modellen. Ein Plugin fragt den Core nach „einer Textvervollständigung" oder „einer Bildbeschreibung", und der Core leitet die Anfrage an den Anbieter weiter, den der Betreiber eingerichtet hat. Vor 7.0 brachte jedes KI-Plugin sein eigenes SDK, seine eigene Einstellungsseite und seine eigene Schlüsselverwaltung mit. Jetzt können sie sich eine teilen.

### 2. Connectors

Ein zentraler Ort im Backend, um **Zugangsdaten für KI-Anbieter** und andere externe Dienste zu speichern und zu verwalten. Ein Schlüssel, einmal eingerichtet, nutzbar für jedes Plugin, das darf. Für Agenturen mit vielen Kundenseiten beseitigt allein das viel Chaos.

### 3. Abilities API

Ein Verzeichnis, in dem Core und Plugins **festhalten, was die Website kann**: „Entwurf anlegen", „Produkte auflisten", „Bestellstatus ändern", jeweils mit Namen, Eingabe- und Ausgabeschema und der nötigen Berechtigung. Abilities sind die Brücke zwischen WordPress und allem Automatisierten, ob Workflow-Tool oder KI-Agent.

### 4. MCP Adapter

Der **MCP Adapter** stellt registrierte Abilities über das **Model Context Protocol** bereit, den Standard, über den KI-Assistenten und Agenten an Software andocken (erklärt in unserem [MCP-Leitfaden](/blog/mcp-model-context-protocol-unternehmen)). Praktisch kann ein berechtigter KI-Assistent dann Beiträge entwerfen, Inhalte nachschlagen oder Aufgaben auf der Website ausführen, im Rahmen der Rechte des Nutzers, für den er handelt.

### Was es nicht geschafft hat

Die lange für diese Phase des Block-Editors geplante Echtzeit-Zusammenarbeit **wurde aus 7.0 gestrichen**. Hat Ihnen ein Plugin oder eine Agentur das als Teil des Updates versprochen, fragen Sie nach.

### KI abschalten

Betreiber und Hoster können die KI-Funktionen des Core mit der Konstante **`WP_AI_SUPPORT`** deaktivieren. Das ist nützlich für regulierte Umgebungen oder Websites, auf denen schlicht keine KI-Aufrufe stattfinden sollen.

## Was das für Unternehmenswebsites bedeutet

| Situation | Was WordPress 7 ändert | Unsere Empfehlung |
| --- | --- | --- |
| Sie nutzen ein oder zwei KI-Plugins (SEO, Alt-Texte, Übersetzung) | Sie können einen Anbieter und Schlüssel teilen | Schlüssel in die Connectors verschieben, Dubletten entfernen |
| KI soll die Redaktion unterstützen | Entwürfe, Zusammenfassungen und Alt-Texte laufen über ein Modell | Mit Entwürfen starten, die immer ein Mensch prüft |
| KI-Agenten sollen Aufgaben auf der Website erledigen | Abilities plus MCP Adapter machen das zum Standard | Zuerst lesende Abilities erlauben, schreibende einzeln ergänzen |
| Sie haben strenge Datenvorgaben | Die Anbieterwahl ist zentral | EU-gehosteten oder vertraglich abgesicherten Anbieter wählen oder abschalten |
| Sie betreiben WooCommerce | Shop-Abilities können für Agenten freigegeben werden | Erstattungen, Preisänderungen und Löschungen nie ohne Freigabe |

## Risiken, die Sie steuern sollten

- **Plugin-Qualität.** Die neuen APIs machen KI-Plugins leichter, es werden also viele kommen. Prüfen Sie sie wie jedes Plugin: Pflege, Bewertungen, Sicherheitshistorie.
- **Berechtigungen.** Eine per MCP freigegebene Ability läuft mit den Rechten des handelnden Nutzers. Ist dieser Administrator, ist es der Agent auch. Nutzen Sie eigene, eingeschränkte Benutzer für Agenten.
- **Kosten.** KI-Aufrufe kosten pro Nutzung. Ein Plugin, das beim Speichern Beschreibungen für 5.000 Produkte erzeugt, kann eine überraschende Rechnung verursachen. Setzen Sie Limits beim Anbieter.
- **Datenschutz.** An einen KI-Anbieter gesendete Inhalte können personenbezogene Daten enthalten (Kommentare, Bestellungen, Formulareinträge). Prüfen Sie Auftragsverarbeitungsvertrag und Region des Anbieters. Dieselben Grundsätze beschreibt unser [Beitrag zum DSGVO-konformen KI-Chatbot](/blog/dsgvo-konformer-ki-chatbot).
- **Prompt Injection.** Liest ein Agent Kommentare oder Formulareinträge und darf zugleich veröffentlichen, könnte ein präparierter Kommentar ihn steuern. Veröffentlichen bleibt hinter menschlicher Freigabe.

![Entscheidungshilfe: WordPress-7-KI nutzen, abschalten oder auf Headless bzw. Eigenentwicklung setzen](/blog/blog-wordpress-7-ai-decision-de.webp)

## Ein sicherer Update-Plan für 7.0

1. **Sichern und Staging.** Website auf Staging klonen, Core, Theme und Plugins zuerst dort aktualisieren.
2. **Plugin-Kompatibilität prüfen**, vor allem Page Builder, WooCommerce-Erweiterungen und alles, was bereits eigene KI mitbringt.
3. **KI-Richtlinie festlegen**: welcher Anbieter, welche Anwendungsfälle, wer gibt frei. Lautet die Antwort „vorerst keine", deaktivieren Sie die Funktionen per `WP_AI_SUPPORT`.
4. **Schlüssel in den Connectors bündeln** und alte, in Plugin-Einstellungen gespeicherte Schlüssel löschen.
5. **Registrierte Abilities prüfen** und die abschalten, die nicht freigegeben sein müssen.
6. **Wenn Sie den MCP Adapter aktivieren**, einen eigenen Benutzer mit minimaler Rolle anlegen, Anwendungspasswörter oder OAuth nutzen und Aktivitäten protokollieren.
7. **Performance und Core Web Vitals testen.** KI-Funktionen dürfen das Rendern für Besucher nie blockieren.
8. **Produktion aktualisieren**, in einem ruhigen Zeitfenster und mit Backup in der Hinterhand.

## WordPress 7 oder ein anderer Stack?

WordPress 7 stärkt WordPress für inhaltsreiche Websites mit Redaktionsteams, weil KI-gestütztes Arbeiten jetzt eine einheitliche Grundlage hat. Wo **Geschwindigkeit, Sicherheit und individuelle Funktionen** wichtiger sind als Plugin-Vielfalt, kann ein Headless-Setup oder eine eigene Next.js-Lösung weiterhin besser passen. Beide vergleichen wir in [Next.js vs. WordPress für Unternehmenswebsites](/blog/nextjs-vs-wordpress-unternehmenswebsite).

## FAQ

**Enthält WordPress 7 einen eingebauten KI-Chatbot?**
Nein. Der Core liefert Infrastruktur (AI Client, Connectors, Abilities, MCP Adapter). Chatbots und Schreibassistenten kommen aus Plugins oder Eigenentwicklungen, die darauf aufbauen.

**Muss ich für KI bezahlen, um WordPress 7 zu nutzen?**
Nein. Die KI-Funktionen laufen nur, wenn Sie einen Anbieter einrichten. Ohne funktioniert WordPress wie bisher, und mit `WP_AI_SUPPORT` lässt sich die KI-Unterstützung ganz abschalten.

**Können KI-Agenten meine Website ohne meine Zustimmung bearbeiten?**
Nur, wenn Sie den MCP Adapter installieren und aktivieren, Abilities freigeben und dem Agenten ein Benutzerkonto geben. Jeder Schritt ist Ihre Entscheidung, und der Agent ist auf die Rechte dieses Benutzers beschränkt.

**Ist das Update auf 7.0 riskant?**
Wie bei jedem Hauptversions-Update: zuerst auf Staging testen. Das meiste Risiko steckt in älteren Plugins und Themes, nicht im Core.

**Sollten wir unsere KI-Plugins wechseln?**
Bevorzugen Sie Plugins, die AI Client und Connectors des Core nutzen. Sie sind leichter zu verwalten, und den Anbieter wechseln Sie an einer Stelle.

Wir entwickeln und betreuen WordPress-Websites für Unternehmen in Deutschland, Österreich und der Schweiz, inklusive Updates, KI-Integrationen und Sicherheitshärtung. Mehr zu unserer [WordPress-Entwicklung](/leistungen/wordpress-entwicklung-deutschland), oder [lassen Sie Ihre Website vor dem Update prüfen](/kontakt).
