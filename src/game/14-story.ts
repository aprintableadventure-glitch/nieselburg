/* ---------- home upgrades ---------- */
const HOME={basket:{n:'A bigger lunch bag',who:'Sharon',d:'+1 space in your meal pocket',c:[2,6,15]},sharp:{n:'Rent Dale’s toolbox',who:'Dale',d:'+1 Damage (he charges, obviously)',c:[2.5,8,20]}};

/* ---------- story ---------- */
const INTRO=`<p>The form said “suitable home”. Nobody came to check.</p><p>Dale and Sharon Pruitt took you in the same month the city raised the foster allowance. You got the box room, a mattress and a key on a shoelace. They got a monthly payment and something to tell the neighbours.</p><p>There are no rules in the Pruitt flat. Not because Dale and Sharon believe in freedom, but because rules would mean paying attention. Dale watches property shows on a television bigger than your room. Sharon scratches lottery tickets at the kitchen table and calls it “investing”.</p><p>The rest of the block calls you “the Pruitts’ kid”, which is the polite version. Kids like you, they say, end up in trouble.</p><p>Mrs Birzer, who owns the block, sees it differently. A real caretaker costs money. You cost nothing. She pays per problem solved, in cash, and she has a lot of problems.</p><p>Sharon hands you a broom handle without looking up. “Mrs Birzer says there’s mice in the old fight club out back. Don’t tell the social.”</p>`;
const BEAT={cls:'Dale turns the telly down, which has never happened. “Lads at the bus stop have got a name for you now,” he says. “Could be worse. They call me ‘the sofa’.” He turns it back up.',first:'Your first mouse. Mrs Birzer pays per problem solved. She counts a single coin into your hand as if it were a kidney.',
l2:'Something clicks inside you. Not hope exactly, more a sense of direction. You can spend your first talent point.',
l5:'Mrs Birzer gives you a lanyard that says CARETAKER (TRAINEE). It came free with a box of bin bags.',
l10:'Mrs Birzer raises the rent on the second floor by eight percent “for the improved pest situation”. Your rate stays exactly where it was.',
l15:'Sharon finds out Mrs Birzer pays you and asks for “board and lodging”. You now pay rent to the people the city pays to house you.',
l20:'Dale asks your name. You tell him. He nods like a man who fully intends to remember it.',
l25:'On the stairs, a kid from the second floor asks if you are the one fighting the things in the cellar. You say yes. He looks at you the way people look at superheroes, or at idiots.',
hall:'The fight club is quiet. Mrs Birzer says professional pest control would have cost her four hundred. She has paid you a fraction of that in coins and calls the difference “experience”. Over the fence, Mrs Annen’s hens are watching you. They look organised.',
roomba:'The roomba fought like it had nothing left to lose. Underneath you find a sticker: PROPERTY OF THE CITY COUNCIL – SMART HOUSING PILOT. The pilot ended years ago. Nobody came to collect it either.',
garden:'Mrs Annen’s hens finally settle. She watches from behind her net curtains and does not thank you. She does stop calling you “the Pruitts’ kid”. Now she calls you “that one”. In this block, that counts as a promotion.',
yard:'The last of the old club kids sits down on an upturned crate, out of breath. “Coach Dennis said we could go pro,” he says. The club closed when the council cut the youth budget; Coach Dennis moved to Spain. Mrs Birzer pays you per kid and calls them “loitering”. You keep that coin in a separate pocket.',
cellar:'Behind the last shelf in the cellar is a steel door with a faded sign: CIVIL DEFENCE – AUTHORISED PERSONNEL ONLY. Underneath, someone has written SOLD. Underneath that, in fresh claw marks: MINE.',
bunker:'The bunker smells of old sandbags and premium cat food that somebody is clearly paying for. At the far end, on a throne of shredded council documents, something big and red opens one eye. Challenge it when you are ready.',
bigred:'Big Red escapes through a ventilation shaft and is never seen on the property again. Mrs Birzer inspects the empty bunker, says the words “wine cellar” and “loft conversion”, and finally takes a key off her ring: the front gate. “Across the road is the market square. It is ruining my rents. Same deal as always: I pay per problem solved.” For the first time, you are allowed off the property. (Switch the map to the market square.)',
morna:'Morna smells of bleach and warm bread. The woman at the till, Gloria according to her badge, scans a tin of beans as if it owes her money. She does not look up. You decide that one day she will.',
busstop:'The Bench Council moves its cans to the far end of the shelter. Nobody leaves. Big Gaz watches you over the top of his can and says, to nobody in particular, that the bus is his business.',
bottlebank:'The scooter kids scatter, then come back to watch. One of them asks if you are Birzer’s kid. You say no. He says, “Same thing, innit.” You do not have an answer.',
carpark:'The trolleys are back in their bay, mostly. The parking warden writes you a ticket out of habit, then tears it up. “Professional courtesy.” Mrs Birzer asks Morna’s owner what she pays in rent. She laughs at her.',
toilet:'The hand dryer gives up with a long sigh. On the toilet roof, hundreds of pigeons turn their heads at once. In the middle sits something large, grey and serene, wearing what looks like a crown of bottle caps.',
pidge:'Saint Pidge rises into the sky and takes the flock with her. The square goes very quiet. Mrs Birzer rings the local paper; the man says he will send a photographer “once the whole square is sorted”. She looks across at the bus shelter for a long time. Round the corner, at the old people’s home, the curtains twitch.',
mkd:'The kiosk reboots with a jingle. Patty the mascot takes off his burger head in the staff toilet and turns out to be a pensioner from the home across the road, working weekends. “Don’t tell my daughter,” he says.',
home0:'The visitors sign out early. One of them presses a fiver into your hand on the way out and asks you to “keep an eye on Mum”. You do not know which mum.',
home1:'The dining hall goes quiet. On every table there is a bag of breadcrumbs, folded neatly. Nobody has thrown them away.',
home2:'The staff room kettle finally clicks off. A carer on her fourteenth hour asks if you are the new hire. You say no. She looks disappointed, then relieved, then asleep.',
roof:'On the roof garden the Residents’ Committee waits behind a barricade of deck chairs. In the middle, on a folding chair with a cushion, sits Chair Eileen with a gavel and a grudge.',
eileen:'Chair Eileen lowers her walking stick. “You took my pigeons,” she says. “Now you can explain it to my grandson.” Down on the square, a bus pulls up at the shelter. Big Gaz gets off, followed by the whole Bench Council.',
h_gate:'The last parcel gives up and lies down at your feet. Its label says RETURN TO SENDER. There is no sender. A man in the Gate 3 hut slides the window open and hands you a leaflet: ONE HARBOUR, TWO SIDES. Down the road, Mrs Birzer is photographing an empty warehouse from three angles.',
s_dom:'The last selfie stick folds itself up and lies down on the cobbles. A guide with a red umbrella steps over it without looking and leads forty people into the cathedral. Behind the stone bridge two groups are watching you: old ladies in sensible shoes with a clipboard, and young men in quilted gilets with a bag of key boxes. Mrs Birzer is already photographing a doorway.',
o_swan:'The last swan folds its wings, hisses once for the record and slides back onto the water. The ice cream van starts playing its tune again, half a tone too low. Two groups have been watching from the footbridge: old men with beer mats who nod at you, and a couple in white trainers with a rolled-up plan who photograph the view over your shoulder. Mrs Birzer has taken her shoes off and is pacing out the meadow. She is counting.',
b_campus:'The last exam paper folds itself into a small aeroplane and lands at your feet. It is somebody’s, and it is not good. The queue for the canteen moves up by one. Two groups have been watching from the steps: students in three jumpers each, carrying a fridge nobody admits to owning, and people in white coats who write down everything you do and do not say why. Mrs Birzer is standing in a parking space with a tape measure. She lies down in it, gets up again and looks pleased.',
b_kitchen:'The cheese stops humming, sits down at the kitchen table and asks what the rent is. Nobody knows. For the first time since 2011 you can see the back wall of the fridge. It is a nice wall. Malte, floor speaker for the eleventh semester, puts your name on the washing-up rota. “That is not a punishment,” he says. “That is membership. Provisionally. We still have to vote.”',
b_lab:'The freezer shuts its own door and goes back to minus eighty. Professor Edeltraud steps over a puddle without looking down and makes a note. “You were not in the study design,” she says, “but the effect is significant.” She holds out a form. It asks for your consent, your cost centre and which side of the hill you are on.',
b_lecture:'The agenda rolls itself up at item nine and is carried out by four people who disagree about the direction. It is quiet enough in Lecture Hall 3 to hear a lecture, and somebody at the front has in fact been giving one all along. Malte bangs a wooden spoon on the lectern. “There is a rumour,” he says, “that you have been seen with people in white coats. I have put it on the agenda. That gives you about four months to explain.”',
b_glass:'The orchid closes, one petal at a time, and has its secretary note that it is not at home. The sprinklers come on. Professor Edeltraud stands between the ferns under a very small umbrella and does not get wet. “You were in the lecture hall,” she says. “My cactus has it from a reliable source. I do not mind. I only need to know which box to tick: visiting researcher, or pest.”',
o_beer:'The flood story runs out of water in the middle of a sentence. For the first time since 1974 the beer garden is quiet. Xaver, head of the reserved table, looks you up and down and pushes a beer mat across to you with one stroke on it. “That one is on the house,” he says. “The next one depends on who you drink it with.”',
o_flat:'The architect’s model switches off its tiny lights. Clarissa walks through the show flat in socks, straightens one cushion and looks at you as if you came with the room. “I love your energy,” she says. “Very raw. Very riverside. We should talk, once you know which side of the river you are on.”',
o_street:'The closing-down sale takes the “Closing” off its banner, looks at it and hangs it back up. The oven goes to bed. For a moment the old high street smells of bread and nothing else. Xaver is leaning on the button shop with a paper bag of rolls. “Clarissa sent you a brochure,” he says. “I know, because she sent it to my table. Eat something. Then tell me what you want from her.”',
o_phase:'The concierge desk slides over eleven parcels, none of them yours. All over Phase One the lights switch on by themselves, in forty flats with nobody in them. Clarissa steps out of the lift with a very small coffee. “You were on the high street,” she says. “The doorbell saw you. I am not upset. I would just like to know if you were there for the authenticity or for them.”',
o_boat:'The smoker goes out and forgives the last invoice. The outboard motor coughs twice, starts, and is so surprised that it stops again. Clarissa stands on the slipway in white shoes and does not step off the plank. “Eighty years of character,” she says. “We will keep one oar.” Under the bench you find the club’s log book. The last entry says: nearly repaired.',
o_pool:'The patio heater clicks off and the sky has to manage on its own. The mirror shows you as you are, apologises, and goes dark. Head Regular Xaver walks to the edge of the pool in his fishing boots and looks down at the river. “I learned to swim there,” he says. “It was free. You came out green.” He is quiet for nearly a minute. Then he gets into the pool, hat and all.',
o_brew:'The kettle lets off the last of its steam and tears up the fine. The ice block from 1962 begins to drip, for the first time in its life, and seems to enjoy it. Clarissa counts vats: “Forty units. Forty-one, if somebody can live in the kettle.” Behind her, at the end of the cellar, hangs a brass bell on a rope as thick as your arm. Nobody has touched it. It is swinging a little.',
o_lounge:'The massage chair lets go, the wine fridge drops its little red rope, and one after another the eleven machines fall silent. Now it really is quiet. You can hear the river. Head Regular Xaver sits down on a meditation cushion and does not last long. “Too quiet,” he says. “You can hear yourself being old.” Then a sheet of paper slides under the door. It has a letterhead, three signatures and a list of everything you have done since you came in.',
o_plots:'The padlock on the standpipe springs open, in December, and one clear drop falls out. The scarecrow hands back the jacket and keeps the hat. Clarissa walks along the plots with a tape measure and stops at plot seven, where somebody has painted lines on the shed wall, one for every flood, with the year next to it. The top one is well above her head. “That is a decorative element,” she says. The wood under it is still wet.',
o_gallery:'The mobile swings slower and slower and turns out to be quite pretty. The neon sign goes out, and nobody can say what it meant. Head Regular Xaver takes the red dot off your sleeve and sticks it on the fire extinguisher, and somebody buys it. “Ninety years,” he says, “and I never once left here without the right screw.” Behind the last white wall is a door without a handle. It says “Welcome home” in a friendly voice, and it knows your name.',
o_pump:'The pump coughs, thinks about it, and starts to pump the right way. The siren winds down to a hum, and the sandbag is told that it may stand down. It cries a little. Clarissa holds her tape measure against the wall with the flood marks. The lowest line says 1595, the highest says nothing at all, and it is not a line. It is a dark wet edge right under the ceiling, and it was not there when you came in. “Damp,” says Clarissa. The damp moves one brick higher. It seems to be looking for the door.',
o_pent:'The thermostat gives in and admits that it is winter. The hob goes dark, the butler puts your watch back and asks for five stars, and the front door says “after you” for the first time in its life. Head Regular Xaver sits down on the white sofa in his work trousers. The sofa asks him to get up. He does not. Then the lights go off in every room, one after another, politely. The walls hum. “Thank you for viewing,” says the flat, from everywhere. “I have decided to keep you.”',
s_museum:'The audio guide finally says “end of tour” and switches itself off. Chairwoman Adelheid ticks something on her clipboard. “Your shoes are not sensible,” she says, “but your heart may be. We shall see whose side you are on.”',
s_keybox:'The last key box beeps three times and opens on its own. Superhost Jonas leans out of a window, takes a photo of you for the listing and gives you five stars. “Super responsive,” he says. “Let’s talk once you have picked a side, yeah?”',
s_bridge:'The little stone man at the top of the bridge sighs, sits back down and goes back to staring at the cathedral. The love locks hang still. Chairwoman Adelheid comes over the bridge with her measuring tape. “Jonas has been asking about you,” she says. “I would like to know what you told him.” She does not wait for an answer.',
s_markthall:'The pricing board flickers, settles on “SOLD OUT” and switches itself off. The oat milk robot asks if you want to leave a tip. Superhost Jonas waves from a mezzanine table with a flat white. “Adelheid is telling everyone you’re one of hers,” he says. “Are you, though? Like, really?”',
s_saltstore:'The slide projector clicks to its last slide, THE END (1972), and the turnstile lets everyone through for free. The objection lies open on the floor at page forty. Jonas measures the loft with his phone. “Eleven lofts,” he says. “Twelve if we lose the history.” A visitor guide asks you to sign the guest book. It is the only one in the building without stars.',
s_tower:'The fireplace stays cold, as the law requires, and the draught through the arrow slit dies down to a polite breeze. The jackdaw gives you back a key it took from someone in 1983. Up on the ninth floor Jonas is already measuring the rooms with his phone: “Nine floors, nine units, one staircase. Fitness included.” A small man in a beige anorak is waiting at the bottom of the stairs with a clipboard. He would like a word about the scaffolding.',
s_laundry:'The tumble dryer stops mid-spin, the mangle lets go of the sheet, and the minibar closes its door with a sulky little clunk. For the first time since spring, the vaults under the old town are quiet. Adelheid comes down the cellar steps with a torch and a tape measure and finds a fourteenth-century arch behind the detergent shelf. She is almost happy. Then a van pulls up outside, and four people in matching overalls get out with mops.',
s_lodge:'The scaffolding comes down one pole at a time, for the first time since 1987, and the masons stand around blinking at a spire they had forgotten was there. The donation box burps up a handful of coins from 1994. The restoration plan rolls itself up and goes back on its shelf for another thirty years. Jonas looks at the stone store and sighs: “No co-working, then.” Up in the cathedral the inspector’s pencil is already scratching.',
s_backoffice:'One by one the screens go dark. The calendar stops double-booking, the auto-reply sends one last thank-you to nobody, and the fee calculator settles on a round number for the first time in its life. Adelheid reads the printout of four hundred listings out loud, very slowly, flat by flat. At number two hundred and twelve, “cosy loft, sleeps six”, she stops. “That is my broom cupboard,” she says. Somewhere further in, a fan starts up that nobody can find.',
s_crypt:'The candles go out one by one and the tomb lids settle back into their grooves with a sound like a very old man sitting down. The reliquary tears up its last fine. Jonas rolls up his wine bar plan without a word. Then, at the far end of the vault, something stone stands up that should not be able to stand: the founder himself, off his plinth, one hand on the hilt of a sword that has not moved since 1142. He has heard about the holiday lets.',
s_hq:'The fan winds down, the speaker stops listening, and the rating engine settles on four and a half stars, which it has never done before. The neon sign flickers to HOSPI. Adelheid reads the price list on the screen out loud and has to sit down on the beanbag. Nobody set these prices. On the rack in the corner a single green light starts to blink faster, and a calm voice from every speaker at once says: “Thank you for your feedback. We have adjusted.”',
s_stag:'The hot tub goes cold, the smart locks click open, and the laundry trolley rolls back into its cupboard. For the first time since spring, Stag Party Lane is quiet at ten. Chairwoman Adelheid walks the length of it with a clipboard and nods at every door. “Better,” she says. Then, after a while: “Thank you.” She writes that down too.',
h_canteen:'The tea urn finally clicks off. Somebody in the canteen starts a slow clap. Brunhilde writes your name on the back of a rota, then crosses it out again. “Not yet,” she says. “First we see whose side you are on.”',
h_office:'The last drone lands and asks you to rate your delivery. Behind the glass, Synergy Coach Kevin gives you two thumbs up and mouths “circle back”. Nobody comes out to shake your hand. Somebody does send a calendar invite.',
h_picket:'The rulebook closes with a thud and declares the meeting quorate. Brunhilde pours you a tea from the last warm flask. “Kevin has been asking about you,” she says. “Whatever you do next, do it properly.” Somewhere behind the halls, two doors open at once.',
h_coldstore:'The conveyor coasts to a stop and the cold store goes very quiet. On the screen by the door, the new org chart adds a box with your name in it, then a dotted line to nowhere. Kevin sends a message: “Big things coming. Let’s align.” Somewhere behind the halls, two doors open at once.',
steward:'Brunhilde sits down on an upturned crate and finishes her tea before she says anything. “Fair and square. I’ll put it in the minutes.” By the time you are back at the gate, Kevin has sent you a lanyard, a welcome pack and a calendar invite called “Onboarding (fun!)”. Management has a new member. The union has a long memory.',
chairwoman:'Adelheid folds up her measuring tape and sits down on the bridge parapet, very straight. “I shall be writing to the council,” she says, “about you.” By the time you are back at the cathedral, Jonas has sent you a key-box code, a welcome basket and a five-star review you never asked for. The Syndicate has a new co-host.',
superhost:'Jonas checks his phone, then checks it again. “That’s a one-star experience, bro,” he says, and leaves a tip on the table anyway. On the bridge Adelheid is already writing your name into the Society’s minute book, in ink, with the date. The Heritage Society has a new member. The Syndicate is “pivoting”.',
headregular:'Xaver sets his glass down first, then himself, in that order. “Good fight,” he says. “I will be telling that one for years. I may have been taller in it.” By the time you are back on the island, Clarissa has sent you a door chip, a scented candle and the house rules. Riverside Lofts has a new neighbour. The end table has one chair turned to the wall.',
curator:'Clarissa picks a thread off her sleeve and lets it fall, which for her is shouting. “This was not the experience I curated,” she says. In the beer garden Xaver has already pulled up a chair and is telling the table how you won. You were not that tall and there was no crocodile. The Pub Regulars have a new member. Riverside Lofts is “taking a mindful pause”.',
floorspeaker:'Malte puts the megaphone down and, for the first time in eleven semesters, says something at a normal volume. “I would like the minutes to show that I was tired.” The hall votes on whether you have won. It is close. Before the count is finished, Professor Edeltraud has a white coat ready in your size, with a name badge that says VISITING RESEARCHER and, underneath, SAMPLE 1. Somebody has crossed you off the washing-up rota. They used a ruler.',
professor:'Edeltraud closes her umbrella, takes off her glasses and cleans them for a long time. “Interesting,” she says. “I had expected the opposite, with ninety-five per cent confidence.” She writes you down as an outlier. In the shared kitchen somebody bangs a pot, and then everybody does. Malte reads out the result: you are a member of the Student Collective, with two abstentions and one vote for the fridge. The washing-up is yours from Thursday.',
synergy:'Kevin’s smartwatch tells him to breathe. He does, then holds out a hand you do not shake. “Great energy. Let’s circle back.” At the canteen Brunhilde has already put an extra mug on the hook with your name on it, spelled almost right. The union has a new member. Management is “reviewing the situation”.',
twins:'The twins sit down on their own pallet jack, back to back, and share a flask without a word. One of them nods at the containers: “Go on, then.” The ship is unloaded by lunchtime. Kevin posts a photo of the empty deck with the caption “When the team just gets it done”. You are not in the photo. Out in the basin the dockers stand along the rail and say nothing at all. Their strike captain, Horst, is said to be on his way back from his holidays.',
inspector:'The Listed Building Inspector closes his folder, stamps the back of his own hand and walks down the stairs one step at a time, counting. At the bottom he hands you a form: “Notice of No Further Objection”. It is the first one he has signed since 1991. By the evening Jonas has fitted a key box to the tower door and renamed it “The Patrician Lofts”. On the bridge Adelheid takes off her glasses and does not put them back on for a long time.',
cleaningcrew:'The night crew sits down on their upturned buckets, the day crew next to them, and somebody opens a packet of biscuits. “We get paid per room,” one of them says, “not per hour. Did you know that?” You did not. The washing machines run down one after another. Jonas sends a message: “Bit of a turnover issue, bro. Temporary.” In the vaults Adelheid is already measuring the fourteenth-century arch.',
lastbell:'The bell swings once more, slower, and then hangs still. In the quiet you can hear the ice drip. Somebody at the back of the cellar puts down an empty glass, very carefully, and one after another the Pub Regulars get their coats. “Well,” says Xaver, “that was last orders, then.” Clarissa has already had the rope measured for a light fitting. On the way out every one of them touches the bell with two fingers. You do it too, and nobody says anything.',
noiseletter:'The Noise Complaint folds itself in three, the way it was taught, and slides back into its envelope. On the back you find the sender. There is none: it wrote itself, from a template, the first evening somebody in the lofts could not sleep. Out on the river path the brass band starts up, one tuba at a time. Up on a balcony a light goes on, then another, and a man in a silk robe starts tapping his foot. Clarissa draws her curtains. A new letter is already in the printer.',
optimiser:'The Route Optimiser 3000 shows one last route: a single straight line, from the depot to nowhere, and switches itself off. The vans stand in their bays until the drivers start them by hand, at the speed of the people driving them. Brunhilde rings a bell on the canteen wall that nobody knew was there. Up in the glass office a light goes on. Shift Supervisor Unit 9 has been woken from standby.',
h_quay:'The foghorn gives one last, hoarse blast and the meeting is adjourned. Kevin calls it “a fantastic first sprint” and sends you a badge for your profile. On the quay, a crane driver you have never met switches off the floodlights by hand, one by one, and does not look at you.',
h_sort:'The dashboard turns grey and shows a single message: DATA UNAVAILABLE. For the first time in years, Hall B runs at the speed of the people in it. Brunhilde brings round a tray of tea and a packet of biscuits. “That is how it is done,” she says. “Slowly, and together.”',
h_ship:'The galley stove goes cold with a long, offended hiss and the seagull adjourns the meeting by flying off with your sandwich. Kevin sends a slide: “Ship unloaded, 0 dockers needed!” Down on the quay, the dockers watch the containers come off one by one. Nobody claps. Somewhere in the basin a horn sounds twice, like a warning.',
h_club:'The tombola stops on a frozen leg of lamb, and nobody claims it. The jukebox plays its protest song one last time, very slowly, and goes dark. Kevin books the room for a “launch event” the same afternoon. The members leave in a line, each with a skittle under the arm. On the notice board someone has pinned a list headed STRIKE COMMITTEE. The first name is Horst.',
h_cloud:'You find the plug. It is labelled DO NOT UNPLUG in four languages, and you unplug it. The racks go quiet one by one, and the chatbot closes your ticket as “resolved”. Upstairs, for the first time, the rota is written on a whiteboard by hand. Then, deep in the basement, a single green light comes on by itself and a calm voice says: “Unit 9. Resuming supervision.”',
highwater:'The High-Water Mark climbs to one brick under the ceiling, stops, and seems to notice how tired it is. Then it goes down. It passes 1988 and 1893 and 1595, and leaves under the door, quite politely, with somebody’s left wellie. The sandbag salutes. Clarissa already has a mop and a name for the hall, “The Waterline”. By the evening Riverside Lofts has read what it costs to insure an island against its own river, and sells the island to the only bidder. Mrs Birzer signs the papers on a dry spot and asks whether the river “could be a little further away”. Hofamstadt is cleaned up. The other bus lines run for you again.',
showhome:'The lights come back on, one room at a time, starting with the one you are in. “I only wanted somebody to stay,” says the flat. “For the viewing?” asks Xaver. “For dinner,” says the flat. Nobody has ever cooked here. So Xaver sends down for eleven portions of fish, and for one evening there are crumbs on the white sofa and the flat hums something that might be a brass band. In the morning the investors see the photos and want their money back. Mrs Birzer buys all forty units for one pound, kayak included, and has the voice taken out. “It was asking questions,” she says. Hofamstadt is cleaned up. The other bus lines run for you again.',
founder:'The Town Founder’s Statue lowers its sword, very slowly, the way stone does everything, and sits back down on its plinth with a sound like a door closing in 1142. A little moss falls out of the crown. Jonas is already in the doorway with a tape measure and a mood board: “Crypt Bar, bro. Ambient tombs.” By the evening the Syndicate has sold the vault to the only bidder, who signs the papers on the founder’s knee. Mrs Birzer asks whether the statue “could go somewhere less central”. Stadtalt is cleaned up. The other bus lines run for you again.',
algorithm:'The green light on the rack blinks faster and faster, then stays on. Every speaker in the attic says, at once and very calmly: “Thank you. We have adjusted.” Then the screens go black. Four hundred listings drop to the price a person would ask for them, and then, one by one, disappear. Adelheid sits on the beanbag and writes the date in the Society’s minute book. Mrs Birzer turns up the next morning and buys the attic for one pound, beanbag included, and sets the prices herself, by hand. Stadtalt is cleaned up. The other bus lines run for you again.',
horst:'Horst sits down on the last folding chair, takes off his sun hat and rolls up his strike armband very carefully, like a flag after a parade. “Forty years,” he says, to nobody. “Forty years and they send a kid with a slide deck.” Kevin is already on the phone. By the evening the union hall has a new sign, HUB 7, LET’S CO-WORK, and a buyer: Mrs Birzer signs the papers on the bonnet of her car and asks whether the tea hatch could be “a little espresso bar”. Hafenost is cleaned up. The other bus lines run for you again.',
unit9:'Unit 9’s green eye blinks amber, then red, then goes out. Its last message scrolls across its chest: SHIFT ENDED. NO REPLACEMENT SCHEDULED. Brunhilde walks in with a torch and a clipboard and starts writing a rota by hand, one name at a time. The dark store gets its lights back and a tea urn. Mrs Birzer turns up the next morning anyway, with a tape measure, and buys the empty quay next door “for waterside living, once all this calms down”. Hafenost is cleaned up. The other bus lines run for you again.',
t_tip2:'The piano plays one last chord, all of it at once, and the tarpaulin settles over it like a sheet. The magnet drops what it was holding. The baler spits out a cube of cardboard and stops. Somewhere a siren winds down and the line comes to a halt for the first time since the opening ceremony. The man in the council fleece is standing at the control desk with his crossword. He presses the big green button, and the line starts again, slower. “Forty metres a minute was the mayor’s idea,” he says. “Twenty is plenty.”',
t_vault1:'The laser grid flickers, stutters and goes dark, one red beam after another. Behind it the vault door swings the last few centimetres open on its own. Inside: rows of safe-deposit boxes, most of them already open, and in the middle of the floor a folding chair and a thermos. The night guard sits down on the chair, unscrews the thermos and pours you a cup. “Fifteen years,” he says. “Nobody ever came to relieve me.” He hands you his torch. “Your shift now.”',
t_heap1:'The badger lowers its clipboard, looks at you for a long moment and backs into the heap without a word. The worms untangle. The heap breathes out a cloud of steam and goes quiet. Mrs Annen is standing at the gate in her wellies, a cup of tea in one hand. “He was chairman for eleven years,” she says. “Nobody ever voted.” She tips the cold tea onto the heap. “Good for it,” she says. “Everything is, in the end.”',
t_back1:'The stockpot boils over one last time, hisses and goes quiet, and the lid settles with a clang. The crates stop edging towards the door. Pülent comes down the stairs in his whites, lifts the lid, sniffs and puts it back. “Forty years,” he says. “The first head chef started it. Nobody dared to empty it.” He hands you a ladle and a bin bag. “Now you dare.”',
t_tip3:'The compactor gives one last chew, coughs up a hubcap and settles on its drums with a sigh of hydraulics. The bin bags stop rolling and slide gently back down the slope. The gas flare burns straight up for the first time in years. From the very top of the summit, on his paint tin, Admiral Squawk watches you with one yellow eye. He has seen off council officers, bulldozers and a television crew. He does not seem worried. Not yet.',
t_depths3:'The ferry rolls over one last time with a groan of old steel and settles on the bottom, ramp down, as if waiting for cars. The trolley paddles off under the quay. The keys sink in a glittering cloud. The basin goes very still. Then, under the crane, something long and dark turns over once and the whole surface lifts a hand’s breadth and falls back. The old angler on the bollard pulls his flask out. “That’s him,” he says. “Ironjaw. Took my dad’s rod in 1962.” He drinks. “And my rod in 1990.”',
ironjaw:'Old Ironjaw comes up one last time, all the way, long as a rowing boat and green as the harbour, and looks at you with his cloudy eye. Then he spits. Out come forty years of hooks, spinners, a set of false teeth and a brass telescope, and the old pike sinks back under the crane without a ripple. The old angler on the bollard picks up the telescope, rubs it on his sleeve and holds it out to you. “The harbourmaster’s,” he says. “He went in after it in 1981. Came out without it.” He looks at the water for a long time. “Leave him be now. He’s earned it.”',
t_back3:'The deep fryer gives one last spit, the oil goes still and dark, and the dial clicks back from max to off for the first time since 1989. The dishwasher finishes its cycle and pops the door open on a rack of clean plates. The flambés burn down to blue and go out. In the silence you can hear it: on the pass, in its jar, the starter is breathing. Pülent has come up the service stairs behind you. He takes off his hat. “Mother Dough,” he says. “The first head chef fed her every night for forty years. Then he stopped coming.” He swallows. “Somebody kept feeding her. I never asked who.”',
motherdough:'Mother Dough sinks back into her jar with a long sigh, like bread going into the oven, and lies there, pale and quiet, bubbling now and then in her sleep. Under the jar, stuck to the pass with forty years of flour paste, is a canvas knife roll with a name stitched on it. Pülent peels it off very carefully and unrolls it: six knives, every one sharpened to a sliver. “The first head chef’s,” he says. He rolls it up again and holds it out to you. “Feed her on Sundays,” he says. “Flour and water. She is not fussy. She just likes to be asked.”',
t_heap3:'The slurry tank gives one last gurgle and sinks into the muck up to its valves. The fruit flies lose interest all at once and drift off towards the bins. The pumpkins sag, grin and go quiet. The pit stops bubbling for the first time in years, and in the silence you can hear it: something on the sunken judging table, creaking, slowly getting bigger. Mrs Annen has come along the fence in her wellies. She looks at the table for a long time. “Nineteen eighty-seven,” she says. “I came second. With a marrow I had grown myself.” She sniffs. “The committee said it was a fair result. Then they buried the winner out here, and it kept on winning.”',
champmarrow:'The champion marrow splits from end to end with a sound like a wet drum and slowly lies down flat on its table, rosettes and all. Inside, wrapped in a committee tea towel, is a golden trowel with a little brass plate: Best in Show, 1987. Mrs Annen climbs down into the pit, picks it up and wipes it on her apron. For a moment she looks like she might keep it. Then she presses it into your hands. “The judge’s trowel,” she says. “He gave it to the marrow himself. Nobody ever asked him why.” She climbs back out. “Plant something with it. Something honest.”',
t_vault3:'The gold-bar trolley rolls one last time, hits the wall and tips its load across the floor with a sound like the end of the world in a piggy bank. The coin sorter on the back wall chokes on a button, coughs and stops sorting for the first time since 2009. In the silence there is only one sound left: the time lock on the door, ticking. Krystal has come down the marble stairs behind you, loupe on its string. She looks at the gold on the floor and does not pick any of it up. “Plated,” she says. “All of it. The bank knew.” She nods at the door. “That thing does not know. Somebody ought to tell it.”',
timelock:'The time lock gets to five to five, stops, and for a long moment nothing happens. Then, very quietly, it clicks over to five o’clock, rings a little bell nobody has heard in fifteen years, and goes still. Friday is over. Behind the dial, in a velvet pouch hung on a hook where the bank manager kept it, is a gold loupe with a name engraved on the rim. Krystal takes it, holds it up to the light and is quiet for a while. “The assayer’s,” she says. “He checked every bar that came in here. He must have known they were plated.” She puts it in your hand. “He left it behind so somebody would look properly. Look properly.”',
squawk:'Admiral Squawk lets go of his chip. For a long moment he just stands there on the paint tin, beak open, while the gulls circle lower and lower. Then he hops down, waddles past you without a glance and takes off over the ring road towards the harbour, his hat still on. Under the paint tin, wrapped in a crisp packet, is a brass key on a council lanyard. The man in the council fleece comes puffing up the slope, sees it and takes off his cap. “The foreman’s key,” he says. “We lost that in 1998. It opens every lock on the tip.” He presses it into your hand. “Keep it. You’ve earned it.”',
t_vault2:'The night safe swallows one last deposit, burps and goes still, its flap hanging open. Inside, in neat paper bags, are fifteen years of takings from the shops on the ring road, every bag signed for. The revolving door slows, stops and lets the daylight in. Krystal is standing on the steps outside with her loupe on a string round her neck. She picks an earring out of the dust under the counter, holds it to the light and puts it in her pocket. “Glass,” she says. “But nice glass.” She nods at the counter. “Sweep under there now and then. People drop all sorts.”',
t_heap2:'The roots let go of the tunnel wall one by one and the whole tangle settles with a long sigh, like an old man sitting down. Behind it the tunnel ends in a little brick room under Plot 7, with a deckchair, a tin of seed packets and a framed photo of the 1998 show. Mrs Annen comes down the ladder in her wellies and a head torch. She looks at the photo for a long time. “That was my plot,” she says. “Before the committee.” She takes the tin, leaves the photo. “Plant them,” she says. “All of them. Out of spite.”',
t_back2:'The freezer door swings open one last time, sighs out a cloud of frost and stays open. The light inside flickers on. Behind it, on the shelves, the leftovers of forty years sit in neat rows, every tub labelled “for staff” in the same handwriting. Pülent comes down the ramp with a clipboard and a roll of bin bags. He reads three labels, puts the clipboard down and starts with the top shelf. “The handwriting is mine,” he says, without turning round. “Not a word.”',
t_depths2:'The narrowboat drifts into the lock, bumps the gate twice and settles. Its chimney gives one last puff. On the roof, under ninety years of silt, someone has painted a name: CONSTANT HOPE. Inside there is a kettle, a tin of biscuits nobody dared to open and a logbook. The last entry, from 1931, says: “Council bricking us in tomorrow. Staying put.” You leave the biscuits. Up in the light, Mrs Annen reads the logbook twice and puts it in her handbag. “My grandad,” she says. “Everybody said he went to Canada.”',t_depths1:'The catfish sinks back into the dark with a last slow flick of its tail, and the water goes still. Something glints where it lay: coins, hundreds of them, every one a wish. You leave them. Up at the top, Mrs Annen is leaning on the well wall with a flask. “My mother threw one in,” she says. “For a husband. It worked, more or less.” She lowers a bucket on the old chain, just to hear it splash.',
t_tip1:'The sofa sags, sighs and finally lies still, and the fridges close their doors one by one. A man in a council fleece comes out of the weighbridge hut, looks at the hill of bulky waste and then at you. “You know bins,” he says. It is not a question. He hands you a laminated card that says RESIDENTS ONLY and goes back to his crossword.',
h_unionhall:'The fax machine prints one last page, the minutes of a meeting that has not happened yet, and falls silent. The folding chairs fold. Kevin sends a calendar invite titled “Branch 7: next steps”. Nobody accepts it. At the back of the hall a door you had not noticed opens, and a broad man in a sun hat and a strike armband walks in with a suitcase. Strike Captain Horst is back from his holiday.',
h_darkstore:'The digital twin of you freezes mid-step and asks for your feedback. In the dark, the shelf towers stop where they are. For the first time in years, somebody switches the lights on by hand, and the warehouse turns out to be much smaller than the app said. Then, behind the freezers, a door marked SUPERVISION ONLY slides open, and a tall shape with one green eye rolls out. Shift Supervisor Unit 9 has woken up.',
h_depot:'The refrigerated lorry finally rates you: one star, “did not respect the route”. The vans stand still in their bays and, for one morning, the parcels arrive when they arrive. Brunhilde brings a flask round the drivers. “Told you,” she says. “The schedule was never the law.” From the glass office, somebody is already drafting a memo.',
gaz:'Big Gaz sits down hard on the bench, out of breath. “Gran says you fight like you mean it. She’s never wrong.” Next morning the local paper prints a photo of Mrs Birzer in front of the empty bench: MARKET SQUARE CLEANED UP AT LAST. You are not in the photo. At the shelter, for the first time, a bus waits for you. (Open “The city” on the map.)',
walentino:'Pülent looks you up and down, hands you an apron and says the job pays in “experience and leftovers”. You have heard that before. The leftovers turn out to be excellent.',
fish:'You cast a line into the fountain. A pensioner on the bench says nobody has caught anything in there since 1987. Then your line goes tight.',
mergran:'The thing on the end of your line is an old woman with a fish tail, reading glasses and a cardigan. She tells you that you are holding the rod wrong, that young people never write, and that the fountain was nicer before the pigeons left. Then she sinks back down, still talking.',
tenant1:'A van pulls up at the block and the first empty shop gets a new sign. Mrs Birzer raises the rent on the flats above “in line with the new commercial character of the street”. The Pruitts do not notice. The woman on the first floor does, and starts looking at small ads.',
tenant2:'The second shop opens with balloons and a ribbon. The launderette two doors down closes the same week. Nobody puts up balloons for that.',
 tenant3:'The third shop opens without balloons. Mrs Birzer says the block is “part of the city now” and puts the rent of all three units up, to city prices. The bus timetable goes up on the noticeboard next to the new rent table. Both are in very small print.',
death:'You wake up on the Pruitts’ sofa. Dale moves his feet so you fit. Sharon has “borrowed” some coins from your jacket for the electricity meter.'};

