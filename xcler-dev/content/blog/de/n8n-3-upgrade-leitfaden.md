---
id: n8n-3-upgrade-2026
slug: n8n-3-upgrade-leitfaden
slug_en: n8n-3-upgrade-guide
slug_de: n8n-3-upgrade-leitfaden
title: "n8n 3 ist der neue Standard: Was sich ändert und wie Sie ohne Ausfall upgraden"
excerpt: "Seit dem 1. Dezember 2026 ist n8n 3.4.1 Standard auf Cloud, Docker Hub und GitHub, 2.x ist im Wartungsmodus. Was neu ist, was Sie testen müssen und ein Migrationsplan, der Ihre Workflows am Laufen hält."
seoTitle: "n8n 3 Upgrade: Neuerungen und Migrationsleitfaden"
seoDescription: "n8n 3 ist stabiler Standard, 2.x bekommt nur noch Sicherheitsfixes. Neue Agent-Kanäle, Self-Healing-Workflows, SCIM und ein 4-Schritte-Plan für die Migration."
publishedAt: "2026-12-08T08:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-n8n-3-cover.webp
coverAlt: "n8n-3-Workflow vom Trigger über KI-Agent, Freigabe und CRM bis zur Benachrichtigung"
readingTime: 12
tags:
  - n8n
  - n8n 3
  - Workflow-Automatisierung
  - KI-Agenten
  - Self-Hosting
  - Migration
---

Wer n8n produktiv betreibt, sollte im Dezember 2026 das Upgrade planen. **n8n 3 ist jetzt das stabile Release**: Version **3.4.1 ist seit dem 1. Dezember 2026 Standard auf n8n Cloud, Docker Hub und GitHub**. Die 2.x-Linie wechselt in den **Wartungsmodus**, also **nur noch Sicherheitspatches und kritische Bugfixes**, zugesagt bis mindestens **1. Dezember 2027**.

Das ist ein Jahr Zeit, keine Woche. Aber „machen wir später" führt meist dazu, dass Teams nach einer Sicherheitsmeldung hektisch upgraden. Dieser Leitfaden zeigt, was sich geändert hat, was noch Preview ist, und einen Migrationsplan in vier Schritten, den wir bei Kundeninstanzen einsetzen.

![n8n 3 im Überblick: stabiles Release, Agent-Kanäle, Self-Healing-Workflows und Enterprise-Provisioning](/blog/blog-n8n-3-whats-new-de.webp)

## Was in n8n 3 neu ist

### Agenten sind jetzt über echte Kanäle erreichbar

n8n bietet drei neue Wege, über die Menschen Ihre **Agenten** erreichen: **Microsoft Teams**, die **WhatsApp Business Platform** und eine **API für eigene Apps**. Bisher mussten Sie Chat-Trigger und Messaging-Nodes selbst verdrahten. Jetzt kann ein Agent direkt in einem Teams-Kanal oder hinter einer WhatsApp-Nummer sitzen.

Ein Punkt ist für den Produktivbetrieb wichtig: **Die Kanäle sind stabil, die n8n Agents selbst aber noch Preview.** Behandeln Sie Agent-Funktionen wie jede Preview: zuerst interne Anwendungsfälle, ein deterministischer Workflow als Rückfallebene und kein ungeprüfter Agent direkt vor Kunden.

### Self-Healing-Workflows (Preview)

Der n8n Assistant kann jetzt **fehlgeschlagene Produktivläufe analysieren und einen Fix vorschlagen**. Live geht der Fix **erst nach menschlicher Freigabe**. Für Teams, die jeden Montag mit einem roten Ausführungsprotokoll starten, ist das die praktischste Neuerung. Laut n8n ist sie Preview und im Enterprise-Plan noch nicht verfügbar.

Gute Praxis: Lassen Sie den Assistenten vorschlagen, prüfen Sie den Diff aber wie einen Pull Request. Ein „Fix", der einen Fehler unterdrückt, indem er einen Schritt überspringt, bleibt ein Bug.

