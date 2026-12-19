# Berufe und Läden – Entwurf (ROADMAP P9, Grundlage für P7, P8, P1)

Stand 18.12.2026, Agent. Dieser Entwurf beschreibt das ganze System aus fünf Berufen, den Läden und den Mietern, bevor es schrittweise gebaut wird. Lutz' Vorgaben stehen in ROADMAP P7, P8, P9 und P1; was hier darüber hinausgeht, hat der Agent entschieden (Abschnitt 9) und kann zurückgedreht werden. Spieltexte und Namen sind Vorschläge auf Englisch, alle eigen.

## 1. Ist-Stand im Code (0.131 + Agent-PRs bis #83)

| Beruf | Wo | Level heute | Inhalt heute | Minispiel heute | Bot |
|---|---|---|---|---|---|
| Fischen | Brunnen am Marktplatz (`09-fishing-materials.ts`, `11-fishhand-garden.ts`) | offen nach oben, Fänge bis Level 10 | Krempel (5 Brunnen-Materialien), Münzen, Fisch, 3 Gegner am Haken, Fisher-Set; Notizbuch 4 Äste × 5 + Capstone | Angeln von Hand (Schwimmer, Fangbalken) | nein |
| Kochen | Walentino, Straße (`08-morna-cooking.ts`) | offen, Gerichte bis Level 35 | 10 Gerichte mit Taschen-Bonus solange Portionen da sind, Gericht-Level 1–10 | Kochen von Hand (Fangen, 22 s) | nur Auto-Essen |
| Gärtnern | Garten im Block (`11-fishhand-garden.ts`) | offen, Saat bis Level 20 | 6 Saaten (Zutaten oder Münzen), Beete, Baum 4 Äste × 4 + Capstone | keins | nein |
| Juwelierkunst | Krystal, Straße (`07c-gems.ts`) | Laden-Stufe 1–10, kein Berufslevel | Knacken, Schleifen, Aufwerten | keins | nur Aufwerten |
| Scavenging | – | – | – | – | – |

Befund: Die drei Berufe enden heute bei Level 20–35 inhaltlich, keiner hat Wirkung auf Bosse außer Kochen über den Taschen-Bonus, und der Bot spielt sie nicht. Das System muss also nach oben (bis 100) und in die Kampfstärke hinein wachsen.

## 2. Grundregeln

1. **Fünf Berufe:** Fishing, Cooking, Gardening, Scavenging (neu, P1), Jewelcraft (Berufslevel neben Krystals Laden-Stufe).
2. **Spezialisierung (P8):** Höchstlevel 100 für einen Beruf, 50 für alle anderen. Gewählt wird, sobald der erste Beruf Level 50 erreicht (Karte mit Bestätigung wie bei den Läden, Hinweis auf die Folgen). Bis zur Wahl stoppt jeder Beruf bei 50 und sammelt XP als „Überhang“ bis zu einem Level weiter, damit nichts verloren geht. Gilt für den Durchgang, neu mit Prestige (V5). Speicherfeld `st.prof = {main:null|'fish'|'cook'|'gard'|'scav'|'jewel'}`; alte Stände mit einem Beruf über 50 bekommen diesen automatisch als Hauptberuf (keiner hat das heute realistisch).
3. **Idle zuerst:** Jeder Beruf läuft ohne Mitspielen im Hintergrund (heute: Auto-Angeln, Auto-Kochen, Beete). Das Minispiel gibt etwa doppelte Ausbeute und XP und den einzigen Zugang zu ein paar Seltenheiten, ist aber nie Pflicht.
4. **XP-Kurve:** gemeinsame Formel für alle fünf. **Korrektur (Lutz, 19.12.2026):** Level 50 ist der **Deckel** (Hauptberuf 100), **kein Ziel** für einen bestimmten Zeitpunkt. Wer vor Big Gaz viel Berufe farmt, kann dort schon 50 haben; wer nebenher spielt, liegt darunter. Die frühere Vorgabe „jeder Beruf etwa 50 beim ersten Sieg über Big Gaz, 100 gegen Ende der ersten Region“ gilt nicht mehr. Die Werte stellt der Bot ein (siehe 8), aber ohne Zielstufe bei Big Gaz oder am Regionsende.
5. **Meilenstein alle 10 Level**, Tore im Berufsbaum ab 30, Berufs-Gebiet ab 50, Pet und Trinkets ab 50, Endgame-Nutzen bei 100.
6. **Verflechtung ohne Pflicht:** Jeder Beruf liefert etwas, das andere Berufe und die Läden brauchen; die Läden ab Stufe 6 brauchen Berufs-Materialien ohne Ersatz. Wer einen Beruf nicht hat, kauft dessen Grundstoffe teuer im Vend & Pray-Tauschautomaten oder bei Morna (Münzfresser zu B7), aber nie die Stoffe über Level 50.