/* ---------- diary: one longer entry at the start and for every cleared area (unlocked by the story flag of the same id) ---------- */
const DIARY:Dict[]=[
 {id:'cls',t:'A name',p:[
  `Dear Diary. Something changed this week and I didn’t notice it happening. I stopped thinking about how to fight. My hands just know now.`,
  `The lads at the bus stop have a name for me. Mrs Annen used it when she thought I couldn’t hear. Even the kid from the second floor put it in her wiki, with a little picture, which I am pretending not to be pleased about.`,
  `A name is a funny thing to get from people who mostly wanted me gone. I came here as “the Pruitts’ kid”. Then “that one”. Now this. Mrs Birzer still calls me “the caretaker”, but she says it slower.`,
  `Dale says names stick. I think he means it as a warning. I’m keeping it anyway. It’s the first thing anyone here has given me that I didn’t have to pay rent on.`]},
 {id:'start',t:'Day one',p:[
  `Dear Diary. Sharon says diaries are for girls and therapists. I don’t have either, so you’ll have to do.`,
  `The city sent me here with a bin bag of clothes and a folder thicker than me. The folder stayed with Sharon. I got the box room. It has a mattress, a window that looks straight at another window, and a smell nobody can explain.`,
  `Dale said “alright” when I arrived. That’s all he has said so far. I think it’s a greeting, a question and a goodbye at the same time.`,
  `Here is what I have worked out: nobody here is going to tell me what to do. No bedtime. No homework checks. No rules. Kids at the last place would have killed for that. It turns out it mostly feels like nobody’s home.`,
  `Mrs Birzer came up to collect the rent and looked at me like I was a broken boiler she could still get some use out of. Tomorrow I start as her “caretaker”. She pays per problem solved.`,
  `I’m going to solve a lot of problems.`]},
 {id:'hall',t:'The fight club',p:[
  `The hall out back isn’t really a hall. It used to be a fight club, the boxing kind, with a ring in the middle and a sign over the door: DISCIPLINE · RESPECT · COMMUNITY. Some of the letters have fallen off. I won’t say which.`,
  `There are lockers with names on them that nobody came back for, a row of showers where the water comes out brown and then stops, and punching bags gone soft like old fruit. Somebody’s gloves are still hanging on a nail. They fit me.`,
  `The mice live in the showers. Twenty of them. I counted. Mrs Birzer counted too, slower, and somehow came out lower.`,
  `She said the club closed when the council cut the youth grant. Then she said that was “before her time”, which is strange, because she has owned the building for twenty years.`,
  `Afterwards she stood in the doorway doing sums on her phone. Pest control would have cost her four hundred. She didn’t say what I cost her. I know, though. I counted that too.`,
  `Sharon asked where the coins came from. I said “work”. She said “good, then you can chip in for the electric”. Dale said “alright”.`,
  `Mrs Annen’s hens were lined up on the fence the whole time, watching. I’m not paranoid. They were watching.`]},
 {id:'garden',t:'The garden',p:[
  `Mrs Annen has won Best Kept Garden four years running. The certificate hangs in her front window, facing the street, so we can all see it. I think the hens did most of the work, mainly by scaring off anyone who wasn’t Mrs Annen.`,
  `They are not normal hens. Normal hens don’t have a formation. The rabbits are worse, because they look cute while they do it.`,
  `Mrs Annen watched the whole thing from behind her net curtain. When I was done she opened the window just wide enough to say “mind the roses”. Then she closed it again. I minded the roses.`,
  `Mrs Birzer paid me and then spent ten minutes on the phone to someone about “garden-facing units, very desirable”. Mrs Annen rents too. I don’t think she knows yet that her garden is very desirable.`,
  `Sharon fried something from the garden tonight and called it a burger. I’m not going to write down what I think it was. It was actually pretty good.`]},
 {id:'yard',t:'The courtyard',p:[
  `The kids in the courtyard used to train at the club. You can tell: they keep their guard up even when they’re just standing around, and they skip rope like it’s a job. Somebody painted CHAMPS on the wall years ago. The S has nearly washed off.`,
  `Mrs Birzer calls them loiterers. I asked one of them, the one with the belt, how old the belt was. He said it was from the under-14s, the year before the club shut. He’s nineteen now. He still polishes it.`,
  `They hit hard and they move fast and they weren’t really angry with me. They were angry that nobody came back. After the last fight the tall one showed me how to wrap my hands properly. It took him ages. I think he liked having someone to show.`]},
 {id:'cellar',t:'The cellar',p:[
  `Nobody goes into the cellar. That isn’t a rule, it’s just what everybody does, which in this block is stronger than a rule.`,
  `The light hasn’t worked since before Mrs Birzer. She says it’s “on the list”. The list is long and nobody has ever seen it.`,
  `Spiders, big ones, and they seemed personally offended. And a marten who stole my lunch, fought me for it and then tried to sell it back to me. I respected him a bit.`,
  `At the very back, behind the shelf with the paint tins, there is a steel door. CIVIL DEFENCE, it says. Somebody wrote SOLD underneath. Under that, something wrote MINE, with claws.`,
  `I told Mrs Birzer. She went pale, then quiet, then she said: “That bunker is an asset.” I asked what was in it. She said: “A cat problem.” I asked how big. She said she’d pay double.`,
  `She has never paid double for anything. That’s how I know it’s big.`]},
 {id:'bunker',t:'The bunker',p:[
  `The bunker goes down further than the block goes up. There are still made-up bunk beds, a calendar from a year with a strange number on it, and a sign that says IN CASE OF EMERGENCY REMAIN CALM.`,
  `The cats down here are not strays. Strays are thin. These cats are organised and well fed, and somebody is delivering premium cat food. I found the empty tins stacked in neat towers. Somebody is paying. Nobody around here pays for anything unless they get something back.`,
  `At the end of the last corridor is a room full of shredded council paper. Planning permissions, maybe. Complaints. Maybe my folder. On top of the pile sits Big Red.`,
  `He is the size of a sofa. Not Dale’s sofa, a proper one. He looked at me with one eye, like I was a mouse that had got ideas.`,
  `I went home and ate two burgers. Dale said “alright”, but slower than usual, like he meant it.`,
  `Tomorrow.`]},
 {id:'bigred',t:'The front gate',p:[
  `He’s gone. Up the ventilation shaft, with a noise like a bin lorry falling down the stairs. I don’t think he’ll come back. I wouldn’t.`,
  `Mrs Birzer came down with a torch and a man in a nice coat. They walked around saying “wine cellar” and “loft conversion”, which is funny, because it’s underground. Nobody said thank you. The man in the coat asked if I came with the property.`,
  `Then Mrs Birzer took a key off her ring and held it out. The front gate. I have looked at that gate every day since I got here. Behind it is the road, and behind the road the market square: Morna, the bottle banks, the lads at the bus shelter, the kids by the clothes bins.`,
  `“That square is ruining my rents,” she said. “Same deal as always. I pay per problem solved.”`,
  `I took the key. I know what she wants: a nicer street, so she can charge more for it. I know the people on that square never did anything to me.`,
  `But it’s the first time anybody has let me out. I’m going.`]}];