### Enterprise-Identitäten: SCIM 2.0

n8n Enterprise unterstützt jetzt **SCIM-2.0-Provisioning**. Nutzer werden aus dem Identity Provider angelegt, geändert und deaktiviert, den Ihre IT ohnehin pflegt (Entra ID, Okta und ähnliche). Verlässt jemand das Unternehmen, verschwindet der n8n-Zugang mit dem Firmenkonto. Prüfer mögen das.

### Verbreitung

n8n meldet mehr als **1.400 Enterprise-Kunden** und rund **1,7 Millionen aktive Builder pro Monat**. Das zählt aus einem Grund: Das Ökosystem aus Community-Nodes, Vorlagen und Antworten wächst weiter, und das senkt das Risiko, auf n8n zu standardisieren.

## n8n 3 oder vorerst bei 2.x bleiben?

| Frage | Vorerst 2.x | Wechsel auf 3.x |
| --- | --- | --- |
| Sicherheitsfixes | Ja, bis mind. Dez 2027 | Ja |
| Neue Funktionen und Nodes | Nein | Ja |
| Agent-Kanäle (Teams, WhatsApp, API) | Nein | Ja |
| Self-Healing-Workflows | Nein | Preview |
| Risiko | Wächst mit der Zeit | Einmaliger Migrationsaufwand |

Wenn Sie auf Community-Nodes angewiesen sind, die noch nicht aktualisiert wurden, oder über die Feiertage ein Change-Freeze gilt, ist 2.x bis zum ersten Quartal vertretbar. Bis Ende 2027 zu warten nicht.

## Migrationsplan in vier Schritten

![Migrationspfad n8n 2 auf 3: Inventur, Staging, Test, Umschalten](/blog/blog-n8n-3-migration-de.webp)

### 1. Inventur

Exportieren Sie jeden Workflow als JSON und legen Sie den Export in einem privaten Git-Repository ab. Erfassen Sie dann:

- **Community-Nodes** und ihre Versionen. Sie sind die häufigste Fehlerquelle.
- **Credentials** und welche Workflows sie nutzen.
- **Webhooks und ihre öffentlichen URLs**, denn externe Systeme rufen diese auf.
- **Workflows mit Code-Nodes**, besonders solche mit externen npm-Modulen.
- **Ausführungsvolumen und Spitzenzeiten**, um ein ruhiges Zeitfenster für die Umstellung zu wählen.

### 2. Staging

Klonen Sie die Produktionsdatenbank (für ernsthaften Betrieb Postgres, nicht SQLite) und starten Sie n8n 3 parallel zur bestehenden Instanz, mit denselben Umgebungsvariablen und einer anderen URL. Lesen Sie die offiziellen Release Notes und die Liste der Breaking Changes für jede Version zwischen Ihrer und 3.4.1. Überspringen Sie das nicht, nur weil das Update „klein aussieht".

### 3. Mit echten Daten testen

Spielen Sie echte Payloads durch die kritischen Workflows: Lead-Eingang, Rechnungsverarbeitung, Bestellsync, alles, was Geld oder Kunden berührt. Vergleichen Sie die Ergebnisse Feld für Feld mit der Produktion. Achten Sie besonders auf:

- **KI- und Agent-Nodes**, deren Parameter und Standardwerte sich zwischen Hauptversionen am stärksten ändern.
- **Datums- und Zahlenformate** in Expressions.
- **Error-Workflows**: Fehler müssen weiterhin jemanden alarmieren.
- **Sub-Workflows**, die per ID aufgerufen werden.

### 4. Umschalten

Wählen Sie ein ruhiges Zeitfenster. Stoppen Sie die Trigger auf 2.x, stellen Sie Webhooks oder DNS auf die neue Instanz um, beobachten Sie die ersten Ausführungen genau und **halten Sie die 2.x-Instanz ein paar Tage bereit**, um per DNS zurückschalten zu können. Erst dann löschen Sie den alten Container.

