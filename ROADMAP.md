# Nieselburg – Roadmap

Zielvorgaben für die Weiterentwicklung, auch für einen Agenten, der selbständig daran arbeitet. Hier stehen **Ziele und Grenzen**, nicht der Weg: Wie ein Ziel erreicht wird (Inhalte, Werte, Grafik, Texte), entscheidet der Bearbeiter selbst, solange er die Grenzen einhält.

Stand: 16.12.2026, live und Testfassung 0.131 (Paket 1 abgeschlossen, PR 6–13). Lutz pflegt diese Datei; Ziele werden abgehakt, wenn der Nachweis in einem gemergten PR steht.

Quellen, in dieser Reihenfolge: diese Datei → Code in `src/game/` → GDD (Projektdateien, Abschnitt „Aktueller Stand“ gilt vor älteren Abschnitten). Widersprüche zwischen Code und GDD im PR benennen, nicht stillschweigend auflösen.

---

## 0. Als Nächstes / Notizen für den Agenten

Hier steuert Lutz den regelmäßigen Agenten (läuft zweimal täglich, etwa 6 und 18 Uhr). Der Agent liest diesen Abschnitt bei jedem Lauf zuerst und neu. Was hier steht, geht vor der Reihenfolge in Abschnitt 3.

**Als Nächstes (oben = zuerst):**
1. ~~Abschnitt 3, Paket 1 abhaken~~ (erledigt 16.12.2026: S1, S2, K1, I2, A2, P4 und der Abschluss sind abgehakt; was davon noch offen ist, steht in Paket 1 unter „Rest aus Paket 1“).
2. **B2 Klassenabstand bei Big Gaz** (vereinbart mit Lutz am 15.12.2026 als nächster Balance-Schritt): Im Release-Lauf 0.131 (`test/node/results-0131-release.jsonl`, PR 12) schaffen Bodyguard (1/3), Sentry (2/5), Juggernaut (2/3) und Bulldozer (3/5) Big Gaz im Profil strong zu selten; die Median-Siegstufen liegen zwischen 194 und 274 (Ziel höchstens 30 auseinander). Diese Klassen über Klassentrees stärken, nicht über Bosswerte; mit dem Bot prüfen, zuerst nur in der Testfassung.
3. Paket 2 (T1–T3): Werkzeug für den Agenten.
4. Danach Paket 3 (Ausrüstung mit komplexen Boni), dann Paket 4 (V3: Regionenwahl per Bus und erste Region Hafenost, siehe „V3 – Die Stadt“ in Abschnitt 4 und Entscheidungen in Abschnitt 6), dann Paket 5 (Grafik-Update).

**Notizen für den Agenten** (Lutz trägt hier Wünsche, Verbote und Rückmeldungen ein):
- **Eigene Aufgaben (Lutz, 15.12.2026):** Der Agent darf neben den Paketen selbst wählen, was sinnvoll ist, solange es in die Richtung der Roadmap passt. Beispiele: Wiki, Erklärungen beim ersten Mal und Stamps auf den neuen Stand bringen; Bugs suchen (Tests, Bot, durchklicken) und beheben; zwischendurch Sprites, UI und Grafiken ergänzen. Etwa jeder dritte Lauf darf so eine eigene Aufgabe sein. In der Zusammenfassung sagt der Agent kurz, was er selbst gewählt hat und warum.
- **Technikwechsel (Lutz, 15.12.2026):** Der Agent beobachtet, ob TypeScript und der jetzige Build (einzelne HTML-Dateien) noch tragen, z. B. für App (Capacitor) und Steam. Wenn ein Wechsel sinnvoll wird, legt er ihn als Vorschlag mit Begründung, Aufwand und Plan vor (offener PR oder Frage an Lutz) und baut ihn nicht selbst um, weil das ein großes neues System ist.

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
  - strong +0–5 %, medium etwa 20 % schlechter als strong, weak etwa 40 % schlechter als strong (Lutz, 15.12.2026; vorher medium +10 %, weak +20–30 %).
  - Gemessen als Median-Level beim ersten Sieg im Verhältnis zu strong: medium braucht etwa das 1,2-fache, weak etwa das 1,4-fache von strongs Level. Bei strong +0–5 % heißt das etwa medium +20–25 %, weak +40–45 % über dem Boss-Level, weak mit spürbarem Farmen.
  - Stand 0.131 (`test/node/results-0131-release.jsonl`): medium +0–6 %, weak +6–12 %. Die Profile liegen also viel zu nah an strong. Weg dahin: Bot-Profile in `test/sim2.js` realistischer (schwächer) machen, nicht die Bosswerte ändern.
  - Grenzen: weak ohne Farmen = zu leicht; strong über +15 % = zu schwer.
  - Stand 14.12. (Morna-Lauf): Big Gaz strong L203 (−6 %), medium 216 (+0 %), weak 222 (+3 %). Bei Big Red und Saint Pidge liegen alle Profile eng beieinander. Die Profile müssen also über bessere bzw. schlechtere Builds auseinanderrücken, nicht über Bosswerte.
- [ ] **B2 Klassenabstand bei Big Gaz:** Jede der 21 Klassen schafft Big Gaz im Profil strong in mindestens 4 von 5 Läufen, medium in mindestens 3 von 5. Median-Level beim Sieg aller Klassen höchstens 30 Level auseinander (strong).
- [ ] **B3 Chair Eileen als Schadensprüfung (offene Frage):** Squatter, Forager und Bulldozer scheitern vor allem an Eileen (3-Minuten-Grenze, Max-Schaden bei Level 200 etwa 950–1.350 statt über 2.000 bei Slugger-Builds).
  - Ziel: diese drei schaffen Eileen in mindestens 4 von 5 strong-Läufen, ohne Eileens Werte zu ändern.
  - Erlaubte Hebel: Klassentrees, Talentnetz, Items, Sets, Essen, Bot-Logik. **Offen für Lutz:** Soll Eileen absichtlich eine Schadensprüfung bleiben (dann brauchen Verteidigungsklassen einen eigenen Weg zu Schaden), oder soll sie über eine andere Mechanik auch mit Überleben schaffbar sein? Bis zur Entscheidung nur den ersten Weg verfolgen.
- [x] **B4 Keine Ausreißer nach oben:** (0.131, PR 12: stärkste Klasse im Median −9,8 % unter Big Gaz, Grenze −15 %) Keine Klasse gewinnt Big Gaz im Median mehr als 15 % unter dem Boss-Level (strong).
- [x] **B5 Tempo:** (0.131, PR 12: strong Level 100 im Median nach 17,5 h, Big Gaz nach 63,5 h) strong erreicht Level 100 nach höchstens 20 h und Big Gaz nach 60–120 h Spielzeit.
- [ ] **B6 Nackt-Lauf als Untergrenze:** Mit `BOT_NAKED=1` wird Big Red noch geschafft, die späten Bosse nicht (Ausrüstung muss zählen).

---

## 3. Arbeitspakete in dieser Reihenfolge (Lutz, 14.12.2026)

Pakete nacheinander abarbeiten, innerhalb eines Pakets in beliebiger Reihenfolge, je Punkt ein eigener PR. Herkunft der Kürzel: Dokument „Nieselburg – Roadmap-Vorschläge“ (Projektdateien). Die Namen sind Vorschläge und dürfen geändert werden.

### Paket 1 – V2-Abschluss (Ziel: Release-Kandidat 0.131)