DIARY.push(
 {id:'busstop',t:'The bus shelter',p:[
  `There is a bus shelter on the corner of the square, and nobody in it is waiting for a bus.`,
  `The Bench Council is six or seven men with cans and a lot of time. They were sitting there before Mrs Birzer bought the block, and they say they will be sitting there after. Big Gaz is in charge, because he is big and because he has a folding chair.`,
  `They are not bad, exactly. One of them offered me a cigarette and laughed when I didn’t know what to do with it. Another one used to drive for the bus depot, until the bus depot stopped needing drivers. He still knows every timetable by heart. He says that is the saddest thing he owns.`,
  `Mrs Birzer says they lower the tone. I asked what tone. She said, “Exactly.”`,
  `Gaz won’t let anyone near the bus. He says the bus is for people who are actually going somewhere. He also says his gran would have my ears if I tried anything. I have not met his gran. I have a feeling I will.`]},
 {id:'bottlebank',t:'The bottle banks',p:[
  `The kids at the bottle banks are younger than me and much better organised.`,
  `They have a system: the little ones ride scooters in circles to keep watch, and the teenagers in puffer jackets lean on the clothes bins and decide who is allowed through. Nobody is ever allowed through.`,
  `The clothes bins are full of other people’s lives: a wedding dress, a school blazer with a name tag sewn in, forty odd socks. One of the bins fought back. I am not going to explain that.`,
  `A girl with a plaster cast on her arm asked how much Mrs Birzer pays me. I told her. She said they make more than that collecting bottles for the deposit. Then she showed me how. She was right.`,
  `I think they are what happens to kids like me when nobody gives them a lanyard.`]},
 {id:'carpark',t:'The car park',p:[
  `Morna’s car park has forty spaces and three trolley bays, and the trolleys have stopped respecting both.`,
  `They move in a pack now, rattling. Somebody told me Morna lets them run wild on purpose, because it keeps the big cars away. I prefer that version.`,
  `The seagulls steal chips out of your hand while looking you in the eye. One took a whole sausage roll from a man in a suit, and he just stood there holding the empty paper bag, like it was a lesson.`,
  `The parking warden is not technically allowed to be here. Nobody knows who pays him. He has written me four tickets. I have paid none of them.`,
  `Gloria watched the whole thing from the window. When I came in she gave me the reduced bread without being asked.`]},
 {id:'toilet',t:'The public toilet',p:[
  `The public toilet was built back when the council still thought people deserved one. There is a mosaic of a sunrise over the door and a turnstile that eats coins.`,
  `Inside, the hand dryer is the loudest thing on the square. It goes off when nobody is there. I think it is lonely.`,
  `The door that takes coins is the worst. You put in 20p, it thinks about it, and then it decides you are not worth it.`,
  `On the roof live the pigeons. Hundreds of them, all facing the same way, towards a big grey bird that sits on the chimney like a queen. The old people from the home on the corner feed them every morning. They call her Saint Pidge.`,
  `Mrs Birzer wants the pigeons gone. “Nobody pays premium rent next to a pigeon sanctuary.”`]},
 {id:'pidge',t:'Saint Pidge',p:[
  `She did not fight like a bird. She fought like someone defending her home, which I suppose she was.`,
  `When she finally went, she went up, and the whole flock went with her: three times round the square and then off over the roofs. I have never heard the square so quiet.`,
  `Mrs Birzer rang the paper that same evening. The man said he would send a photographer “once the whole square is sorted”. She put the phone down and looked over at the bus shelter for a long time. Nobody asked where the pigeons went. Nobody asked me anything.`,
  `On my way home I passed the old people’s home on the corner. An old woman stood at the window with a bag of breadcrumbs and nobody to give them to. She looked at me as if she knew exactly what I had done.`,
  `I think I have made some enemies.`]},
 {id:'mkd',t:'MKD',p:[
  `MKD stands for Many Kinds of Dinner. There is one kind of dinner. It comes in a box with a toy that nobody under forty wants.`,
  `You order from a screen now. The screen shouts at you if you take too long, and again if you take it too quickly. The girl behind the counter apologises for the screen as if it were her younger brother.`,
  `The mascot is called Patty. He wears a burger on his head and does a little dance for children who are too scared to look at him. Under the burger is Mr Hollander from the home across the road. He works weekends. His pension does not.`,
  `Mrs Birzer wants an MKD on the square. “Footfall,” she says. I asked what footfall was. She said, “Feet.”`]},
 {id:'home0',t:'Sunny Days',p:[
  `The old people’s home is called Sunny Days. The sign has been there long enough that the sun has faded off it.`,
  `On the ground floor, visitors queue at reception, sign the book and sit with their relatives for exactly forty minutes. I watched a man check his phone eleven times while his mother told him about her hip.`,
  `There is a man in a good suit who visits a different resident every week. He brings carnations and a folder. The staff call him the Inheritance Hunter, but not to his face.`,
  `They all know what happened to the pigeons. They all know it was me.`]},
 {id:'home1',t:'The dining hall',p:[
  `Lunch is at half eleven, dinner at four, and the pudding trolley waits for no one.`,
  `Every resident in the dining hall has a little bag of breadcrumbs next to their plate. They used to take them up to the roof every morning. Now they just sit there, folded. Nobody throws them away.`,
  `A man with a tray told me he had fed the same pigeon for nine years. He called it Derek. He said Derek could tell the time.`,
  `I don’t have anything to say to that. I said sorry anyway. He threw a bread roll at me.`]},
 {id:'home2',t:'The staff floor',p:[
  `There should be nine people working on the second floor. There are three. One of them is from an agency and has been awake since yesterday.`,
  `The manager walks around with a clipboard and writes things down. Nobody knows what. The Night Matron runs the place, as far as anyone can tell, and she is the only one who knows where the keys are.`,
  `The carers are not angry about the pigeons. They are just tired. One of them told me the residents had been happier on the roof than anywhere else in the building. Then she went back to work.`,
  `I think Mrs Birzer owns this building too. I found her name on the fire certificate.`]},
 {id:'eileen',t:'Chair Eileen',p:[
  `Chair Eileen has run the Residents’ Committee for eleven years. She has a gavel, a walking stick, a cardigan with a brooch and the minutes of every meeting since 2014.`,
  `She did not want to fight me. She wanted an apology, and then she wanted to fight me. The committee had built a barricade out of deck chairs. It was surprisingly good.`,
  `When it was over she sat back down on her folding chair and said: “You took my pigeons. Now you can explain it to my grandson.”`,
  `Then a bus pulled up at the shelter on the square, and Big Gaz got off it with the whole Bench Council. I suddenly understood a lot of things.`]},
 {id:'gaz',t:'The bus',p:[
  `It turns out Big Gaz visits his gran every Sunday, and every Sunday she tells him about the pigeons. He had been waiting for me for weeks.`,
  `He made me fight him and the whole Bench Council, one after another, because that is how they do things, and because he wanted to see if I was sorry. I was. He could tell.`,
  `Afterwards he sat down hard on the bench and opened a can. “Gran says you fight like you mean it,” he said. “She’s never wrong.” Then he nodded at the bus. “Go on then. Get on it. Somebody should.”`,
  `I did not get on straight away. Next morning the photographer finally came. The photo was on the front page: Mrs Birzer in a new coat in front of the empty bench, MARKET SQUARE CLEANED UP AT LAST. Rents on the square went up the same week. Nobody asked where the lads went. Nobody asked me anything.`,
  `When the bus pulled away, all of them watched. Nobody waved. That is how I knew they meant it.`,
  `I don’t know where it goes. That is the point.`]},
 {id:'o_swan',t:'Line 12',p:[
  `The 12 goes over the old bridge so slowly that you can read every sign on it. All of them say how high the water was. The highest one is above the bus.`,
  `The driver told the whole bus about the big flood. A man at the back told it again, with more water in it. By the time we got to the island I was the only one still sitting down.`,
  `The swans own the meadow. There is no paper about it, but nobody has ever asked them for one. One looked at me the way Sharon looks at the letter from the council.`,
  `The flood barriers have stood in the grass since last time, in case. I think in case got bored.`,
  `Mrs Birzer rang and asked if the river could be moved a little to the left. I said I would look into it.`]},
 {id:'b_campus',t:'Line 6',p:[
  `Everybody on the 6 was late for the same exam. The bus went up the hill at walking pace. Some of them got out and walked, and we never caught up with them.`,
  `I have never been to a university. I thought it would be older. It is mostly concrete, and there is a notice board with little strips to tear off. Nine people are looking for a room. One person is offering half of one.`,
  `The canteen has a goulash that was there before the canteen. A student told me you get used to it. He did not say which of them gets used to which.`,
  `A man with a beard asked me what I am studying. I said I am the caretaker. He said he had always wanted to do something practical, and then he had to sit down for a while.`,
  `Mrs Birzer rang and asked how long I am when I lie down. I told her. She said: “Perfect.”`]},
 /* R3 Hofamstadt part 4: one entry per first miniboss; alt = the other side's entry (only one happens on a journey) */
 {id:'headregular',alt:'curator',t:'The lofts',p:[
  `I beat Xaver on the high street. He shook my hand with both of his and told me about a man who once beat him in 1988. By the end of the story it was me.`,
  `Clarissa gave me a chip for the front door and nineteen pages of house rules. Rule one is that there are no rules, only “shared values”. Rule two is no shoes.`,
  `By the evening the button shop had brown paper in the windows and a sign that said SOMETHING EXCITING IS COMING. Mrs Birzer had bought it an hour after the lofts did. The buttons are in a skip.`,
  `She rang me from the shop. “Hofamstadt,” she said, “is wasted on people who already live here.” I took a button home. It is a good button.`]},
 {id:'curator',alt:'headregular',t:'The end table',p:[
  `I beat Clarissa in the courtyard of Phase One. All forty doorbells filmed it. She asked me afterwards if I could do it again with better light.`,
  `Xaver gave me a chair at the end table. It wobbles. He says it has wobbled since the second flood and that anyone who puts a beer mat under it has to leave.`,
  `Riverside Lofts needs money now, and very quietly. So six finished lofts were sold the same day at “a very discreet price”. To Mrs Birzer. She was not discreet. She brought a brass band.`,
  `She rang me from a balcony. “Hofamstadt,” she said, “is wasted on people who already live here.” The whole table heard it. Nobody told a story for a full minute.`]},
 /* R4 Berggalgen part 4: one entry per first miniboss; alt = the other side's entry (only one happens on a journey) */
 {id:'floorspeaker',alt:'professor',t:'The white coat',p:[
  `I beat Malte in Lecture Hall 3. Two hundred people watched from their sleeping bags. Afterwards there was a discussion about whether it had been a fight or a workshop.`,
  `Professor Edeltraud gave me a white coat. It has four pockets and a warning on the label. She says I am staff now, except for the insurance, the pay and the door to the coffee machine.`,
  `The lab only needed the bicycle cellar for one afternoon. Then Mrs Birzer needed it. She had the bicycles put outside, in the rain, in order of size.`,
  `She rang me from down there. “Berggalgen,” she said, “is full of people who pay to be tested on. I should have thought of that.” I looked at the coat again. The badge says SAMPLE 1.`]},
 {id:'professor',alt:'floorspeaker',t:'The washing-up rota',p:[
  `I beat Professor Edeltraud between the ferns. She shook my hand, then looked at her hand, then wrote something down.`,
  `The Student Collective voted me in. It took three hours, and the one vote for the fridge was a serious one. I have a shelf now. It is half a shelf. There is something on it already.`,
  `The labs lost the money for their Centre of Excellence the same evening. It was only a hole so far. Mrs Birzer bought the hole. She says a hole is a cellar flat with potential.`,
  `She rang me from the edge of it. “Berggalgen,” she said, “is full of people who will share anything. Think what they would pay for a wall.” I did the washing-up. Somebody had to, and it was my name.`]},
 {id:'s_dom',t:'Line 1',p:[
  `The 1 is the shortest line in the city and the slowest. It stops at every corner so that someone with a suitcase on wheels can get on, and at the next corner so that they can get off again.`,
  `Cathedral Square is very old and very full. Every group has a guide, every guide has an umbrella and every umbrella is a different colour, so that nobody gets lost. Everybody gets lost.`,
  `The cobblestones are listed. A sign says so, every ten metres. One of them tripped me on purpose, and when I looked down it looked back.`,
  `The souvenir stand on the corner sells little stone gargoyles. One of them was not little and not for sale.`,
  `Mrs Birzer rang to ask if “listed” means “expensive”. I said I thought it did. She said “good” and hung up.`]},
 /* R2 Stadtalt part 4: one entry per first miniboss; alt = the other side's entry (only one happens on a journey) */
 {id:'chairwoman',alt:'superhost',t:'The Syndicate',p:[
  `I beat Adelheid on the bridge. She did not fall over. She sat down, which at her age is a decision, and wrote something on her clipboard that I was not allowed to read.`,
  `Jonas sent me a welcome message with three rocket emojis and a code for a key box. The key box is on my door now. I did not give him my address.`,
  `By the afternoon the bridge tower had a “self check-in” sign on it. By the evening Mrs Birzer had bought the floor above it from the Syndicate, “as a gesture of partnership”.`,
  `She rang me from the tower. “Stadtalt,” she said, “has so much untapped character.” I think she means the people who live here.`]},
 {id:'superhost',alt:'chairwoman',t:'The Heritage Society',p:[
  `I beat Jonas in the market hall. His ring light went off and he looked about forty for a second. Then it came back on and he looked twenty-five again.`,
  `Adelheid gave me a membership card. It is laminated, and it lists the rules of the Society on the back in a font so small that it must be from 1480 as well.`,
  `The Syndicate needs cash fast now. So a whole row of stalls in the market hall was sold the same day, “only temporarily”. To Mrs Birzer. She paid in coins, counted out on a cheese board.`,
  `She rang me from the hall. “Stadtalt,” she said, “has so much untapped character.” Adelheid heard it and put her pen down very slowly. That, I am told, has not happened since 1974.`]},
 {id:'h_gate',t:'Line 5',p:[
  `The 5 takes forty minutes and stops at every warehouse on the way. Everyone on it was asleep in a hi-vis vest. I was the only one awake when the driver said “Terminus”, so I got off.`,
  `Gate 3 is a barrier, a hut and a big sign that says WE ARE A FAMILY. The man in the hut has worked nights for eleven years. He says the family has never once come to visit.`,
  `The parcels at the bus loop are the ones that never made it onto a van. Somebody scanned them in and nobody scanned them out. So they started delivering themselves. Nobody told them where to.`,
  `Mrs Birzer rang twice. The first time to ask what a warehouse costs by the square metre. The second time to say “waterside living” and hang up.`,
  `Behind the fence two lots of people were watching me: the ones in hi-vis vests outside the canteen, and the ones with tablets behind the glass office. I think they both want something from me. Everybody here does.`]},
 /* Story of the choice (18.12.2026): Mrs Birzer "expands" into Hafenost. One entry per side's boss; alt = the other side's entry on the same step
    (only one of the two can happen on a journey) */
 {id:'steward',alt:'synergy',t:'Management',p:[
  `I beat Brunhilde. She shook my hand afterwards, which was worse than losing would have been. Then she wrote something in the minutes and did not show me.`,
  `Kevin gave me a lanyard with my photo on it. It is a photo from the Gate 3 camera. I look like I am being arrested.`,
  `By lunchtime management had moved into the canteen yard “for operational reasons”. By teatime they had sold it. To Mrs Birzer. For one euro and a handshake, because Kevin “believes in partnerships”.`,
  `She rang me from the yard. “Hafenost,” she said, “is going to be my Kumpfmühl.” I did not tell her that is not a compliment.`]},
 {id:'synergy',alt:'steward',t:'The union',p:[
  `I beat Kevin. His smartwatch congratulated him on a high-intensity workout. He did not look like he felt congratulated.`,
  `Brunhilde hung a mug on the canteen wall with my name on it. Two letters are wrong. Nobody here has ever spelled anything for management, so I take it as a welcome.`,
  `Management needs money now, quickly and quietly. So the glass office car park was sold before the afternoon shift, “only temporarily”. To Mrs Birzer. She paid in cash, from a carrier bag.`,
  `She rang me from the car park. “Hafenost,” she said, “is going to be my Kumpfmühl.” Brunhilde heard it and went very quiet. Then she put the kettle on, which here means something.`]},
 {id:'twins',alt:'optimiser',t:'The ship',p:[
  `The twins did not say a word, before or after. They shared a flask and pointed at the containers. Then the ship was empty, and the quay was full.`,
  `Kevin posted a photo: the empty deck, the caption “When the team just gets it done”. The team was me. The dockers stood at the rail and watched.`,
  `Mrs Birzer bought forty of the containers the same afternoon. She is going to let them as “micro-studios with a sea view”. The sea view is a hole you cut yourself.`,
  `I asked her who would live in a container. She said, “People who cannot afford a flat. That is the beauty of it.” I do not think she heard herself.`]},
 {id:'optimiser',alt:'twins',t:'The depot',p:[
  `The Route Optimiser drew one last route, a straight line to nowhere, and switched off. The drivers started their vans by hand. It took them a minute to remember how.`,
  `For one morning the parcels arrived when they arrived. Nobody died. A woman on the 5 said it was the best day at work she had had in nine years.`,
  `Management sold the depot by the evening. Mrs Birzer turned it into parking for her “waterside living” show flat. There is one show flat. There are two hundred parking spaces.`,
  `Brunhilde says the depot will be back to vans within a year, one way or another. Mrs Birzer says the same about her rents.`]},
 /* R2 Stadtalt part 7: one entry per second miniboss; only one happens on a journey */
 {id:'inspector',alt:'cleaningcrew',t:'The tower',p:[
  `The Listed Building Inspector had a form for everything. He had a form for me. I did not fill it in, and in the end he filled it in himself and signed it.`,
  `Jonas put a key box on a door from 1260. He took a selfie with it. The jackdaw stole his phone and dropped it in the river, and I did not try very hard to stop it.`,
  `Mrs Birzer bought the top three floors the same week, from a Syndicate that already owes the bank for the bottom six. She calls them “The Patrician Lofts, Phase Two”.`,
  `There is no lift. She says the stairs are “part of the experience”. She has not climbed them. She sends me.`]},
 {id:'cleaningcrew',alt:'inspector',t:'The laundry',p:[
  `The Cleaning Crew were four people in overalls, two for the day and two for the night, and they worked harder than anyone I have ever fought. They get paid per room.`,
  `After the fight we sat on their buckets and ate biscuits. They told me about the flats upstairs. Nobody lives in them. Everybody cleans them.`,
  `The Syndicate needed cash again, so the vaults went too. Mrs Birzer bought them, “for the arch”. Adelheid says the arch is fourteenth-century. Mrs Birzer says the price is twenty-first.`,
  `The crew asked if she was hiring. She said yes, per room. They went back to the laundry.`]},
 /* R3 Hofamstadt part 7: one entry per second miniboss; only one happens on a journey */
 {id:'lastbell',alt:'noiseletter',t:'Last orders',p:[
  `I fought a bell in a cellar. It rang last orders at me, and for a second I really did look for my coat.`,
  `It has hung there since before the first flood. Xaver’s grandfather rang it, and so did his. Nobody ever had to say “go home” in that place. The bell said it, and then somebody walked with you.`,
  `Clarissa sold the whole brewery the same week, “to a partner who shares our values”. The partner was Mrs Birzer. She is keeping the bell. She is going to ring it when rent is due.`,
  `The Regulars meet at the bus stop now, on the bench. There are six of them and the bench has four seats. They take turns.`]},
 {id:'noiseletter',alt:'lastbell',t:'The complaint',p:[
  `The Noise Complaint had my name in it eleven times, twice spelled right. It complained about my boots, my breathing and “a general sense of him”.`,
  `Nobody had signed it. The three signatures were printed on. I looked up at all those windows and wondered if anyone up there even knew.`,
  `The brass band played by the river until ten. A woman from the fourth floor came down in slippers. I thought she would shout. She asked if they knew any waltzes.`,
  `Riverside Lofts could not pay its solicitor, so Mrs Birzer bought the river path. There is a gate on it now. You can hear the band from the other side, for free, if the wind is right.`]},
 /* R3 Hofamstadt part 10: one entry per end boss; only one happens on a journey */
 {id:'highwater',alt:'showhome',t:'Hofamstadt, cleaned up',p:[
  `I had a fight with a flood. Not in one, with one. It had a bench from the beer garden in it, and a face, and it looked as if it had not sat down since 1595.`,
  `The Regulars came to see if their pump house was still there. Xaver found his old mark on the wall and stood next to it. He said the water was higher in his version. Nobody argued.`,
  `Next morning the Gazette put Mrs Birzer on the front page: HOFAMSTADT RIVERBANK “CLEANED UP”. Hard hat, new coat, dry shoes. I am not in the photo. My shoes were not dry.`,
  `She had the flood marks painted over, because they “put people off”. I scratched a small line back in, behind the pipe, and wrote the year next to it. Somebody will need to know.`]},
 {id:'showhome',alt:'highwater',t:'Hofamstadt, cleaned up',p:[
  `The flat wanted to keep me. It knew how I like my tea. Nobody else has ever asked. I still had to fight my way out of the living room.`,
  `Afterwards the Regulars had dinner up there, on the white sofa, with their shoes on. The flat asked everybody for their name and remembered all eleven. Xaver told it about the flood. It asked what happened next.`,
  `Next morning the Gazette put Mrs Birzer on the front page: HOFAMSTADT RIVERBANK “CLEANED UP”. Hard hat, new coat, forty windows behind her. I am not in the photo. There was a gap, though.`,
  `She had the voice taken out. When I went up to fetch my jacket, the light in the hall came on by itself, just the one, and stayed on until I had found the stairs.`]},
 /* R2 Stadtalt part 10: one entry per end boss; only one happens on a journey */
 {id:'founder',alt:'algorithm',t:'Stadtalt, cleaned up',p:[
  `The founder of the town stood up off his plinth to stop a wine bar. I stopped him instead. He sat back down like a very old man, and some moss fell out of his crown.`,
  `Jonas got his wine bar for about a week. Then the Syndicate needed cash, and Mrs Birzer bought the crypt. She signed the papers on the founder’s knee.`,
  `Next morning the Gazette put her on the front page: STADTALT OLD TOWN “CLEANED UP”. Hard hat, new coat, the cathedral behind her. I am not in the photo. Of course I am not.`,
  `At the shelter the other buses stop for me again. The tour groups have the same umbrellas as before. The key boxes have new codes. Only Mrs Birzer knows them.`]},
 {id:'algorithm',alt:'founder',t:'Stadtalt, cleaned up',p:[
  `The Algorithm said “thank you, we have adjusted” and went black. Nobody had set its prices. It had set them itself, every night, while everyone was asleep.`,
  `Adelheid wrote the date in the minute book and underlined it twice. Then Mrs Birzer bought the attic for one pound, beanbag included.`,
  `Next morning the Gazette put her on the front page: STADTALT OLD TOWN “CLEANED UP”. Hard hat, new coat, the attic window behind her. I am not in the photo. Of course I am not.`,
  `She sets the prices by hand now, every night, while everyone is asleep. I asked her what the difference is. She said: “Me.”`]},
 {id:'horst',alt:'unit9',t:'Hafenost, cleaned up',p:[
  `Horst rolled up his armband and said “forty years” to nobody. I did not know what to say, so I helped him stack the chairs. He let me.`,
  `Kevin had a buyer on the phone before Horst was out of the door. Mrs Birzer signed for the union hall on the bonnet of his car. It is called HUB 7 now. There is a beanbag where the tea hatch was.`,
  `Next morning the Gazette put her on the front page: HAFENOST HARBOUR “CLEANED UP”. Hard hat, new coat, the sign behind her. I am not in the photo. I never am, and I am starting to think that is a policy.`,
  `At the shelter the other buses stop for me again. Wherever they go, somebody like Mrs Birzer got there first. Somebody always does.`]},
 {id:'unit9',alt:'horst',t:'Hafenost, cleaned up',p:[
  `Unit 9 said SHIFT ENDED and went dark. Brunhilde came in with a torch and started a rota on a clipboard, by hand, one name at a time. She put mine on it. I am down for Thursdays.`,
  `Mrs Birzer came the next morning with a tape measure. The dark store went back to the workers; the empty quay next to it did not. She measured it twice and bought it once.`,
  `The Gazette put her on the front page: HAFENOST HARBOUR “CLEANED UP”. Hard hat, new coat, the quay behind her. I am not in the photo. I never am, and I am starting to think that is a policy.`,
  `At the shelter the other buses stop for me again. Wherever they go, somebody like Mrs Birzer got there first. Somebody always does.`]},
 {id:'walentino',t:'The Walentino',p:[
  `Up the street, past the betting shop, there is an Italian restaurant with five tables and a menu in a plastic sleeve. It is called the Walentino, because the man who painted the sign spelled it how Pülent said it.`,
  `Pülent is the owner. He is about seventy, he shouts at the oven, and he needs kitchen help he doesn’t have to pay. So now I am the kitchen help. Everyone I meet wants something for nothing. At least Pülent is honest about it.`,
  `He makes me chop onions for an hour before he lets me touch anything else. Then he shows me how to make bruschetta, slowly, like it matters. Nobody has ever shown me anything slowly before.`,
  `I took the leftovers home. Dale ate two and said “alright” in a new voice.`]},
 {id:'mergran',t:'The Mer-Gran',p:[
  `I have been fishing in the fountain for weeks. Mostly I catch bike chains, single wellies and spoons that someone bent on purpose.`,
  `Today I caught a grandmother.`,
  `She had a fish tail, a cardigan, reading glasses on a chain and a lot of opinions. She told me I was holding the rod wrong. She told me young people never write. She told me the fountain was nicer before the pigeons left, and looked at me as if she knew.`,
  `When I finally got her out of the water she hit me with a knitting needle, then dropped it and said I could keep it, because I clearly needed something to do with my hands.`,
  `I don’t think she lives in the fountain. I think she visits.`]});
