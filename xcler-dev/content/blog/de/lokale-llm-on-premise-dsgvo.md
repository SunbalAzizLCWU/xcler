---
id: local-llm-on-premise-2026
slug: lokale-llm-on-premise-dsgvo
slug_en: local-llm-on-premise-gdpr
slug_de: lokale-llm-on-premise-dsgvo
title: "KI auf eigenen Servern: Lokale Sprachmodelle für datenschutzsensible Unternehmen"
excerpt: "Nicht jedes Unternehmen darf Verträge, Patientenakten oder Konstruktionsdaten an eine Cloud-KI schicken. Open-Weight-Sprachmodelle laufen heute auf eigener Hardware oder in einer privaten EU-Cloud. Wann das sinnvoll ist, welche Hardware Sie brauchen, was es kostet und wie Sie es aufsetzen."
seoTitle: "Lokale LLMs on-premise: DSGVO-freundliche KI 2026"
seoDescription: "Wann Sprachmodelle auf eigenen Servern oder in einer privaten EU-Cloud sinnvoll sind, welche Open-Weight-Modelle passen, Hardware, Kosten und ein sicherer KI-Stack."
publishedAt: "2026-09-29T09:00:00.000Z"
author: XCLER Redaktion
cover: /blog/blog-local-llm-cover.webp
coverAlt: "Zentrale LLM-Box, verbunden mit ERP, CRM, Dokumenten, Mail, Wiki und Datenbank"
readingTime: 12
tags:
  - Lokale LLM
  - On-Premise-KI
  - DSGVO
  - Open-Weight-Modelle
  - Datensouveränität
  - Private KI
---

„Wir würden gern KI nutzen, aber unsere Daten dürfen das Haus nicht verlassen." Das hören wir von Kanzleien, Arztpraxen, Herstellern mit sensiblen Konstruktionsdaten, Zulieferern der öffentlichen Hand und Finanzdienstleistern. Für sie ist der Standardweg, Texte an eine US-Cloud-API zu schicken, vertraglich verboten, vom Datenschutzbeauftragten blockiert oder schlicht das Risiko nicht wert.

Die gute Nachricht: **Open-Weight-Sprachmodelle** sind für viele Geschäftsaufgaben gut genug geworden und laufen **auf eigenen Servern oder in einer privaten EU-Cloud**. Hier lesen Sie, wann das sinnvoll ist, was Sie brauchen und wie Sie typische Fallen vermeiden.

![Wo Ihr Sprachmodell laufen kann: Cloud-API, Private Cloud oder On-Premise](/blog/blog-local-llm-options-de.webp)

## Drei Wege, ein Sprachmodell zu betreiben

**1. Cloud-API** (OpenAI, Anthropic, Google, Mistral und andere)
- Stärkste Modelle, schnellster Start, Bezahlung nach Nutzung.
- Die meisten Anbieter bieten Datenverarbeitung in der EU, kein Training mit Ihren Daten und Auftragsverarbeitungsverträge.
- Daten verlassen Ihr Netz, auch wenn sie vertraglich geschützt sind.

**2. Private Cloud**
- Ein Open-Weight-Modell auf **dedizierten GPUs in einem EU-Rechenzentrum**, das Sie oder Ihr Dienstleister kontrollieren.
- Feste Monatskosten, keine Datenweitergabe an Modellanbieter.
- Sie oder Ihr Partner betreiben den Stack.

**3. On-Premise**
- Ein GPU-Server im eigenen Haus oder im Colocation-Rack.
- Daten verlassen nie Ihre Infrastruktur.
- Höchste Kontrolle, höchste Verantwortung: Hardware, Strom, Kühlung, Updates, Überwachung.

Viele Unternehmen landen bei einem **Hybrid**: lokale Modelle für sensible Dokumente, Cloud-APIs für öffentliche oder risikoarme Inhalte.

## Welche Aufgaben lokale Modelle gut können

Open-Weight-Modelle mit 7 bis 70 Milliarden Parametern bewältigen viel alltägliche Geschäftsarbeit gut:

- **Einordnen und Weiterleiten** von E-Mails, Tickets und Dokumenten.
- **Datenextraktion** aus Rechnungen, Verträgen, Formularen und Berichten.
- **Zusammenfassungen** von Besprechungen, Akten und langen Dokumenten.
- **Interner Wissens-Chat (RAG)** über Handbücher, Verfahrensanweisungen und Wikis.
- **Entwürfe** für Standardschreiben, Antworten und Berichte zur menschlichen Prüfung.

Schwächer als die größten Cloud-Modelle sind sie bei **komplexem mehrstufigem Schlussfolgern, anspruchsvollem Programmieren und sehr langen Kontexten**. Testen Sie mit eigenen Aufgaben, der Abstand hängt stark vom Anwendungsfall ab. Hintergrund dazu, wie offene Modelle aufholen, liefert unser Beitrag [Open-Weight-Modelle holen auf](/blog/open-weight-frontier-paritaet-durch-distillation).

## Hardware dimensionieren

![Grobe Dimensionierung für kleine, mittlere und große lokale Modelle](/blog/blog-local-llm-sizing-de.webp)

Der Speicher auf der GPU (VRAM) ist der Engpass. Mit **4-Bit-Quantisierung**, die für die meisten Geschäftsaufgaben nah an der Originalqualität bleibt, grob:

| Modellgröße | Typischer VRAM-Bedarf | Beispielhardware | Geeignet für |
| --- | --- | --- | --- |
| **7–14B** | etwa 6–12 GB | Eine GPU mit 16–24 GB | Einordnen, Extrahieren, Zusammenfassen |
| **27–35B** | etwa 18–24 GB | Eine 48-GB-GPU oder zwei mit 24 GB | RAG-Chat, Entwürfe, die meisten KMU-Bedarfe |
| **70B und größer** | etwa 40 GB und mehr | Mehrere GPUs oder 80-GB-Rechenzentrumskarten | Komplexes Schlussfolgern, hochwertige Entwürfe |