## 3. Die fünf Berufe

| | Fishing | Cooking | Gardening | Scavenging | Jewelcraft |
|---|---|---|---|---|---|
| Ort | Brunnen, später Tiefen | Walentino, später Hinterräume | Garten im Block, Balkon | Mülltonnen jeder Karte | Krystals Werkbank |
| Idle | Auto-Angeln | Auto-Kochen | Beete wachsen | „Wühlrunde“ alle 20 s in der Tonne des aktuellen Gebiets | Werkbank-Auftrag läuft (Knacken, Polieren) |
| Minispiel | Angeln von Hand, neu mit Schnur-Spannung und Tiefe | Küchenschicht: 3 Bestellungen unter Zeitdruck, Zutaten springen weg | Schädlingswelle: Schnecken und Tauben über die Beete, antippen vor dem Fraß | Wühlen: 4×4-Raster verdeckter Fächer, 5 Griffe, Hinweise „warm/kalt“ | Schleifen: Schliff-Balken mit Bruchrisiko, Stopp im grünen Feld |
| Liefert an andere | Fisch, Muschelschalen und Perlen (Jewelcraft), Treibholz (Batrick), Fischöl (Phone Damage) | Gerichte (Kampf), Brühe und Fett (Gärtnern als Dünger), Snacks (Vend & Pray) | Kräuter und Gewürze (Kochen), Pflanzenfaser (Zomaco), Bienenwachs (Kerfuffle, Jewelcraft-Politur) | Kupferdraht (Phone Damage), Schrauben und Beschläge (Batrick, Wohnung), Glasscherben (Jewelcraft-Grit), Laden-Materialien aller Art | Fassungen und Politur (Läden ab 8), geschliffene Gems (Sockel), Gravurstein (Kerfuffle) |
| Braucht von anderen | Köder aus Küchenresten, Würmer vom Komposthaufen | Fisch, Kräuter, Gemüse | Dünger aus Küchenabfall, Werkzeug aus Scavenging | – (nur Zeit), Handschuhe von Zomaco | Perlen, Muscheln, Glasscherben, Bienenwachs |
| Berufs-Gebiet ab 50 | **The Depths**: Brunnenschacht → Kanal → Hafenbecken (3 Stufen, ab 50/70/90) | **Back of House**: Vorratskeller → Kühlhaus → Großküche | **The Compost Heap**: Haufenrand → Wurmtunnel → Faulgrube | **The Tip**: Sperrmüll → Elektroschrott → Deponiegipfel | **The Vault**: Hinterhof → Tresorvorraum → Tresorraum (Einbruch) |
| Pet über 50 | Admiral Kipper (Graureiher, mehr seltene Bisse, Schaden gegen Wasser-Gegner) | Meatball (Mops, Essen heilt mehr, frisst einmal pro Kampf einen Gegner-Buff) | Sir Slugsworth (Schnecke, langsame Gegner, Regeneration) | Binbag Barry (Stadtfuchs, mehr Drops, findet Materialien beim Laufen) | Glint (Elster, mehr Gems, Krit) |
| Endgame bei 100 | Legendenfische: 5 große Fische als Gegner in der dritten Tiefe, jeder mit eigenem Unique-Köder-Trinket; Perlen-Gems | Festmahl: zweiter Buff-Platz und Gerichte mit 30-Minuten-Buff (z. B. +15 % Schaden), stärker als alles bei Morna | Kampfpflanzen: Kräuterbeet gibt dauerhafte Boni (gezüchtete Kräuter, je +0,5 % bis Deckel), Dornenhecke als Rüstungs-Trinket | Uniques im Müll: jede Wühlrunde kleine Chance auf eine Legende aus dem Pool der aktuellen Karte, auch nach Ablauf der Bosse | Meisterschliff: eigene Skill-Gems, die es sonst nicht gibt, ohne Bruchrisiko; ein Mal pro Durchgang ein dritter Sockel in einem Körperteil |

**Kochen = beste Boss-Vorbereitung (P7):** Neben den heutigen Taschen-Gerichten kommen **Buff-Gerichte** in einen eigenen Platz „Before the fight“: einmal essen, wirkt eine feste Kampfzeit (10 Minuten, nur Zeit im Kampf zählt), höchstens ein Buff gleichzeitig (zwei mit Cooking 100). Zutaten nur aus Fischen und Garten. Der Buff ist für Bosse gedacht, wird aber nicht nur dort gezählt.

## 4. Lieferkette (wer liefert was an wen)