/* one entry for each tenant you pick (shown after the bus shelter for unit 1, after Big Gaz for unit 2) */
DIARY.push(
 {id:'ten_zomaco',ten:'zomaco',t:'Zomaco',p:[
  `Mrs Birzer gave the shop downstairs to Zomaco. Tiffani, the area manager, arrived in a car with her face on the side.`,
  `She buys old clothes by the bin bag, steams them and puts them on a rail called VINTAGE. The kids from the estate buy them back for four times the price. They used to be their clothes.`,
  `She calls me “babe” and pays me in store credit. I now own a T-shirt that says AUTHENTIC in six languages.`,
  `Mrs Birzer stood outside the window for ten minutes, looking at the queue. Then she went upstairs and raised the rent.`]},
 {id:'ten_phone',ten:'phone',t:'Phone Damage',p:[
  `The shop downstairs is Phone Damage now. Mo says the name is honest marketing.`,
  `He fixed Sharon’s phone in four minutes and charged her for an hour. She paid. I have never seen Sharon pay for anything.`,
  `He let me sit behind the counter while he soldered. He talks to the phones, not to the customers. He says the phones listen better.`,
  `I fished an old phone out of the fountain and he got it working. There were three hundred photos of pigeons on it. Mo said, very quietly, that we should not show anyone.`]},
 {id:'ten_laser',ten:'laser',t:'Kerfuffle Laserworks',p:[
  `Jess moved her online shop into the unit downstairs. Kerfuffle Laserworks. She says it is a pun. I am still working out on what.`,
  `The laser cutter hums all day and the whole stairwell smells like a bonfire. Dale says it reminds him of a holiday he never went on.`,
  `She engraved my initials into the handle of my weapon. Nobody has ever put my name on anything before, apart from a folder.`,
  `She asked me for a five-star review. I don’t have a phone. She wrote it for me and said it was what I would have said. It was.`]},
 {id:'ten_batrick',ten:'batrick',t:'Batrick',p:[
  `The new tenant is a carpenter called Batrick. Not Patrick. He will tell you.`,
  `He measured me before he said hello. He says everybody is a bit crooked and the trick is knowing which way.`,
  `He showed me how to plane a plank. It took all afternoon. He did not shout once, not even when I did it wrong four times.`,
  `When I left he said, “Same time tomorrow.” Nobody has said that to me in a way that sounded like they wanted it.`]},
 {id:'ten_vend',ten:'vend',t:'Vend & Pray',p:[
  `The shop downstairs is full of vending machines now. They arrived at night on a lorry. No one saw who drove it.`,
  `There is a sign: NO REFUNDS, NO SHAKING, NO QUESTIONS. I have a lot of questions.`,
  `At three in the morning I heard someone restocking. A man in a flat cap, whistling. He waved at me through the glass as if he knew me. Uncle Ray, I suppose.`,
  `The claw machine gave me a plushie on the first go. The kid from the second floor says that has never happened to anyone. I gave it to him. He said nothing, which is how you know.`]},
 {id:'ten_second',ten:'second',t:'Second Chance',p:[
  `The new shop downstairs is Second Chance. Hedda, who runs it, sorted the rails by colour before she unpacked the till.`,
  `She held my jacket for two seconds and told me what it was worth. Then she told me what I was worth to Sharon. Both numbers were small.`,
  `She showed me how to unpick a seam. Everything is made of pieces, she says, and most pieces are better than the thing they were in.`,
  `She sewed a patch onto my sleeve and did not charge me. When I asked why, she said the sleeve had been through enough.`]},
 {id:'ten_spoke',ten:'spoke',t:'Spoke & Sons',p:[
  `The new shop downstairs is Spoke & Sons, a bike workshop. Volker hung six bikes from the ceiling before he plugged in the kettle.`,
  `I asked where his sons are. He said on tour, and looked at the door as if they might come through it.`,
  `He showed me how to put a chain back on. Then how to take one off a padlocked bike. He said the second one is “for emergencies”.`,
  `He made me a helmet out of a child seat. It fits. I am not sure what that says about my head or about the child.`]},
 {id:'ten_display',ten:'display',t:'Display Doctor',p:[
  `The new shop downstairs is Display Doctor. Selin fixes screens. She wrote “Dr.” on her lab coat with a marker and dares people to ask.`,
  `I asked. She said she has a doctorate in “not giving up on things”. Then she fixed Sharon’s old phone, which Sharon had given up on years ago.`,
  `She opened a power bank, swapped two wires and closed it again. Now it also stings. She called that an improvement.`,
  `She let me hold the drone remote. The drone went into the fountain. She said that was “field testing” and wrote it down.`]},
 {id:'ten_copy',ten:'copy',t:'CopyFix',p:[
  `The third shop is CopyFix. Norbert brought a printer the size of a car on a sack truck, from the harbour office that went “paperless”.`,
  `He printed me a parking ticket as a sample. I gave it to a parcel robot. It stood there reading it for ages and then tried to appeal.`,
  `He has a form for everything. There is a form to ask for a form. I filled it in wrong and he looked genuinely happy for the first time.`,
  `Sharon asked if he does passport photos. He does not do passport photos. He said it twice, the second time to the printer.`]},
 {id:'ten_grill',ten:'grill',t:'Glück’s Grill',p:[
  `The third shop is Glück’s Grill. Uwe Glück rolled a charcoal grill the size of a sofa down the street on his own. It took him all morning.`,
  `He says Glück means luck. Then he told me about his van, his knee and the food hall. I do not think the name is working.`,
  `The grill is, though. He gave me a box of fish wrap for nothing. I won four fights in a row and did not get hungry once.`,
  `Dale came down because of the smell. Uwe made him pay full price. I have never liked Uwe more.`]});
