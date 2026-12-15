# Nieselburg – Roadmap

Zielvorgaben für die Weiterentwicklung, auch für einen Agenten, der selbständig daran arbeitet. Hier stehen **Ziele und Grenzen**, nicht der Weg: Wie ein Ziel erreicht wird (Inhalte, Werte, Grafik, Texte), entscheidet der Bearbeiter selbst, solange er die Grenzen einhält.

Stand: 14.12.2026, Testfassung 0.130 (nach PR 2). Lutz pflegt diese Datei; Ziele werden abgehakt, wenn der Nachweis in einem gemergten PR steht.

Quellen, in dieser Reihenfolge: diese Datei → Code in `src/game/` → GDD (Projektdateien, Abschnitt „Aktueller Stand“ gilt vor älteren Abschnitten). Widersprüche zwischen Code und GDD im PR benennen, nicht stillschweigend auflösen.

---

## 0. Als Nächstes / Notizen für den Agenten

Hier steuert Lutz den regelmäßigen Agenten (läuft zweimal täglich, etwa 6 und 18 Uhr). Der Agent liest diesen Abschnitt bei jedem Lauf zuerst und neu. Was hier steht, geht vor der Reihenfolge in Abschnitt 3.

**Als Nächstes (oben = zuerst):**
1. Abschnitt 3, Paket 1: erledigte Punkte abhaken (S1, S2, K1, I2, A2, P4 sind seit 0.131 im Code) und prüfen, was wirklich noch fehlt.
2. **B2 Klassenabstand bei Big Gaz** (vereinbart mit Lutz am 15.12.2026 als nächster Balance-Schritt): Im Release-Lauf 0.131 (`test/node/results-0131-release.jsonl`, PR 12) schaffen Bodyguard (1/3), Sentry (2/5), Juggernaut (2/3) und Bulldozer (3/5) Big Gaz im Profil strong zu selten; die Median-Siegstufen liegen zwischen 194 und 274 (Ziel höchstens 30 auseinander). Diese Klassen über Klassentrees stärken, nicht über Bosswerte; mit dem Bot prüfen, zuerst nur in der Testfassung.
3. Paket 2 (T1–T3): Werkzeug für den Agenten.
4. Danach Paket 3 (V3 Industriegebiet, siehe auch Entscheidungen in Abschnitt 6).

**Notizen für den Agenten** (Lutz trägt hier Wünsche, Verbote und Rückmeldungen ein):
- (leer)

**Pause:** Steht hier `PAUSE`, beendet der Agent den Lauf ohne Änderungen und meldet nur kurz, dass er pausiert.

---

## 1. Grenzen (immer gültig)

1. **Bosswerte nie ändern** (`BOSS_LV`, `BOSS_LVX`, `BOSS_F`, `BOSS_F_ONE`, `BOSS_MAX`, `BOSS_CD`, Boss-Mechaniken). Wenn ein Ziel nur über Bosswerte erreichbar scheint: im PR als Vorschlag mit Bot-Zahlen begründen und Lutz entscheiden lassen.
2. **Nie live.** Kein `npm run build:live`, keine Änderung an der Haupt-`index.html`. Gebaut wird nur mit `npm run build` (Testfassung `dev/index.html`, eigener Speicherplatz `nieselburg-dev2`).
3. **Nur Pull Requests**, nie direkt auf `main`. Ein PR = ein Thema, klein und spielbar. Der regelmäßige Agent darf seinen eigenen PR selbst mergen (Lutz, 15.12.2026), wenn alle Prüfungen aus 4. grün sind und der PR keine Freigabe braucht (neue Bosswerte, größere neue Systeme, offene Entscheidungen). Sonst bleibt der PR offen und Lutz entscheidet.
4. **Vor jedem PR grün:** `npm run check`, `npm run build`, `python3 test/check.py`, `python3 test/ui.py`. Bei Änderungen an Werten oder Kampfregeln zusätzlich ein Bot-Lauf (siehe 5.); Rohdaten als `test/results-<version>-<thema>.jsonl` mitliefern.
5. **GDD nachtragen:** Jede Änderung an Regeln oder Werten im PR-Text als fertigen GDD-Nachtrag formulieren (Abschnitt „Aktueller Stand“ und Prototyp-Verlauf), weil das GDD nicht im Repository liegt.
6. **Spielstände nicht brechen.** Neue Felder mit Standardwert laden; wenn die Spielstand-Version steigen muss, alte Stände umrechnen.
7. **Sprache und Rechte:** Spieltexte, UI und Code-Kommentare auf Englisch, PR-Text auf Deutsch. Nur eigene Namen, Texte und Grafiken; nichts aus Earthbound, Hero Tale, Melvor Idle oder anderen Spielen übernehmen.
8. **Ton:** Satire trifft Mrs Birzer, die Zeitung und die „Aufwertung“, nicht die Leute auf der Straße. Gegner sind liebevoll überzeichnet, keine Witze über Armut.
9. **Daten getrennt von Logik:** Gegner, Gebiete, Items, Talente, Klassen und Mieter als Tabellen in den `src/game/0x-*.ts`-Dateien, keine verstreuten Zahlen in der Logik.
10. **Grafik:** Pixel-Art über die Skripte in `art/` erzeugen (Stil der bestehenden Sprites, 16×16 Icons, 24×24 Figuren), keine fremden Assets.