| Stoff | Quelle | Ab Berufslevel | Abnehmer |
|---|---|---|---|
| Fish, Prawns (heute Morna) | Fishing | 2 / 15 | Cooking |
| Seashell, Pearl | Fishing (Pearl auch Depths) | 20 / 50 | Jewelcraft (Perlen-Gem), Kerfuffle-Gravur |
| Driftwood | Fishing | 30 | Batrick Stufe 6+, Wohnung (Aquarium) |
| Fish Oil | Fishing | 40 | Phone Damage Stufe 6+, Gärtnern-Dünger |
| Herbs (Basil, Rosemary, Chilli) | Gardening | 10 / 25 / 40 | Cooking (Buff-Gerichte) |
| Plant Fibre | Gardening | 20 | Zomaco Stufe 6+ |
| Beeswax | Gardening (Bienenstock ab 30) | 30 | Kerfuffle Stufe 6+, Jewelcraft-Politur |
| Compost Worms | Gardening | 15 | Fishing (bessere Köder) |
| Broth, Kitchen Fat | Cooking | 10 / 20 | Gardening (Dünger), Fishing (Köder) |
| Vending Snacks | Cooking | 30 | Vend & Pray Stufe 6+ |
| Copper Wire | Scavenging | 10 | Phone Damage Stufe 6+ |
| Screws & Hinges | Scavenging | 20 | Batrick Stufe 6+, Wohnung Stufe 4–5 |
| Glass Shards | Scavenging | 30 | Jewelcraft (Grit, ersetzt teils das Knacken) |
| Laden-Materialien (die 17 heutigen) | Scavenging (Tonne der Karte), weiter Gegner und Brunnen | 1 | alle Läden |
| Settings & Polish | Jewelcraft | 20 / 40 | alle Läden Stufe 8+ (beste Rezepte) |
| Engraving Stone | Jewelcraft | 50 | Kerfuffle Stufe 9–10 |
| Cut Gems | Jewelcraft | 1 | Sockel (Kampf) |

Läden ab Stufe 6 (ohne Ersatz): Zomaco Plant Fibre; Phone Damage Copper Wire + Fish Oil; Kerfuffle Beeswax + Seashell; Batrick Driftwood + Screws; Vend & Pray Vending Snacks + Glass Shards; Krystal Pearl + Glass Shards. Ab Stufe 8 zusätzlich Settings & Polish. So braucht jeder Laden mindestens zwei Berufe, und jeder Beruf beliefert mindestens zwei Läden. Neue Läden (Lutz wählt noch aus fünf Ideen) bekommen ihre Zeilen, sobald sie feststehen.

## 5. Meilensteine (alle 10 Level)

| Level | Fishing | Cooking | Gardening | Scavenging | Jewelcraft |
|---|---|---|---|---|---|
| 10 | Kanal-Köder (Würmer) | Buff-Platz öffnet, erstes Buff-Gericht | Kräuterbeet | Tonnen auf allen Karten | Polieren (Gem +1 Wertstufe Chance) |
| 20 | Muscheln | Brühe, Gerichte +10 % Heilung | Pflanzenfaser, +1 Beet | Schrauben, zweite Wühlrunde parallel | Fassungen |
| 30 | Treibholz, Tor im Baum | Snacks, 2. Buff-Gericht | Bienenstock, Tor | Glasscherben, Tor | Bruchrisiko −25 %, Tor |
| 40 | Fischöl | Buff 15 statt 10 Minuten | Chilli, Gift-Kräuter (Kampf) | seltene Tonnen (Elite-Müll) | Politur |
| 50 | **Tiefe 1, Pet, Trinket** | **Vorratskeller, Pet, Trinket** | **Komposthaufen, Pet, Trinket** | **Sperrmüll, Pet, Trinket** | **Hinterhof, Pet, Trinket** |
| 60 | Perlen-Gem | 3. Buff-Gericht | Dornenhecke | Set-Teile aus der Tonne | Gravurstein |
| 70 | Tiefe 2 | Kühlhaus | Wurmtunnel | Elektroschrott | Tresorvorraum |
| 80 | Fischkiste: Fisch-Gerichte ×2 | Buff 20 Minuten | dauerhafte Kräuter (Deckel 5 %) | Legenden-Chance ×2 in der Tonne | Gem-Fusion spart 1 Gem |
| 90 | Tiefe 3 | Großküche | Faulgrube | Deponiegipfel | Tresorraum |
| 100 | Legendenfische | Festmahl, 2. Buff-Platz | Kampfpflanzen (Deckel 10 %) | Uniques im Müll | Meisterschliff, 3. Sockel |

Ab 60 nur für den Hauptberuf erreichbar, also prägen die Stufen 60–100 den Build (P8).

## 6. Berufsbaum, Trinket, Gebiete

