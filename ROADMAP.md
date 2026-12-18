# Nieselburg – Roadmap

Zielvorgaben für die Weiterentwicklung, auch für einen Agenten, der selbständig daran arbeitet. Hier stehen **Ziele und Grenzen**, nicht der Weg: Wie ein Ziel erreicht wird (Inhalte, Werte, Grafik, Texte), entscheidet der Bearbeiter selbst, solange er die Grenzen einhält.

Stand: 16.12.2026 (Vorgaben zu Regionen, Fraktionen, Gems und Grafik vom 16.12. eingetragen), live und Testfassung 0.131 (Paket 1 abgeschlossen, PR 6–13). Lutz pflegt diese Datei; Ziele werden abgehakt, wenn der Nachweis in einem gemergten PR steht.

Quellen, in dieser Reihenfolge: diese Datei → Code in `src/game/` → GDD (Projektdateien, Abschnitt „Aktueller Stand“ gilt vor älteren Abschnitten). Widersprüche zwischen Code und GDD im PR benennen, nicht stillschweigend auflösen.

---

## 0. Als Nächstes / Notizen für den Agenten

Hier steuert Lutz den regelmäßigen Agenten (läuft zweimal täglich, etwa 6 und 18 Uhr). Der Agent liest diesen Abschnitt bei jedem Lauf zuerst und neu. Was hier steht, geht vor der Reihenfolge in Abschnitt 3.

**Als Nächstes (oben = zuerst):**
1. ~~Abschnitt 3, Paket 1 abhaken~~ (erledigt 16.12.2026: S1, S2, K1, I2, A2, P4 und der Abschluss sind abgehakt; was davon noch offen ist, steht in Paket 1 unter „Rest aus Paket 1“).
2. ~~B2 Klassenabstand bei Big Gaz~~ (Siegteil erfüllt mit PR 26). **Den Abstand der Siegstufen nicht weiter verfolgen** (Lutz, 16.12.2026): Klassen dürfen etwas auseinanderliegen; der Klassenausgleich kommt ganz am Ende, wenn Story, Bosse und Gebiete stehen (siehe V5).
3. Paket 2 (T1–T3): Werkzeug für den Agenten.
4. Danach Paket 3 (Ausrüstung mit komplexen Boni), dann Paket 4 (V3: Regionenwahl per Bus, erste Region Hafenost mit ihren zwei Fraktionen, Gems und Juwelier; siehe „V3 – Die Stadt“ in Abschnitt 4 und Entscheidungen in Abschnitt 6), dann Paket 5 (Grafik-Update).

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
9. **Daten getrennt von Logik:** Gegner, Gebiete, Items, Talente, Klassen, Läden und Mieter als Tabellen in den `src/game/0x-*.ts`-Dateien, keine verstreuten Zahlen in der Logik.
10. **Grafik:** Pixel-Art über die Skripte in `art/` erzeugen, keine fremden Assets. Bis Paket 5 gilt der Stil der bestehenden Sprites (16×16 Icons, 24×24 Figuren, 32×32 Portraits); neue Grafik ab Paket 5 nach den Vorgaben dort (Palette, Größen). Farben und Stil nur als Anlehnung, keine Sprites, Figuren oder Paletten-Dateien aus anderen Spielen.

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
- [ ] **B2 Klassenabstand bei Big Gaz** (**zurückgestellt bis V5**, Lutz, 16.12.2026: Klassen dürfen etwas auseinanderliegen; Ausgleich ganz am Ende, wenn alle Story, Bosse und Gebiete stehen. Bis dahin nur verhindern, dass eine Klasse einen Boss gar nicht schafft, und B4 einhalten.): Jede der 21 Klassen schafft Big Gaz im Profil strong in mindestens 4 von 5 Läufen, medium in mindestens 3 von 5. Median-Level beim Sieg aller Klassen höchstens 30 Level auseinander (strong).
  - Stand 16.12.2026 (PR „B2: Thick-Skin-Hybride gegen Big Gaz“, `test/results-0131-b2-thickskin.jsonl`): Bulldozer, Sentry, Bodyguard und Juggernaut schaffen Big Gaz jetzt in strong je 4/5 (vorher 3, 2, 2, 3) und in medium mindestens 3/5 (Bulldozer und Juggernaut mit 10 Läufen 7/10 und 8/10). Damit erfüllen alle 21 Klassen den Siegteil von B2 laut Release-Lauf 0.131. Offen bleibt der Abstand: Median-Siegstufen strong 194–258 (am höchsten Scrapper 258, Sentry 250, Slugger 245), Ziel höchstens 30.
- [ ] **B3 Chair Eileen als Schadensprüfung (offene Frage):** Squatter, Forager und Bulldozer scheitern vor allem an Eileen (3-Minuten-Grenze, Max-Schaden bei Level 200 etwa 950–1.350 statt über 2.000 bei Slugger-Builds).
  - Ziel: diese drei schaffen Eileen in mindestens 4 von 5 strong-Läufen, ohne Eileens Werte zu ändern.
  - Erlaubte Hebel: Klassentrees, Talentnetz, Items, Sets, Essen, Bot-Logik. **Offen für Lutz:** Soll Eileen absichtlich eine Schadensprüfung bleiben (dann brauchen Verteidigungsklassen einen eigenen Weg zu Schaden), oder soll sie über eine andere Mechanik auch mit Überleben schaffbar sein? Bis zur Entscheidung nur den ersten Weg verfolgen.
- [x] **B4 Keine Ausreißer nach oben:** (0.131, PR 12: stärkste Klasse im Median −9,8 % unter Big Gaz, Grenze −15 %) Keine Klasse gewinnt Big Gaz im Median mehr als 15 % unter dem Boss-Level (strong).
- [x] **B5 Tempo:** (0.131, PR 12: strong Level 100 im Median nach 17,5 h, Big Gaz nach 63,5 h) strong erreicht Level 100 nach höchstens 20 h und Big Gaz nach 60–120 h Spielzeit.
- [ ] **B7 Weniger Münzen, mehr Münzfresser** (Lutz, 16.12.2026: man bekommt zu schnell zu viel Geld):
  - Erst messen: Der Bot schreibt Einnahmen und Ausgaben je Quelle und Zweck mit (Kämpfe, Aufträge, Verkäufe; Morna, Läden, Wohnung, Umskillen …) und den Kontostand bei jedem Boss.
  - Dann senken: Münzertrag aus Kämpfen, Verkäufen und Aufträgen so weit herunterdrehen, dass strong bis Big Gaz mindestens 70 % seiner Einnahmen ausgibt und der Kontostand nie über etwa 3 Stunden Einnahmen liegt. Bosswerte bleiben unverändert.
  - Münzfresser (Vorschläge, der Bearbeiter wählt und ergänzt): Umwürfeln mit Locks (E3, schon geplant); Gems aus dem Sockel lösen; Umskillen im Talentnetz und in den Berufs-Bäumen; Wohnungen der kleinen Mieter renovieren (mehr Bonus je Stufe); Eintritt bzw. Ausrüstung für die Berufs-Gebiete (Taucherausrüstung für die Tiefen, Kochmiete für die Großküche, Werkzeug für den Tresor); Kosmetik für Held und Pets (Outfits, Frisuren, Halsbänder); teure Mieter-Aufträge auf hohen Stufen.
- [ ] **B6 Nackt-Lauf als Untergrenze:** Mit `BOT_NAKED=1` wird Big Red noch geschafft, die späten Bosse nicht (Ausrüstung muss zählen).

---

## 3. Arbeitspakete in dieser Reihenfolge (Lutz, 14.12.2026)

Pakete nacheinander abarbeiten, innerhalb eines Pakets in beliebiger Reihenfolge, je Punkt ein eigener PR. Herkunft der Kürzel: Dokument „Nieselburg – Roadmap-Vorschläge“ (Projektdateien). Die Namen sind Vorschläge und dürfen geändert werden.

### Paket 1 – V2-Abschluss (Ziel: Release-Kandidat 0.131)