Freiheiten: Innerhalb dieser Grenzen darf der Bearbeiter neue Gegner, Items, Texte, Tagebucheinträge, Grafiken, Bot-Verbesserungen und kleine Komfortfunktionen ergänzen, wenn sie einem Ziel dienen oder offensichtlich fehlen. Größere neue Systeme (z. B. Prestige, Fraktionen) erst, wenn Lutz das Ziel freigegeben hat (markiert mit **Freigabe nötig**; die Arbeitspakete in Abschnitt 3 sind freigegeben).

---

## 2. Aktuelle Balance-Ziele (Priorität 1)

Gemessen mit `node test/node/bot.mjs` (Profile strong/medium/weak, Day + Night shift, 250 h). Boss-Level = unteres Ende von `BOSS_LV`: Big Red 48, Saint Pidge 88, Chair Eileen 180, Big Gaz 215.

- [ ] **B1 Roadblock-Abstände der Profile** (Median-Level beim ersten Sieg über dem Boss-Level, jeder Boss):
  - strong +0–5 %, medium etwa +10 %, weak +20–30 % mit spürbarem Farmen.
  - Grenzen: weak ohne Farmen = zu leicht; strong über +15 % = zu schwer.
  - Stand 14.12. (Morna-Lauf): Big Gaz strong L203 (−6 %), medium 216 (+0 %), weak 222 (+3 %). Bei Big Red und Saint Pidge liegen alle Profile eng beieinander. Die Profile müssen also über bessere bzw. schlechtere Builds auseinanderrücken, nicht über Bosswerte.
- [ ] **B2 Klassenabstand bei Big Gaz:** Jede der 21 Klassen schafft Big Gaz im Profil strong in mindestens 4 von 5 Läufen, medium in mindestens 3 von 5. Median-Level beim Sieg aller Klassen höchstens 30 Level auseinander (strong).
- [ ] **B3 Chair Eileen als Schadensprüfung (offene Frage):** Squatter, Forager und Bulldozer scheitern vor allem an Eileen (3-Minuten-Grenze, Max-Schaden bei Level 200 etwa 950–1.350 statt über 2.000 bei Slugger-Builds).
  - Ziel: diese drei schaffen Eileen in mindestens 4 von 5 strong-Läufen, ohne Eileens Werte zu ändern.
  - Erlaubte Hebel: Klassentrees, Talentnetz, Items, Sets, Essen, Bot-Logik. **Offen für Lutz:** Soll Eileen absichtlich eine Schadensprüfung bleiben (dann brauchen Verteidigungsklassen einen eigenen Weg zu Schaden), oder soll sie über eine andere Mechanik auch mit Überleben schaffbar sein? Bis zur Entscheidung nur den ersten Weg verfolgen.
- [ ] **B4 Keine Ausreißer nach oben:** Keine Klasse gewinnt Big Gaz im Median mehr als 15 % unter dem Boss-Level (strong).
- [ ] **B5 Tempo:** strong erreicht Level 100 nach höchstens 20 h und Big Gaz nach 60–120 h Spielzeit.
- [ ] **B6 Nackt-Lauf als Untergrenze:** Mit `BOT_NAKED=1` wird Big Red noch geschafft, die späten Bosse nicht (Ausrüstung muss zählen).

---

## 3. Arbeitspakete in dieser Reihenfolge (Lutz, 14.12.2026)

Pakete nacheinander abarbeiten, innerhalb eines Pakets in beliebiger Reihenfolge, je Punkt ein eigener PR. Herkunft der Kürzel: Dokument „Nieselburg – Roadmap-Vorschläge“ (Projektdateien). Die Namen sind Vorschläge und dürfen geändert werden.

### Paket 1 – V2-Abschluss (Ziel: Release-Kandidat 0.131)