- **Berufsbaum:** Die beiden heutigen Bäume (Angler-Notizbuch, Gartenbaum) werden zu je drei Ästen ausgebaut (Fischen: Menge, Seltenes, Tiefe; Gärtnern: Wachstum, Ernte, Kampfkräuter); Kochen, Scavenging und Jewelcraft bekommen neue Bäume gleicher Form. Ein Punkt pro Berufslevel, frei verteilbar, Umskillen gegen Münzen (Münzfresser zu B7; heute ist es kostenlos, wird mit dem Ausbau kostenpflichtig, bisherige Punkte werden einmal gratis zurückgegeben). Knoten auf 30/50/70/90 sind Tore: sie brauchen zusätzlich einen Gegenstand aus dem Berufs-Gebiet bzw. von einem Boss (z. B. „Diving Helmet“ aus Tiefe 1 für den Tiefe-2-Ast).
- **Berufs-Trinket:** neuer Ausrüstungsplatz `tool`, offen sobald ein Beruf 50 erreicht. Trinkets gibt es aus allen Berufs-Gebieten (Beute) und als Rezept des Berufs selbst; sie tragen einen Berufs-Bonus und kleine Kampfwerte, je höher das Berufslevel, desto besser. Beispiel: Lucky Hook Pendant (+rare bites, +Accuracy), Wooden Spoon Talisman (+Buff-Dauer, +Max HP).
- **Berufs-Gebiete:** normale Kampfgebiete mit Mastery und Schichten, eigene Gegner und eigene Beute, Werte über `FOE_CURVE`. Level-Bereich passend zum Spielstand bei der Ankunft: Stufe 1 bei 220–260 (etwa Big Gaz), Stufe 2 bei 300–360, Stufe 3 bei 400–460. Gegner: Fischen Kanalaale, Einkaufswagen-Krebse; Kochen lebende Zutaten (wütende Parmesanlaibe, ein Hefeteig, der wächst); Gärtnern Komposttiere (Ratten, Riesenwürmer, ein Maulwurf mit Helm); Scavenging Müllsortierroboter, Kühlschrankmimik; Jewelcraft Wachleute und Laserschranken. Jede dritte Stufe hat einen kleinen Endgegner, der das Tor-Item droppt.

## 7. Zahlen zur Balance (Ziel, P7/P9)

- Mit Berufen erreicht strong einen Boss etwa 5–10 % früher als ohne (gemessen mit `BOT_NOPROF=1` gegen normal).
- Jede der fünf Spezialisierungen bringt gegen die Bosse etwa gleich weit (Abweichung höchstens 10 %, Bot-Lauf je Spezialisierung).
- Berufs-Boni zählen zu „Essen/Pets“, nicht zum Talentnetz: Deckel je Quelle (Buff-Gericht höchstens +15 % auf einen Wert, dauerhafte Kräuter höchstens 10 % gesamt).

## 8. Bot

Der Bot spielt Berufe mit (`test/sim2.js`): Er wählt beim ersten Level 50 einen Hauptberuf (strong nach Klasse: Schaden-Klassen Kochen, Verteidigung Gärtnern, Krit/Evasion Jewelcraft; medium zufällig; weak nie gezielt), legt Berufszeit in Pausen und während Bosse noch zu schwer sind (ersetzt einen Teil des Farmens), isst vor jedem Bossversuch ein Buff-Gericht und gibt Berufs-Materialien an die Läden. Schalter `BOT_NOPROF=1` und `BOT_PROF=<beruf>` für die Vergleichsläufe.

## 9. Entscheidungen des Agenten (zurückdrehbar)