Planen Sie Reserve für **Kontextlänge und gleichzeitige Nutzer** ein: Zehn Personen gleichzeitig brauchen mehr Speicher und Durchsatz als eine. Für den Produktivbetrieb übernehmen Inferenzserver wie **vLLM** Batching und viele Nutzer effizient, **Ollama** eignet sich hervorragend für Prototypen und kleine Teams.

## Was es kostet

- **On-Premise**: Ein GPU-Server der Workstation-Klasse für kleine und mittlere Modelle kostet im niedrigen fünfstelligen Bereich, Rechenzentrums-GPU-Server für große Modelle deutlich mehr. Dazu kommen Strom, Wartung und Ersatz nach einigen Jahren.
- **GPU in der Private Cloud**: monatliche Miete dedizierter GPUs, von einigen hundert bis zu mehreren tausend Euro pro Monat je nach Karte und Anbieter.
- **Cloud-API**: Bezahlung pro Token, bei geringem oder ungleichmäßigem Volumen oft mit Abstand am günstigsten.

Faustregel: **Ist Ihr Volumen klein und sind Ihre Daten nicht hochsensibel, sind Cloud-APIs mit EU-AV-Vertrag günstiger.** Lokale Modelle lohnen sich bei **hohem, gleichmäßigem Volumen** oder **strengen Vertraulichkeitsanforderungen**.

## Ein sicherer lokaler KI-Stack

1. **Modellserver**: vLLM oder Ollama mit einem Open-Weight-Modell, dessen Lizenz Ihre kommerzielle Nutzung erlaubt. Prüfen Sie jede Lizenz, sie unterscheiden sich.
2. **Abrufschicht**: eine Vektordatenbank (etwa pgvector in PostgreSQL) mit Ihren Dokumenten, **mit aus den Quellsystemen gespiegelten Zugriffsrechten**, damit Nutzer nur Antworten aus Dokumenten sehen, die sie lesen dürfen.
3. **Anwendung**: interner Chat, Dokumentenassistent oder Automatisierungs-Workflows (selbst gehostetes n8n passt hier gut).
4. **Identität und Zugriff**: Single Sign-on, Rollen, keine geteilten Konten.
5. **Protokollierung und Überwachung**: Wer hat was gefragt, welche Dokumente wurden genutzt, Antwortqualität, Systemlast.
6. **Updates**: Modellwechsel wie Software-Releases planen, mit Auswertung anhand eigener Testfragen vor dem Umstieg.

## DSGVO: lokal heißt nicht automatisch konform

Ein lokal betriebenes Modell beseitigt die Frage der Drittlandübermittlung, die **DSGVO gilt aber weiter**: Sie brauchen eine Rechtsgrundlage, Zweckbindung, Datenminimierung, Zugriffskontrollen, Löschregeln und, bei hohem Risiko, eine Datenschutz-Folgenabschätzung. Lokaler Betrieb macht den Nachweis einfacher, nicht überflüssig. Die Grundsätze beschreibt unser [Leitfaden zum DSGVO-konformen KI-Chatbot](/blog/dsgvo-konformer-ki-chatbot).

## Häufige Fehler

- **Hardware vor dem Test kaufen**: Zuerst einen Pilot in einer gemieteten GPU-Cloud fahren, dann Hardware nach echter Nutzung dimensionieren.
- **Standardmäßig das größte Modell wählen**: Ein gut gesteuertes 14B- oder 32B-Modell mit gutem Abruf schlägt oft ein 70B-Modell mit schlechtem Abruf.
- **Dokumentrechte im RAG ignorieren**: Die KI darf Gehaltsdaten nicht allen zeigen.
- **Kein Testsatz**: Ohne 50 bis 100 echte Testfragen mit erwarteten Antworten können Sie weder Modelle vergleichen noch Verschlechterungen erkennen.

## FAQ

**Sind lokale Modelle so gut wie ChatGPT oder Claude?**
Für fokussierte Aufgaben wie Extraktion, Einordnung, Zusammenfassung und Wissens-Chat oft gut genug. Bei komplexem Schlussfolgern und Programmieren liegen die größten Cloud-Modelle noch vorn.

**Ist ein lokales LLM automatisch DSGVO-konform?**
Nein. Es vermeidet Datenübermittlungen an Modellanbieter, aber alle DSGVO-Grundsätze gelten weiter für Ihre Verarbeitung personenbezogener Daten.

**Wie lange dauert die Einrichtung?**
Ein Pilot mit gemieteter GPU und Wissens-Chat läuft in zwei bis vier Wochen. Ein produktives On-Premise-Setup mit Rechten, SSO und Überwachung dauert meist länger.

**Lassen sich lokale und Cloud-Modelle kombinieren?**
Ja. Ein Router kann sensible Anfragen an das lokale Modell und andere an eine Cloud-API schicken. Viele Unternehmen betreiben genau diesen Hybrid.

**Welche Open-Weight-Modelle kommen infrage?**
Verbreitet sind Familien wie Llama, Mistral, Qwen und Gemma. Entscheiden Sie nach Sprachqualität (die Deutsch-Qualität schwankt), Lizenzbedingungen und eigenen Testergebnissen.

Wir planen und bauen private KI-Stacks: lokale oder in der EU gehostete Modelle, sicherer Abruf über Ihre Dokumente und Automatisierungen drumherum. Mehr zu unserer [KI-Automatisierung](/leistungen/ki-automatisierung), oder [sprechen Sie mit uns über Ihre Datenanforderungen](/kontakt).