- [ ] **S1 Zeitung nach Big Gaz:** Saint Pidge bekommt einen eigenen Abschluss, der zum Seniorenheim überleitet; der Bericht über den „bereinigten“ Platz kommt nach Big Gaz (siehe V2 unten).
- [ ] **S2 Entscheidung im Seniorenheim:** Nach Chair Eileen will Mrs Birzer Unterlagen aus dem Büro, um das Heim in Wohnungen umzuwandeln. Wahl „Straße“ (Eileen warnen: Bewohner werden Verbündete, Rabatt im Walentino) oder „Birzer“ (viele Münzen, Wohnungs-Upgrade). Wahl endgültig für den Durchgang, gespeichert als Ruf-Wert für V4.
- [ ] **K1 Schaden aus Verteidigung:** Squatter, Forager und Bulldozer bekommen je ein Notable, das Armour, Max HP oder Heilung in Schaden umrechnet. Erfolgsmaß: Roadmap-Ziel B3. Stand 14.12.: PR 4 (HP/Armour-Bonus für Bulldozer, Squatter, Forager) ist gemergt, PR 5 (Squatter: +20 % Armour als Schaden) offen; darauf aufbauen, nicht doppelt bauen.
- [ ] **I2 Gadgets gegen Boss-Mechaniken:** einmal pro Bosskampf nutzbare Gegenstände (z. B. Schirm gegen Big Gaz' Dose, Pfeife gegen Eileens Pflegekraft, Spikes gegen den Schwarm von Saint Pidge), bei Morna oder von Mietern. Bosswerte bleiben unverändert.
- [ ] **A2 Abschluss-Gazette:** eigene Titelseite nach Big Gaz mit Foto von Mrs Birzer und Kleinanzeigen, die Folgen zeigen (Mieter, Mieten, S2-Wahl); baut auf der vorhandenen Gazette auf.
- [ ] **P4 Komfort fürs Idlen:** Einkaufsliste bei Morna (Essen automatisch nachkaufen), Boss nach der Abklingzeit automatisch erneut herausfordern (abschaltbar), Hinweis, wenn ein Gebiet keine XP mehr bringt.
- [ ] Abschluss: Balance-Ziele B1–B6 prüfen, „What's new“ schreiben, Lutz um Freigabe für live bitten.

### Paket 2 – Werkzeug für den Agenten

- [ ] **T1 Mehr Prüfung bei PRs:** `.github/workflows/check.yml` um `check.py`, `ui.py` und einen kurzen Bot-Lauf mit festen Seeds erweitern; Bot-Ergebnis als Kommentar oder Job-Zusammenfassung.
- [ ] **T2 Balance-Bericht:** Skript, das zwei Bot-Ergebnisdateien vergleicht und eine Vorher/Nachher-Tabelle gegen die Ziele B1–B6 ausgibt.
- [ ] **T3 Tests:** Node-Tests für Trefferchance, Armour, XP-Kurve und das Laden alter Spielstände.
- Danach kann der regelmäßige Agent starten (Einrichtung durch Lutz bzw. den Projekt-Assistenten).

### Paket 3 – V3, erste Richtung (freigegeben: Industriegebiet; Prestige weiterhin erst V5)

- [ ] **A1 Stadtkarte:** Pixel-Karte mit dem Block in der Mitte und vier Richtungen, die sich aufdecken; zunächst nur das Industriegebiet offen.
- [ ] **G1 Industriegebiet:** Retail Park, Distribution Centre, Scrapyard, Night Depot (etwa Level 230–300) mit Gegnern über `FOE_CURVE`, Items, Tagebuch, Bühnen. Boss „Shift Supervisor Unit 9“: Werte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] **I4 Erstes V3-Set** (8 Teile, Thema Industriegebiet).
- [ ] **K3 Klassentrees bis Level 300** ausfüllen, mit dem Bot gegen den neuen Boss geprüft.
- [ ] **P1 Nebenjob Scavenging** mit eigenem Level, liefert Materialien für die Mieter.
- [ ] **M3 Bingo im Seniorenheim:** einmal am Tag, ohne Einsatz, nach Chair Eileen; Kekse und Tratsch, der Tagebuchseiten freischaltet.