1. Der Entwurf gilt als freigegeben (Daueranweisung von Lutz vom 17.12.: „die agenten dürfen alles machen“); Lutz kann jeden Punkt hier ändern, der Agent baut dann um.
2. Juwelierkunst bekommt ein eigenes Berufslevel **neben** Krystals Laden-Stufe: Die Laden-Stufe öffnet Werkbank-Arbeiten (wie heute), das Berufslevel steuert Bruchrisiko, Ausbeute und Meilensteine.
3. Scavenging läuft als Wühlrunde in der Tonne des aktuellen Kampfgebiets (gleichzeitig mit dem Kampf, langsamer) oder als eigene Aktion (schneller). So bleibt es idle-tauglich und liefert die Laden-Materialien, die heute nur Gegner und Brunnen geben.
4. Buff-Gerichte statt stärkerer Taschen-Boni: Die heutigen Taschen-Gerichte bleiben unverändert (Spielstände, Balance bis Big Gaz), der neue Buff-Platz ist zusätzlich.
5. Ab Level 60 nur der Hauptberuf; so sind die besten Stoffe (Perlen, Bienenwachs, Glasscherben in Menge, Festmahl) Spezialisierungs-Sache und andere Spieler müssen tauschen oder teuer kaufen.
6. Kein Ruf, keine neue Entscheidung außer der Spezialisierung (GDD „Kein Ruf“).
7. Scavenging Teil 1 (19.12.2026, abweichend von Abschnitt 3 und 5): Tonnen gibt es von Level 1 an auf jeder Karte (sonst müsste ein Held, der erst bei Level 200 anfängt, zurück auf den Block); der Meilenstein 10 ist nur Copper Wire. Die Wühlrunde neben dem Kampf dauert 60 s statt 20 s, damit die Laden-Materialien nicht im Überfluss kommen; die Tonne gibt keine Münzen (B7).
8. Scavenging Teil 2 (19.12.2026): Das Wühl-Minispiel ist keine eigene Aktion, die den Kampf anhält, sondern ein Vorrat an Tonnen (eine alle 10 Minuten, bis 3), die man jederzeit von Hand durchsucht. So bleibt es idle-tauglich und lässt sich nicht durch Dauerklicken ausreizen.
9. Läden ab Stufe 6, Teil 1 (19.12.2026): zuerst nur die drei Tonnen-Stoffe in den Aufträgen (Tabelle `TEN_TRADE`), die Rezepte bleiben unverändert; der teure Kauf der Grundstoffe bei Morna (Abschnitt 2, Punkt 6) entfällt vorerst, weil jeder Held nach Big Red automatisch Tonnendienst hat und die Stoffe im Bot immer bis zum Lagerdeckel da sind.
10. Läden ab Stufe 6, Teil 2 (19.12.2026): Fischen- und Garten-Stoffe dazu (Seashell, Driftwood, Fish Oil; Plant Fibre, Beeswax). Der Garten gibt seine Stoffe fest mit jeder Ernte ab Gärtnern 20/30 statt über eigene Pflanzen (kein neuer Würfel, keine neuen Beet-Sprites). Die Perlen für Krystal kommen erst mit Fischen über 50, die Snacks für Vend & Pray mit dem nächsten Küchen-Schritt.
11. Bot und Ladenaufträge (19.12.2026): Der Bot angelt nur für offene Ladenaufträge (höchstens 10 Minuten pro Stunde), vor Big Gaz nur für Stoffe, die er schon fangen kann; er geht für Gebiets-Aufträge in alte, klar leichtere Gebiete zurück, kämpft für Boss-Aufträge erneut gegen alte Bosse und spart für die nächste Laden-Stufe. Damit misst der Bot die Läden ab Stufe 6 zum ersten Mal (Hafenost: Batrick bis 9). Fischen 30 kostet ihn dabei rund 20 Stunden; das spricht für eine flachere Fischen-Kurve oder Angeln neben dem Kampf (offen).
11. Läden ab Stufe 6, Teil 3 (19.12.2026): Die Vending Snacks kommen aus einem eigenen Rezept im Walentino ab Kochen 30 (Grissini for the Machines, 2 Flour + 1 Cheese, eine Tüte je Portion ins Materiallager), nicht als Nebenprodukt jedes Gerichts. So bleiben die Taschen-Gerichte unverändert und man stellt die Snacks gezielt her.

12. Fischen-XP (19.12.2026): Statt die Kurve `8·L^1,6` zu ändern (Scavenging teilt sie) oder Angeln neben dem Kampf laufen zu lassen, wächst die XP je Fang mit dem Fischen-Level (`1 + 0,15 × (L − 1)`). Reines Angeln: Level 30 nach etwa 8 h, 50 nach etwa 17 h statt 27 bzw. 92 h.

13. Jewelcraft-Level, Teil 1 (19.12.2026): Jewelcraft ist der fünfte Beruf (`PROF.jewel`, `src/game/14h-jewelcraft.ts`), mit eigenem Level neben Krystals Laden-Stufe und eigener Kurve `5·L^1,6` (die Werkbank-Arbeiten sind seltener als Fänge oder Wühlrunden). XP aus jeder Werkbank-Arbeit (Knacken 10 je Stufe, Schleifen 80, Verschmelzen 50 je Stufe, Polieren 30) und aus dem **Schleifrad** als Idle-Teil: alle 10 Minuten (immer, auch offline) 1 Glass Shard → 2 Glitter Grit und 40 XP; es lässt 50 Scherben für die Ladenaufträge liegen. **Polieren** ab Jewelcraft 10 statt „Polieren (Gem +1 Wertstufe Chance)“ aus Abschnitt 5: ein Beutel-Gem bis Polished für Grit und Münzen, 35 % eine Stufe höher (bis Flawless), 25 % Bruch (halbe Grit zurück, sinkt je Level, ab 30 um ein Viertel), sonst nichts. Show-Home gibt es weiter nur durch Verschmelzen. Teil 2: Schleif-Minispiel (Stopp im grünen Feld).

14. Jewelcraft Teil 2 (19.12.2026): Das Schleif-Minispiel („Cut by hand“, ab Jewelcraft 10) ist das Polieren von Hand: Stopp im grünen Feld hebt das Gem sicher eine Stufe (doppelte XP), gelb lässt es, die roten Enden brechen es. Es kostet nur die Polier-Grit, keine Münzen, und braucht eine „ruhige Hand“ aus einem Vorrat (eine alle 15 Minuten, bis 3), damit es wie das Wühlen nicht durch Dauerklicken ausgereizt wird. Grenze bleibt Flawless; Show-Home weiter nur durch Verschmelzen. Kein Würfel, damit die Kampf-Würfel gleich bleiben.