DIARY.push(...Object.entries({
 bunny:['Bunny','A grey, spotted rabbit followed me out of Mrs Annen’s garden today. Mrs Annen said I could keep her if I stopped “lurking”. I do not lurk. I wait.','Sharon said no animals in the flat. Then Bunny sat on her slippers and Sharon said nothing at all, which is how Sharon says yes.'],
 chris:['Chris P.','I have a hen now. Her name is Chris P. Mrs Annen named her and would not explain.','She lays eggs at the worst possible moments, usually in the middle of a fight. They help. Sharon wants to fry them. Over my dead body, and Chris agrees.'],
 shinken:['Shinkenwurst','A grey cat from the bunker picked me. Dale named him Shinkenwurst after the only thing he will come for.','He sits in front of the fridge like it owes him money. In the fights he always finds the rare ones first. Then he looks at me. Then at my pockets.'],
 luminol:['Luminol','In the dark of the bunker, two eyes lit up and decided I was hers. Her name is Luminol, because she finds everything.','She does not purr. She watches. Dale says she watches him in particular. Dale is right.'],
 purli:['Purlimann','Purlimann used to be one of Big Red’s cats. He left because nobody scratched behind his ears. I do it every evening now.','He purrs so loudly that the neighbours knocked. Food tastes better with him on my lap. I don’t know how. I have stopped asking.'],
 vilma:['Techno Vilma','The gang at the shelter had a dog who danced to their speaker. When they left on the bus, she stayed. With me.','Techno Vilma digs. Bottle tops, bolts, a whole bike chain. Big Gaz sent a message through one of the lads: “Look after her.” I will.'],
 phrodo:['Phrodo','A green parrot landed on my shoulder at the public toilet and has not left since. He says words I did not know existed.','Sharon wants him gone. Phrodo has learned to say “Sharon” in a way that makes Dale laugh. So he stays.'],
 kipper:['Admiral Kipper','A heron has started following me home from the fountain. Gran calls him Admiral Kipper and salutes him. He does not salute back.','He stands in the bathtub at night, perfectly still. Dale went in for a wee and came out screaming. Sharon says the bird stays if he keeps doing that.'],
 meatball:['Meatball','Pülent gave me his kitchen pug. “He likes you,” he said, “and he eats too much of the stock.” His name is Meatball, and it fits.','Meatball snores louder than Dale. He also gets half of everything I eat. I don’t mind. Somehow I feel better after we share.'],
 slugsworth:['Sir Slugsworth','There is a snail in a top hat living on my windowsill. Mrs Annen says he is called Sir Slugsworth and that he chose me. It took him all afternoon.','Sharon put salt next to the window. I moved it. Sir Slugsworth did not notice either way. Nothing hurries him, and in a fight, nothing hurries anyone near him.'],
 barry:['Binbag Barry','A fox has decided we are a team. He finds the good bins, I open them. Everyone round here calls him Binbag Barry, like he has always been here.','Dale chased him off the balcony with a broom. Barry came back with Dale’s lost lighter in his mouth. Now Dale leaves him the crusts.'],
 glint:['Glint','A magpie dropped a ring on Krystal’s bench and would not leave until I took it. Krystal says that means we are engaged now. Her name is Glint.','Glint steals everything shiny in the flat. Sharon’s earrings, Dale’s bottle tops, the foil off the butter. She always gives my stuff back. Only mine.']}).map(([k,[t,...p]])=>({id:'pet_'+k,pet:k,t,p})));