Vorrat für spätere Pakete (nicht ohne Lutz' Auswahl beginnen): G2–G6, P2, P3, P5, P6, M1, M2, M4, M5, S3–S5, I1, I3, I5, K2, K4, K5, A3–A5, T4, T5.

---

## 4. Versionsziele

### V2 – Rest (Marktplatz, Straße, Seniorenheim)

Inhaltlich steht V2 im Code bis Big Gaz und dem Bus. Ziel ist, V2 rund und für die Hauptadresse reif zu machen.

- [ ] Alle Balance-Ziele aus Abschnitt 2 erfüllt.
- [ ] Jedes V2-Gebiet hat Tagebucheintrag, Bühne, Legenden, Wiki-Seite und Pest-diary-Einträge; `test/ui.py` klickt alle durch.
- [ ] Jeder der 5 Mieter (Zomaco, Phone Damage, Kerfuffle Laserworks, Batrick, Vend & Pray) hat 10 Stufen mit Aufträgen, die im Bot in 250 h bis mindestens Stufe 6 erreichbar sind.
- [ ] Fischen und Gärtnern lohnen sich nachweisbar (mindestens ein Material oder Gegenstand, das ein Mieter-Auftrag braucht, ohne Alternative). Optional: Bot kann fischen und gärtnern.
- [ ] **Zeitungsbericht verschieben (Lutz, 14.12.2026):** Der Bericht über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2, nicht mehr nach Saint Pidge. Im Code 0.130 steht er noch im Story-Text nach Saint Pidge (`src/game/14-story.ts`, `pidge`). Umbauen auf: Saint Pidge → Seniorenheim → Chair Eileen → Big Gaz → Zeitungsbericht → Bus. Saint Pidge braucht dafür einen eigenen Abschluss-Text, der zum Seniorenheim überleitet; Tagebuch und Gazette passend anpassen.
- [ ] Ende von V2 erzählt: Big Gaz, Zeitungsbericht, Bus; Hinweis auf V3 sichtbar.
- [ ] Release-Kandidat 0.13x für die Hauptadresse: Changelog („What's new“), keine Konsolenfehler, Handy flüssig. Freigabe für live gibt nur Lutz.

### V3 – Die Stadt (erste Richtung über Paket 3 freigegeben, weitere Richtungen **Freigabe nötig**; noch kein Prestige)

- [ ] Stadtkarte mit mindestens 3 Richtungen (Vorschlag GDD: Skatepark, Innenstadt, Industriegebiet, Neubausiedlung), jede mit 3–4 Gebieten, eigenem Gegner-Thema, Items und einem Set.
- [ ] Gebietslevel schließen lückenlos an Big Gaz (230) an und reichen bis etwa Level 450; Gegnerwerte über `FOE_CURVE`, keine Einzelwerte.
- [ ] Je Richtung ein Boss als Roadblock; Bosswerte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] Dritter Mieter-Laden öffnet (`TEN_SLOT[2]`).
- [ ] Bot kann V3 spielen; B1-Ziele gelten auch für die neuen Bosse.

### V4 – Fraktionen (**Freigabe nötig**)

- [ ] 3–4 Fraktionen (Vorschlag: Skater, korrupte Polizei, Gentrifizierer, Konzern-Anzugträger) mit Ruf-Leiste; Beitritt sperrt rivalisierende Fraktionen (wie die Lager in Gothic, eigene Umsetzung).
- [ ] Je Fraktion eigene Aufträge, Händler, Set und Gebiete bis etwa Level 700.
- [ ] Erster Lauf erreicht im Bot (strong, Day + Night shift) etwa Level 700 in 600–1.000 h.

### V5 – Feinschliff und Prestige „new journey“ (**Freigabe nötig**)

- [ ] Prestige „new journey“: was bleibt (Vorschlag GDD: Logbuch, Legenden, Wissen), was neu startet (Level, Mieterwahl), Fraktionswechsel möglich.
- [ ] Höhere Schichten (Double, Graveyard) tragen den zweiten Lauf bis mehrere tausend Level.
- [ ] Release-Vorbereitung: Schriften offline, Capacitor-App, Steam (Electron oder Tauri), Speicherstand-Export überall.

---

## 5. Wie ein Lauf geprüft wird

- Schnelltest für jede Werteänderung: betroffene Klassen, 3 Läufe je Profil, 250 h, z. B. `node test/node/bot.mjs 0,4,7 3 250 out.jsonl 1 strong,medium,weak`.
- Großer Lauf vor einem Balance-PR, der mehrere Klassen betrifft: 21 Klassen × 3 Profile × 5 Läufe.
- Immer Vorher/Nachher mit gleichen Seeds vergleichen und im PR als Tabelle zeigen (Boss, Profil, Median-Level, Versuche, Siege).
- Ergebnis gegen die Ziele in Abschnitt 2 bewerten: Welche Ziele näher, welche weiter weg.

---

## 6. Entscheidungen und offene Widersprüche

Entschieden (Lutz, 14.12.2026):
- **Prestige** „new journey“ kommt erst in V5, nicht in V3.
- **Zeitungsbericht** über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2 (Aufgabe unter V2).

Noch offen:
- **GDD veraltet:** „Nächster Schritt (Stand 04.12.2026)“ und der offene Punkt „Chair Eileen und Big Gaz fallen bei Level 140–200“ stammen aus älteren Ständen.