15. Berufs-Werkzeuge, Teil 1 (19.12.2026): Der Platz `tool` ist kein Taschen-Gegenstand, sondern ein eigener Platz wie das Pet (`st.tool = {own, on}`): Werkzeuge droppen nicht, lassen sich nicht verkaufen, umwürfeln oder sockeln und bleiben beim Wechsel der Ausrüstung (Gear 1/2). So bleiben Tasche, Lootfilter und Sockel unberührt. Jeder Beruf hat genau ein Werkzeug (Tabelle `TOOLS` in `src/game/14i-tools.ts`), hergestellt auf der Home-Seite aus den Stoffen des eigenen Berufs und 15.000 Münzen (Münzfresser zu B7), sobald dieser Beruf 50 ist; Jewelcraft zahlt Glass Shards und Glitter Grit. Wirkung: kleine Kampfwerte, die wie bei Pets mit dem Heldenlevel wachsen, und +20 % XP im eigenen Beruf (statt eigener Berufs-Boni wie „+seltene Bisse“, die erst mit den Berufs-Gebieten Sinn ergeben); je Berufslevel über 50 +2 %, also wächst nur das Werkzeug des Hauptberufs (×2 bei 100). Werkzeuge als Beute aus den Berufs-Gebieten folgen mit Schritt 7.
16. Berufs-Pets (19.12.2026): Das Pet eines Berufs kommt, sobald dieser Beruf Level 60 erreicht (der erste Meilenstein über 50). Weil nur der Hauptberuf über 50 kommt, gibt es eins je Durchgang. Es kommt ohne Zufall (kein Würfel aus dem Kampf), damit Bot-Läufe vergleichbar bleiben und das Pet ein fester Meilenstein ist. Die Pets nutzen das bestehende Pet-System (`PETS` in `src/game/21-render.ts`, Feld `tr` = Beruf, Tabelle `TPET`, Prüfung `tpetCheck()` bei jedem Berufs-XP-Gewinn): ein Pet kommt mit, Level 1–10 über besiegte Gegner, Bonus +15 % je Level. Boni nur aus vorhandenen Werten: Admiral Kipper Accuracy, seltene Bisse und Doppelfang (die Fisch-Werte zählen beim Angeln, solange er mitkommt), Meatball Essensheilung und Max HP, Sir Slugsworth langsamere Gegner und Regeneration, Binbag Barry Item-Drops und Materialien, Glint Krit und Item-Drops. Besondere Fähigkeiten aus dem Entwurf (Schaden gegen Wasser-Gegner, frisst einen Gegner-Buff, mehr Gems, findet Materialien beim Laufen) warten auf die Berufs-Gebiete (Schritt 7), wo sie Sinn ergeben.
17. Berufs-Gebiete, Teil 1 (19.12.2026): Alle fünf Gebiete liegen auf einer gemeinsamen Karte „Trade grounds“ (Zone `trades`), statt verstreut auf den bestehenden Karten, die schon voll sind. Die Karte öffnet, sobald irgendein Beruf 50 erreicht; jedes Gebiet erst bei seinem eigenen Beruf 50 (Feld `trade` am Gebiet). Noch nicht gebaute Gebiete stehen als Schilder auf der Karte. Drei Gegner je Gebiet heißt hier: zwei normale (50/49 %) und ein seltener (1 %), der wie überall die Legenden auf den härteren Schichten droppt. Ein Gebiet kann seine eigene Tonne haben (`SCAV_BIN[Gebiets-id]`); The Tip ist die beste Tonne der Stadt. Werkzeuge als Beute und der kleine Endgegner jeder dritten Stufe kommen mit Stufe 2/3.
18. Berufs-Gebiete, Teil 2 (19.12.2026): The Depths (Fischen) hat statt einer Tonne eine eigene Eigenschaft: Jeder besiegte Gegner gibt Fischen-XP im Wert von 3 Leerlauf-Würfen (`fxp` am Gebiet), weil man nebenbei die Angel im Wasser hat. Fischen-XP läuft also auch im Kampf weiter, aber nur dort. Die Gegner droppen die Fischen-Stoffe (Seashell, Driftwood, Fish Oil), die es sonst nur aus dem Brunnen gibt. Die Sonderfähigkeit von Admiral Kipper (Schaden gegen Wasser-Gegner) bleibt offen, bis es mehr Wasser-Gegner gibt (Stufe 2/3: Kanal, Hafenbecken).
19. Berufs-Gebiete, Teil 3 (19.12.2026): Back of House (Kochen), Stufe 1 „The Stockroom“ (Vorratsraum und Ladebucht hinter den Großküchen). Eigenheit: Lieferungen, die weglaufen. Jeder besiegte Nicht-Boss-Gegner dort lässt mit 20 % Chance eine Lieferkiste fallen (`crate` am Gebiet): 2 Portionen einer Zutat, die Morna verkauft (keine Kräuter, kein Köder), direkt in den Vorrat. Kräuter bleiben bewusst Garten-only (P7a), damit Gärtnern für den Teller „Before the fight“ nötig bleibt. Kochen hat keinen eigenen Kampf-Stoff; die Gegner droppen Pallet Plank, Old Clothes, Deposit Bottle und Crushed Can.
20. Berufs-Gebiete, Teil 4 (19.12.2026): The Compost Heap (Gärtnern), Stufe 1 „The Edge of the Heap“ mit den Tieren des Haufens (Lutz: „den Komposthaufen mit seinen Tieren“). Eigenheit: Umsetzen. Jeder besiegte Nicht-Boss-Gegner dort lässt jedes bepflanzte Beet im Garten 10 Sekunden weiterwachsen (`compost` am Gebiet; die Pflanzzeit rückt zurück, geerntet wird wie immer im Garten). Bei etwa einem Gegner alle 5–8 Sekunden wächst der Garten beim Kampf dort grob doppelt bis dreimal so schnell; ohne bepflanzte Beete bringt es nichts, also bleibt der Garten selbst die Quelle. Die Gegner droppen Plant Fibre und Beeswax, die sonst nur aus dem Garten (und von Night-Gegnern) kommen; die Materialquelle im Spiel nennt jetzt auch die Berufs-Gebiete (gilt rückwirkend für The Tip und The Depths).
21. Berufs-Gebiete, Teil 5 (19.12.2026): The Vault (Jewelcraft), Stufe 1 „The Back Yard“, der Hinterhof einer 2009 überstürzt geschlossenen Sparkasse; Gegner Nachtwächter, Geldzählmaschine und Lasergitter (wie im Entwurf: Wachleute und Laserschranken). Eigenheit: Schließfächer. Jeder besiegte Nicht-Boss-Gegner öffnet mit 1 % Chance (× Drop-Bonus der Schicht) ein Schließfach mit einem Gem, Stufe nach Item-Level wie in den Regionen (`vbox` am Gebiet, `tradeBox()`). Das ist etwa das Vierfache eines normalen Regions-Gegners (1/400) und der einzige Gem-Fundort außerhalb der Regionen; Gems sind der „Rohstoff“ des Juweliers, deshalb dieser Ort. Weil Jewelcraft erst mit Krystals Laden nach Big Gaz beginnt, öffnet The Vault nie vor Big Gaz. Die Gegner droppen Glass Shards, Circuit Boards, Kabel und Batterien (Grit und Schleifkosten der Werkbank). Kein Schild mehr auf der Karte; die Schilder bleiben im Code für Stufe 2 und 3.
22. Berufs-Gebiete Stufe 2, Teil 1 (19.12.2026): Stufe 2 (300–360) steht hinter Stufe 1 desselben Gebiets und öffnet, wenn Stufe 1 abgeschlossen ist **und** der Beruf Level 60 hat (`TRADE_STAGE_LV`: Stufe 1 = 50, Stufe 2 = 60, Stufe 3 vorläufig 75). Weil nur der Hauptberuf über 50 kommt, sieht man Stufe 2 nur in seinem Hauptberuf; das ersetzt vorerst die „Tore im Berufsbaum“ aus Abschnitt 6, die erst mit dem Ausbau der Berufsbäume kommen (heute haben nur Fischen, Gärtnern und Scavenging einen Baum). Erstes Gebiet: **The Tip: The Sorting Line** (Scavenging), die Sortieranlage hinter dem Sperrmüllberg; Gegner Überkopf-Magnet, Kartonpresse und als seltener Gegner das Klavier, das niemand heben konnte (in The Tip schon erwähnt). Eigenheit: Fließband. Jeder besiegte Nicht-Boss-Gegner schiebt die nächste Wühlrunde 10 Sekunden vor (`belt` am Gebiet, `tradeBelt()`; eigene Würfel, kein Kampf-Würfel); dazu die eigene Tonne „reject chute“ mit 90 XP je Runde und dreifacher Chance auf die Tonnen-Stoffe. Der kleine Endgegner mit dem Tor-Item kommt wie geplant erst mit Stufe 3.
23. Berufs-Gebiete Stufe 2, Teil 2 (19.12.2026): **The Depths: The Canal** (Fischen), der 1931 überwölbte Stadtkanal unter dem Ring, in den der Brunnenschacht mündet (Kanal wie in der Tabelle oben; die Stufen-Level bleiben bei 50/60/75 aus Entscheidung 22 statt 50/70/90 aus der Tabelle). Gegner: ein Klumpen Kanalschlamm mit Ehrgeiz, ein Hecht, der ein Fahrradschloss verschluckt hat, und als seltener Gegner das Hausboot, das nie festgemacht wurde. Eigenheit: Die Fischen-XP je Gegner aus Stufe 1 bleibt (`fxp` 3), dazu die Angelschnur im Wasser: Jeder besiegte Nicht-Boss-Gegner zieht mit 20 % Chance einen Fang aus der Brunnen-Tabelle an Land (`line` am Gebiet, `tradeLine()`; Fischen-Level und Notizbuch-Boni zählen, der Fang zählt als Wurf und gibt dessen XP). Gegner-Bisse und Fountain-Regular-Teile bleiben im Brunnen: ein solcher Biss ist im Kanal ein Hänger und bringt nichts. Kein Köder nötig.
24. Berufs-Gebiete Stufe 2, Teil 3 (19.12.2026): **Back of House: The Cold Store** (Kochen), die Kühlhäuser unter den Großküchen am Ring (Kühlhaus wie in der Tabelle oben). Gegner: ein Beutel Tiefkühlerbsen, der sich an alles erinnert, eine Eisdose mit der Aufschrift „Do Not Eat“ und als seltener Gegner die Kühlzelle, die von innen abschließt. Eigenheit: **Tiefkühlgerichte.** Jeder besiegte Nicht-Boss-Gegner wirft mit 15 % Chance (`chill` am Gebiet) eine vergessene Dose aus dem Regal, die ein Fertiggericht ist: eine Portion eines Taschengerichts, das man mit seinem Kochlevel kennt (keine „Before the fight“-Teller, keine Grissini), direkt in den Vorrat. Sie zählt als gekocht (Gerichte- und Koch-XP wie eine Portion beim Walentino). Damit liefert Stufe 2 fertiges Essen statt Zutaten wie Stufe 1. Stufen-Level wie in Entscheidung 22/23 (60 statt 70 aus der Tabelle).