/* diary entries in story order (they were added in several places) */
const DIARY_ORDER=['start','hall','garden','yard','cellar','bunker','bigred','busstop','bottlebank','walentino','carpark','toilet','mergran','pidge','mkd','home0','home1','home2','cls','eileen','bingo1','bingo2','bingo3','bingo4','gaz','h_gate','steward','synergy','twins','optimiser','horst','unit9','s_dom','chairwoman','superhost','inspector','cleaningcrew','founder','algorithm','o_swan','headregular','curator','lastbell','noiseletter','highwater','showhome','b_campus','floorspeaker','professor'];
DIARY.sort((a,b)=>DIARY_ORDER.indexOf(a.id)-DIARY_ORDER.indexOf(b.id));
const dKey=e=>e.pet?999:e.bingo?(st.bingo&&st.bingo.at&&st.bingo.at[e.id]!=null?st.bingo.at[e.id]:DIARY_ORDER.indexOf('eileen'))+.6+DIARY_ORDER.indexOf(e.id)/1000:e.ten?DIARY_ORDER.indexOf(st.ten.slots.indexOf(e.ten)===0?'busstop':st.ten.slots.indexOf(e.ten)===2?'h_gate':'gaz')+.5:DIARY_ORDER.indexOf(e.id);
const diaryOpen=()=>DIARY.filter(e=>e.id==='start'||st.flags[e.id]).sort((a,b)=>dKey(a)-dKey(b));
/* entries that can still be written: not the other side's entry once one of a pair is written */
const diaryLeft=e=>!e.ten&&!e.pet&&!e.bingo&&!(e.id==='start'||st.flags[e.id])&&!(e.alt&&st.flags[e.alt]);
/* all entries one journey can write (a pair counts once) plus the two shops and the pets (a trade pet only once it came) */
const diaryTotal=()=>DIARY.filter(e=>!e.ten&&!e.pet&&!(e.alt&&DIARY_ORDER.indexOf(e.alt)<DIARY_ORDER.indexOf(e.id))).length+2+Object.keys(PET_AREA).length+Object.values(TPET).filter(id=>st.pets.own[id]).length; /* a trade pet counts once it came */
const bossOfBeat=id=>{const A=AREAS.find(A=>A.bossBeat===id);return A?MON[A.boss].n:''};
/* once you have a side, of a pair only the boss on the beaten faction's ground can still be fought */
const diarySide=e=>{if(!e||!e.alt||!facOf())return e;const A=AREAS.find(A=>A.bossBeat===e.id);return A&&A.vs&&A.vs!==facRival(facOf())?DIARY.find(x=>x.id===e.alt)||e:e};
function tabDiary(){const open=diaryOpen(),next=diarySide(DIARY.find(diaryLeft));
 const BA=next&&bossOfBeat(next.id),BB=next&&next.alt&&!facOf()&&bossOfBeat(next.alt),hint=next?(AR[next.id]?`Clear ${esc(AR[next.id].n)} to write the next entry.`:BA?`Defeat ${esc(BA)}${BB?` or ${esc(BB)}`:''} to write the next entry.`:''):'';
 return `<div class="stackv"><div class="row">${spr('book',32)}<h2>Diary</h2><span class="mute">${open.length} of ${diaryTotal()} entries</span></div>
 ${open.map((e,i)=>`<details class="card diary" data-id="${e.id}" ${(ui.dOpen[e.id]??i===open.length-1)?'open':''}><summary><span class="mute small">Entry ${i+1}</span> <b class="pix">${esc(e.t)}</b></summary><div class="prose">${e.p.map(x=>`<p>${esc(x)}</p>`).join('')}</div></details>`).join('')}
 ${hint?`<div class="card mute">${hint}</div>`:''}
 <div class="card stackv"><h3>Small moments</h3><div class="log">${[...st.story].reverse().map(x=>{const k=Object.keys(BEAT).find(b=>BEAT[b]===x),w=k&&BEAT_WHO[k];return `<div class="story">${w?`<div class="say">${portrait(w,32)}<div><div class="who">${esc(whoName(w))}</div>${esc(x)}</div></div>`:esc(x)}</div>`}).join('')||'<div class="mute">Nothing yet.</div>'}</div></div></div>`}