- [x] **S1 Zeitung nach Big Gaz:** (PR 6, seit 0.131 im Code) Saint Pidge bekommt einen eigenen Abschluss, der zum Seniorenheim überleitet; der Bericht über den „bereinigten“ Platz kommt nach Big Gaz (siehe V2 unten).
- [x] **S2 Entscheidung im Seniorenheim:** (PR 7, seit 0.131 im Code) Nach Chair Eileen will Mrs Birzer Unterlagen aus dem Büro, um das Heim in Wohnungen umzuwandeln. Wahl „Straße“ (Eileen warnen: Bewohner werden Verbündete, Rabatt im Walentino) oder „Birzer“ (viele Münzen, Wohnungs-Upgrade). Wahl endgültig für den Durchgang. **Wird entfernt** (Lutz, 16.12.2026): bei Chair Eileen keine Wahl mehr; an ihre Stelle tritt die Mieterwahl für The Street (W1). Aufgabe S6.
- [x] **K1 Schaden aus Verteidigung:** (PR 2, 4, 5; Squatter: Armour als Schaden `defDmg` am Start und auf Possession/Squatter’s Rights/Found Plywood; Forager: Max HP als Schaden `hpdmg` auf Foraged Lunch; Bulldozer: Armour als Dornen `thornsArm` auf Hard Hat; Lutz, 15.12.2026: die Dornen reichen als Schaden aus Verteidigung, kein direkter Umrechnungs-Notable nötig) Squatter, Forager und Bulldozer bekommen je ein Notable, das Armour, Max HP oder Heilung in Schaden umrechnet. Erfolgsmaß: Roadmap-Ziel B3. Stand 14.12.: PR 4 (HP/Armour-Bonus für Bulldozer, Squatter, Forager) ist gemergt, PR 5 (Squatter: +20 % Armour als Schaden) offen; darauf aufbauen, nicht doppelt bauen.
- [x] **I2 Gadgets gegen Boss-Mechaniken:** (PR 9, seit 0.131 im Code) einmal pro Bosskampf nutzbare Gegenstände (z. B. Schirm gegen Big Gaz' Dose, Pfeife gegen Eileens Pflegekraft, Spikes gegen den Schwarm von Saint Pidge), bei Morna oder aus den Läden. Bosswerte bleiben unverändert.
- [x] **A2 Abschluss-Gazette:** (PR 8, seit 0.131 im Code) eigene Titelseite nach Big Gaz mit Foto von Mrs Birzer und Kleinanzeigen, die Folgen zeigen (Läden, Mieten, S2-Wahl); baut auf der vorhandenen Gazette auf.
- [x] **P4 Komfort fürs Idlen:** (PR 10, seit 0.131 im Code) Einkaufsliste bei Morna (Essen automatisch nachkaufen), Boss nach der Abklingzeit automatisch erneut herausfordern (abschaltbar), Hinweis, wenn ein Gebiet keine XP mehr bringt.
- [x] Abschluss: Balance-Ziele B1–B6 prüfen, „What's new“ schreiben, Lutz um Freigabe für live bitten (PR 12, 13; 0.131 live seit 15.12.2026).
- **Rest aus Paket 1** (geprüft 16.12.2026 gegen Code und `test/node/results-0131-release.jsonl`):
  - B1 offen: medium und weak liegen viel zu nah an strong (Weg: Bot-Profile schwächer, siehe B1).
  - B2 offen: Bodyguard, Sentry, Juggernaut, Bulldozer schaffen Big Gaz in strong zu selten; Siegstufen 194–274 (Abschnitt 0, Punkt 2).
  - B3 offen: Erfolgsmaß von K1; im Release-Lauf nicht getrennt ausgewertet. Für den Bulldozer zählen die Dornen aus Armour als Schaden aus Verteidigung (Lutz, 15.12.2026).
  - B6 offen: kein Nackt-Lauf mit 0.131.
  - V2-Ziele zu Läden und Fischen/Gärtnern sind ungeprüft, weil der Bot weder Laden-Aufträge noch Fischen/Gärtnern spielt (Abschnitt 4, V2).

### Paket 2 – Werkzeug für den Agenten

- [x] **T1 Mehr Prüfung bei PRs:** `.github/workflows/check.yml` um `check.py`, `ui.py` und einen kurzen Bot-Lauf mit festen Seeds erweitern; Bot-Ergebnis als Kommentar oder Job-Zusammenfassung. Erledigt 16.12.2026: Jobs `browser` (check.py, ui.py; brechen bei Seitenfehlern ab) und `bot` (Klassen 0, 1-2, 3-4, 5 × strong/medium/weak, Seed 1, 250 h, Tabelle in der Job-Zusammenfassung, Rohdaten als Artefakt `bot-ci`).
- [x] **T2 Balance-Bericht:** Skript, das zwei Bot-Ergebnisdateien vergleicht und eine Vorher/Nachher-Tabelle gegen die Ziele B1–B6 ausgibt. Erledigt 17.12.2026: `node test/node/report.mjs vorher.jsonl nachher.jsonl [--common]` (Markdown für den PR; Zielwerte als Tabelle `TARGETS` oben im Skript; `datei.jsonl:before` wählt Zeilen nach dem Feld `run`). B7 kann es noch nicht prüfen, weil der Bot nur den Endkontostand schreibt.
- [x] **T3 Tests:** Node-Tests für Trefferchance, Armour, XP-Kurve und das Laden alter Spielstände. Erledigt 17.12.2026: `npm test` (nach `npm run build`) führt `test/node/unit.test.mjs` aus (18 Tests mit `node:test`, läuft in der CI im Job `check`). Geprüft werden die dokumentierten Punkte der Regeln (z. B. Armour = Treffer → −32 %, XP je Level, XP-Abzug), die Migration v4 → v10 und zwei echte Spielstände aus 0.131 (`test/node/saves/`, Level 139 und 215), die jede spätere Version laden und weiterspielen können muss. Ändert ein PR eine dieser Regeln absichtlich, passt er den erwarteten Wert im Test an und trägt die Änderung im GDD nach.
- Danach kann der regelmäßige Agent starten (Einrichtung durch Lutz bzw. den Projekt-Assistenten).

### Paket 3 – Ausrüstung mit komplexen Boni (Lutz, 15.12.2026)

Ziel: Beute, die zum Basteln am Build einlädt, ähnlich wie Diablo oder Path of Exile (eigene Umsetzung, keine fremden Namen). Kommt vor der Regionenwahl, damit die neuen Regionen schon mit dem neuen Beutesystem gebaut werden. Baut auf dem auf, was es schon gibt: Seltenheitsstufen `RAR` (Junk bis Urban Legend) mit Zusatzwerten und Specials, Sets und Lootfilter in `src/game/07-items.ts`.

- [x] **E0 Gemeinsame Werte-Liste und Talentbaum-Umbau (zuerst, Lutz, 15.12.2026):** Items und Talentbaum sprechen dieselbe Sprache. Eine Datentabelle aller Werte (heute die Effekt-Texte in `EFF`, `07-items.ts`, rund 95 Schlüssel, erweitert um z. B. Gesundheitsregeneration, Angriffstempo, mehr Rage/Nerve/Mana-Gewinn, Resistenzen gegen die Elemente aus E8, im Baum nur an einigen Stellen, Hauptquelle bleibt die Ausrüstung) mit klarer Unterscheidung „+“ (flach), „increased“ (addiert) und „more“ (multipliziert). Der Talentbaum (`12-talent-web.ts`, Klassentrees in `13-classes.ts`) wird gründlich überarbeitet, nach PoE-Vorbild: kleine Knoten mit einfachen Werten, Notables mit stärkeren oder bedingten Boni, Keystones mit Regeländerungen. Lutz will das ordentlich und genau: Der Bearbeiter darf dafür viel umbauen und neue Boni einführen. Grenzen: Bosswerte bleiben unverändert; Spielstände laden weiter (verteilte Punkte werden bei Bedarf kostenlos zurückgesetzt, mit Hinweis an den Spieler); Vorher/Nachher-Bot-Lauf mit allen 21 Klassen, die Ziele B1–B6 dürfen nicht schlechter werden. Darf auf mehrere PRs verteilt werden (z. B. erst Werte-Liste, dann Baum, dann Klassentrees). Ergänzung (Lutz, 15.12.2026): Der Bearbeiter denkt sich selbst neue Boni und passende Knoten aus; die sechs Grundrichtungen des Baums (Muscle, Aim, Hustle, Scrounging, Thick Skin, Stamina) und damit die 21 Klassen aus ihren Kombinationen bleiben erhalten.
  - Stand 17.12.2026, Teil 1 (Werte-Liste) erledigt: `src/game/07a-stats.ts` mit `STAT` (alle 135 Wert-Schlüssel, davon 132 in den Daten benutzt mit Name, Art und Gruppe; Arten flat „+“, per level, increased, more, „% of“, chance, special, keystone), Wiki-Seite „Values“ (wie Werte zusammenwirken, jede Quelle: gear, talents, food, logbook) und Test, der jeden Schlüssel aus Items, Sets, Specials, Talentnetz, Klassentrees, Essen und Logbuch gegen `STAT` und `EFF` prüft. Keine Werte geändert. Offen: neue Werte (Angriffstempo in %, Regeneration …), Baum-Umbau, Klassentrees. Resistenzen (`resF`, `resC`, `resL`, `resA`) gibt es seit E8 Teil 1 (17.12.2026), Gruppe „Resistances“ in `STAT`.
  - Stand 17.12.2026, Teil 2 (Texte nach Art) erledigt: Alle Tooltips sagen jetzt, wie ein Wert wirkt: „10% increased Damage“ (addiert sich mit anderen increased-Werten) bzw. „reduced“, „25% more Accuracy“ (eigener Multiplikator, vorher „Accuracy ×1.25“) bzw. „less“; auch im Vergleich mit dem getragenen Teil. Unit-Test prüft das für jeden Schlüssel der Arten increased/more. Keine Werte geändert.
  - Stand 17.12.2026, Teil 3 (neue Werte im Talentnetz) erledigt: zwei neue Werte, `aspd` (increased attack speed, teilt die Angriffszeit) und `regenI` (increased life regeneration, hebt die ganze Regeneration, flach und % der Max HP). Erste Quellen im Talentnetz: Attack speed auf Double Espresso (6 %) und Double Tap (4 %, Hustle), Life regeneration auf Plasters (8 %), Power Nap (10 %, Stamina) und Hold the Line (5 %, Thick Skin). Dazu die ersten Resistenzen im Baum, wie in E8 vorgesehen nur an wenigen Stellen: Padded Everything +12 % Kälte, Riot Shield +12 % Blitz (Thick Skin), Second Breakfast +12 % Feuer, Iron Lungs +5 % alle (Stamina). Der Bot bewertet die neuen Werte. Bot strong 21 Klassen × 3 Seeds (`test/results-0131-e0-newvalues.jsonl`): Big Gaz 56 → 56 von 63, Median-Siegstufe 212 → 201, B4 unverändert (−9,8 %). Offen: Baum-Umbau (kleine Knoten, Notables, Keystones nach PoE-Vorbild), Klassentrees.
  - Stand 17.12.2026, Teil 4 (eigene Notables statt Platzhalter) erledigt: Im äußeren Ring des Talentnetzes standen 17 Notables nur als verdoppelte „II“-Kopie eines inneren Notables. Jetzt hat jeder Platz ein eigenes Notable mit eigenem Namen, oft mit den neuen Werten aus Teil 1–3 („more“-Werte, Angriffstempo, Regeneration), z. B. Pallet Jack (6 % more Damage), Reading Glasses (8 % more Accuracy), Bus Sprint (5 % increased attack speed), Load-Bearing Wall (8 % more Armour), First-Aid Kit (12 % increased life regeneration, 4 % more Max HP). Scrounging-Notables geben weniger Münzen und dafür mehr Gear-Werte und XP (Richtung B7). Bot strong 21 Klassen × 3 Seeds (`test/results-0131-e0-notables.jsonl`): Big Gaz 56 → 59 von 63, Median-Siegstufe 201 → 212 (−6,8 % → −1,4 % unter Boss-Level), Chair Eileen 62 → 62, Squatter/Forager/Bulldozer schaffen Eileen je 3/3 (B3 im Lauf erfüllt), B4 unverändert (−9,8 %). Erste Fassung ließ den Forager an Eileen scheitern (3/3 → 1/3); Batch Cooking, Skip Diving und Bottle Bank Run wurden darauf etwas stärker gemacht (Zeilen `after-first` in der Datei). Offen: Klassentrees (dort gibt es weiter „II“-Kopien), Keystone `roach` ohne Knoten.
  - Stand 17.12.2026, Teil 5 (Klassentrees ohne Platzhalter) erledigt: Die sechs reinen Klassen (Slugger, Sharpshooter, Runner, Scavenger, Doorman, Survivor) hatten im zweiten und dritten Sektor ihres Klassentrees 17 „II“-Kopien (×1,3) der Notables aus dem ersten Sektor. Jetzt hat jede Richtung 9 eigene Notables und 8 eigene Spezial-Notables (`CT_NOT3`, `CT_SPEC3` in `13-classes.ts`, zusammen 102 neue Namen), etwa so stark wie die alten Kopien, teils mit den neuen Werten (more, Angriffstempo, Regeneration, ein wenig Resistenz auf Reinforced Concrete und Tough Old Boot); Scrounging gibt dort weniger Münzen (B7). Hybride unverändert (hatten keine Kopien). Knoten-IDs gleich, Spielstände laden weiter. Unit-Test: kein „II“ und kein doppelter Notable-Name in einem Klassentree. Bot strong, 6 reine Klassen × 3 Seeds (`test/results-0131-e0-classtrees.jsonl`, vorher = Zeilen `after` aus `results-0131-e0-notables.jsonl`): Big Gaz 17 → 17 von 18, Median-Siegstufe 200 → 208, Chair Eileen 18 → 18 (Median 176 → 184), B4 unverändert (Doorman −9,8 %). Offen in E0: Keystones mit Regeländerungen im Talentnetz (z. B. `roach` hat noch keinen Knoten), danach E0 abhaken.
  - Stand 18.12.2026, Teil 6 (letzter Keystone) erledigt, **E0 abgehakt**: Der Keystone `roach` lag auf keinem Knoten. Jetzt sitzt er als „Pest-Control Survivor“ im äußeren Stamina-Ring (Platz von Butcher’s Eye; dessen Fleisch- und Burger-Bonus ist kleiner auf Buffet Strategy gewandert): einmal pro Ausflug lässt ein K.-o.-Treffer den Helden mit 1 HP stehen, dafür heilt Essen nur noch halb (+15 Max HP, ×5 im Ring). Damit hat jede Richtung mindestens zwei Keystones im Netz, Stamina und Hustle drei, dazu die 12 Hybrid-Keystones. Spielstände mit Butcher’s Eye bekommen den Knoten (und was nur über ihn verbunden ist) kostenlos erstattet, mit Hinweis (`TREE_CHANGED`/`treeRev`, auch im zweiten Talent-Set); Unit-Test dazu. Bot strong, 6 Stamina-Klassen × 3 Seeds (`test/results-0131-e0-keystone.jsonl`, vorher = Zeilen `after` der letzten Läufe): Big Gaz 17 → 18 von 18, Median-Siegstufe 212 → 199, Forager 263 → 236, B3 und B4 unverändert (Survivor −9,8 %). Erste Fassung (+20 Max HP, 10 % increased life regeneration) ließ einen Forager-Lauf an Big Gaz scheitern (Zeilen `after-first`), deshalb schlichter.
- [x] **E1 Affixe mit Wertestufen (nutzen die Werte aus E0):** Zufällige Präfixe und Suffixe als Datentabelle (eigene Namen), jede mit Wertestufen, die vom Item-Level abhängen; Anzahl der Affixe je Seltenheitsstufe. Bestehende Items und Spielstände laden weiter (alte Zusatzwerte bleiben gültig oder werden umgerechnet). Festgelegt (Lutz, 16.12.2026, nach PoE-Vorbild):
  - **Bis zu 3 Präfixe und 3 Suffixe** pro Item. Präfixe eher Offensive und Leben (Schaden, Max HP, Armour/Evasion flach und %), Suffixe eher Resistenzen, Tempo, Accuracy, Krit und Nützliches (Münzen, Loot). Jedes Affix höchstens einmal pro Item.
  - **Gewichtung je Basistyp:** Jedes Affix hat Gewichte je Basistyp, z. B. rollt ein Schild oder eine Plattenweste öfter Armour, ein Lederhelm oder Turnschuhe öfter Evasion, Waffen öfter Schaden. Gewicht 0 = gibt es auf dieser Basis nicht. Dafür bekommt jedes Item in `ITEMS` einen Basistyp (heute gibt es nur den Slot `sl`); die Gewichte stehen in der Affix-Tabelle, nicht in der Logik.
  - **Item-Level** = Level des Gebiets, in dem das Item droppt (aus `AREA_LV`, Schichten heben es an). Es bestimmt, welche Wertestufen eines Affixes möglich sind (höhere Stufen erst ab einem Mindest-Level). Das ersetzt die heutige Skalierung über feste Item-Werte, `V2_ITEM_X` und den Schicht-Faktor `ilv`/`shiftIlv` für die Affixe; die Grundwerte des Basis-Items dürfen bleiben.
  - **Zustand legt die Anzahl der Affixe fest** statt die Werte pauschal anzuheben (heute `RAR_GROW` +20 % je Stufe, `f` flach, `x` Zusatzwerte, `sp` Specials). Vorschlag: Junk 0, Used 1, Decent 1–2, Refurbished 2, Mint Condition 2–3, Limited Edition 3–4, Collector's Item 4–5, Urban Legend 5–6. Die heutigen Specials (Gift, Tetanus, Riposte, Block usw.) werden seltene, hohe Affixe im Pool.
  - Stand 18.12.2026, Teil 1 (Affixe würfeln) erledigt: neue Datei `src/game/07b-affixes.ts` mit `AFFIXES` (35 Affixe, 15 Präfixe und 20 Suffixe, eigene Namen wie „Beefy“, „Well-Padded“, „of the Night Bus“, „of the Walk-In Freezer“), Gewichten je Basistyp (weapon, shield, gadget, arm, eva, mix, neck, trinket; aus Slot und Grundwerten abgeleitet, `AF_BT`) und 12 Wertestufen nach Item-Level (`AF_IL` 1, 10, 25 … 500; Wert = a + b × Item-Level, eine Stufe reicht von ihrer Schwelle bis zur nächsten; gewürfelt wird eine der drei besten erlaubten Stufen). Item-Level = Mitte des Gebiets (Boss: Boss-Level) × Schicht-Faktor; Laden- und Fischbeute nehmen das Level des Heimatgebiets. Zustand legt die Zahl fest (Junk 0, Used 1, Decent 1–2, Refurbished 2, Mint 2–3, Limited 3–4, Collector's 4–5, Urban Legend 5–6), höchstens 3 Präfixe und 3 Suffixe, keins doppelt. Die alten Zustands-Boni `f`, `x` und `sp` fallen weg (die Specials sind jetzt seltene Affixe ab Item-Level 20–60); `RAR_GROW` 0,2 → 0,1, Legenden behalten 0,2 (`LEG_RAR_GROW`). Alte Items behalten ihre Werte. Anzeige: Affixnamen mit Stufe (T1 …) unter dem Itemnamen; Wiki „Combat“ erklärt Affixe. Bot strong 21 Klassen × 3 Seeds (`test/results-0131-e1-affixes.jsonl`, Zeilen `before`/`after`): Big Gaz 60 → 61 von 63, Median-Siegstufe 207 → 209, Chair Eileen 62 → 63, Big Red 52 → 53, B3 3/3 je Klasse, B4 unverändert (−9,8 %), Streuung 74 → 63; Big Gaz im Median nach 58,9 h statt 70,1 h (knapp unter 60). Drei frühere Fassungen in `after-first`, `after-second`, `after-third` (zu kleine frühe Affixe machten Big Red schwerer; zu große späte Big Gaz zu früh). Offen: E4 (Lootfilter nach Affixen, Vergleich), Item-Level ersetzt `V2_ITEM_X`/Schicht-Faktor bei den Grundwerten noch nicht, Bot bewertet Affixe nur über die Werte (E5).
  - Stand 18.12.2026, **E1 abgehakt** (Entscheidung des Agenten, mit E4-PR): Die Grundwerte der Basis-Items behalten ihre bisherige Skalierung (`V2_ITEM_X` für Gear vom Platz und von der Straße, Schicht-Faktor `shiftIlv` für Schicht-Beute). Die Vorgabe oben erlaubt das ausdrücklich („die Grundwerte des Basis-Items dürfen bleiben“); die Affixe skalieren seit Teil 1 über das Item-Level. Ein Umbau der Grundwerte auf das Item-Level würde die ganze Balance neu aufrollen, ohne dem Spieler mehr Entscheidungen zu geben. Kann später mit den Regionen (Paket 4) noch kommen, wenn die neuen Gebiete eigene Basis-Items brauchen.
- [x] **E2 Uniques:** einige feste Einzelstücke mit eigenem Namen, Text und einem besonderen Effekt, der einen Build verändert (nicht nur größere Zahlen).
  - Stand 18.12.2026 erledigt (Agent): 13 der 42 Legenden tragen einen Unique-Effekt und einen Flavour-Text (`UQ_FX` in `07-items.ts`, Werte `UQ_K`): Keystones aus dem Talentnetz samt Nachteil (Bloodthirst, Headshot, Hoarder, Brick House, Haymaker, Steady Aim, Ghost, Called Shot, Feint) oder eigene Regeln (Roomba Bumper: Block ×2, langsamer; Spider-Silk Socks: 30 % der Evasion als Armour, kein Block; Enforcer's Eyepatch: Krit-Chance ×2, 25 % weniger Accuracy; The Rota Nobody Can Read: Accuracy und Evasion tauschen). Verteilt auf alle drei Ränge, damit schon auf der Night shift welche droppen. Effekt hängt an der Item-ID und gilt auch für früher gefundene Legenden. Anzeige unter dem Itemnamen und im Wiki. Erste Fassung gab dem Last Bus Timetable Flow State: der Bot trug ihn oft (häufigste Legende beim Big-Gaz-Farmen), der Forager wurde dadurch deutlich langsamer; Effekt wieder entfernt. Bot strong 21 Klassen × 3 Seeds in `test/results-0131-e2-uniques.jsonl`. Der Bot bewertet Uniques nur im strong-Profil über einen Probelauf (E5).
- [x] **E3 Umwürfeln und Verbessern:** beim Juwelier (Lutz, 16.12.2026: der Juwelier-Laden übernimmt das Umwürfeln, alles rund um Items an einem Ort; J1). Freigeschaltet erst nach Big Gaz, mit den Regionen (Paket 4); in Paket 3 gebaut und gesperrt, wenn die Regionen noch fehlen. Kern (Lutz, 15.12.2026): alle Boni gegen Münzen neu würfeln, beliebig oft; gesperrte Affixe bleiben stehen, jeder Lock erhöht den Preis deutlich. Kosten steigen mit Item-Level und Seltenheit, damit Münzen bis ins Spätspiel einen Zweck haben. Weitere Optionen (Wertestufe anheben, Affix hinzufügen) dürfen Materialien kosten. Ergänzung (Lutz, 16.12.2026): Ein Wurf würfelt alle nicht gesperrten Affixe neu; die Zahl der Affixe (aus dem Zustand), die Grenze 3 Präfixe/3 Suffixe, die Gewichtung des Basistyps und das Item-Level gelten weiter. Wer nur ein Affix neu will, sperrt die anderen (teuer).
  - Stand 18.12.2026 gebaut und gesperrt (Agent): `rerollItem` (`19-combat.ts`), Preise und Freischaltung in `07b-affixes.ts`. Ein Wurf entfernt alle nicht gesperrten Affixe (ihre Werte gehen aus `it.st` raus) und würfelt neu: Anzahl wieder aus dem Zustand (`RAR[].af`, nie weniger als die gesperrten), 3 Präfixe/3 Suffixe zusammen mit den gesperrten, Gewichte des Basistyps, Stufen aus dem Item-Level; Grundwerte und Verkaufswert passen sich an. Locks (`it.afl`, je Affix) bleiben am Item gespeichert und kosten selbst nichts. Preis = 0,1 × Item-Level^1,5 × (1 + 0,5 × Zustand) × 3^Locks (`REROLL_K`, `REROLL_E`, `REROLL_R`, `REROLL_LOCK`); Beispiel Collector's Item mit iLvl 230: 1.395 Münzen, mit einem Lock 4.186, mit zwei 12.557 (Level 215 verdient auf der Day shift etwa 3.500 Münzen pro Stunde). Nur normale Items mit Affixliste; Legenden und Funde von vor E1 nicht. Ausgegebene Münzen zählt `st.rrSpent` (für B7). **Freischaltung:** nach Big Gaz und erst mit den Regionen (`st.region`, kommt mit A1); bis dahin im echten Spiel zu, nach Big Gaz steht in der Tasche nur ein Hinweis. In der Testfassung `/dev/` ist es nach Big Gaz schon offen (`REROLL_PREVIEW`, gesetzt von `tools/build.mjs`), damit man es ausprobieren kann: Knopf „Reroll“ an jedem Item in der Tasche, darunter Locks je Affix und der Preis. Mit J1 zieht das Umwürfeln in den Juwelier-Laden um. Offen: Wertestufe anheben und Affix hinzufügen (mit Materialien, kommt mit dem Juwelier), der Bot würfelt noch nicht um (E5, sobald es offen ist). Bot unverändert (Umwürfeln im Bot-Build zu, `test/results-0131-e3-reroll.jsonl` gleich den Zeilen `after` aus E5).
- [x] **E4 Anzeige und Lootfilter:** Affixe mit Stufe im Tooltip, Vergleich mit getragenem Teil, Lootfilter kann nach Affixen filtern.
  - Stand 18.12.2026 erledigt: Unter dem Itemnamen stehen die Affixe mit Stufe und das Item-Level („iLvl 150“). Hover/Tippen auf ein Affix zeigt Präfix/Suffix, seinen Wert, die Spanne seiner Stufe und die beste Stufe, die das Item-Level erlaubt; eine Stufe auf diesem Bestwert ist grün markiert („top roll“). Vergleich mit dem getragenen Teil gab es schon (E0 Teil 2, ▲/▼ je Wert inklusive Affixwerten). Lootfilter: neue Behalte-Regeln „mindestens 3/4/5 Affixe“ (`st.lf.minAf`) und „ein Affix auf Top-Stufe“ (`st.lf.topT`), dazu Behalte-Gruppen Resistances, Attack speed, Regeneration. Behalte-Regeln gehen wie bisher vor dem Verkaufen. Keine Werte geändert, kein Bot-Lauf nötig (der Bot nutzt den Lootfilter nicht).
- [ ] **E8 Elementarschaden und Resistenzen (Lutz, 16.12.2026):** Ab The Street (MKD, Seniorenheim) machen manche Gegner Elementarschaden. Vorschlag: drei Arten mit Alltagsbezug, z. B. Hitze (Fritteuse, Heizstrahler), Kälte (Kühlhaus, Tiefkühltruhe) und Strom (Kassenautomat, kaputte Leitungen); Namen und Arten darf der Bearbeiter festlegen. Ein Teil des Gegnerschadens wird umgewandelt (die Gesamtkurve `FOE_CURVE` bleibt), Elementarschaden geht nicht durch Armour, sondern durch die passende Resistenz (Obergrenze z. B. 75 %). Ab The Street eingestreut, nicht überall (Lutz, 16.12.2026). Elemente: **Feuer, Kälte, Blitz** (Lutz). Zuordnung (Vorschlag, je Gebiet ein bis zwei Gegner, meist die seltenen; Spawn-Anteil in `sp` in Klammern):
    - MKD: Self-Order Kiosk (15 %) Blitz (der Touchscreen schlägt Funken), Patty, the Mascot (1 %) Feuer (Fritteusenfett).
    - Reception: The Inheritance Hunter (1 %) Kälte (eiskalter Blick aufs Testament).
    - Dining Hall: Dinner Lady With a Ladle (15 %) Feuer (kochend heiße Suppe), The Pudding Trolley (1 %) Feuer (dampfender Vanillepudding).
    - Staff Floor: Cleaner With a Floor Buffer (42 %) Blitz (statische Aufladung; das eine Gebiet, wo ein Element häufig ist), The Night Matron (1 %) Kälte (Nachtschicht bei offenem Fenster).
    - The Roof Garden: Mobility Scooter Squadron (15 %) Blitz (Akkus), The Pigeon Whisperer (1 %) Kälte (Dachgarten im Morgenwind).
    - Je 3 Gegner pro Element; Chair Eileen und Big Gaz bleiben ohne. In den Regionen ab V3 bekommt jede Region eigene Element-Gegner nach demselben Muster.
  - **Resistenz soll sich lohnen (Lutz):** Element-Gegner wandeln einen großen Teil ihres Schadens um (Vorschlag: 50 %, seltene Gegner 75 %), der an der Armour vorbeigeht; dazu ein kleiner Zusatzeffekt, den die Resistenz ebenfalls abschwächt: Feuer brennt nach (Schaden über Zeit), Kälte verlangsamt die eigenen Angriffe kurz, Blitz durchschlägt Block und Schild. Ohne Resistenz sollen diese Gegner spürbar härter sein als gleich starke ohne Element; Ziel für den Bot: mit etwa 40–50 % Resistenz fallen sie auf das Niveau normaler Gegner.
  - Stand 17.12.2026, Teil 1 erledigt (`test/results-0131-e8-elements.jsonl`): Die neun Gegner oben machen Elementarschaden (`el` in `MON`, `05-foes.ts`). Gewöhnliche wandeln 40 %, seltene 60 % jedes Treffers um (erst 50/75 % wie vorgeschlagen; im Bot schaffte strong Big Gaz dann nur noch 48 statt 56 von 62 Läufen, vor allem Armour-Klassen, deshalb abgeschwächt). Der Elementanteil geht an der Armour vorbei, die passende Resistenz zieht ihn ab (`resF`, `resC`, `resL`, `resA` für alle; höchstens 75 %, `RES_CAP`). Feuer brennt nach (25 % des Feuerschadens noch einmal über 4 s, `BURN`), Kälte macht die eigenen Angriffe 3 s lang bis zu 20 % langsamer (`CHILL`, mit Resistenz weniger), Blitz geht durch Block und Shield. Rechnung: Treffer 100 gegen Armour, die die Hälfte nimmt: normal 50, Feuer-Gewöhnlicher ohne Resistenz etwa 80, mit 45 % Feuerresistenz etwa 57. Quellen für Resistenz vorerst nur auf Items von The Street (zwölf Teile, z. B. Chairwoman’s Cardigan Kälte, Hairnet Feuer, Night-Shift Scrubs Blitz, Staff Lanyard alle). Anzeige in Gegnerinfo, Bühne und Werten des Helden, Hinweis beim ersten Element-Gegner. Bosse ohne Element. Bot-Lauf strong 21 Klassen × 3 Seeds: Big Gaz 57 → 56 von 63, Median-Siegstufe 212 → 212, Eileen 61 → 61. Offen (Teil 2): weitere Resistenzen im Talentbaum (mit dem Baum-Umbau E0; die ersten vier Notables mit Resistenz seit E0 Teil 3) und als Suffixe (E1), Bot bezieht Element-Gegner in seine Bewertung ein (er rechnet heute nur gegen den häufigsten Gegner eines Gebiets), Element-Gegner in den Regionen. *Nachtrag 18.12.2026: Resistenz-Suffixe gibt es seit E1, Notables mit Resistenz seit E0 Teil 3, und der Bot rechnet seit E5 Teil 1 mit Element-Gegnern; offen bleiben nur die Element-Gegner in den Regionen (Paket 4).*
 Resistenzen kommen **hauptsächlich von der Ausrüstung** (Suffixe, E1); im Talentbaum gibt es sie nur an einigen Stellen (E0), später auch über Gems. Bosswerte bleiben unverändert: Chair Eileen und Big Gaz bekommen keinen Elementarschaden ohne Lutz' Anweisung. Bot-Lauf vorher/nachher, B1–B6 dürfen nicht schlechter werden.
- [ ] **E5 Bot spielt das System:** Der Bot bewertet Affixe, rüstet sinnvoll aus und nutzt das Umwürfeln, damit sich das System mit B1–B6 balancen lässt. Vorher/Nachher-Lauf im PR.
  - Stand 18.12.2026, Teil 1 (Gegnermischung und Resistenzen) erledigt (Agent): Der Bot rechnet nicht mehr nur gegen den häufigsten Gegner eines Gebiets, sondern gegen alle Gegner mit mindestens 5 % Spawn-Anteil, gewichtet nach Anteil (Zeit pro Kill und Überleben über die Mischung, `foeMix` in `test/sim2.js`). Seine Kampfschätzung kennt jetzt die Element-Extras aus E8 (Feuer brennt nach, Kälte bremst die eigenen Angriffe, Blitz geht durch Block). strong bewertet Resistenzen über ihre echte Wirkung (wie Schaden oder Armour, `CORE`), medium gibt ihnen so viel Gewicht wie Max HP für den Anteil des eingehenden Schadens, den sie abfangen (0 in Gebieten ohne Element-Gegner; vorher fester kleiner Wert überall). Affixe zählen über ihre Werte in `it.st`, das war schon so. Bot strong + medium, 21 Klassen × 3 Seeds (`test/results-0131-e5-botmix.jsonl`, strong vorher = Zeilen `after` aus E2): Big Gaz strong 60 → 60, medium 51 → 53 von 63; Eileen medium 56 → 58; Median-Siegstufe Big Gaz strong 208 → 206, medium 215 → 225 (×1,03 → ×1,09 von strong, B1 näher); B4 unverändert (−9,8 %); Level 100 nach 19,9 h statt 18,7 h (B5 knapp erfüllt). Offen: Umwürfeln (kommt mit E3), weak bleibt bei festen Gewichten.
- **Vorgaben (Lutz, 15.12.2026):** Die Drop-Rate bleibt wie jetzt (Beute ist selten). Es geht um die Werte auf den Items: viele Affixe mit Wertestufen wie in Path of Exile. Affixnamen mit Humor, passend zum Ton des Spiels (eigene Namen). Umwürfeln ist ein dauerhafter Münzfresser: Die Boni eines Items lassen sich jederzeit gegen Münzen neu würfeln; einzelne Affixe kann man sperren (Lock), jeder Lock macht den Wurf teurer. Umwürfeln wird erst nach Big Gaz freigeschaltet, in den Regionen (Lutz, 15.12.2026); vorher gibt es Affixe nur so, wie sie droppen.
- Später: Die Fraktionen (seit 16.12.2026 schon in V3) bringen eigene Affixe und Rezepte; Sockel und Gems kommen mit den Regionen und dem Juwelier (Paket 4, E6). Die Werte-Liste aus E0 ist auch die Grundlage für Gems.

### Paket 4 – V3, erste Region (freigegeben: Region Hafenost mit Fraktionen; Prestige weiterhin erst V5)

V3 ist eine **Entscheidung** (Lutz, 15.12.2026), siehe „V3 – Die Stadt“ unten. Paket 4 baut die Wahl und die erste Region mit ihren beiden Fraktionen (Lutz, 16.12.2026: Fraktionen kommen schon mit den Regionen, nicht erst in V4); die übrigen Regionen sind gesperrt, bis sie gebaut sind („Bus not running yet“).

- [ ] **A1 Stadtkarte und Busnetz:** Pixel-Karte von Nieselburg, angelehnt an Regensburg, mit Kumpfmühl (Block, Marktplatz, Straße) als Ausgangspunkt und Buslinien in die Regionen. Nach Big Gaz wählt man an der Bushaltestelle eine Linie; die Wahl gilt, bis die Region aufgeräumt ist (`st.region`, eigene Datentabelle `REGIONS`); bis dahin fallen die anderen Linien weg, danach fahren sie wieder, zu den Konkurrenten. Bestätigung wie bei Mietern und der Sunny-Days-Wahl.
- [ ] **Story der Wahl:** Mrs Birzer „expandiert“: Sie kauft in der Region ein, die der Held aufräumt; Tagebuch und Gazette erzählen das. Die nicht gewählten Regionen bekommen einen kurzen Abschiedstext (z. B. ein Bus, der ohne einen abfährt).
- [ ] **F1 Fraktionen in Hafenost** (Lutz, 16.12.2026; Ablauf siehe „Fraktionen je Region“ unter V3): Zwischensequenz beim ersten Betreten, die beide Fraktionen und ihre Vorteile vorstellt; Wahl über den ersten Miniboss; je Fraktion 2 Minibosse und 1 Endboss (6 Bosse, je Durchgang kämpft man 3). Fraktionsdaten als Tabelle (`FACTIONS`: Name, Region, Vorteile, Bosse, Händler-Waren, Rezepte). Bosswerte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] **R1 Region Hafenost** (Vorbild Osthafen und Gewerbegebiete im Osten): Gebiete von Level 230 bis etwa 450: Ankunftsgebiet 230–250, dann doppelte Startgebiete je Fraktion (250–290) bis zur Wahl des ersten Minibosses, danach nur Gebiete gegen die besiegte Fraktion bis zu ihrem zweiten Miniboss (um 360) und Endboss (um 440), Gegner über `FOE_CURVE`, Items, Tagebuch, Bühnen. Ton: Logistik-Alltag als Satire (siehe Tabelle unter V3). Der bisher geplante Boss „Shift Supervisor Unit 9“ wird Endboss einer der beiden Fraktionen.
- [ ] **I4 Erstes V3-Set** (8 Teile, Thema Hafenost).
- [ ] **E7 Echte Zweihandwaffen** (Lutz, 16.12.2026): siehe „Sockel, Gems und Juwelier“ unter V3; vor oder mit E6.
- [ ] **E6 Sockel und Gems** (Lutz, 15. und 16.12.2026): Vorgaben siehe „Sockel, Gems und Juwelier“ unter V3. Als Datentabelle (`GEMS`), mit Bot-Unterstützung und Vorher/Nachher-Lauf.
- [ ] **J1 Juwelier als neuer Laden** (Lutz, 16.12.2026): wird nach Big Gaz freigeschaltet, craftet Gems; 10 Stufen mit Aufträgen wie die anderen Läden. **Ort (Lutz, 16.12.2026):** Auf der Straßenkarte kommt zwischen Ristorante Walentino und MKD ein verlassenes Gebäude dazu (vernagelte Fenster, leeres Schild). Der Juwelier übernimmt auch das Umwürfeln (E3) und das Lösen von Gems aus Sockeln (Lutz, 16.12.2026). Nach Big Gaz zieht dort der Juwelier ein: kurze Szene, das Gebäude bekommt Schild und Licht, Gazette-Meldung (W2). Vorher ist das Gebäude nur Kulisse ohne Funktion. Karte in `streetDecor()` (`21-render.ts`) und Kartenbild `MAPIMG.street` anpassen.
- [x] **W1 Kleine Mieter in den Wohnungen** (Lutz, 16.12.2026; darf vor den Regionen gebaut werden, weil es V1/V2 betrifft): Pro abgeschlossener Karte wird eine Wohnung frei: nach Big Red (Block), nach Saint Pidge (Marktplatz), nach Chair Eileen (Straße und Seniorenheim); später eine je Region. Es bewerben sich 2–3 zufällig gezogene kleine Mieter (Datentabelle `LODGERS`, Humor-Namen, Portrait), jeder mit einem kleinen Bonus für die Gebiete dieser Karte (z. B. mehr Münzen, XP, Drops, Mastery oder Essen dort), gern mit kleinem Haken. Man wählt einen; die anderen ziehen weg. Der gewählte Mieter und sein Bonus bleiben auch nach Prestige. Die großen Läden (Crafting-Mieter) bleiben, wie sie sind. Bot wählt nach Nutzen; Spielstände laden weiter.
  Vorschlag für die Pools (Lutz, 16.12.2026: lustige deutsche Namen, Mischung aus Kampf- und Wirtschaftsboni; je Karte werden 3 von 6 gezogen; Werte Richtwerte, mit dem Bot prüfen):

  | Karte | Mieter | Beschreibung (Spieltext auf Englisch) | Bonus auf dieser Karte |
  | --- | --- | --- | --- |
  | The Block (nach Big Red) | Günther Untermiete | wohnt seit 1987 „vorübergehend“ im Abstellraum | +10 % Münzen |
  | | Schwester Waltraud | Nachtschwester, schläft nie, hört alles | +15 % Lebensregeneration |
  | | Kevin Krawallski | Schlagzeuger, übt um Mitternacht | Gegner greifen 5 % langsamer an (übermüdet) |
  | | Brigitte Besenstiel | Hausmeisterin im Ruhestand, kennt jeden Winkel | +10 % Mastery-Fortschritt |
  | | Uwe Umzugskarton | packt seit drei Jahren aus | +8 % Drop-Chance |
  | | Frau Pölzl-Ruhe | hängt Zettel zur Hausordnung ins Treppenhaus | +5 % Armour |
  | Market Square (nach Saint Pidge) | Lars Latte | Barista mit Start-up-Idee | +8 % Angriffstempo |
  | | Feilsch-Fredi | Ex-Gebrauchtwagenhändler | Einkäufe bei Morna 8 % billiger |
  | | Tante Hildegard Hörensagen | weiß alles zuerst | seltene Gegner 25 % häufiger |
  | | Bodo Bizeps | Fitness-Influencer mit 41 Followern | +6 % Schaden |
  | | Renate Rabattmarke | sammelt Treuepunkte für alles | +10 % Münzen |
  | | Jürgen Wurmdose | Hobby-Angler am Brunnen | +10 % Fischen-XP |
  | The Street (nach Chair Eileen) | Jasmin Frühsport | joggt jeden Morgen um fünf | +8 % Evasion |
  | | Detlef Dashcam | filmt alles, auch das Wetter | +5 % Krit-Chance |
  | | Marianne Vorratsdose | kocht für die ganze Straße vor | Essen heilt 15 % mehr |
  | | Klaus-Dieter Kleingarten | Vereinsvorsitzender mit Hecken-Lineal | +10 % XP |
  | | Gisela Gardine | sieht alles vom Fenster aus | +10 % Drop-Chance |
  | | Gernot Gartenzwerg | sammelt Zwerge, zielt mit Schleuder auf Tauben | +8 % Accuracy |
  - Stand 18.12.2026 erledigt (Agent, zusammen mit S6): neue Datei `src/game/14a-lodgers.ts` mit `LODGERS` (die 18 Mieter aus der Tabelle, Texte auf Englisch, deutsche Namen; „Feilsch-Fredi“ heißt im Spiel „Haggling Fredi“, „Schwester Waltraud“ „Sister Waltraud“, „Tante Hildegard“ „Aunt Hildegard“) und `LODGE_MAP` (Wohnung frei nach Big Red, Saint Pidge, Chair Eileen). Es bewerben sich 3 von 6 (`LODGE_DRAW`, einmal gezogen und gespeichert), Wahl mit Bestätigung auf dem Home-Tab, die anderen ziehen weg; Liste „Lodgers“ auf dem Home-Tab. Kampfboni gelten nur in den Gebieten der Karte des Mieters (auch im Bosskampf dort, also Big Gaz mit dem Marktplatz-Mieter), Fredi (Morna 8 % billiger) und Jürgen (+10 % Fischen-XP) überall. Werte wie in der Tabelle, außer: Brigitte Besenstiel gibt +15 % Materialien statt +10 % Mastery-Fortschritt (Mastery zählt ganze Kills, ein Bruchteil hätte Anzeige und Logbuch verändert; Entscheidung des Agenten), Kevin Krawallski bekommt den neuen Wert `eslow` („Foes attack 5% slower“). Kein Haken bei den Boni (dürfte später kommen). Gespeichert in `st.lodg` (pick/offer), soll Prestige überleben. Noch ohne Portraits (Paket 5). Bot: strong und medium nehmen den besten Kampfbonus, weak zufällig.
- [x] **S6 Wahl im Seniorenheim entfernen** (Lutz, 16.12.2026; Code-Aufgabe, zusammen mit oder vor W1): Die Wahl „Eileen warnen“ oder „Mrs Birzer die Akte bringen“ (`CHOICE` in `14-story.ts`, `st.choice`, Home-Tab, Bot-Schalter `BOT_CHOICE`) fliegt ganz raus, mitsamt ihren Boni (Essen +15 %, +5 % XP bzw. 2.500 Münzen und +10 % Münzen). Nach Chair Eileen wählt man stattdessen einen kleinen Mieter für The Street (W1). Story-Text nach Eileen ohne Wahl anpassen, Tagebuch und Gazette ebenso. Alte Spielstände laden weiter: `st.choice` wird ignoriert, schon erhaltene Münzen bleiben. Bot-Vorher/Nachher-Lauf, weil die Boni wegfallen.
  - Stand 18.12.2026 erledigt (Agent, mit W1): `CHOICE`, `choiceFx`, die Aktion `choose`, die Karte auf dem Home-Tab und der Bot-Schalter `BOT_CHOICE` sind weg, ebenso die Boni (Essen +15 % und +5 % XP bzw. +10 % Münzen). Alte Spielstände laden, `st.choice` wird ignoriert, schon erhaltene Münzen bleiben. Gazette nach Big Gaz: statt der Sunny-Days-Anzeige eine Anzeige für den Mieter auf der Straße, Unterzeile immer „We all did our bit“. Bot strong + medium, 21 Klassen × 3 Seeds (`test/results-0131-w1-lodgers.jsonl`, vorher = E5/E3-Zeilen): Big Gaz strong 60 → 61 von 63, Median-Siegstufe 206 → 216 (−4,5 % → +0,5 %, B1 strong im Ziel), medium 53 → 54, 225 → 223 (×1,09 → ×1,03 von strong, B1 medium weiter weg); Chair Eileen strong 63 → 62 (ein Courier-Lauf hängt an Eileen, Zufall: vor Eileen ändert sich nur der Würfelverlauf), B3, B4 unverändert (−9,8 %), Level 100 nach 20,0 h (B5 gerade noch erfüllt).
- [ ] **W2 Sichtbarer Wandel und Lokalzeitung** (Lutz, 16.12.2026): Nach jedem Boss und jeder Entscheidung (Wohnung, Fraktion, Region) ändert sich die Karte bzw. Bühne sichtbar (Graffiti weg, Licht an, mehr Leute, der neue Mieter am Fenster), und die Gazette bringt einen Artikel, der die Entscheidung aufgreift. Soll sich anfühlen, als räume man die Gegend wirklich auf.
- [ ] **P7 Berufe und Läden wichtig machen** (Lutz, 16.12.2026; darf vor den Regionen gebaut werden): Fischen, Kochen, Gärtnern und die Läden greifen ineinander, sodass man sie für den Kampf wirklich braucht. Vorschläge (Bearbeiter darf ausgestalten):
  - **Kochen = beste Boss-Vorbereitung:** Gerichte aus dem Walentino geben zeitlich begrenzte Kampf-Buffs (z. B. +Schaden, +Armour, schnellere Angriffe für die nächsten 10 Minuten), stärker als alles bei Morna. Zutaten kommen aus Fischen und Garten, nicht aus dem Laden.
  - **Fischen liefert, was es sonst nicht gibt:** Perlen und Muschelschalen für den Juwelier (Gems), Fischöl und Krempel für höhere Laden-Stufen, seltene Fische für die stärksten Gerichte. Höheres Fischen-Level öffnet neue Angelplätze in den Regionen.
  - **Gärtnern liefert Kräuter und Gewürze** für Kochen und für Tränke, dazu Pflanzenfasern für Batrick und Zomaco.
  - **Läden brauchen die Berufe:** Ab Stufe 6 verlangen Laden-Aufträge Materialien aus Fischen, Garten oder Küche, ohne Ersatz. Dafür liefern die Läden die beste Ausrüstung (mehr Affixe, Sockel-Rezepte und Umwürfeln beim Juwelier).
  - **Bot spielt Berufe mit**, damit die Balance stimmt; Ziel: Mit Berufen erreicht strong einen Boss spürbar früher als ohne (z. B. 5–10 %), ohne dass Berufe Pflicht werden, um ihn überhaupt zu schaffen.
- [ ] **P8 Spezialisierung auf einen Beruf** (Lutz, 16.12.2026): Nur ein Beruf lässt sich bis zum Höchstlevel bringen, alle anderen nur bis zur Hälfte (Vorschlag: Höchstlevel 100, sonst 50). Gewählt wird, sobald der erste Beruf die Hälfte erreicht (Bestätigung wie bei den Läden, mit Hinweis auf die Folgen); die Wahl gilt für den Durchgang, mit Prestige neu. Die stärksten Rezepte, Fische, Pflanzen und Gerichte gibt es nur über der Hälfte, sodass die Wahl den Build prägt (z. B. Koch = beste Buffs, Angler = Gem-Material und Seltenes, Gärtner = Tränke und Kräuter). Berufe sind (Lutz, 16.12.2026): Fischen, Kochen, Gärtnern, später Scavenging, und die Juwelierkunst (Gems schleifen und craften, mit eigenem Level, ausgeübt in der Werkstatt des Juweliers). Das Crafting bei den übrigen Mietern zählt nicht als Beruf.
- [ ] **P9 Zusammenspiel von Berufen und Läden ausarbeiten** (Aufgabe für den Agenten, Lutz, 16.12.2026): Der Agent entwirft das ganze System aus Berufen (Fischen, Kochen, Gärtnern, Scavenging, Juwelierkunst), den bestehenden und den neuen Läden (sobald Lutz sie gewählt hat) und baut es dann schrittweise. Zuerst als Entwurf im PR (Tabelle: wer liefert was an wen, was braucht wer, was bringt jedes Berufs-Level), Lutz gibt frei, dann Umsetzung als Datentabellen mit Bot-Lauf.
  - **Jeder Beruf fühlt sich wie ein eigenes kleines Spiel an** (Lutz, 16.12.2026): eigenes Minispiel, eigene Gegner, eigene Mechanik, nicht nur ein Fortschrittsbalken. Berufe sind die Abwechslung zum Kämpfen: Man levelt sie zwischendurch, wenn man Lust auf etwas anderes hat. Ideen (Agent darf eigene finden): Fischen mit Schnur-Spannung und Tiefen, in die man sich hinunterkämpft; Kochen als Küchenschicht mit Bestellungen unter Zeitdruck und Zutaten, die sich wehren; Gärtnern mit Beeten, Schädlingswellen und dem Komposthaufen; Scavenging als Suche mit Fundwahrscheinlichkeiten und Wühlrunden; Juwelierkunst als Schleifen mit Bruchrisiko und Einbruch in den Tresorraum. Idle-tauglich bleiben: Das Minispiel lohnt sich, ist aber nicht Pflicht; ohne Mitspielen läuft der Beruf im Hintergrund langsamer weiter.
  - **Verflechtung:** Man braucht überall verschiedene Dinge aus verschiedenen Quellen; kein Laden und kein Beruf ist überflüssig.
  - **Jeder Beruf trägt allein:** Wer einen Beruf auf Level 100 bringt (P8), bekommt einen eigenen, starken Endgame-Nutzen, der auch ohne die anderen Berufe funktioniert, nicht nur bessere Zutaten für andere. Beispiele (Agent darf eigene finden): Gärtner 100 zieht Kampfpflanzen (Dornenhecke als Rüstung, Kräuter mit dauerhaften Boni, seltene Pflanzen-Pets); Angler 100 fängt Legenden-Fische mit eigenen Items und Gegnern; Koch 100 kocht Festmahle mit starken, langen Buffs; Juwelier 100 schleift eigene Gems mit Skills, die es sonst nicht gibt; Scavenger 100 findet Uniques im Müll.
  - **Nutzen auf dem ganzen Weg, nicht nur bei 100** (Lutz, 16.12.2026): Jeder Beruf hat Meilensteine über alle Level verteilt (etwa alle 10 Level etwas Spürbares).
  - **Berufs-Talentbaum (Vorschlag, Lutz 16.12.2026 offen für Ideen):** Jeder Beruf hat einen kleinen eigenen Baum (2–3 Äste, z. B. beim Fischen Menge, Seltenes, Kampf in der Tiefe). Pro Berufslevel ein Punkt, frei verteilbar. Meilenstein-Knoten sind Tore: Sie brauchen neben dem Level auch Gegenstände und Scraps, die es erst später gibt (von höherleveligen Gegnern, Bossen oder aus den Berufs-Gebieten). So kann man frei skillen, die großen Stufen kommen aber erst mit dem Spielfortschritt. Umskillen gegen Münzen wie im Talentnetz.
  - **Berufs-Trinket:** ein eigener zusätzlicher Ausrüstungsplatz für Berufs-Trinkets (z. B. Angelhaken-Anhänger, Kochlöffel-Talisman); Trinkets gibt es aus allen Berufen ab Berufslevel 50 (Lutz), je höher das Level, desto besser.
  - **Haustier über Level 50:** Jeder Beruf hat ein eigenes Pet, das man über Level 50 bekommt (eigener Bonus, passt zum Beruf; eigene Namen und Sprites).
  - **Berufs-Gebiete ab der Hälfte (Level 50):** Jeder Beruf schaltet eigene Kampfgebiete frei, in denen man kämpfen muss, mit eigenen Gegnern und eigener Beute. Beispiele: Fischen öffnet neue Tiefen (Brunnenschacht, Kanal, Hafenbecken), in die man sich hinunterkämpft; Kochen öffnet neue Räume (Kühlhaus, Vorratskeller, Großküche) mit lebendig gewordenen Zutaten; Gärtnern den Komposthaufen mit seinen Tieren (Lutz); Scavenging die Deponie; Juwelierkunst einen Tresorraum, in den man einbricht (Lutz). Gebiete über `FOE_CURVE` mit Mastery wie normale Gebiete; Level-Bereich passend zum Spielfortschritt, wenn man dort ankommt.
  - **Balance:** Jede der fünf Spezialisierungen bringt den Spieler gegen Bosse etwa gleich weit (Bot-Lauf mit jeder Spezialisierung, Abweichung höchstens 10 %).
- [ ] **H1 Wohnung der Pruitts ausbauen** (Lutz, 16.12.2026; Münzfresser zu B7, darf früh gebaut werden): Die Wohnung der Pflegeeltern wird Raum für Raum ausbaubar, mit Münzen und Material, jeweils in mehreren Stufen. Baut auf den bisherigen zwei Upgrades auf (`HOME` in `14-story.ts`: Lunch Bag, Dale's Toolbox). Jeder Ausbau gibt einen dauerhaften Bonus und ist auf der Home-Seite und in einem eigenen Wohnungsbild sichtbar. Vorschläge (Bearbeiter darf ändern und ergänzen):
  - **Eigenes Zimmer** (statt Matratze in der Abstellkammer): mehr Offline-Zeit bzw. höherer Offline-Anteil.
  - **Werkbank im Kellerabteil:** Läden-Aufträge und Craften etwas billiger.
  - **Aquarium:** Fischen-XP und eine kleine Chance auf seltene Fische.
  - **Balkonkästen:** ein zusätzliches Beet und Gärtnern-XP.
  - **Kochnische:** Kochen-XP, Essen heilt etwas mehr.
  - **Trophäenschrank:** jeder besiegte Boss stellt eine Trophäe hinein, jede gibt einen kleinen Dauerbonus.
  - **Fitnessecke:** kleiner Bonus auf Max HP.
  - **Satire:** Dale und Sharon reagieren auf jeden Ausbau (nehmen das Lob für sich, erhöhen das „Kostgeld“, Sharon postet die Wohnung im Internet, Dale stellt seinen Fernsehsessel in das neue Zimmer). Kosten steigen stark je Stufe, damit es ein dauerhafter Münzfresser bleibt; Der Ausbau geht beim Prestige verloren (Lutz, 16.12.2026).
  - **Man muss sich entscheiden** (Lutz, 16.12.2026): Die Wohnung hat nur 4 Ausbau-Plätze (Abstellkammer, Wohnzimmerecke, Kellerabteil, Balkon), aber 7 Ausbauten zur Wahl; jeder Platz nimmt genau einen. Umbauen geht, dabei ist der bisherige Ausbau samt Stufen weg (Münzen verloren). So wählt man je Durchgang 4 von 7 passend zum Build und zur Berufs-Spezialisierung.
- [ ] **K3 Klassentrees bis Level 300** ausfüllen, mit dem Bot gegen die neuen Bosse geprüft (nur „jede Klasse schafft es“, kein enger Klassenabstand, siehe B2).
- [ ] **P1 Nebenjob Scavenging** mit eigenem Level, liefert Materialien für die Läden.
- [ ] **M3 Bingo im Seniorenheim:** einmal am Tag, ohne Einsatz, nach Chair Eileen; Kekse und Tratsch, der Tagebuchseiten freischaltet.

### Paket 5 – Grafik-Update (nach der ersten Region Hafenost, Lutz, 15.12.2026; Vorgaben 16.12.2026)

**Vorgaben (Lutz, 16.12.2026):** Farbpalette angelehnt an Earthbound (kräftige, leicht pastellige Flächen, freche Kontraste) und an das Sonnen-und-Meer-Gefühl der Pokémon-Teile Ultrasonne/Ultramond (warm, gesättigt, viel Türkis, Orange, Grün). Pixel-Stil angelehnt an Pokémon Schwarz/Weiß 2 (klare Umrisse, wenige Schattenstufen, leicht animierte Figuren). Nur Anlehnung: eigene Palette, eigene Figuren, nichts abgepaust oder ausgelesen. Jede wichtige Figur bekommt ein Portrait. Betritt man einen Laden, wechselt das Bild auf eine Ladenszene; ebenso beim Fischen und Kochen.

**Größen (Vorschlag Claude, von Lutz bestätigt am 16.12.2026):**

| Was | jetzt | neu | Anzeige |
| --- | --- | --- | --- |
| Item- und Gem-Icons | 16×16 | 16×16 (bleibt) | ×2 bzw. ×3 |
| Held, normale Gegner, Pets auf der Bühne | 24×24 | 48×48, 2–4 Bilder Leerlauf-Animation | ×2 |
| Bosse und Minibosse | 24×24 (größer skaliert) | 80×80, 4 Bilder | ×2 |
| Portraits wichtiger Figuren | 32×32 | 64×64, je 3 Stimmungen (neutral, froh, sauer) | ×2 |
| Bühne und Szenenbilder (Gebiet, Laden, Fischen, Kochen) | 200×72 | 256×144 (16:9) | ×2 bis ×4, ganzzahlig |
| Figuren auf der Karte | klein | 16×24 auf 16er-Kacheln | ×2 bis ×3 |

Immer ganzzahlig und ohne Glätten skalieren (`image-rendering: pixelated`), damit die Pixel scharf bleiben.

- [ ] **G0 Palette:** eine feste Palette (etwa 48 Farben, Rampen zu je 4–5 Tönen) als Daten in `art/px.py`; alle Skripte zeichnen nur mit ihr. Bestehende Sprites auf die Palette umstellen.
- [ ] **G1 Sprites:** Gegner, Held und Pets in den neuen Größen mit kleiner Leerlauf-Animation; Bosse größer; Items und Gems als Icons.
- [ ] **G2 Portraits:** jede wichtige Figur (Story-Figuren, Ladeninhaber mit Juwelier, kleine Mieter, Morna, Walentino, Fraktionsanführer und Bosse der Regionen) mit Portrait in 64×64.
- [ ] **G3 Pixelrahmen und UI:** Pixelrahmen, Karten und Bühnen im 16-Bit-Stil vereinheitlichen, Bühne auf 256×144.
- [ ] **G4 Szenenbilder:** eigenes Bild für jeden Laden (Morna, Walentino, jeder Crafting-Laden), fürs Fischen und fürs Kochen; es ersetzt die Bühne, solange man dort ist.
- Kleine UI-Verbesserungen sind jederzeit nebenbei erlaubt, wenn sie in einen PR zum jeweiligen Thema passen.

Vorrat für spätere Pakete (nicht ohne Lutz' Auswahl beginnen): weitere Regionen R2–R5, G5, G6, P2, P3, P5, P6, M1, M2, M4, M5, S3–S5, I1, I3, I5, K2, K4, K5, A3–A5, T4, T5.

---

## 4. Versionsziele

### V2 – Rest (Marktplatz, Straße, Seniorenheim)

Inhaltlich steht V2 im Code bis Big Gaz und dem Bus. Ziel ist, V2 rund und für die Hauptadresse reif zu machen.

- [ ] Alle Balance-Ziele aus Abschnitt 2 erfüllt.
- [ ] Jedes V2-Gebiet hat Tagebucheintrag, Bühne, Legenden, Wiki-Seite und Pest-diary-Einträge; `test/ui.py` klickt alle durch.
- [ ] Jeder der 5 Läden (Zomaco, Phone Damage, Kerfuffle Laserworks, Batrick, Vend & Pray) hat 10 Stufen mit Aufträgen, die im Bot in 250 h bis mindestens Stufe 6 erreichbar sind.
- [ ] Fischen und Gärtnern lohnen sich nachweisbar (mindestens ein Material oder Gegenstand, das ein Laden-Auftrag braucht, ohne Alternative). Optional: Bot kann fischen und gärtnern.
- [x] **Zeitungsbericht verschieben (Lutz, 14.12.2026):** (PR 6) Der Bericht über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2, nicht mehr nach Saint Pidge. Im Code 0.130 steht er noch im Story-Text nach Saint Pidge (`src/game/14-story.ts`, `pidge`). Umbauen auf: Saint Pidge → Seniorenheim → Chair Eileen → Big Gaz → Zeitungsbericht → Bus. Saint Pidge braucht dafür einen eigenen Abschluss-Text, der zum Seniorenheim überleitet; Tagebuch und Gazette passend anpassen.
- [x] Ende von V2 erzählt: Big Gaz, Zeitungsbericht, Bus; Hinweis auf V3 sichtbar. (PR 6, 8)
- [x] Release-Kandidat 0.13x für die Hauptadresse (0.131 live, PR 12, 13): Changelog („What's new“), keine Konsolenfehler, Handy flüssig. Freigabe für live gibt nur Lutz.

### V3 – Die Stadt: eine Region pro Durchgang (Lutz, 15.12.2026)

**Grundidee:** Nach Big Gaz fährt der Held mit dem Bus aus Kumpfmühl in eine Region der Stadt. Die Wahl ist eine Entscheidung: Mrs Birzer expandiert in genau diese Region, nachdem der Held sie aufgeräumt hat; die anderen Regionen fallen erst einmal weg und kommen nach dem Aufräumen mit neuen, stärkeren Konkurrenten zurück (siehe unten). Mit Prestige (V5) wählt man neu. Die Karte lehnt sich an Regensburg an, im Spiel mit verdrehten Namen nah am Original, so wie Weinburging für Burgweinting (Lutz, 15.12.2026). Echte Geschäfte, Firmen oder Personen kommen nicht vor.

Regionen (Vorschläge; Namen und Auswahl entscheidet Lutz):

Ton (Lutz, 16.12.2026): jede Region im Ton ihres Vorbild-Ortsteils, mit passender Alltagssatire (siehe Spalte „Ton und Alltagssatire“).

| Nr | Region (Spielname) | Vorbild in Regensburg | Thema und Gegner | Was Mrs Birzer daraus macht |
| --- | --- | --- | --- | --- |
| R1 | Hafenost | Osthafen, Gewerbe im Osten | Lager, Paketroboter, Hafenkräne, Nachtschicht | Logistikpark „mit Wohnen am Wasser“ |
| R2 | Stadtalt | Altstadt mit Dom und Steinerner Brücke | Reisegruppen, Straßenmusiker, Stadtführer, Kopfsteinpflaster | Ferienwohnungen in jedem zweiten Haus |
| R3 | Hofamstadt | Stadtamhof und die Wöhrde | Kneipen, Studierende, Hochwasser, Schwäne | Luxuslofts mit Flussblick |
| R4 | Berggalgen | Galgenberg mit Uni und Hochschule | WGs, Labore, Mensa, Prüfungsstress | Mikro-Apartments zu Wucherpreisen |
| R5 | Weinburging | Burgweinting und Neubaugebiete im Süden | Musterhäuser, Vorgartenwettbewerbe, Lastenräder, Eigentümerversammlung | noch mehr Neubau |

Namen: Weinburging steht fest (Lutz). Hafenost, Stadtalt, Hofamstadt und Berggalgen sind Vorschläge nach demselben Muster (Silben vertauscht); Lutz entscheidet.

| Region | Ton und Alltagssatire |
| --- | --- |
| Hafenost | Logistik im Minutentakt: Pakete, die nie ankommen, Scanner, die piepen, Management-Sprech („Wir sind eine Familie“) und Nachtschicht-Romantik am Kran |
| Stadtalt | Welterbe-Stolz: Denkmalschutz für jeden Pflasterstein, Reisegruppen mit Fähnchen, Schlüsselboxen an jeder Haustür, Einheimische, die keiner mehr kennt |
| Hofamstadt | Biergarten-Gemütlichkeit gegen Luxussanierung: Stammtisch, Hochwasser-Erzählungen, Schwäne mit Revieranspruch, Lofts mit Flussblick und Klagen über den Lärm |
| Berggalgen | Uni-Alltag: WG-Castings, Mensa-Schlangen, Drittmittel-Anträge, Pendlerstau am Berg, Prüfungspanik und der Kühlschrank, den niemand putzt |
| Weinburging | Neubaugebiet: Vorgartenneid, Lastenrad-Kolonnen, Eigentümerversammlungen um Mülltonnenhäuschen, Musterhaus-Glück auf Kredit |

**Fraktionen je Region (Lutz, 16.12.2026; vorgezogen aus V4):** Jede Region hat zwei konkurrierende Fraktionen (Vorschläge in der Tabelle unter V4). Ablauf beim ersten Besuch:
1. **Zwischensequenz beim ersten Betreten** der Region: Beide Fraktionen stellen sich vor, mit ihren Anführern und ihren Vorteilen (Boni, Händler, Rezepte), damit die Wahl informiert fällt. Über das vorhandene Zwischensequenz-System (`18-cutscenes.ts`).
2. **Doppelte Startgebiete** (Lutz, 16.12.2026): Nach Ankunft mit dem Bus und der Zwischensequenz sind die ersten Gebiete doppelt, je Fraktion eigene Gebiete mit Gegnern dieser Fraktion, etwa Level 250–270 (Lutz). Lesart für die Lücke bis zur Wahl bei etwa Level 290: je Fraktion zwei Gebiete (250–270 und 270–290); davor ein gemeinsames Ankunftsgebiet an der Bushaltestelle für 230–250 direkt nach Big Gaz.
3. **Wahl über den ersten Miniboss:** Um Level 290 stehen beide ersten Minibosse zur Wahl. (Alle Levelangaben hier sind Beispiele; Lutz: mehrere Gebiete mit verschiedenen Level-Abschnitten.) Wen man besiegt, entscheidet die Seite: Man schließt sich der **konkurrierenden** Fraktion an (wer den Miniboss von A besiegt, ist bei B). Vorher Bestätigung mit Hinweis, dass die Wahl für diesen Durchgang gilt.
4. **Danach** gibt es nur noch Gebiete gegen die besiegte Fraktion (Lutz), mit ihrem zweiten Miniboss und ihrem Endboss. Die eigene Fraktion gibt Aufträge, Händler und Rezepte; ihre Bosse sind in diesem Durchgang Verbündete (mit Prestige in V5 lässt sich die andere Seite wählen).
- Je Fraktion 2 Minibosse und 1 Endboss, also 6 Bosse je Region, davon 3 je Durchgang. Alle sind Roadblocks; Bosswerte schlägt der Bearbeiter vor, Lutz legt sie fest. Grobe Lage (Vorschlag): erster Miniboss um Level 290, zweiter um 360, Endboss um 440.
- Vorschlag Bosse für Hafenost (Namen frei änderbar): Night Shift Union: Shop Steward Brunhilde, The Pallet Jack Twins, Endboss Strike Captain Horst. Logistics Management: Synergy Coach Kevin, Route Optimiser 3000, Endboss Shift Supervisor Unit 9.

**Sockel, Gems und Juwelier (Lutz, 16.12.2026):**
- **Sockel:** Sockel haben nur Gegenstände aus den Gebieten nach Big Gaz (Lutz, 16.12.2026); dort hat jedes Item 1 Sockel, Körper-Rüstung (Platz `body`) und Zweihandwaffen 2. Gegenstände aus Block, Marktplatz und Straße bleiben ohne Sockel, auch alte im Spielstand.
- **Echte Zweihandwaffen (Lutz, 16.12.2026):** neue Item-Art für Waffen (Merkmal in `ITEMS`, z. B. `th:1`), belegt Main Hand und Off Hand, dafür höhere Grundwerte und 2 Sockel; mit Humor-Namen und eigenen Icons. Bisher gibt es Zweihand nur als Keystone Two-Hander (`k_twoh`: Main Hand ×2,1, Off Hand ungenutzt); den passt der Bearbeiter an die neuen Waffen an (z. B. stärkt er dann Zweihandwaffen). Spielstände laden weiter; Bot und Lootfilter kennen die neue Art.
- **Gems** geben entweder Werte (aus der Werte-Liste E0, mit Wertestufen) oder einen Skill (zusätzlicher aktiver Skill für jede Klasse, läuft wie die Klassen-Skills über Nerve, Rage oder Mana). Humor-Namen, eigene Icons.
- **Herkunft:** Gems droppen in den Regionen und lassen sich im neuen Laden, beim Juwelier, craften (aus Materialien, auch Aufwerten auf höhere Stufen). Herausnehmen aus dem Sockel kostet Münzen (weiterer Münzfresser).
- **Juwelier:** neuer, sechster Laden, freigeschaltet nach Big Gaz. Vorschlag: eigene Werkstatt außerhalb der drei Laden-Plätze, damit Gems nicht mit der Ladenwahl konkurrieren. Ort (Lutz, 16.12.2026): das verlassene Gebäude zwischen Ristorante Walentino und MKD auf der Straßenkarte (J1). Name und Figur entwirft der Bearbeiter (Humor-Name, Portrait).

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
- [ ] Je Region drei Abschnitte mit je 2–3 Gebieten bis etwa Level 450, eigenes Gegner-Thema im Ton des Ortsteils, Items, ein Set (8 Teile), Tagebuch, zwei Fraktionen mit Einführungs-Zwischensequenz und je 2 Minibossen und 1 Endboss als Roadblocks (Lutz, 16.12.2026); Bosswerte schlägt der Bearbeiter vor, Lutz legt sie fest.
- [ ] Regionen sind gleichwertig: Im Bot liegen die Profile in jeder Region bei denselben Roadblock-Zielen (B1), und die Level nach gleicher Spielzeit weichen höchstens 10 % voneinander ab.
- [ ] Die Wahl wirkt nach: Die gewählte Region beeinflusst spätere Texte und Laden-Anzeigen (kein Ruf aus S2, Lutz 16.12.2026).
- [ ] Dritter Laden öffnet (`TEN_SLOT[2]`); der Juwelier kommt nach Big Gaz dazu.
- [ ] Fraktionswahl je Region wirkt: eigene Händler, Rezepte und Aufträge der gewählten Seite; die Gegenseite stellt die restlichen Bosse.
- [ ] Bot kann V3 spielen (Region als Parameter, z. B. `BOT_REGION`).

### V4 – Die anderen Regionen und Fraktionen vertiefen (**Freigabe nötig**)

**Umbau (16.12.2026):** Lutz hat die Fraktionen in die Regionen von V3 vorgezogen (je Region zwei Fraktionen, Wahl über den ersten Miniboss, siehe V3). Für V4 bleibt damit (Vorschlag, Lutz entscheidet): die übrigen Regionen nach dem Aufräumen der ersten, mit den Konkurrenten von Mrs Birzer, etwa Level 450 bis 700, dort ebenfalls mit Fraktionswahl; dazu Ruf, Fraktions-Sets und eigene Affixe.

Ursprünglich (Lutz, 15.12.2026): Jede Region hat ihre eigenen Fraktionen. Man muss sich dort für eine Seite entscheiden; die Seite bestimmt Boni und Möglichkeiten, etwa beim Craften (eigene Rezepte, Materialien, Laden-Waren), und sperrt die Gegenseite (wie die Lager in Gothic, eigene Umsetzung). Die Konkurrenten aus V3 sind dabei ein natürlicher Gegenpol.

Vorschläge (je Region zwei Seiten; Namen und Auswahl entscheidet Lutz):

| Region | Seite A | Seite B | Mögliche Boni und Crafting |
| --- | --- | --- | --- |
| Hafenost | Night Shift Union (Lagerarbeiter) | Logistics Management (Schichtleitung, Paketroboter) | Union: Ausdauer, Nachtschicht-XP, Werkzeug-Rezepte; Management: Tempo, Münzen, Roboterteile |
| Stadtalt | Heritage Society (Altstadtfreunde, Stadtführer) | Holiday Let Syndicate (Ferienwohnungen) | Heritage: Antiquitäten und Rüstung; Syndicate: Miete, Münzen, Schlüssel-Gadgets |
| Hofamstadt | Pub Regulars (Stammtisch, Fischer) | Riverside Lofts (Investoren am Fluss) | Regulars: Essen, Fischen, Heilung; Lofts: Ausrüstung mit Luxus-Effekten |
| Berggalgen | Student Collective (WGs, Fachschaft) | Lab Administration (Institut, Drittmittel) | Collective: Kochen aus Resten, Gruppenboni; Lab: Experimente, Tränke, mutierte Items |
| Weinburging | Residents’ Association (Eigentümerversammlung) | Show Home Developers (Bauträger) | Association: Garten, Verteidigung, Hecken-Rezepte; Developers: Bau, Laden-Ausbau, Münzen |

- [ ] Die Gegenseite bleibt Gegner (eigene Aufträge, Elite-Gegner). Keine Ruf-Leiste (Lutz, 16.12.2026: kein Ruf im Spiel).
- [ ] Jede Seite schaltet eigene Rezepte in den Läden und einen eigenen Händler frei.
- [ ] Jede Seite bringt eigene Affixe und Rezepte für das Beutesystem aus Paket 3.
- [ ] Je Fraktion eigene Aufträge, Händler, Set und Gebiete bis etwa Level 700.
- [ ] Erster Lauf erreicht im Bot (strong, Day + Night shift) etwa Level 700 in 600–1.000 h.

### V5 – Feinschliff und Prestige „new journey“ (**Freigabe nötig**)

- [ ] Prestige „new journey“: was bleibt (Vorschlag GDD: Logbuch, Legenden, Wissen), was neu startet (Level, Ladenwahl), Fraktionen in jeder Region neu wählbar.
- [ ] Höhere Schichten (Double, Graveyard) tragen den zweiten Lauf bis mehrere tausend Level.
- [ ] **Klassenausgleich ganz am Ende** (Lutz, 16.12.2026): erst wenn Story, Bosse und Gebiete stehen; dann B2 (Abstand der Siegstufen) mit dem Bot über alle Bosse angehen. Bis dahin dürfen Klassen etwas auseinanderliegen.
- [ ] Release-Vorbereitung: Schriften offline, Capacitor-App, Steam (Electron oder Tauri), Speicherstand-Export überall.

---

## 5. Wie ein Lauf geprüft wird

- Schnelltest für jede Werteänderung: betroffene Klassen, 3 Läufe je Profil, 250 h, z. B. `node test/node/bot.mjs 0,0-4,1-3 3 250 out.jsonl 1 strong,medium,weak`. Klassen sind Richtungen `0`–`5` oder Hybride `a-b` (21 Klassen); andere Angaben lehnt der Bot seit 16.12.2026 ab (vorher liefen z. B. 7, 14 und 20 still als dieselbe falsche Klasse).
- Großer Lauf vor einem Balance-PR, der mehrere Klassen betrifft: 21 Klassen × 3 Profile × 5 Läufe.
- Immer Vorher/Nachher mit gleichen Seeds vergleichen und im PR als Tabelle zeigen (Boss, Profil, Median-Level, Versuche, Siege). Die Tabelle erzeugt `node test/node/report.mjs vorher.jsonl nachher.jsonl --common` (T2); `--common` nimmt nur Läufe, die in beiden Dateien mit gleicher Klasse, gleichem Profil und gleichem Seed vorkommen.
- Ergebnis gegen die Ziele in Abschnitt 2 bewerten: Welche Ziele näher, welche weiter weg.

---

## 6. Entscheidungen und offene Widersprüche

Entschieden (Lutz, 16.12.2026, Item-Affixe):
- **Affixe wie in PoE (E1):** bis zu 3 Präfixe und 3 Suffixe, Gewichtung je Basistyp (Schild rollt öfter Armour als ein Lederhelm), Item-Level aus dem Gebiet bestimmt die möglichen Wertestufen, der Zustand (Junk bis Urban Legend) bestimmt die Zahl der Affixe statt die Werte pauschal anzuheben. Umwürfeln beim Juwelier mit Locks (E3).
- **Elementarschaden und Resistenzen (E8):** ab The Street eingestreut, manche Gegner machen Elementarschaden; Resistenzen hauptsächlich von der Ausrüstung, im Talentbaum nur an einigen Stellen. Bosse unverändert.
- **Affix-Zahl im ersten Lauf (bestätigt von Lutz, 16.12.2026):** Mit der Grenze der Day shift (`MAX_TIER` = Mint Condition) und Night shift (Limited Edition) hat ein Item im ersten Lauf höchstens 3–4 Affixe; volle 6 gibt es erst ab Collector's Item/Urban Legend in den höheren Schichten. So gewollt (Jagd nach Beute im Prestige).

Entschieden (Lutz, 16.12.2026, Stadt-Expansion):
- **Begriffe (Lutz, 16.12.2026):** Mieter, die craften (Zomaco, Phone Damage, Kerfuffle Laserworks, Batrick, Vend & Pray, Juwelier), heißen jetzt **Läden**. **Mieter** sind nur noch die kleinen Mieter mit Bonus in den Wohnungen (W1). Im Code heißen die Läden weiter `TEN`/`tenants`; Spieltexte bei Gelegenheit angleichen (z. B. „Shops“ statt „Tenants“).
- **Kleine Mieter (W1):** je abgeschlossener Karte eine Wohnung (nach Big Red, Saint Pidge, Chair Eileen, später je Region) mit 2–3 zufälligen Bewerbern; der gewählte gibt einen kleinen Bonus für diese Karte, der auch Prestige übersteht. Große Läden bleiben unverändert.
- **Sichtbarer Wandel und Lokalzeitung (W2):** ja.
- **Kein Ruf im Spiel, nirgends** (Lutz, 16.12.2026, abends): weder Viertel-Ruf noch Ruf aus Story-Wahlen noch Ruf-Leisten bei Fraktionen.
- **Entscheidungen, die etwas verändern, kommen nur darüber, welchen Boss man besiegt** (Lutz, 16.12.2026, abends), so wie die Fraktionswahl über den ersten Miniboss. Erlaubte Ausnahmen: die Wahl der kleinen Mieter (W1), die Spezialisierung auf einen Beruf (P8) und die Wahl der Wohnungsausbauten (H1), alle Lutz 16.12.2026. Ebenfalls Ausnahme: die Regionenwahl per Bus (A1, Lutz 16.12.2026: man fährt mit dem Bus hin). Die Wahl im Seniorenheim (S2) wird entfernt und durch die Mieterwahl für The Street ersetzt (S6, Lutz 16.12.2026).
- **Keine Bauplätze** mit Gebäudewahl.
- **Keine Wahl im Seniorenheim mehr:** Straße oder Birzer fällt ganz weg (S6); nach Chair Eileen wählt man einen Mieter für The Street. Das ungenutzte Feld `rep` in `CHOICE` (`14-story.ts`) darf bei Gelegenheit raus.
- **Bosse bleiben** und lassen sich immer wieder bekämpfen; kein Verschonen oder Anwerben.

Entschieden (Lutz, 16.12.2026):
- **Fraktionen schon in V3:** Die Regionen (Ortsteile nach Vorbild Regensburg, bis etwa Level 450, Ton und Alltagssatire des Ortsteils) haben je zwei Fraktionen mit je 2 Minibossen und 1 Endboss. Einführung per Zwischensequenz beim Betreten; Wahl über den ersten Miniboss (wer ihn besiegt, schließt sich der Konkurrenz an). Widerspruch zum Stand 15.12. (Fraktionen erst in V4) damit aufgelöst; V4 neu zugeschnitten (Vorschlag).
- **Gems und Sockel:** Gems geben Werte oder Skills, droppen oder werden im neuen Laden des Juweliers gecraftet (frei nach Big Gaz). Sockel nur an Gegenständen aus den Gebieten nach Big Gaz: dort jedes Item 1 Sockel, Körper-Rüstung und Zweihandwaffen 2. Echte Zweihandwaffen werden als neue Item-Art eingeführt (Lutz, 16.12.2026).
- **Bosse je Durchgang:** 3 von 6 (erster Miniboss nach Wahl, dann zweiter Miniboss und Endboss der Gegenseite), bestätigt von Lutz.
- **Sprite-Größen** aus Paket 5 bestätigt (Lutz, 16.12.2026).
- **Klassen:** dürfen etwas auseinanderliegen; Ausgleich ganz am Ende (V5). B2-Abstand zurückgestellt.
- **Grafik:** Palette angelehnt an Earthbound und Pokémon Ultrasonne/Ultramond, Pixel-Stil angelehnt an Schwarz/Weiß 2; Portraits für jede wichtige Figur; Szenenbild wechselt in Läden, beim Fischen und Kochen. Größen-Vorschlag in Paket 5.

Entschieden (Lutz, 15.12.2026):
- **V3 als Entscheidung:** eine Region pro Durchgang, per Bus aus Kumpfmühl; Mrs Birzer expandiert in die gewählte Region, die anderen fallen weg. Karte angelehnt an Regensburg.
- **V3 Nachtrag (15.12.2026):** Spielnamen nah am Original (Weinburging für Burgweinting, die übrigen als Vorschlag); nach dem Aufräumen öffnen die anderen Regionen mit neuen, schwereren Konkurrenten; ausgefallenere Gegner im Stil der Automaten (Laborexperimente an der Uni, lebendiges altes Essen im Studentenwohnheim).
- **V4 Fraktionen je Region (15.12.2026):** Jede Region hat eigene Fraktionen; man entscheidet sich für eine Seite und bekommt je nach Seite andere Boni und Crafting-Möglichkeiten.

Entschieden (Lutz, 14.12.2026):
- **Prestige** „new journey“ kommt erst in V5, nicht in V3.
- **Zeitungsbericht** über den „bereinigten“ Platz kommt nach Big Gaz als Ende von V2 (Aufgabe unter V2).

Noch offen:
- **GDD veraltet:** „Nächster Schritt (Stand 04.12.2026)“ und der offene Punkt „Chair Eileen und Big Gaz fallen bei Level 140–200“ stammen aus älteren Ständen.