## 10. Umsetzung in Schritten (je ein PR)

1. **P8 Kern:** `st.prof`, Deckel 50, Wahl-Karte beim ersten Level 50, Überhang-XP, Anzeige auf den Berufsseiten, Wiki; gemeinsame XP-Kurve bis 100. Bot wählt.
2. **P7a Buff-Gerichte:** Buff-Platz, 3 Buff-Gerichte mit Kräutern und Fisch, Kräuterbeet (Gardening 10), Bot isst vor Bossen. Bot-Lauf mit/ohne.
3. **P1 Scavenging:** Tonnen, Wühlrunde, Wühl-Minispiel, Laden-Materialien und die ersten drei neuen Stoffe, Berufsbaum.
4. **P7b Läden ab Stufe 6** brauchen Berufs-Stoffe (Auftragstabellen in `10-tenants.ts`), Fischen-Stoffe (Muscheln, Treibholz, Fischöl), Gärtnern-Stoffe (Faser, Bienenwachs).
5. **Jewelcraft-Level** mit Schleif-Minispiel und Bruchrisiko. *(Teil 1 gebaut 19.12.2026: Level, Schleifrad, Polieren mit Bruchrisiko; Teil 2 gebaut 19.12.2026: Schleif-Minispiel „Cut by hand“.)*
6. **Trinket-Platz `tool` und Pets über 50.** *(Teil 1 gebaut 19.12.2026: Platz „Trade tool“ und fünf Werkzeuge, siehe Entscheidung 15; Teil 2 gebaut 19.12.2026: fünf Berufs-Pets ab Berufslevel 60, siehe Entscheidung 16.)*
7. **Berufs-Gebiete Stufe 1** (fünf Gebiete à drei Gegner, Mastery), danach Stufe 2 und 3 mit Toren im Baum. *(Teil 1 gebaut 19.12.2026: Karte „Trade grounds“ und The Tip für Scavenging, siehe Entscheidung 17; Teil 2 gebaut 19.12.2026: The Depths für Fischen, siehe Entscheidung 18; Teil 3 gebaut 19.12.2026: Back of House für Kochen, siehe Entscheidung 19; Teil 4 gebaut 19.12.2026: The Compost Heap für Gärtnern, siehe Entscheidung 20; Teil 5 gebaut 19.12.2026: The Vault für Jewelcraft, siehe Entscheidung 21; Stufe 1 damit fertig. Stufe 2, Teil 1 gebaut 19.12.2026: The Sorting Line für Scavenging, siehe Entscheidung 22; Stufe 2, Teil 2 gebaut 19.12.2026: The Canal für Fischen, siehe Entscheidung 23; Stufe 2, Teil 3 gebaut 19.12.2026: The Cold Store für Kochen, siehe Entscheidung 24.)*
8. **Endgame 100** je Beruf, Balance-Lauf je Spezialisierung.

Jeder Schritt mit Bot-Lauf vorher/nachher, GDD-Nachtrag und Haken in der ROADMAP.