Für eine typische KMU-Instanz mit 30 bis 80 Workflows sind das zwei bis vier Arbeitstage, der Großteil davon Tests.

## Wo n8n 3 in einen KI-Automatisierungs-Stack passt

n8n bleibt die beste Wahl, wenn Sie **Self-Hosting, Datenhaltung in der EU und Kontrolle bis auf Code-Ebene** brauchen. Deshalb ist es unser Standard für Kunden in der DACH-Region. Make.com ist für einfache SaaS-Verknüpfungen weiterhin schneller, Zapier für nicht-technische Teams. Alle drei haben wir in unserem [Vergleich n8n vs. Make vs. Zapier](/blog/n8n-vs-make-vs-zapier-vergleich-2026) gegenübergestellt.

Die neuen Agent-Kanäle schieben n8n weiter in Bereiche, für die bisher eigener Code nötig war: ein WhatsApp-Assistent, der eine Bestellung im Shop nachschlägt, oder ein Teams-Agent, der aus dem CRM ein Angebot entwirft. Das bewährte Muster bleibt gleich: **deterministischer Workflow für den bekannten Weg, Agent nur für den unklaren Schritt, menschliche Freigabe, bevor etwas versendet, bezahlt oder gelöscht wird.** Den Unterschied erklären wir in [KI-Agenten vs. Workflow-Automatisierung](/blog/ki-agenten-vs-workflow-automatisierung).

## Self-Hosting-Checkliste für die neue Version

- Betrieb auf **Postgres** mit täglichen Backups und getesteter Wiederherstellung.
- n8n hinter einem Reverse Proxy mit TLS und **den Editor auf VPN oder SSO beschränken**.
- **Bereinigung der Ausführungsdaten** einstellen, damit die Datenbank nicht endlos wächst und Sie personenbezogene Daten nicht länger als nötig speichern (DSGVO).
- **Queue-Modus mit Workern** ab einigen tausend Ausführungen pro Tag.
- Docker-Image auf eine exakte Version pinnen, nicht `latest`.
- Die Sicherheitsmeldungen von n8n abonnieren.

## FAQ

**Müssen wir jetzt auf n8n 3 upgraden?**
Nein. 2.x erhält Sicherheits- und kritische Fixes bis mindestens Dezember 2027. Planen Sie das Upgrade aber für das erste Halbjahr 2027, damit Sie später nicht unter Druck geraten.

**Ist n8n 3 beim Self-Hosting kostenlos?**
Die Community Edition bleibt unter der Fair-Code-Lizenz von n8n kostenlos selbst hostbar. Einige Funktionen wie SCIM gibt es nur in Enterprise.

**Sind n8n Agents produktionsreif?**
Die neuen Kanäle sind stabil, die Agents selbst führt n8n als Preview. Setzen Sie sie zuerst für interne Prozesse ein und behalten Sie menschliche Freigaben für kundenwirksame Aktionen.

**Gehen unsere Workflows kaputt?**
Die meisten nicht. Community-Nodes, Code-Nodes mit externen Modulen und KI-Nodes sind die üblichen Kandidaten, deshalb testen Sie sie mit echten Payloads im Staging.

**Wie lange dauert eine Migration?**
Bei 30 bis 80 Workflows meist zwei bis vier Arbeitstage inklusive Tests. Große Instanzen mit Hunderten Workflows dauern länger, vor allem wegen der Tests.

Soll Ihre n8n-Instanz aktualisiert, abgesichert und überwacht werden? Unser [Team für Workflow-Automatisierung](/leistungen/workflow-automatisierung) betreibt n8n für Kunden in Deutschland, Österreich und der Schweiz. [Beschreiben Sie uns Ihr Setup](/kontakt), und Sie erhalten einen Migrationsplan zum Festpreis.