- [x] **S1 Zeitung nach Big Gaz:** (PR 6, seit 0.131 im Code) Saint Pidge bekommt einen eigenen Abschluss, der zum Seniorenheim überleitet; der Bericht über den „bereinigten“ Platz kommt nach Big Gaz (siehe V2 unten).
- [x] **S2 Entscheidung im Seniorenheim:** (PR 7, seit 0.131 im Code) Nach Chair Eileen will Mrs Birzer Unterlagen aus dem Büro, um das Heim in Wohnungen umzuwandeln. Wahl „Straße“ (Eileen warnen: Bewohner werden Verbündete, Rabatt im Walentino) oder „Birzer“ (viele Münzen, Wohnungs-Upgrade). Wahl endgültig für den Durchgang, gespeichert als Ruf-Wert für V4.
- [x] **K1 Schaden aus Verteidigung:** (PR 2, 4, 5; Squatter: Armour als Schaden `defDmg` am Start und auf Possession/Squatter’s Rights/Found Plywood; Forager: Max HP als Schaden `hpdmg` auf Foraged Lunch; Bulldozer: Armour als Dornen `thornsArm` auf Hard Hat; Lutz, 15.12.2026: die Dornen reichen als Schaden aus Verteidigung, kein direkter Umrechnungs-Notable nötig) Squatter, Forager und Bulldozer bekommen je ein Notable, das Armour, Max HP oder Heilung in Schaden umrechnet. Erfolgsmaß: Roadmap-Ziel B3. Stand 14.12.: PR 4 (HP/Armour-Bonus für Bulldozer, Squatter, Forager) ist gemergt, PR 5 (Squatter: +20 % Armour als Schaden) offen; darauf aufbauen, nicht doppelt bauen.
- [x] **I2 Gadgets gegen Boss-Mechaniken:** (PR 9, seit 0.131 im Code) einmal pro Bosskampf nutzbare Gegenstände (z. B. Schirm gegen Big Gaz' Dose, Pfeife gegen Eileens Pflegekraft, Spikes gegen den Schwarm von Saint Pidge), bei Morna oder von Mietern. Bosswerte bleiben unverändert.
- [x] **A2 Abschluss-Gazette:** (PR 8, seit 0.131 im Code) eigene Titelseite nach Big Gaz mit Foto von Mrs Birzer und Kleinanzeigen, die Folgen zeigen (Mieter, Mieten, S2-Wahl); baut auf der vorhandenen Gazette auf.
- [x] **P4 Komfort fürs Idlen:** (PR 10, seit 0.131 im Code) Einkaufsliste bei Morna (Essen automatisch nachkaufen), Boss nach der Abklingzeit automatisch erneut herausfordern (abschaltbar), Hinweis, wenn ein Gebiet keine XP mehr bringt.
- [x] Abschluss: Balance-Ziele B1–B6 prüfen, „What's new“ schreiben, Lutz um Freigabe für live bitten (PR 12, 13; 0.131 live seit 15.12.2026).
- **Rest aus Paket 1** (geprüft 16.12.2026 gegen Code und `test/node/results-0131-release.jsonl`):
  - B1 offen: medium und weak liegen viel zu nah an strong (Weg: Bot-Profile schwächer, siehe B1).
  - B2 offen: Bodyguard, Sentry, Juggernaut, Bulldozer schaffen Big Gaz in strong zu selten; Siegstufen 194–274 (Abschnitt 0, Punkt 2).
  - B3 offen: Erfolgsmaß von K1; im Release-Lauf nicht getrennt ausgewertet. Für den Bulldozer zählen die Dornen aus Armour als Schaden aus Verteidigung (Lutz, 15.12.2026).
  - B6 offen: kein Nackt-Lauf mit 0.131.
  - V2-Ziele zu Mietern und Fischen/Gärtnern sind ungeprüft, weil der Bot weder Mieter-Aufträge noch Fischen/Gärtnern spielt (Abschnitt 4, V2).

### Paket 2 – Werkzeug für den Agenten

- [ ] **T1 Mehr Prüfung bei PRs:** `.github/workflows/check.yml` um `check.py`, `ui.py` und einen kurzen Bot-Lauf mit festen Seeds erweitern; Bot-Ergebnis als Kommentar oder Job-Zusammenfassung.
- [ ] **T2 Balance-Bericht:** Skript, das zwei Bot-Ergebnisdateien vergleicht und eine Vorher/Nachher-Tabelle gegen die Ziele B1–B6 ausgibt.
- [ ] **T3 Tests:** Node-Tests für Trefferchance, Armour, XP-Kurve und das Laden alter Spielstände.
- Danach kann der regelmäßige Agent starten (Einrichtung durch Lutz bzw. den Projekt-Assistenten).

### Paket 3 – Ausrüstung mit komplexen Boni (Lutz, 15.12.2026)

Ziel: Beute, die zum Basteln am Build einlädt, ähnlich wie Diablo oder Path of Exile (eigene Umsetzung, keine fremden Namen). Kommt vor der Regionenwahl, damit die neuen Regionen schon mit dem neuen Beutesystem gebaut werden. Baut auf dem auf, was es schon gibt: Seltenheitsstufen `RAR` (Junk bis Urban Legend) mit Zusatzwerten und Specials, Sets und Lootfilter in `src/game/07-items.ts`.

# Nieselburg – Roadmap

Zielvorgaben für die Weiterentwicklung, auch für einen Agenten, der selbständig daran arbeitet. Hier stehen **Ziele und Grenzen**, nicht der Weg: Wie ein Ziel erreicht wird (Inhalte, Werte, Grafik, Texte), entscheidet der Bearbeiter selbst, solange er die Grenzen einhält.

Stand: 16.12.2026, live und Testfassung 0.131 (Paket 1 abgeschlossen, PR 6–13). Lutz pflegt diese Datei; Ziele werden abgehakt, wenn der Nachweis in einem gemergten PR steht.

Quellen, in dieser Reihenfolge: diese Datei → Code in `src/game/` → GDD (Projektdateien, Abschnitt „Aktueller Stand“ gilt vor älteren Abschnitten). Widersprüche zwischen Code und GDD im PR benennen, nicht stillschweigend auflösen.

---

## 0. Als Nächstes / Notizen für den Agenten

Hier steuert Lutz den regelmäßigen Agenten (läuft zweimal täglich, etwa 6 und 18 Uhr). Der Agent liest diesen Abschnitt bei jedem Lauf zuerst und neu. Was hier steht, geht vor der Reihenfolge in Abschnitt 3.

**Als Nächstes (oben = zuerst):**
1. ~~Abschnitt 3, Paket 1 abhaken~~ (erledigt 16.12.2026: S1, S2, K1, I2, A2, P4 und der Abschluss sind abgehakt; was davon noch offen ist, steht in Paket 1 unter „Rest aus Paket 1“).
2. **B2 Klassenabstand bei Big Gaz** (vereinbart mit Lutz am 15.12.2026 als nächster Balance-Schritt): Im Release-Lauf 0.131 (`test/node/results-0131-release.jsonl`, PR 12) schaffen Bodyguard (1/3), Sentry (2/5), Juggernaut (2/3) und Bulldozer (3/5) Big Gaz im Profil strong zu selten; die Median-Siegstufen liegen zwischen 194 und 274 (Ziel höchstens 30 auseinander). Diese Klassen über Klassentrees stärken, nicht über Bosswerte; mit dem Bot prüfen, zuerst nur in der Testfassung.
3. Paket 2 (T1–T3): Werkzeug für den Agenten.
4. Danach Paket 3 (Ausrüstung mit komplexen Boni), dann Paket 4 (V3: Regionenwahl per Bus und erste Region Hafenost, siehe „V3 – Die Stadt“ in Abschnitt 4 und Entscheidungen in Abschnitt 6), dann Paket 5 (Grafik-Update).

**Notizen für den Agenten** (Lutz trägt hier Wünsche, Verbote und Rückmeldungen ein):
- **Eigene Aufgaben (Lutz, 15.12.2026):** Der Agent darf neben den Paketen selbst wählen, was sinnvoll ist, solange es in die Richtung der Roadmap passt. Beispiele: Wiki, Erklärungen beim ersten Mal und Stamps auf den neuen Stand bringen; Bugs suchen (Tests, Bot, durchklicken) und beheben; zwischendurch Sprites, UI und Grafiken ergänzen. Etwa jeder dritte Lauf darf so eine eigene Aufgabe sein. In der Zusammenfassung sagt der Agent kurz, was er selbst gewählt hat und warum.
- **Technikwechsel (Lutz, 15.12.2026):** Der Agent beobachtet, ob TypeScript und der jetzige Build (einzelne HTML-Dateien) noch tragen, z. B. für App (Capacitor) und Steam. Wenn ein Wechsel sinnvoll wird, legt er ihn als Vorschlag mit Begründung, Aufwand und Plan vor (offener PR oder Frage an Lutz) und baut ihn nicht selbst um, weil das ein großes neues System ist.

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
  - strong +0–5 %, medium etwa 20 % schlechter als strong, weak etwa 40 % schlechter als strong (Lutz, 15.12.2026; vorher medium +10 %, weak +20–30 %).
  - Gemessen als Median-Level beim ersten Sieg im Verhältnis zu strong: medium braucht etwa das 1,2-fache, weak etwa das 1,4-fache von strongs Level. Bei strong +0–5 % heißt das etwa medium +20–25 %, weak +40–45 % über dem Boss-Level, weak mit spürbarem Farmen.
  - Stand 0.131 (`test/node/results-0131-release.jsonl`): medium +0–6 %, weak +6–12 %. Die Profile liegen also viel zu nah an strong. Weg dahin: Bot-Profile in `test/sim2.js` realistischer (schwächer) machen, nicht die Bosswerte ändern.
  - Grenzen: weak ohne Farmen = zu leicht; strong über +15 % = zu schwer.
  - Stand 14.12. (Morna-Lauf): Big Gaz strong L203 (−6 %), medium 216 (+0 %), weak 222 (+3 %). Bei Big Red und Saint Pidge liegen alle Profile eng beieinander. Die Profile müssen also über bessere bzw. schlechtere Builds auseinanderrücken, nicht über Bosswerte.
- [ ] **B2 Klassenabstand bei Big Gaz:** Jede der 21 Klassen schafft Big Gaz im Profil strong in mindestens 4 von 5 Läufen, medium in mindestens 3 von 5. Median-Level beim Sieg aller Klassen höchstens 30 Level auseinander (strong).
- [ ] **B3 Chair Eileen als Schadensprüfung (offene Frage):** Squatter, Forager und Bulldozer scheitern vor allem an Eileen (3-Minuten-Grenze, Max-Schaden bei Level 200 etwa 950–1.350 statt über 2.000 bei Slugger-Builds).
  - Ziel: diese drei schaffen Eileen in mindestens 4 von 5 strong-Läufen, ohne Eileens Werte zu ändern.
  - Erlaubte Hebel: Klassentrees, Talentnetz, Items, Sets, Essen, Bot-Logik. **Offen für Lutz:** Soll Eileen absichtlich eine Schadensprüfung bleiben (dann brauchen Verteidigungsklassen einen eigenen Weg zu Schaden), oder soll sie über eine andere Mechanik auch mit Überleben schaffbar sein? Bis zur Entscheidung nur den ersten Weg verfolgen.
- [x] **B4 Keine Ausreißer nach oben:** (0.131, PR 12: stärkste Klasse im Median −9,8 % unter Big Gaz, Grenze −15 %) Keine Klasse gewinnt Big Gaz im Median mehr als 15 % unter dem Boss-Level (strong).
- [x] **B5 Tempo:** (0.131, PR 12: strong Level 100 im Median nach 17,5 h, Big Gaz nach 63,5 h) strong erreicht Level 100 nach höchstens 20 h und Big Gaz nach 60–120 h Spielzeit.
- [ ] **B6 Nackt-Lauf als Untergrenze:** Mit `BOT_NAKED=1` wird Big Red noch geschafft, die späten Bosse nicht (Ausrüstung muss zählen).

---

## 3. Arbeitspakete in dieser Reihenfolge (Lutz, 14.12.2026)

Pakete nacheinander abarbeiten, innerhalb eines Pakets in beliebiger Reihenfolge, je Punkt ein eigener PR. Herkunft der Kürzel: Dokument „Nieselburg – Roadmap-Vorschläge“ (Projektdateien). Die Namen sind Vorschläge und dürfen geändert werden.

### Paket 1 – V2-Abschluss (Ziel: Release-Kandidat 0.131)

- [x] **S1 Zeitung nach Big Gaz:** (PR 6, seit 0.131 im Code) Saint Pidge bekommt einen eigenen Abschluss, der zum Seniorenheim überleitet; der Bericht über den „bereinigten“ Platz kommt nach Big Gaz (siehe V2 unten).
- [x] **S2 Entscheidung im Seniorenheim:** (PR 7, seit 0.131 im Code) Nach Chair Eileen will Mrs Birzer Unterlagen aus dem Büro, um das Heim in Wohnungen umzuwandeln. Wahl „Straße“ (Eileen warnen: Bewohner werden Verbündete, Rabatt im Walentino) oder „Birzer“ (viele Münzen, Wohnungs-Upgrade). Wahl endgültig für den Durchgang, gespeichert als Ruf-Wert für V4.
- [x] **K1 Schaden aus Verteidigung:** (PR 2, 4, 5; Squatter: Armour als Schaden `defDmg` am Start und auf Possession/Squatter’s Rights/Found Plywood; Forager: Max HP als Schaden `hpdmg` auf Foraged Lunch; Bulldozer: Armour als Dornen `thornsArm` auf Hard Hat; Lutz, 15.12.2026: die Dornen reichen als Schaden aus Verteidigung, kein direkter Umrechnungs-Notable nötig) Squatter, Forager und Bulldozer bekommen je ein Notable, das Armour, Max HP oder Heilung in Schaden umrechnet. Erfolgsmaß: Roadmap-Ziel B3. Stand 14.12.: PR 4 (HP/Armour-Bonus für Bulldozer, Squatter, Forager) ist gemergt, PR 5 (Squatter: +20 % Armour als Schaden) offen; darauf aufbauen, nicht doppelt bauen.
- [x] **I2 Gadgets gegen Boss-Mechaniken:** (PR 9, seit 0.131 im Code) einmal pro Bosskampf nutzbare Gegenstände (z. B. Schirm gegen Big Gaz' Dose, Pfeife gegen Eileens Pflegekraft, Spikes gegen den Schwarm von Saint Pidge), bei Morna oder von Mietern. Bosswerte bleiben unverändert.
- [x] **A2 Abschluss-Gazette:** (PR 8, seit 0.131 im Code) eigene Titelseite nach Big Gaz mit Foto von Mrs Birzer und Kleinanzeigen, die Folgen zeigen (Mieter, Mieten, S2-Wahl); baut auf der vorhandenen Gazette auf.
- [x] **P4 Komfort fürs Idlen:** (PR 10, seit 0.131 im Code) Einkaufsliste bei Morna (Essen automatisch nachkaufen), Boss nach der Abklingzeit automatisch erneut herausfordern (abschaltbar), Hinweis, wenn ein Gebiet keine XP mehr bringt.
- [x] Abschluss: Balance-Ziele B1–B6 prüfen, „What's new“ schreiben, Lutz um Freigabe für live bitten (PR 12, 13; 0.131 live seit 15.12.2026).
- **Rest aus Paket 1** (geprüft 16.12.2026 gegen Code und `test/node/results-0131-release.jsonl`):
  - B1 offen: medium und weak liegen viel zu nah an strong (Weg: Bot-Profile schwächer, siehe B1).
  - B2 offen: Bodyguard, Sentry, Juggernaut, Bulldozer schaffen Big Gaz in strong zu selten; Siegstufen 194–274 (Abschnitt 0, Punkt 2).
  - B3 offen: Erfolgsmaß von K1; im Release-Lauf nicht getrennt ausgewertet. Für den Bulldozer zählen die Dornen aus Armour als Schaden aus Verteidigung (Lutz, 15.12.2026).
  - B6 offen: kein Nackt-Lauf mit 0.131.
  - V2-Ziele zu Mietern und Fischen/Gärtnern sind ungeprüft, weil der Bot weder Mieter-Aufträge noch Fischen/Gärtnern spielt (Abschnitt 4, V2).

### Paket 2 – Werkzeug für den Agenten

- [ ] **T1 Mehr Prüfung bei PRs:** `.github/workflows/check.yml` um `check.py`, `ui.py` und einen kurzen Bot-Lauf mit festen Seeds erweitern; Bot-Ergebnis als Kommentar oder Job-Zusammenfassung.
- [ ] **T2 Balance-Bericht:** Skript, das zwei Bot-Ergebnisdateien vergleicht und eine Vorher/Nachher-Tabelle gegen die Ziele B1–B6 ausgibt.
- [ ] **T3 Tests:** Node-Tests für Trefferchance, Armour, XP-Kurve und das Laden alter Spielstände.
- Danach kann der regelmäßige Agent starten (Einrichtung durch Lutz bzw. den Projekt-Assistenten).

### Paket 3 – Ausrüstung mit komplexen Boni (Lutz, 15.12.2026)

Ziel: Beute, die zum Basteln am Build einlädt, ähnlich wie Diablo oder Path of Exile (eigene Umsetzung, keine fremden Namen). Kommt vor der Regionenwahl, damit die neuen Regionen schon mit dem neuen Beutesystem gebaut werden. Baut auf dem auf, was es schon gibt: Seltenheitsstufen `RAR` (Junk bis Urban Legend) mit Zusatzwerten und Specials, Sets und Lootfilter in `src/game/07-items.ts`.

- [ ] **E0 Gemeinsame Werte-Liste und Talentbaum-Umbau (zuerst, Lutz, 15.12.2026):** Items und Talentbaum sprechen dieselbe Sprache. Eine Datentabelle aller Werte (heute die Effekt-Texte in `EFF`, `07-items.ts`, rund 95 Schlüssel, erweitert um z. B. Gesundheitsregeneration, Angriffstempo, mehr Rage/Nerve/Mana-Gewinn) mit klarer Unterscheidung „+“ (flach), „increased“ (addiert) und „more“ (multipliziert). Der Talentbaum (`12-talent-web.ts`, Klassentrees in `13-classes.ts`) wird gründlich überarbeitet, nach PoE-Vorbild: kleine Knoten mit einfachen Werten, Notables mit stärkeren oder bedingten Boni, Keystones mit Regeländerungen. Lutz will das ordentlich und genau: Der Bearbeiter darf dafür viel umbauen und neue Boni einführen. Grenzen: Bosswerte bleiben unverändert; Spielstände laden weiter (verteilte Punkte werden bei Bedarf kostenlos zurückgesetzt, mit Hinweis an den Spieler); Vorher/Nachher-Bot-Lauf mit allen 21 Klassen, die Ziele B1–B6 dürfen nicht schlechter werden. Darf auf mehrere PRs verteilt werden (z. B. erst Werte-Liste, dann Baum, dann Klassentrees). Ergänzung (Lutz, 15.12.2026): Der Bearbeiter denkt sich selbst neue Boni und passende Knoten aus; die sechs Grundrichtungen des Baums (Muscle, Aim, Hustle, Scrounging, Thick Skin, Stamina) und damit die 21 Klassen aus ihren Kombinationen bleiben erhalten.
- [ ] **E1 Affixe mit Wertestufen (nutzen die Werte aus E0):** Zufällige Präfixe und Suffixe als Datentabelle (eigene Namen), jede mit Wertestufen, die vom Item-Level abhängen; Anzahl der Affixe je Seltenheitsstufe. Bestehende Items und Spielstände laden weiter (alte Zusatzwerte bleiben gültig oder werden umgerechnet).
- [ ] **E2 Uniques:** einige feste Einzelstücke mit eigenem Namen, Text und einem besonderen Effekt, der einen Build verändert (nicht nur größere Zahlen).
- [ ] **E3 Umwürfeln und Verbessern:** bei den Mietern. Freigeschaltet erst nach Big Gaz, mit den Regionen (Paket 4); in Paket 3 gebaut und gesperrt, wenn die Regionen noch fehlen. Kern (Lutz, 15.12.2026): alle Boni gegen Münzen neu würfeln, beliebig oft; gesperrte Affixe bleiben stehen, jeder Lock erhöht den Preis deutlich. Kosten steigen mit Item-Level und Seltenheit, damit Münzen bis ins Spätspiel einen Zweck haben. Weitere Optionen (Wertestufe anheben, Affix hinzufügen) dürfen Materialien kosten.
- [ ] **E4 Anzeige und Lootfilter:** Affixe mit Stufe im Tooltip, Vergleich mit getragenem Teil, Lootfilter kann nach Affixen filtern.
- [ ] **E5 Bot spielt das System:** Der Bot bewertet Affixe, rüstet sinnvoll aus und nutzt das Umwürfeln, damit sich das System mit B1–B6 balancen lässt. Vorher/Nachher-Lauf im PR.
- **Vorgaben (Lutz, 15.12.2026):** Die Drop-Rate bleibt wie jetzt (Beute ist selten). Es geht um die Werte auf den Items: viele Affixe mit Wertestufen wie in Path of Exile. Affixnamen mit Humor, passend zum Ton des Spiels (eigene Namen). Umwürfeln ist ein dauerhafter Münzfresser: Die Boni eines Items lassen sich jederzeit gegen Münzen neu würfeln; einzelne Affixe kann man sperren (Lock), jeder Lock macht den Wurf teurer. Umwürfeln wird erst nach Big Gaz freigeschaltet, in den Regionen (Lutz, 15.12.2026); vorher gibt es Affixe nur so, wie sie droppen.
- Später: Die Fraktionen in V4 bringen eigene Affixe und Rezepte (siehe V4); Sockel und Gems kommen mit den Regionen (Paket 4, E6).

### Paket 4 – V3, erste Region (freigegeben: Region Hafenost; Prestige weiterhin erst V5)

V3 ist eine **Entscheidung** (Lutz, 15.12.2026), siehe „V3 – Die Stadt“ unten. Paket 4 baut die Wahl und die erste Region; die übrigen Regionen sind gesperrt, bis sie gebaut sind („Bus not running yet“).

- [ ] **A1 Stadtkarte und Busnetz:** Pixel-Karte von Nieselburg, angelehnt an Regensburg, mit Kumpfmühl (Block, Marktplatz, Straße) als Ausgangspunkt und Buslinien in die Regionen. Nach Big Gaz wählt man an der Bushaltestelle eine Linie; die Wahl gilt, bis die Region aufgeräumt ist (`st.region`, eigene Datentabelle `REGIONS`); bis dahin fallen die anderen Linien weg, danach fahren sie wieder, zu den Konkurrenten. Bestätigung wie bei Mietern und der Sunny-Days-Wahl.
- [ ] **Story der Wahl:** Mrs Birzer „expandiert“: Sie kauft in der Region ein, die der Held aufräumt; Tagebuch und Gazette erzählen das. Die nicht gewählten Regionen bekommen einen kurzen Abschiedstext (z. B. ein Bus, der ohne einen abfährt).
- [ ] **R1 Region Hafenost** (Vorbild Osthafen und Gewerbegebiete im Osten): Retail Park, Distribution Centre, Harbour Cranes, Night Depot (etwa Level 230–300 als erster Abschnitt) mit Gegnern über `FOE_CURVE`, Items, Tagebuch, Bühnen. Boss „Shift Supervisor Unit 9“: Werte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] **I4 Erstes V3-Set** (8 Teile, Thema Hafenost).
- [ ] **E6 Sockel und Gems** (Lutz, 15.12.2026): Items aus den Regionen haben Sockel, in die Gems kommen. Das Gem-Design (Arten, Wirkung, Herkunft, Verbinden oder Aufwerten) entwirft der Bearbeiter selbst, mit Humor-Namen; als Datentabelle, mit Bot-Unterstützung und Vorher/Nachher-Lauf.
- [ ] **K3 Klassentrees bis Level 300** ausfüllen, mit dem Bot gegen den neuen Boss geprüft.
- [ ] **P1 Nebenjob Scavenging** mit eigenem Level, liefert Materialien für die Mieter.
- [ ] **M3 Bingo im Seniorenheim:** einmal am Tag, ohne Einsatz, nach Chair Eileen; Kekse und Tratsch, der Tagebuchseiten freischaltet.

### Paket 5 – Grafik-Update (nach der ersten Region Hafenost, Lutz, 15.12.2026)

- [ ] **G1 Sprites:** Gegner- und Item-Sprites überarbeiten und ergänzen, einheitlicher Stil (16×16 Icons, 24×24 Figuren), über die Skripte in `art/`.
- [ ] **G2 Portraits:** Portraits für Story-Figuren und Mieter überarbeiten.
- [ ] **G3 Pixelrahmen und UI:** Pixelrahmen, Karten und Bühnen im 16-Bit-Stil vereinheitlichen.
- Kleine UI-Verbesserungen sind jederzeit nebenbei erlaubt, wenn sie in einen PR zum jeweiligen Thema passen.

Vorrat für spätere Pakete (nicht ohne Lutz' Auswahl beginnen): weitere Regionen R2–R5, G5, G6, P2, P3, P5, P6, M1, M2, M4, M5, S3–S5, I1, I3, I5, K2, K4, K5, A3–A5, T4, T5.

---

## 4. Versionsziele

### V2 – Rest (Marktplatz, Straße, Seniorenheim)

Inhaltlich steht V2 im Code bis Big Gaz und dem Bus. Ziel ist, V2 rund und für die Hauptadresse reif zu machen.

- [ ] Alle Balance-Ziele aus Abschnitt 2 erfüllt.
- [ ] Jedes V2-Gebiet hat Tagebucheintrag, Bühne, Legenden, Wiki-Seite und Pest-diary-Einträge; `test/ui.py` klickt alle durch.
- [ ] Jeder der 5 Mieter (Zomaco, Phone Damage, Kerfuffle Laserworks, Batrick, Vend & Pray) hat 10 Stufen mit Aufträgen, die im Bot in 250 h bis mindestens Stufe 6 erreichbar sind.
- [ ] Fischen und Gärtnern lohnen sich nachweisbar (mindestens ein Material oder Gegenstand, das ein Mieter-Auftrag braucht, ohne Alternative). Optional: Bot kann fischen und gärtnern.
- [x] **Zeitungsbericht verschieben (Lutz, 14.12.2026):** (PR 6) Der Bericht über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2, nicht mehr nach Saint Pidge. Im Code 0.130 steht er noch im Story-Text nach Saint Pidge (`src/game/14-story.ts`, `pidge`). Umbauen auf: Saint Pidge → Seniorenheim → Chair Eileen → Big Gaz → Zeitungsbericht → Bus. Saint Pidge braucht dafür einen eigenen Abschluss-Text, der zum Seniorenheim überleitet; Tagebuch und Gazette passend anpassen.
- [x] Ende von V2 erzählt: Big Gaz, Zeitungsbericht, Bus; Hinweis auf V3 sichtbar. (PR 6, 8)
- [x] Release-Kandidat 0.13x für die Hauptadresse (0.131 live, PR 12, 13): Changelog („What's new“), keine Konsolenfehler, Handy flüssig. Freigabe für live gibt nur Lutz.

### V3 – Die Stadt: eine Region pro Durchgang (Lutz, 15.12.2026)

**Grundidee:** Nach Big Gaz fährt der Held mit dem Bus aus Kumpfmühl in eine Region der Stadt. Die Wahl ist eine Entscheidung: Mrs Birzer expandiert in genau diese Region, nachdem der Held sie aufgeräumt hat; die anderen Regionen fallen erst einmal weg und kommen nach dem Aufräumen mit neuen, stärkeren Konkurrenten zurück (siehe unten). Mit Prestige (V5) wählt man neu. Die Karte lehnt sich an Regensburg an, im Spiel mit verdrehten Namen nah am Original, so wie Weinburging für Burgweinting (Lutz, 15.12.2026). Echte Geschäfte, Firmen oder Personen kommen nicht vor.

Regionen (Vorschläge; Namen und Auswahl entscheidet Lutz):

| Nr | Region (Spielname) | Vorbild in Regensburg | Thema und Gegner | Was Mrs Birzer daraus macht |
| --- | --- | --- | --- | --- |
| R1 | Hafenost | Osthafen, Gewerbe im Osten | Lager, Paketroboter, Hafenkräne, Nachtschicht | Logistikpark „mit Wohnen am Wasser“ |
| R2 | Stadtalt | Altstadt mit Dom und Steinerner Brücke | Reisegruppen, Straßenmusiker, Stadtführer, Kopfsteinpflaster | Ferienwohnungen in jedem zweiten Haus |
| R3 | Hofamstadt | Stadtamhof und die Wöhrde | Kneipen, Studierende, Hochwasser, Schwäne | Luxuslofts mit Flussblick |
| R4 | Berggalgen | Galgenberg mit Uni und Hochschule | WGs, Labore, Mensa, Prüfungsstress | Mikro-Apartments zu Wucherpreisen |
| R5 | Weinburging | Burgweinting und Neubaugebiete im Süden | Musterhäuser, Vorgartenwettbewerbe, Lastenräder, Eigentümerversammlung | noch mehr Neubau |

Namen: Weinburging steht fest (Lutz). Hafenost, Stadtalt, Hofamstadt und Berggalgen sind Vorschläge nach demselben Muster (Silben vertauscht); Lutz entscheidet.

**Gegner-Stil (Lutz, 15.12.2026):** In den Regionen ausgefallenere, alberne Gegner wie die Automaten: Alltagsdinge, die lebendig oder größenwahnsinnig geworden sind, keine gewöhnlichen Schläger. Ideen je Region (Vorrat, keine Pflicht):

| Region | Gegner-Ideen |
| --- | --- |
| Hafenost | Parcel That Delivers Itself, Forklift with Feelings, Self-Checkout Uprising, Pallet Mimic, Lost Container Hermit |
| Stadtalt | Souvenir Gargoyle, Self-Guided Audio Tour, Selfie Stick Swarm, Cobblestone That Trips Back, Haunted Sausage Stand |
| Hofamstadt | Swan with a Grudge, Flood Barrier Golem, Last-Orders Bell, Bicycle Rack Hydra, Ice Cream Queue |
| Berggalgen (Uni) | Escaped Lab Experiments: Sentient Petri Dish, Lab Rat with a PhD, Overclocked Centrifuge, Mensa Goulash (too old to die), Exam Paper Swarm; im alten Studentenwohnheim lebendig gewordenes Essen: Communal Yoghurt, Fridge Lasagne, Forgotten Kebab, Mouldy Flatmate Cheese |
| Weinburging | Robot Lawnmower, Doorbell Camera, Cargo Bike Phalanx, Show Home Mannequin, Hedge Trimmed to Perfection |

**Nach dem Aufräumen: neue Konkurrenten (Lutz, 15.12.2026):** Zuerst fallen die nicht gewählten Regionen weg. Ist die gewählte Region aufgeräumt (Boss besiegt), öffnen die anderen Regionen wieder, aber verändert: Dort haben sich inzwischen Konkurrenten von Mrs Birzer breitgemacht (andere Vermieter, Investoren, Hausverwaltungen, je Region eine eigene Firma mit eigenem Chef). Die Gegner sind schwerer, eine Stufe über dem Level-Bereich der ersten Region (etwa ab 450), und jede weitere eroberte Region hebt die nächste noch einmal an. So wird aus der einen Wahl eine Reihenfolge, und die Konkurrenten sind eine natürliche Brücke zu den Fraktionen in V4.

Ziele:
- [ ] Jede Region deckt denselben Level-Bereich ab (ab Big Gaz 230 bis etwa 450 in V3), weil man nur eine spielt; keine Region ist Pflicht für eine andere.
- [ ] Je Region 3–4 Gebiete, eigenes Gegner-Thema, Items, ein Set (8 Teile), Tagebuch und ein Boss als Roadblock; Bosswerte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] Regionen sind gleichwertig: Im Bot liegen die Profile in jeder Region bei denselben Roadblock-Zielen (B1), und die Level nach gleicher Spielzeit weichen höchstens 10 % voneinander ab.
- [ ] Die Wahl wirkt nach: Der Ruf aus S2 (Straße/Birzer) und die Region beeinflussen spätere Texte, Mieter-Anzeigen und in V4 die Fraktionen.
- [ ] Dritter Mieter-Laden öffnet (`TEN_SLOT[2]`).
- [ ] Bot kann V3 spielen (Region als Parameter, z. B. `BOT_REGION`).

### V4 – Fraktionen (**Freigabe nötig**)

**Fraktionen je Region (Lutz, 15.12.2026):** Jede Region hat ihre eigenen Fraktionen. Man muss sich dort für eine Seite entscheiden; die Seite bestimmt Boni und Möglichkeiten, etwa beim Craften (eigene Rezepte, Materialien, Mieter-Waren), und sperrt die Gegenseite (wie die Lager in Gothic, eigene Umsetzung). Die Konkurrenten aus V3 sind dabei ein natürlicher Gegenpol.

Vorschläge (je Region zwei Seiten; Namen und Auswahl entscheidet Lutz):

| Region | Seite A | Seite B | Mögliche Boni und Crafting |
| --- | --- | --- | --- |
| Hafenost | Night Shift Union (Lagerarbeiter) | Logistics Management (Schichtleitung, Paketroboter) | Union: Ausdauer, Nachtschicht-XP, Werkzeug-Rezepte; Management: Tempo, Münzen, Roboterteile |
| Stadtalt | Heritage Society (Altstadtfreunde, Stadtführer) | Holiday Let Syndicate (Ferienwohnungen) | Heritage: Antiquitäten und Rüstung; Syndicate: Miete, Münzen, Schlüssel-Gadgets |
| Hofamstadt | Pub Regulars (Stammtisch, Fischer) | Riverside Lofts (Investoren am Fluss) | Regulars: Essen, Fischen, Heilung; Lofts: Ausrüstung mit Luxus-Effekten |
| Berggalgen | Student Collective (WGs, Fachschaft) | Lab Administration (Institut, Drittmittel) | Collective: Kochen aus Resten, Gruppenboni; Lab: Experimente, Tränke, mutierte Items |
| Weinburging | Residents’ Association (Eigentümerversammlung) | Show Home Developers (Bauträger) | Association: Garten, Verteidigung, Hecken-Rezepte; Developers: Bau, Mieter-Ausbau, Münzen |

- [ ] Fraktionswahl je Region mit Ruf-Leiste; die Gegenseite wird nach der Wahl zum Gegner (eigene Aufträge, Elite-Gegner, Boss).
- [ ] Jede Seite schaltet eigene Rezepte bei den Mietern und einen eigenen Händler frei.
- [ ] Jede Seite bringt eigene Affixe und Rezepte für das Beutesystem aus Paket 3.
- [ ] Der Ruf aus S2 (Straße/Birzer) färbt die Startbeziehung: Wer zu Mrs Birzer hält, wird von Investoren-Seiten freundlicher empfangen, die Straße öffnet die Türen der anderen.
- [ ] Je Fraktion eigene Aufträge, Händler, Set und Gebiete bis etwa Level 700.
- [ ] Erster Lauf erreicht im Bot (strong, Day + Night shift) etwa Level 700 in 600–1.000 h.

### V5 – Feinschliff und Prestige „new journey“ (**Freigabe nötig**)

- [ ] Prestige „new journey“: was bleibt (Vorschlag GDD: Logbuch, Legenden, Wissen), was neu startet (Level, Mieterwahl), Fraktionen in jeder Region neu wählbar.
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

Entschieden (Lutz, 15.12.2026):
- **V3 als Entscheidung:** eine Region pro Durchgang, per Bus aus Kumpfmühl; Mrs Birzer expandiert in die gewählte Region, die anderen fallen weg. Karte angelehnt an Regensburg.
- **V3 Nachtrag (15.12.2026):** Spielnamen nah am Original (Weinburging für Burgweinting, die übrigen als Vorschlag); nach dem Aufräumen öffnen die anderen Regionen mit neuen, schwereren Konkurrenten; ausgefallenere Gegner im Stil der Automaten (Laborexperimente an der Uni, lebendiges altes Essen im Studentenwohnheim).
- **V4 Fraktionen je Region (15.12.2026):** Jede Region hat eigene Fraktionen; man entscheidet sich für eine Seite und bekommt je nach Seite andere Boni und Crafting-Möglichkeiten.

Entschieden (Lutz, 14.12.2026):
- **Prestige** „new journey“ kommt erst in V5, nicht in V3.
- **Zeitungsbericht** über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2 (Aufgabe unter V2).

Noch offen:
- **GDD veraltet:** „Nächster Schritt (Stand 04.12.2026)“ und der offene Punkt „Chair Eileen und Big Gaz fallen bei Level 140–200“ stammen aus älteren Ständen.
 Zufällige Präfixe und Suffixe als Datentabelle (eigene Namen), jede mit Wertestufen, die vom Item-Level abhängen; Anzahl der Affixe je Seltenheitsstufe. Bestehende Items und Spielstände laden weiter (alte Zusatzwerte bleiben gültig oder werden umgerechnet).
- [ ] **E2 Uniques:** einige feste Einzelstücke mit eigenem Namen, Text und einem besonderen Effekt, der einen Build verändert (nicht nur größere Zahlen).
- [ ] **E3 Umwürfeln und Verbessern:** bei den Mietern. Freigeschaltet erst nach Big Gaz, mit den Regionen (Paket 4); in Paket 3 gebaut und gesperrt, wenn die Regionen noch fehlen. Kern (Lutz, 15.12.2026): alle Boni gegen Münzen neu würfeln, beliebig oft; gesperrte Affixe bleiben stehen, jeder Lock erhöht den Preis deutlich. Kosten steigen mit Item-Level und Seltenheit, damit Münzen bis ins Spätspiel einen Zweck haben. Weitere Optionen (Wertestufe anheben, Affix hinzufügen) dürfen Materialien kosten.
- [ ] **E4 Anzeige und Lootfilter:** Affixe mit Stufe im Tooltip, Vergleich mit getragenem Teil, Lootfilter kann nach Affixen filtern.
- [ ] **E5 Bot spielt das System:** Der Bot bewertet Affixe, rüstet sinnvoll aus und nutzt das Umwürfeln, damit sich das System mit B1–B6 balancen lässt. Vorher/Nachher-Lauf im PR.
- **Vorgaben (Lutz, 15.12.2026):** Die Drop-Rate bleibt wie jetzt (Beute ist selten). Es geht um die Werte auf den Items: viele Affixe mit Wertestufen wie in Path of Exile. Affixnamen mit Humor, passend zum Ton des Spiels (eigene Namen). Umwürfeln ist ein dauerhafter Münzfresser: Die Boni eines Items lassen sich jederzeit gegen Münzen neu würfeln; einzelne Affixe kann man sperren (Lock), jeder Lock macht den Wurf teurer. Umwürfeln wird erst nach Big Gaz freigeschaltet, in den Regionen (Lutz, 15.12.2026); vorher gibt es Affixe nur so, wie sie droppen.
- Später: Die Fraktionen in V4 bringen eigene Affixe und Rezepte (siehe V4); Sockel und Gems kommen mit den Regionen (Paket 4, E6).

### Paket 4 – V3, erste Region (freigegeben: Region Hafenost; Prestige weiterhin erst V5)

V3 ist eine **Entscheidung** (Lutz, 15.12.2026), siehe „V3 – Die Stadt“ unten. Paket 4 baut die Wahl und die erste Region; die übrigen Regionen sind gesperrt, bis sie gebaut sind („Bus not running yet“).

- [ ] **A1 Stadtkarte und Busnetz:** Pixel-Karte von Nieselburg, angelehnt an Regensburg, mit Kumpfmühl (Block, Marktplatz, Straße) als Ausgangspunkt und Buslinien in die Regionen. Nach Big Gaz wählt man an der Bushaltestelle eine Linie; die Wahl gilt, bis die Region aufgeräumt ist (`st.region`, eigene Datentabelle `REGIONS`); bis dahin fallen die anderen Linien weg, danach fahren sie wieder, zu den Konkurrenten. Bestätigung wie bei Mietern und der Sunny-Days-Wahl.
- [ ] **Story der Wahl:** Mrs Birzer „expandiert“: Sie kauft in der Region ein, die der Held aufräumt; Tagebuch und Gazette erzählen das. Die nicht gewählten Regionen bekommen einen kurzen Abschiedstext (z. B. ein Bus, der ohne einen abfährt).
- [ ] **R1 Region Hafenost** (Vorbild Osthafen und Gewerbegebiete im Osten): Retail Park, Distribution Centre, Harbour Cranes, Night Depot (etwa Level 230–300 als erster Abschnitt) mit Gegnern über `FOE_CURVE`, Items, Tagebuch, Bühnen. Boss „Shift Supervisor Unit 9“: Werte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] **I4 Erstes V3-Set** (8 Teile, Thema Hafenost).
- [ ] **E6 Sockel und Gems** (Lutz, 15.12.2026): Items aus den Regionen haben Sockel, in die Gems kommen. Das Gem-Design (Arten, Wirkung, Herkunft, Verbinden oder Aufwerten) entwirft der Bearbeiter selbst, mit Humor-Namen; als Datentabelle, mit Bot-Unterstützung und Vorher/Nachher-Lauf.
- [ ] **K3 Klassentrees bis Level 300** ausfüllen, mit dem Bot gegen den neuen Boss geprüft.
- [ ] **P1 Nebenjob Scavenging** mit eigenem Level, liefert Materialien für die Mieter.
- [ ] **M3 Bingo im Seniorenheim:** einmal am Tag, ohne Einsatz, nach Chair Eileen; Kekse und Tratsch, der Tagebuchseiten freischaltet.

### Paket 5 – Grafik-Update (nach der ersten Region Hafenost, Lutz, 15.12.2026)

- [ ] **G1 Sprites:** Gegner- und Item-Sprites überarbeiten und ergänzen, einheitlicher Stil (16×16 Icons, 24×24 Figuren), über die Skripte in `art/`.
- [ ] **G2 Portraits:** Portraits für Story-Figuren und Mieter überarbeiten.
- [ ] **G3 Pixelrahmen und UI:** Pixelrahmen, Karten und Bühnen im 16-Bit-Stil vereinheitlichen.
- Kleine UI-Verbesserungen sind jederzeit nebenbei erlaubt, wenn sie in einen PR zum jeweiligen Thema passen.

Vorrat für spätere Pakete (nicht ohne Lutz' Auswahl beginnen): weitere Regionen R2–R5, G5, G6, P2, P3, P5, P6, M1, M2, M4, M5, S3–S5, I1, I3, I5, K2, K4, K5, A3–A5, T4, T5.

---

## 4. Versionsziele

### V2 – Rest (Marktplatz, Straße, Seniorenheim)

Inhaltlich steht V2 im Code bis Big Gaz und dem Bus. Ziel ist, V2 rund und für die Hauptadresse reif zu machen.

- [ ] Alle Balance-Ziele aus Abschnitt 2 erfüllt.
- [ ] Jedes V2-Gebiet hat Tagebucheintrag, Bühne, Legenden, Wiki-Seite und Pest-diary-Einträge; `test/ui.py` klickt alle durch.
- [ ] Jeder der 5 Mieter (Zomaco, Phone Damage, Kerfuffle Laserworks, Batrick, Vend & Pray) hat 10 Stufen mit Aufträgen, die im Bot in 250 h bis mindestens Stufe 6 erreichbar sind.
- [ ] Fischen und Gärtnern lohnen sich nachweisbar (mindestens ein Material oder Gegenstand, das ein Mieter-Auftrag braucht, ohne Alternative). Optional: Bot kann fischen und gärtnern.
- [x] **Zeitungsbericht verschieben (Lutz, 14.12.2026):** (PR 6) Der Bericht über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2, nicht mehr nach Saint Pidge. Im Code 0.130 steht er noch im Story-Text nach Saint Pidge (`src/game/14-story.ts`, `pidge`). Umbauen auf: Saint Pidge → Seniorenheim → Chair Eileen → Big Gaz → Zeitungsbericht → Bus. Saint Pidge braucht dafür einen eigenen Abschluss-Text, der zum Seniorenheim überleitet; Tagebuch und Gazette passend anpassen.
- [x] Ende von V2 erzählt: Big Gaz, Zeitungsbericht, Bus; Hinweis auf V3 sichtbar. (PR 6, 8)
- [x] Release-Kandidat 0.13x für die Hauptadresse (0.131 live, PR 12, 13): Changelog („What's new“), keine Konsolenfehler, Handy flüssig. Freigabe für live gibt nur Lutz.

### V3 – Die Stadt: eine Region pro Durchgang (Lutz, 15.12.2026)

**Grundidee:** Nach Big Gaz fährt der Held mit dem Bus aus Kumpfmühl in eine Region der Stadt. Die Wahl ist eine Entscheidung: Mrs Birzer expandiert in genau diese Region, nachdem der Held sie aufgeräumt hat; die anderen Regionen fallen erst einmal weg und kommen nach dem Aufräumen mit neuen, stärkeren Konkurrenten zurück (siehe unten). Mit Prestige (V5) wählt man neu. Die Karte lehnt sich an Regensburg an, im Spiel mit verdrehten Namen nah am Original, so wie Weinburging für Burgweinting (Lutz, 15.12.2026). Echte Geschäfte, Firmen oder Personen kommen nicht vor.

Regionen (Vorschläge; Namen und Auswahl entscheidet Lutz):

| Nr | Region (Spielname) | Vorbild in Regensburg | Thema und Gegner | Was Mrs Birzer daraus macht |
| --- | --- | --- | --- | --- |
| R1 | Hafenost | Osthafen, Gewerbe im Osten | Lager, Paketroboter, Hafenkräne, Nachtschicht | Logistikpark „mit Wohnen am Wasser“ |
| R2 | Stadtalt | Altstadt mit Dom und Steinerner Brücke | Reisegruppen, Straßenmusiker, Stadtführer, Kopfsteinpflaster | Ferienwohnungen in jedem zweiten Haus |
| R3 | Hofamstadt | Stadtamhof und die Wöhrde | Kneipen, Studierende, Hochwasser, Schwäne | Luxuslofts mit Flussblick |
| R4 | Berggalgen | Galgenberg mit Uni und Hochschule | WGs, Labore, Mensa, Prüfungsstress | Mikro-Apartments zu Wucherpreisen |
| R5 | Weinburging | Burgweinting und Neubaugebiete im Süden | Musterhäuser, Vorgartenwettbewerbe, Lastenräder, Eigentümerversammlung | noch mehr Neubau |

Namen: Weinburging steht fest (Lutz). Hafenost, Stadtalt, Hofamstadt und Berggalgen sind Vorschläge nach demselben Muster (Silben vertauscht); Lutz entscheidet.

**Gegner-Stil (Lutz, 15.12.2026):** In den Regionen ausgefallenere, alberne Gegner wie die Automaten: Alltagsdinge, die lebendig oder größenwahnsinnig geworden sind, keine gewöhnlichen Schläger. Ideen je Region (Vorrat, keine Pflicht):

| Region | Gegner-Ideen |
| --- | --- |
| Hafenost | Parcel That Delivers Itself, Forklift with Feelings, Self-Checkout Uprising, Pallet Mimic, Lost Container Hermit |
| Stadtalt | Souvenir Gargoyle, Self-Guided Audio Tour, Selfie Stick Swarm, Cobblestone That Trips Back, Haunted Sausage Stand |
| Hofamstadt | Swan with a Grudge, Flood Barrier Golem, Last-Orders Bell, Bicycle Rack Hydra, Ice Cream Queue |
| Berggalgen (Uni) | Escaped Lab Experiments: Sentient Petri Dish, Lab Rat with a PhD, Overclocked Centrifuge, Mensa Goulash (too old to die), Exam Paper Swarm; im alten Studentenwohnheim lebendig gewordenes Essen: Communal Yoghurt, Fridge Lasagne, Forgotten Kebab, Mouldy Flatmate Cheese |
| Weinburging | Robot Lawnmower, Doorbell Camera, Cargo Bike Phalanx, Show Home Mannequin, Hedge Trimmed to Perfection |

**Nach dem Aufräumen: neue Konkurrenten (Lutz, 15.12.2026):** Zuerst fallen die nicht gewählten Regionen weg. Ist die gewählte Region aufgeräumt (Boss besiegt), öffnen die anderen Regionen wieder, aber verändert: Dort haben sich inzwischen Konkurrenten von Mrs Birzer breitgemacht (andere Vermieter, Investoren, Hausverwaltungen, je Region eine eigene Firma mit eigenem Chef). Die Gegner sind schwerer, eine Stufe über dem Level-Bereich der ersten Region (etwa ab 450), und jede weitere eroberte Region hebt die nächste noch einmal an. So wird aus der einen Wahl eine Reihenfolge, und die Konkurrenten sind eine natürliche Brücke zu den Fraktionen in V4.

Ziele:
- [ ] Jede Region deckt denselben Level-Bereich ab (ab Big Gaz 230 bis etwa 450 in V3), weil man nur eine spielt; keine Region ist Pflicht für eine andere.
- [ ] Je Region 3–4 Gebiete, eigenes Gegner-Thema, Items, ein Set (8 Teile), Tagebuch und ein Boss als Roadblock; Bosswerte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] Regionen sind gleichwertig: Im Bot liegen die Profile in jeder Region bei denselben Roadblock-Zielen (B1), und die Level nach gleicher Spielzeit weichen höchstens 10 % voneinander ab.
- [ ] Die Wahl wirkt nach: Der Ruf aus S2 (Straße/Birzer) und die Region beeinflussen spätere Texte, Mieter-Anzeigen und in V4 die Fraktionen.
- [ ] Dritter Mieter-Laden öffnet (`TEN_SLOT[2]`).
- [ ] Bot kann V3 spielen (Region als Parameter, z. B. `BOT_REGION`).

### V4 – Fraktionen (**Freigabe nötig**)

**Fraktionen je Region (Lutz, 15.12.2026):** Jede Region hat ihre eigenen Fraktionen. Man muss sich dort für eine Seite entscheiden; die Seite bestimmt Boni und Möglichkeiten, etwa beim Craften (eigene Rezepte, Materialien, Mieter-Waren), und sperrt die Gegenseite (wie die Lager in Gothic, eigene Umsetzung). Die Konkurrenten aus V3 sind dabei ein natürlicher Gegenpol.

Vorschläge (je Region zwei Seiten; Namen und Auswahl entscheidet Lutz):

| Region | Seite A | Seite B | Mögliche Boni und Crafting |
| --- | --- | --- | --- |
| Hafenost | Night Shift Union (Lagerarbeiter) | Logistics Management (Schichtleitung, Paketroboter) | Union: Ausdauer, Nachtschicht-XP, Werkzeug-Rezepte; Management: Tempo, Münzen, Roboterteile |
| Stadtalt | Heritage Society (Altstadtfreunde, Stadtführer) | Holiday Let Syndicate (Ferienwohnungen) | Heritage: Antiquitäten und Rüstung; Syndicate: Miete, Münzen, Schlüssel-Gadgets |
| Hofamstadt | Pub Regulars (Stammtisch, Fischer) | Riverside Lofts (Investoren am Fluss) | Regulars: Essen, Fischen, Heilung; Lofts: Ausrüstung mit Luxus-Effekten |
| Berggalgen | Student Collective (WGs, Fachschaft) | Lab Administration (Institut, Drittmittel) | Collective: Kochen aus Resten, Gruppenboni; Lab: Experimente, Tränke, mutierte Items |
| Weinburging | Residents’ Association (Eigentümerversammlung) | Show Home Developers (Bauträger) | Association: Garten, Verteidigung, Hecken-Rezepte; Developers: Bau, Mieter-Ausbau, Münzen |

- [ ] Fraktionswahl je Region mit Ruf-Leiste; die Gegenseite wird nach der Wahl zum Gegner (eigene Aufträge, Elite-Gegner, Boss).
- [ ] Jede Seite schaltet eigene Rezepte bei den Mietern und einen eigenen Händler frei.
- [ ] Jede Seite bringt eigene Affixe und Rezepte für das Beutesystem aus Paket 3.
- [ ] Der Ruf aus S2 (Straße/Birzer) färbt die Startbeziehung: Wer zu Mrs Birzer hält, wird von Investoren-Seiten freundlicher empfangen, die Straße öffnet die Türen der anderen.
- [ ] Je Fraktion eigene Aufträge, Händler, Set und Gebiete bis etwa Level 700.
- [ ] Erster Lauf erreicht im Bot (strong, Day + Night shift) etwa Level 700 in 600–1.000 h.

### V5 – Feinschliff und Prestige „new journey“ (**Freigabe nötig**)

- [ ] Prestige „new journey“: was bleibt (Vorschlag GDD: Logbuch, Legenden, Wissen), was neu startet (Level, Mieterwahl), Fraktionen in jeder Region neu wählbar.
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

Entschieden (Lutz, 15.12.2026):
- **V3 als Entscheidung:** eine Region pro Durchgang, per Bus aus Kumpfmühl; Mrs Birzer expandiert in die gewählte Region, die anderen fallen weg. Karte angelehnt an Regensburg.
- **V3 Nachtrag (15.12.2026):** Spielnamen nah am Original (Weinburging für Burgweinting, die übrigen als Vorschlag); nach dem Aufräumen öffnen die anderen Regionen mit neuen, schwereren Konkurrenten; ausgefallenere Gegner im Stil der Automaten (Laborexperimente an der Uni, lebendiges altes Essen im Studentenwohnheim).
- **V4 Fraktionen je Region (15.12.2026):** Jede Region hat eigene Fraktionen; man entscheidet sich für eine Seite und bekommt je nach Seite andere Boni und Crafting-Möglichkeiten.

Entschieden (Lutz, 14.12.2026):
- **Prestige** „new journey“ kommt erst in V5, nicht in V3.
- **Zeitungsbericht** über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2 (Aufgabe unter V2).

Noch offen:
- **GDD veraltet:** „Nächster Schritt (Stand 04.12.2026)“ und der offene Punkt „Chair Eileen und Big Gaz fallen bei Level 140–200“ stammen aus älteren Ständen.
