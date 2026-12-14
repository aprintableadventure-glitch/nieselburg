# Nieselburg – Roadmap

Zielvorgaben für die Weiterentwicklung, auch für einen Agenten, der selbständig daran arbeitet. Hier stehen **Ziele und Grenzen**, nicht der Weg: Wie ein Ziel erreicht wird (Inhalte, Werte, Grafik, Texte), entscheidet der Bearbeiter selbst, solange er die Grenzen einhält.

Stand: 14.12.2026, Testfassung 0.130 (nach PR 2). Lutz pflegt diese Datei; Ziele werden abgehakt, wenn der Nachweis in einem gemergten PR steht.

Quellen, in dieser Reihenfolge: diese Datei → Code in `src/game/` → GDD (Projektdateien, Abschnitt „Aktueller Stand“ gilt vor älteren Abschnitten). Widersprüche zwischen Code und GDD im PR benennen, nicht stillschweigend auflösen.

---

## 1. Grenzen (immer gültig)

1. **Bosswerte nie ändern** (`BOSS_LV`, `BOSS_LVX`, `BOSS_F`, `BOSS_F_ONE`, `BOSS_MAX`, `BOSS_CD`, Boss-Mechaniken). Wenn ein Ziel nur über Bosswerte erreichbar scheint: im PR als Vorschlag mit Bot-Zahlen begründen und Lutz entscheiden lassen.
2. **Nie live.** Kein `npm run build:live`, keine Änderung an der Haupt-`index.html`. Gebaut wird nur mit `npm run build` (Testfassung `dev/index.html`, eigener Speicherplatz `nieselburg-dev2`).
3. **Nur Pull Requests**, nie direkt auf `main`. Ein PR = ein Thema, klein und spielbar. Lutz merged.
4. **Vor jedem PR grün:** `npm run check`, `npm run build`, `python3 test/check.py`, `python3 test/ui.py`. Bei Änderungen an Werten oder Kampfregeln zusätzlich ein Bot-Lauf (siehe 4.); Rohdaten als `test/results-<version>-<thema>.jsonl` mitliefern.
5. **GDD nachtragen:** Jede Änderung an Regeln oder Werten im PR-Text als fertigen GDD-Nachtrag formulieren (Abschnitt „Aktueller Stand“ und Prototyp-Verlauf), weil das GDD nicht im Repository liegt.
6. **Spielstände nicht brechen.** Neue Felder mit Standardwert laden; wenn die Spielstand-Version steigen muss, alte Stände umrechnen.
7. **Sprache und Rechte:** Spieltexte, UI und Code-Kommentare auf Englisch, PR-Text auf Deutsch. Nur eigene Namen, Texte und Grafiken; nichts aus Earthbound, Hero Tale, Melvor Idle oder anderen Spielen übernehmen.
8. **Ton:** Satire trifft Mrs Birzer, die Zeitung und die „Aufwertung“, nicht die Leute auf der Straße. Gegner sind liebevoll überzeichnet, keine Witze über Armut.
9. **Daten getrennt von Logik:** Gegner, Gebiete, Items, Talente, Klassen und Mieter als Tabellen in den `src/game/0x-*.ts`-Dateien, keine verstreuten Zahlen in der Logik.
10. **Grafik:** Pixel-Art über die Skripte in `art/` erzeugen (Stil der bestehenden Sprites, 16×16 Icons, 24×24 Figuren), keine fremden Assets.

Freiheiten: Innerhalb dieser Grenzen darf der Bearbeiter neue Gegner, Items, Texte, Tagebucheinträge, Grafiken, Bot-Verbesserungen und kleine Komfortfunktionen ergänzen, wenn sie einem Ziel dienen oder offensichtlich fehlen. Größere neue Systeme (z. B. Prestige, Fraktionen) erst, wenn Lutz das Ziel unten freigegeben hat (markiert mit **Freigabe nötig**).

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

## 3. Versionsziele

### V2 – Rest (Marktplatz, Straße, Seniorenheim)

Inhaltlich steht V2 im Code bis Big Gaz und dem Bus. Ziel ist, V2 rund und für die Hauptadresse reif zu machen.

- [ ] Alle Balance-Ziele aus Abschnitt 2 erfüllt.
- [ ] Jedes V2-Gebiet hat Tagebucheintrag, Bühne, Legenden, Wiki-Seite und Pest-diary-Einträge; `test/ui.py` klickt alle durch.
- [ ] Jeder der 5 Mieter (Zomaco, Phone Damage, Kerfuffle Laserworks, Batrick, Vend & Pray) hat 10 Stufen mit Aufträgen, die im Bot in 250 h bis mindestens Stufe 6 erreichbar sind.
- [ ] Fischen und Gärtnern lohnen sich nachweisbar (mindestens ein Material oder Gegenstand, das ein Mieter-Auftrag braucht, ohne Alternative). Optional: Bot kann fischen und gärtnern.
- [ ] **Zeitungsbericht verschieben (Lutz, 14.12.2026):** Der Bericht über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2, nicht mehr nach Saint Pidge. Im Code 0.130 steht er noch im Story-Text nach Saint Pidge (`src/game/14-story.ts`, `pidge`). Umbauen auf: Saint Pidge → Seniorenheim → Chair Eileen → Big Gaz → Zeitungsbericht → Bus. Saint Pidge braucht dafür einen eigenen Abschluss-Text, der zum Seniorenheim überleitet; Tagebuch und Gazette passend anpassen.
- [ ] Ende von V2 erzählt: Big Gaz, Zeitungsbericht, Bus; Hinweis auf V3 sichtbar.
- [ ] Release-Kandidat 0.13x für die Hauptadresse: Changelog („What's new“), keine Konsolenfehler, Handy flüssig. Freigabe für live gibt nur Lutz.

### V3 – Die Stadt (**Freigabe nötig** für den Kartenaufbau; noch kein Prestige)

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

## 4. Wie ein Lauf geprüft wird

- Schnelltest für jede Werteänderung: betroffene Klassen, 3 Läufe je Profil, 250 h, z. B. `node test/node/bot.mjs 0,4,7 3 250 out.jsonl 1 strong,medium,weak`.
- Großer Lauf vor einem Balance-PR, der mehrere Klassen betrifft: 21 Klassen × 3 Profile × 5 Läufe.
- Immer Vorher/Nachher mit gleichen Seeds vergleichen und im PR als Tabelle zeigen (Boss, Profil, Median-Level, Versuche, Siege).
- Ergebnis gegen die Ziele in Abschnitt 2 bewerten: Welche Ziele näher, welche weiter weg.

---

## 5. Entscheidungen und offene Widersprüche

Entschieden (Lutz, 14.12.2026):
- **Prestige** „new journey“ kommt erst in V5, nicht in V3.
- **Zeitungsbericht** über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2 (Aufgabe unter V2).

Noch offen:
- **GDD veraltet:** „Nächster Schritt (Stand 04.12.2026)“ und der offene Punkt „Chair Eileen und Big Gaz fallen bei Level 140–200“ stammen aus älteren Ständen.
