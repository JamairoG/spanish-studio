// Español Studio — data part 1 (weeks 1–5)
const U1 = [
{
  title:"Getting to Know Each Other", goal:"Introduce yourself, ask about someone, and make small talk.",
  lessons:[
   {t:"Ser vs Estar", body:[
    ["p","Both mean 'to be', but they're different animals. <b>Ser</b> = permanent or defining facts (who you are, where you're from). <b>Estar</b> = states and locations (how you are, where you are)."],
    ["ex",[["Soy de Londres.","I am from London."],["Estoy cansado.","I am tired."],["¿De dónde eres?","Where are you from?"]]],
    ["tip","Mnemonic: DOCTOR → <b>Ser</b> (D)efine, (O)ccupation, (C)haracteristic, (T)ime, (O)rigin, (R)elationship."]
   ]},
   {t:"Greetings & tú vs usted", body:[
    ["p","<b>Hola</b> works anytime. <b>Buenos días / Buenas tardes / Buenas noches</b> = good morning/afternoon/night. <b>¿Qué tal?</b> = how's it going? With strangers and elders, use <b>usted</b> (formal); with friends, <b>tú</b>."],
    ["ex",[["¿Cómo te llamas?","What's your name? (tú)"],["¿Cómo se llama?","What's your name? (usted)"],["Hasta luego.","See you later."]]]
   ]},
   {t:"-ar verbs in the present", body:[
    ["p","-ar verbs drop the -ar and add: -o, -as, -a, -amos, -áis, -an. Learn these endings by heart — every -ar verb in Spanish uses exactly this pattern."],
    ["ex",[["Yo hablo.","I speak."],["Tú hablas.","You speak."],["Ellos hablan español.","They speak Spanish."]]],
    ["tip","-er and -ir verbs use the same endings except -o: -es, -e, -emos, -éis, -en."]
   ]},
   {t:"Question words", body:[
    ["p","<b>¿Qué?</b> what · <b>¿Quién?</b> who · <b>¿Dónde?</b> where · <b>¿Cuándo?</b> when · <b>¿Cómo?</b> how · <b>¿Por qué?</b> why. Spanish opens with an opening question mark — ¡no lo olvides!"],
    ["ex",[["¿Cómo estás?","How are you?"],["¿Dónde vives?","Where do you live?"],["¿Por qué estudias español?","Why do you study Spanish?"]]]
   ]},
   {t:"Politeness words", body:[
    ["p","<b>Por favor</b> please · <b>Gracias</b> thank you · <b>De nada</b> you're welcome · <b>Disculpe</b> excuse me · <b>Perdón</b> sorry. These five words make you sound ten times more pleasant."],
    ["ex",[["Un café, por favor.","A coffee, please."],["De nada.","You're welcome."],["¿Puedes repetirlo, por favor?","Could you repeat it, please?"]]],
    ["tip","Add <b>¿me entiendes?</b> ('do you understand me?') — it's a great ice-breaker with any speaker."]
   ]}
  ],
  vocab:[["hola","hello"],["adiós","goodbye"],["gracias","thank you"],["por favor","please"],["nombre","name"],["país","country"],["persona","person"],["amigo","friend"],["muy","very"],["bien","well"],["contento","happy (m)"],["contenta","happy (f)"],["conocer","to meet"],["llamarse","to be called"],["ciudad","city"]],
  phrases:[["How are you?","¿Qué tal estás?"],["I'm fine, thanks.","Yo estoy bien, gracias."],["What's your name?","¿Cómo te llamas?"],["Where are you from?","¿De dónde eres?"],["See you later.","Hasta luego."],["What time is it?","¿Qué hora es?"],["I don't understand it.","No lo entiendo."],["Can you repeat it, please?","¿Puedes repetirlo, por favor?"]],
  dialogueTitle:"Introductions",
  dialogue:[["A","¡Hola! Me llamo Carlos.","Hi! My name is Carlos."],["B","Hola, Carlos, soy Marta. Encantada de conocerte.","Hi Carlos, I'm Marta. Nice to meet you."],["A","Encantado de conocerte también. ¿De dónde eres?","Nice to meet you too. Where are you from?"],["B","Soy de Madrid. ¿Y tú?","I'm from Madrid. And you?"],["A","Soy de Londres.","I'm from London."],["B","¡Genial! Nos vemos luego.","Great! See you later."],["A","¡Adiós, Marta!","Goodbye, Marta!"]]
},
{
  title:"Family & People", goal:"Talk about family members, relationships, and descriptions.",
  lessons:[
   {t:"Family nouns", body:[
    ["p","<b>los padres</b> parents · <b>la madre / el padre</b> mother / father · <b>el hermano / la hermana</b> brother / sister · <b>el hijo / la hija</b> son / daughter · <b>la abuela / el abuelo</b> grandma / grandpa · <b>el primo / la prima</b> cousin."],
    ["ex",[["Tengo un hermano.","I have a brother."],["Mis padres viven en Madrid.","My parents live in Madrid."]]]
   ]},
   {t:"Possessives", body:[
    ["p","<b>mi</b> my · <b>tu</b> your · <b>su</b> her/his/their · <b>nuestro/a</b> our · <b>vuestro/a</b> your (pl). They agree with the noun, not the owner."],
    ["ex",[["mi hermana","my sister"],["tus padres","your parents"],["nuestro perro","our dog"]]]
   ]},
   {t:"-er verbs: comer, tener", body:[
    ["p","-er verbs: comer → como, comes, come, comemos, coméis, comen. <b>Tener</b> (to have) is irregular in the yo form: <b>tengo</b>."],
    ["ex",[["Tengo dos hermanas.","I have two sisters."],["¿Tienes hijos?","Do you have children?"],["Tengo hambre y sed.","I'm hungry and thirsty."]]],
    ["tip","<b>Tener</b> takes the place of 'to be' for age, hunger, and thirst: <i>Tengo veinte años</i> (literally 'I have 20 years')."]
   ]},
   {t:"Ser, estar, tener in the wild", body:[
    ["p","Three of the most common verbs, all irregular-ish. Compare the same idea with each: she <b>is</b> tall (ser), she <b>is</b> at home (estar), she <b>has</b> a dog (tener)."],
    ["ex",[["Es alta.","She's tall (ser)."],["Está en casa.","She's at home (estar)."],["Tiene un perro.","She has a dog (tener)."]]]
   ]},
   {t:"Age & description", body:[
    ["p","Age uses <b>tener</b>: <i>¿Cuántos años tienes?</i> Descriptions use ser for personality and estar for temporary states. Adjectives usually follow the noun."],
    ["ex",[["Tiene veinte años.","She's 20 years old."],["Mi abuela es simpática.","My grandma is nice."],["El bebé está durmiendo.","The baby is sleeping."]]],
    ["tip","<b>¿Quién es ese?</b> = who's that (m) · <b>esa</b> (f). Use with a photo or pointing."]
   ]}
  ],
  vocab:[["familia","family"],["padre","father"],["madre","mother"],["hermano","brother"],["hermana","sister"],["abuelo","grandfather"],["abuela","grandmother"],["primo","cousin (m)"],["prima","cousin (f)"],["hijo","son"],["hija","daughter"],["personas","people"],["años","years"],["alto","tall (m)"],["alta","tall (f)"],["joven","young"]],
  phrases:[["How is your family?","¿Cómo está tu familia?"],["I have a brother and two sisters.","Tengo un hermano y dos hermanas."],["My parents live in Madrid.","Mis padres viven en Madrid."],["The baby is sleeping.","El bebé está durmiendo."],["Who is that?","¿Quién es ese?"],["He's my cousin.","Es mi primo."],["Let's go to dinner at home.","Vamos a cenar a casa."],["Do you have children?","¿Tienes hijos?"]],
  dialogueTitle:"Talking about family",
  dialogue:[["A","¿Esa es tu hermana?","Is that your sister?"],["B","Sí, esa es Lucía, mi hermana. Tiene veinte años.","Yes, that's Lucía, my sister. She's twenty."],["A","¿Y dónde está tu hermano?","And where's your brother?"],["B","Mi hermano está en el parque.","My brother is in the park."],["A","Ah. ¿Y dónde están tus padres?","Ah. And where are your parents?"],["B","Mis padres están en un restaurante.","My parents are in a restaurant."],["A","Ya veo. ¡Que lo paséis bien!","I see. Have a good time!"]]
},
{
  title:"Daily Routine", goal:"Describe your day, habits, and schedules in Spanish.",
  lessons:[
   {t:"Telling time", body:[
    ["p","<b>¿Qué hora es?</b> What time is it? <i>Es la una</i> (1:00), <i>son las dos</i> (2:00). Use <b>a</b> for 'at': <i>a las siete</i>. Halves and quarters: <i>media</i> (half), <i>cuarto</i> (quarter)."],
    ["ex",[["Me levanto a las siete.","I get up at 7."],["Empiezo a las nueve.","I start at 9."],["¿Qué hora es?","What time is it?"]]]
   ]},
   {t:"-ir verbs: vivir, empezar", body:[
    ["p","-ir verbs follow -er endings: vivir → vivo, vives, vive, vivimos, vivís, viven; empezar → empiezo, empiezas, empieza…"],
    ["ex",[["Vivo en Madrid.","I live in Madrid."],["Empiezo a trabajar a las nueve.","I start work at 9."],["¿Dónde vives?","Where do you live?"]]]
   ]},
   {t:"Reflexive verbs", body:[
    ["p","Actions you do to yourself use a reflexive pronoun: <b>me, te, se, nos, os, se</b>. <i>Levantarse</i> → <b>me levanto</b> (I get up), <b>te levantas</b> (you get up)."],
    ["ex",[["Me levanto a las siete.","I get up at 7."],["Me acuesto a las diez.","I go to bed at 10."],["¿A qué hora te levantas?","What time do you get up?"]]],
    ["tip","The pronoun comes <b>before</b> the conjugated verb: <i>me</i> + <b>levanto</b>."]
   ]},
   {t:"Frequency adverbs", body:[
    ["p","<b>siempre</b> always · <b>a menudo</b> often · <b>a veces</b> sometimes · <b>nunca</b> never. Position is flexible but usually before the verb."],
    ["ex",[["Siempre estudio español.","I always study Spanish."],["A veces ceno fuera.","Sometimes I eat out."],["Nunca me levanto temprano.","I never get up early."]]]
   ]},
   {t:"Parts of the day & review", body:[
    ["p","<b>por la mañana</b> in the morning · <b>por la tarde</b> in the afternoon · <b>por la noche</b> at night. <b>todos los días</b> every day · <b>el horario</b> the schedule."],
    ["ex",[["¿Qué haces por la tarde?","What do you do in the afternoon?"],["Trabajo por la mañana.","I work in the morning."],["¿Cómo es tu horario?","What's your schedule like?"]]],
    ["tip","Wrap-up: say your whole daily routine out loud — 5 sentences, in order, no notes."]
   ]}
  ],
  vocab:[["día","day"],["noche","night"],["mañana","morning (and tomorrow)"],["tarde","afternoon (and late)"],["trabajo","work"],["trabajar","to work"],["estudiar","to study"],["cenar","to have dinner"],["desayunar","to have breakfast"],["horario","schedule"],["tarde","late"],["siempre","always"],["nunca","never"],["a veces","sometimes"],["todos los días","every day"],["cansado","tired (m)"]],
  phrases:[["What time do you get up?","¿A qué hora te levantas?"],["I get up at seven.","Yo me levanto a las siete."],["I go to work at nine.","Voy a trabajar a las nueve."],["What do you do in the afternoon?","¿Qué haces por la tarde?"],["I study Spanish every day.","Estudio español todos los días."],["I'm always tired.","Siempre estoy cansado."],["See you tomorrow.","Hasta mañana."],["What's your schedule like?","¿Cómo es tu horario?"]],
  dialogueTitle:"Daily routine",
  dialogue:[["A","¿A qué hora te levantas?","What time do you get up?"],["B","Me levanto a las siete.","I get up at 7."],["A","¿Y a qué hora empiezas a trabajar?","And what time do you start work?"],["B","Empiezo a las nueve. Trabajo por la mañana.","I start at 9. I work in the morning."],["A","¿Qué haces por la noche?","What do you do at night?"],["B","Ceno con mi familia y me acuesto a las diez.","I have dinner with my family and go to bed at 10."]]
},
{
  title:"Eating Out", goal:"Order food and drink, and pay the bill without panic.",
  lessons:[
   {t:"Food & drink vocabulary", body:[
    ["p","<b>el desayuno</b> breakfast · <b>la comida</b> lunch · <b>la cena</b> dinner · <b>el pan / la leche / el agua</b> bread / milk / water · <b>la carne / el pollo / el pescado</b> meat / chicken / fish."],
    ["ex",[["Tengo hambre y sed.","I'm hungry and thirsty."],["Me apetece pollo con arroz.","I feel like chicken with rice."],["No me gusta el pescado.","I don't like fish."]]]
   ]},
   {t:"Wanting: querer & apetecer", body:[
    ["p","<b>Querer</b> = to want (decision). <b>Apetecer</b> = to feel like (craving). <i>¿Qué te apetece?</i> = what do you feel like? Both are everyday workhorses."],
    ["ex",[["¿Qué te apetece comer?","What do you feel like eating?"],["Me apetece una sopa.","I feel like a soup."],["¿Quieres agua o vino?","Do you want water or wine?"]]]
   ]},
   {t:"Ordering: me gustaría", body:[
    ["p","The polite order: <b>Me gustaría</b> + food ('I would like…'). <b>Un plato de…</b> a dish of… · <b>un poco de…</b> a little… · <b>para comer / para beber</b> to eat / to drink."],
    ["ex",[["Me gustaría un plato de pollo con arroz.","I'd like a dish of chicken and rice."],["¿Algo más?","Anything else?"],["Y la cuenta, por favor.","And the bill, please."]]],
    ["tip","<b>La cuenta, por favor.</b> is the magic phrase for the bill. In Spain the staff won't bring it until you ask."]
   ]},
   {t:"Numbers & prices", body:[
    ["p","1–10: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. 20: veinte · 30: treinta · 100: cien. <b>¿Cuánto cuesta?</b> How much does it cost? <b>¿Cuánto es?</b> How much is it?"],
    ["ex",[["La camiseta cuesta treinta euros.","The T-shirt costs 30 euros."],["Son veinticinco euros.","That's 25 euros."],["¿Puedo pagar con tarjeta?","Can I pay by card?"]]]
   ]},
   {t:"Paying & wrapping up", body:[
    ["p","<b>Pagar</b> to pay · <b>con tarjeta / en efectivo</b> by card / in cash. <b>Aquí tienes</b> = here you are (handing something over). End with thanks: <i>¡Gracias! Que aproveche</i> = enjoy your meal."],
    ["ex",[["¿Puedo pagar con tarjeta?","Can I pay by card?"],["Aquí tienes. ¡Gracias!","Here you are. Thanks!"],["Que aproveche.","Enjoy your meal."]]],
    ["tip","<b>¿Para llevar?</b> = takeaway? Useful if you don't have time to sit down."]
   ]}
  ],
  vocab:[["hambre","hunger"],["sed","thirst"],["comida","food (and lunch)"],["bebida","drink"],["pollo","chicken"],["arroz","rice"],["pescado","fish"],["agua","water"],["café","coffee"],["cena","dinner"],["mesa","table"],["cuenta","bill"],["tarjeta","card"],["efectivo","cash"],["caro","expensive"],["barato","cheap"]],
  phrases:[["I'm hungry.","Tengo hambre."],["I'm thirsty.","Tengo sed."],["What do you feel like eating?","¿Qué te apetece comer?"],["I feel like chicken with rice.","Me apetece pollo con arroz."],["The bill, please.","La cuenta, por favor."],["How much is it?","¿Cuánto es?"],["Can I pay by card?","¿Puedo pagar con tarjeta?"],["I don't like fish.","No me gusta el pescado."]],
  dialogueTitle:"At the restaurant",
  dialogue:[["A","Buenas noches. Una mesa para dos, por favor.","Good evening. A table for two, please."],["B","Aquí tienes. ¿Qué te apetece?","Here you go. What do you feel like?"],["A","Me gustaría un plato de pollo con arroz, por favor. Y un poco de agua.","I'd like a dish of chicken and rice, please. And a little water."],["B","¿Algo más?","Anything else?"],["A","Y la cuenta, por favor.","And the bill, please."],["B","Son veinticinco euros.","That's 25 euros."],["A","Aquí tienes. ¡Gracias!","Here you are. Thanks!"]]
},
{
  title:"Getting Around", goal:"Ask for and follow directions in the city.",
  lessons:[
   {t:"Places in the city", body:[
    ["p","<b>la estación</b> station · <b>el centro</b> the center · <b>la farmacia</b> pharmacy · <b>el banco</b> bank · <b>el hotel</b> hotel · <b>la calle</b> street · <b>la plaza</b> square."],
    ["ex",[["¿Dónde está la estación de tren?","Where is the train station?"],["¿Dónde puedo comprar un billete?","Where can I buy a ticket?"],["¿Qué autobús va al centro?","Which bus goes to the center?"]]]
   ]},
   {t:"Prepositions of place", body:[
    ["p","<b>en</b> in/on · <b>al lado de</b> next to · <b>cerca de</b> near · <b>entre</b> between · <b>frente a</b> across from · <b>enfrente de</b> in front of."],
    ["ex",[["Está al lado del banco.","It's next to the bank."],["¿Está lejos de aquí?","Is it far from here?"],["Está cerca del banco.","It's near the bank."]]]
   ]},
   {t:"Asking for directions", body:[
    ["p","Polite opener: <b>Disculpe, ¿dónde está…?</b> (formal). <b>¿Está lejos?</b> Is it far? <b>¿Puedo…?</b> Can I…? Always end with <b>muchas gracias</b>."],
    ["ex",[["Disculpe, ¿dónde está la farmacia?","Excuse me, where's the pharmacy?"],["¿Está lejos?","Is it far?"],["¡Gracias por tu ayuda!","Thanks for your help!"]]],
    ["tip","<b>Vale</b> = 'okay/got it' — the most-used Spanish word in the world. Use it to confirm you understood."]
   ]},
   {t:"Giving directions", body:[
    ["p","<b>Sigue recto</b> go straight · <b>gira a la derecha</b> turn right · <b>gira a la izquierda</b> turn left · <b>continúa</b> keep going · <b>no es lejos</b> → <b>no está lejos</b>."],
    ["ex",[["Sigue recto y gira a la derecha.","Go straight and turn right."],["Sigue por esta calle.","Keep going along this street."],["No, está cerca.","No, it's nearby."]]]
   ]},
   {t:"Getting lost: me he perdido", body:[
    ["p","<b>Me he perdido.</b> = I'm lost (present perfect: <i>he</i> + lost). Also: <b>¿Me puedes ayudar?</b> Can you help me? <b>perdón</b> / <b>disculpe</b> to get attention."],
    ["ex",[["Me he perdido.","I'm lost."],["¿Me puedes ayudar?","Can you help me?"],["¿Dónde estoy?","Where am I?"]]],
    ["tip","Open your map app and <b>point</b> — most Spaniards are delighted to help, even with gestures."]
   ]}
  ],
  vocab:[["estación","station"],["tren","train"],["autobús","bus"],["billete","ticket"],["calle","street"],["plaza","square"],["derecha","right"],["izquierda","left"],["centro","center"],["lejos","far"],["cerca","near"],["ayuda","help"],["perdido","lost (m)"],["perdida","lost (f)"],["girar","to turn"],["seguir","to follow"]],
  phrases:[["Where is the train station?","¿Dónde está la estación de tren?"],["Is it far from here?","¿Está lejos de aquí?"],["Go straight and turn right.","Sigue recto y gira a la derecha."],["It's next to the bank.","Está al lado del banco."],["I'm lost.","Me he perdido."],["Which bus goes to the center?","¿Qué autobús va al centro?"],["Where can I buy a ticket?","¿Dónde puedo comprar un billete?"],["Thanks for your help!","¡Gracias por tu ayuda!"]],
  dialogueTitle:"Asking directions",
  dialogue:[["A","Disculpa, ¿dónde está la estación de tren?","Excuse me, where's the train station?"],["B","Sigue recto y gira a la derecha.","Go straight and turn right."],["A","¿Y está lejos?","And is it far?"],["B","No, está cerca del banco.","No, it's near the bank."],["A","Vale, muchas gracias.","Okay, thanks a lot."],["B","De nada. ¡Que tengas un buen día!","You're welcome. Have a good day!"]]
}
];

// Español Studio — data part 2 (weeks 6–10)
const U2 = [
{
  title:"What You Did (Preterite)", goal:"Tell a complete story about yesterday and last weekend.",
  lessons:[
   {t:"The preterite: -ar verbs", body:[
    ["p","The preterite = a finished action in the past. -ar verbs: drop -ar, add -é, -aste, -ó, -amos, -asteis, -aron."],
    ["ex",[["Yo hablé español.","I spoke Spanish."],["Tú trabajaste ayer.","You worked yesterday."],["Ellos viajaron en tren.","They traveled by train."]]]
   ]},
   {t:"-er and -ir regulars + the big irregulars", body:[
    ["p","comer → comí, comiste, comió, comimos…; vivir → viví, viviste, vivió… Now the irregulars you MUST memorize: <b>ir/ir</b> → fui, fuiste, fue, fuimos, fuisteis, fueron. <b>ser</b> → fui, fuiste, fue, fuimos, fuisteis, fueron (identical to ir!)."],
    ["ex",[["Fui al cine.","I went to the cinema."],["Fue un día muy largo.","It was a very long day."],["Vimos una película.","We saw a movie."]]],
    ["tip","fuí is WRONG — no accent. <b>Fui</b> = I went / I was."]
   ]},
   {t:"Time words of the past", body:[
    ["p","<b>ayer</b> yesterday · <b>el fin de semana pasado</b> last weekend · <b>la semana pasada</b> last week · <b>anteayer</b> the day before yesterday · <b>anoche</b> last night."],
    ["ex",[["¿Qué hiciste ayer?","What did you do yesterday?"],["Anoche vi una película.","Last night I saw a movie."],["Fui a ver a mi abuela.","I went to visit my grandma."]]]
   ]},
   {t:"Verbs of movement and state change", body:[
    ["p","<b>llegar</b> to arrive (llegué) · <b>volver</b> to return (volví — stem change!) · <b>ponerse</b> to put on (me puse) · <b>quedarse</b> to stay (me quedé)."],
    ["ex",[["Llegué a medianoche.","I arrived at midnight."],["Después nos fuimos a casa.","Then we went home."],["Me quedé a dormir.","I stayed to sleep."]]],
    ["tip","<b>nos fuimos</b> = we left (irse → fuimos is the preterite of irse: fuimos = we went/left)."]
   ]},
   {t:"Building a story", body:[
    ["p","Chain 3–5 sentences with <b>después</b> (then) and <b>luego</b> (after that): Fui a… Después comí… Luego vi… Llegué a casa…"],
    ["ex",[["Después nos fuimos a casa.","Then we went home."],["Luego miré el móvil.","Then I looked at my phone."],["Fue un día muy largo, pero bueno.","It was a very long day, but a good one."]]],
    ["tip","Output: tell the story of what you did yesterday, out loud, 3 sentences minimum. Record yourself if you dare."]
   ]}
  ],
  vocab:[["hiciste","you did"],["fui","I went/was"],["fuiste","you went/were"],["fue","he/she went/was"],["fuimos","we went/were"],["ayer","yesterday"],["anoche","last night"],["semana pasada","last week"],["película","movie"],["cine","cinema"],["medianoche","midnight"],["viajar","to travel"],["llegar","to arrive"],["quedarse","to stay"],["después","then/after"],["luego","then/after that"]],
  phrases:[["What did you do yesterday?","¿Qué hiciste ayer?"],["I went to see my grandma.","Fui a ver a mi abuela."],["We went to the beach.","Fuimos a la playa."],["Last night I saw a movie.","Anoche vi una película."],["Did you like it?","¿Te gustó?"],["I didn't sleep well.","No dormí bien."],["The train arrived late.","El tren llegó tarde."],["It was a very long day.","Fue un día muy largo."]],
  dialogueTitle:"Last weekend",
  dialogue:[["A","¿Qué hiciste el fin de semana pasado?","What did you do last weekend?"],["B","El sábado fui a ver a mi abuela.","On Saturday I went to see my grandma."],["A","¿Te lo pasaste bien?","Did you have fun?"],["B","Sí, muy bien. Fuimos a comer a un restaurante.","Yes, very well. We went to eat at a restaurant."],["A","¿Viajaste?","Did you travel?"],["B","Sí, fui en tren. Llegué al mediodía.","Yes, I went by train. I arrived at midday."]]
},
{
  title:"Two Pasts (Imperfect)", goal:"Add background, habits, and descriptions — the other half of storytelling.",
  lessons:[
   {t:"The imperfect: how it's formed", body:[
    ["p","Imperfect = habits, descriptions, ongoing background. -ar: -aba; -er/-ir: -ía. hablar → hablaba, hablabas, hablaba, hablábamos…; comer → comía…; vivir → vivía…"],
    ["ex",[["Antes vivía en el norte.","I used to live in the north."],["Mi pueblo era tranquilo.","My town was quiet (description)."],["Cuando era niño, jugaba en el parque.","When I was a child, I played in the park."]]]
   ]},
   {t:"The imperfect ser & estar", body:[
    ["p","<b>ser</b> → era, eras, era, éramos, erais, eran (was/were, identity/description). <b>estar</b> → estaba, estabas, estaba, estábamos… (was/were, state/location). Both are 100% regular."],
    ["ex",[["Era un pueblo tranquilo.","It was a quiet town."],["Ella siempre estaba contenta.","She was always happy."],["Yo era un alumno tímido.","I was a shy student."]]]
   ]},
   {t:"Preterite vs imperfect — the core rule", body:[
    ["p","Finished event → preterite. Background/habit/description → imperfect. <b>When was I?</b> (state) = imperfect. <b>What happened?</b> (event) = preterite. They love to appear in the same sentence: <i>Comía cuando sonó el teléfono</i>."],
    ["ex",[["Estaba cansada y llegó mi madre.","I was tired and my mother arrived."],["¿Qué tiempo hacía?","What was the weather like?"],["Dijo que se encontraba mal.","She said she felt unwell."]]],
    ["tip","The classic trigger words: mientras + imperfect, cuando + imperfect (was doing), cuando + preterite (when X happened)."]
   ]},
   {t:"Habit words: cuando, a menudo, siempre", body:[
    ["p","<b>cuando era pequeño</b> when I was little · <b>a menudo</b> often · <b>siempre</b> always · <b>a veces</b> sometimes. These words almost always signal the imperfect."],
    ["ex",[["Cuando era niño, jugaba en el parque.","When I was a child, I played in the park."],["A menudo ayudábamos a nuestros abuelos.","We often helped our grandparents."],["Mi pueblo era precioso en verano.","My town was beautiful in summer."]]]
   ]},
   {t:"The classic mixed narrative", body:[
    ["p","Read this pattern and say it aloud — it's the skeleton of every Spanish story: <b>Estaba</b> (background) + <b>cuando</b> + <b>llegó/dijo/vio</b> (event) + <b>después</b> + preterite."],
    ["ex",[["Comimos en un pequeño restaurante.","We ate in a small restaurant."],["Dejé el libro sobre la mesa.","I left the book on the table."],["Vi una preciosa puesta de sol.","I saw a beautiful sunset."]]],
    ["tip","Output: describe one memory in 4 sentences — at least two imperfect (background) and two preterite (events)."]
   ]}
  ],
  vocab:[["vivía","I lived (imp)"],["jugaba","I played (imp)"],["trabajo","work"],["trabajaba","I worked (imp)"],["siempre","always"],["a menudo","often"],["a veces","sometimes"],["cuando","when/while"],["pueblo","town"],["tranquilo","quiet"],["bonito","beautiful"],["niño","boy/child"],["madre","mother"],["ayudar","to help"],["precioso","beautiful"],["encontrar","to find"]],
  phrases:[["Before I lived in the north.","Antes vivía en el norte."],["When I was a child, I played in the park.","Cuando era niño, jugaba en el parque."],["It was a quiet town.","Era un pueblo tranquilo."],["She was always happy.","Ella siempre estaba contenta."],["What was the weather like?","¿Qué tiempo hacía?"],["I was a shy student.","Yo era un alumno tímido."],["My town was beautiful in summer.","Mi pueblo era precioso en verano."],["We often helped our grandparents.","A menudo ayudábamos a nuestros abuelos."]]
  ,
  dialogueTitle:"Growing up",
  dialogue:[["A","¿Dónde creciste?","Where did you grow up?"],["B","Crecí en un pueblo pequeño.","I grew up in a small town."],["A","¿Cómo era?","What was it like?"],["B","Era tranquilo y bonito.","It was quiet and beautiful."],["A","¿Qué hacías en tu tiempo libre?","What did you do in your free time?"],["B","Jugaba en el parque y ayudaba a mi madre.","I played in the park and helped my mother."],["A","¿Tenías un perro?","Did you have a dog?"],["B","Sí, tenía un perro. Se llamaba Toby.","Yes, I had a dog. His name was Toby."]]
},
{
  title:"Yesterday, in Detail", goal:"Narrate a full day with a mix of tenses and small irregular verbs.",
  lessons:[
   {t:"More irregular preterites", body:[
    ["p","The short list that carries real conversation: <b>dormir</b> → dormí · <b>hacer</b> → hice · <b>poner</b> → puse · <b>decir</b> → dije · <b>ver</b> → vi · <b>venir</b> → vine · <b>tener</b> → tuve."],
    ["ex",[["Hice la compra.","I did the shopping."],["Dijo que no podía venir.","He said he couldn't come."],["No dormí bien.","I didn't sleep well."]]],
    ["tip","vi (see) is one letter. No accent, no -é: <b>vi</b>, not 'vii'."]
   ]},
   {t:"Hacer in the wild", body:[
    ["p","<b>Hacer</b> is a Swiss-army verb: hacer la compra (shop), hacer una llamada (make a call), hacer sol (to be sunny), hacer ejercicio (exercise), hacer planes (make plans)."],
    ["ex",[["Hice la compra el sábado.","I did the shopping on Saturday."],["Hacía frío ayer.","It was cold yesterday (imperfect: weather background)."],["¿Qué hiciste el domingo?","What did you do on Sunday?"]]]
   ]},
   {t:"Weather and feelings: hace, estaba", body:[
    ["p","Weather uses <b>hacer</b> (present/imperfect) — and <b>estar</b> + adjective for how things were: <i>Estaba cansado/a</i>."],
    ["ex",[["Hacía sol el domingo.","It was sunny on Sunday."],["Llegué a casa a las nueve. Estaba muy cansada.","I got home at 9. I was very tired."],["¿Qué hiciste el domingo?","What did you do on Sunday?"]]]
   ]},
   {t:"Prepositions that trip people up", body:[
    ["p","<b>a</b> the (a + el = al): <i>Fui <b>al</b> cine</i>. <b>en</b> in: <i>Comimos <b>en</b> un restaurante</i>. <b>con</b> with. <b>de</b> from/of: <i>un poco <b>de</b> agua</i>."],
    ["ex",[["Fui al cine con mis amigos.","I went to the cinema with my friends."],["Comimos en un pequeño restaurante.","We ate in a small restaurant."],["Llegué de Madrid a las nueve.","I arrived from Madrid at 9."]]]
   ]},
   {t:"Day-recap template", body:[
    ["p","The template for describing your day, in order: Me levanté… Desayuné… Fui a… Después… Comí… Por la noche… Me fui a la cama…"],
    ["ex",[["Me levanté a las siete.","I got up at 7."],["Preparé la cena para la familia.","I prepared dinner for the family."],["Vi una preciosa puesta de sol.","I saw a beautiful sunset."]]],
    ["tip","Output: narrate today so far, 5 sentences. Then do it again tomorrow — compare your two stories in Spanish."]
   ]}
  ],
  vocab:[["hice","I did"],["dije","I said"],["vi","I saw"],["vine","I came"],["tuve","I had"],["dormí","I slept"],["puse","I put"],["compra","shopping"],["llamada","call"],["ejercicio","exercise"],["frío","cold"],["calor","heat"],["sobre","on (surface)"],["para","for"],["poco","little"],["mucho","a lot"]],
  phrases:[["I went to the cinema with my friends.","Fui al cine con mis amigos."],["We saw a great movie.","Vimos una película estupenda."],["Yes! Then we went home.","¡Sí! Después nos fuimos a casa."],["What time did you arrive?","¿A qué hora llegaste?"],["I arrived at midnight. I was tired.","Llegué a medianoche. Estaba cansado."],["I prepared dinner for the family.","Preparé la cena para la familia."],["I got home at nine.","Llegué a casa a las nueve."],["I saw a beautiful sunset.","Vi una preciosa puesta de sol."]],
  dialogueTitle:"Yesterday",
  dialogue:[["A","¿Dónde fuiste ayer?","Where did you go yesterday?"],["B","Fui al cine con mis amigos.","I went to the cinema with my friends."],["B","Vimos una película estupenda.","We saw a great movie."],["A","¿Te gustó?","Did you like it?"],["B","¡Sí! Después nos fuimos a casa.","Yes! Then we went home."],["A","¿A qué hora llegaste?","What time did you arrive?"],["B","Llegué a medianoche. Estaba cansado.","I arrived at midnight. I was tired."]]
},
{
  title:"Future Plans", goal:"Talk about tomorrow, next week, and your plans for the year.",
  lessons:[
   {t:"Ir + a + infinitive", body:[
    ["p","The go-to future in spoken Spanish: <b>ir</b> (present) + <b>a</b> + infinitive. Yo voy a estudiar = I'm going to study. Tú vas a viajar = you're going to travel."],
    ["ex",[["Voy a estudiar todas las tardes.","I'm going to study every afternoon."],["Voy a viajar a Sevilla.","I'm going to travel to Seville."],["¿Qué vas a hacer mañana?","What are you going to do tomorrow?"]]]
   ]},
   {t:"The simple future: -é, -ás, -á", body:[
    ["p","Drop the ending, add -é, -ás, -á, -emos, -éis, -án to the infinitive (all three verb groups): <b>hablaré, comeré, viviré</b>. Used for announcements, predictions, and 'I'll…'."],
    ["ex",[["El tren sale a las ocho.","The train leaves at 8 (present for timetables)."],["Te llamo más tarde.","I'll call you later."],["¿Qué vas a hacer el fin de semana?","What are you going to do on the weekend?"]]],
    ["tip","In casual speech, <b>ir + a + inf</b> wins 90% of the time. The simple future is for predictions and formal news."]
   ]},
   {t:"Planning verbs: quedar, salir", body:[
    ["p","<b>Quedamos el sábado</b> = we're meeting Saturday (quedar = to meet up). <b>salir</b> = to go out (salgo, sales, sale…). <b>Volver</b> → vuelvo (e→ue)."],
    ["ex",[["Quedemos el sábado.","Let's meet on Saturday."],["Vuelvo el domingo.","I'm coming back on Sunday."],["Estaré lista a las cinco.","I'll be ready at 5."]]]
   ]},
   {t:"Time in the future", body:[
    ["p","<b>mañana</b> tomorrow · <b>el próximo fin de semana</b> next weekend · <b>la semana que viene</b> next week · <b>el mes que viene</b> next month."],
    ["ex",[["¿Qué vas a hacer el próximo fin de semana?","What are you doing next weekend?"],["Voy a estudiar todas las tardes.","I'm going to study every afternoon."],["¡Nos vemos la semana que viene!","See you next week!"]]]
   ]},
   {t:"Talking about big plans", body:[
    ["p","Combine: <b>Me voy a + inf</b> (I'm leaving to…), <b>quisiera</b> (I'd like), <b>espero que + subj</b> teaser: <i>Espero que todo salga bien</i> = I hope everything goes well."],
    ["ex",[["Me voy de viaje en junio.","I'm going on a trip in June."],["Espero que todo salga bien.","I hope everything goes well."],["¡Que lo pases muy bien!","Have a great time!"]]],
    ["tip","Output: 3 sentences about your real plans for the coming month. Say them out loud like a forecast of your own life."]
   ]}
  ],
  vocab:[["mañana","tomorrow"],["próximo","next"],["semana que viene","next week"],["mes que viene","next month"],["plan","plan"],["viaje","trip"],["tren","train"],["salir","to leave/go out"],["quedar","to meet up"],["volver","to return"],["listo","ready (m)"],["lista","ready (f)"],["despacio","slowly"],["rápido","fast"],["salir","to go out"],["llegar","to arrive"]],
  phrases:[["I'm going on a trip in June.","Me voy de viaje en junio."],["What are you going to do tomorrow?","¿Qué vas a hacer mañana?"],["We're going to visit the museum.","Vamos a visitar el museo."],["The train leaves at eight.","El tren sale a las ocho."],["I'm going to study every afternoon.","Voy a estudiar todas las tardes."],["Let's meet on Saturday.","Quedemos el sábado."],["I'll be ready at five.","Estaré lista a las cinco."],["See you next week!","¡Nos vemos la semana que viene!"]],
  dialogueTitle:"Future plans",
  dialogue:[["A","¿Qué vas a hacer el próximo fin de semana?","What are you going to do next weekend?"],["B","Voy a viajar a Sevilla.","I'm going to travel to Seville."],["A","¡Genial! ¿Cómo vas a ir?","Great! How are you going?"],["B","Voy a ir en tren.","I'm going by train."],["A","¿Cuándo te vas?","When are you leaving?"],["B","El viernes. Vuelvo el domingo.","Friday. I come back on Sunday."],["A","¡Que lo pases muy bien!","Have a great time!"]]
},
{
  title:"Opinions & Preferences", goal:"Give your opinion, agree, disagree, and compare like a real person.",
  lessons:[
   {t:"Creo que / pienso que", body:[
    ["p","<b>Creo que</b> = I think/believe. <b>Pienso que</b> = I think. <b>En mi opinión</b> = in my opinion. <b>Me parece</b> = I find / it seems to me: <i>Me parece buena idea</i>."],
    ["ex",[["En mi opinión, es la mejor ciudad.","In my opinion, it's the best city."],["Creo que es la mejor ciudad de España.","I think it's the best city in Spain."],["Me parece buena idea.","I think it's a good idea."]]]
   ]},
   {t:"Agreeing and disagreeing", body:[
    ["p","<b>Estoy de acuerdo</b> = I agree · <b>No estoy de acuerdo</b> = I disagree · <b>Tienes razón</b> = you're right · <b>Es verdad que…</b> = it's true that…"],
    ["ex",[["Estoy de acuerdo contigo.","I agree with you."],["No estoy de acuerdo. Yo prefiero Barcelona.","I don't agree. I prefer Barcelona."],["Tienes razón, es verdad.","You're right, that's true."]]]
   ]},
   {t:"Although & while: aunque, mientras", body:[
    ["p","<b>Aunque</b> = although (with present → indicative: <i>Aunque es cara, me gusta</i>). <b>Mientras</b> = while (imperfect: <i>Mientras viajaba, me encontré…</i>)."],
    ["ex",[["Aunque es cara, me gusta.","Although it's expensive, I like it."],["Mientras viajaba, me encontré con un amigo.","While I was traveling, I ran into a friend."],["A cada uno le gustan cosas diferentes.","Everyone likes different things."]]]
   ]},
   {t:"Comparing: más, menos, mejor, peor", body:[
    ["p","<b>más/menos + adj</b> = more/less · <b>mejor/peor</b> = better/worse (irregular) · <b>que</b> = than. <b>El mejor / la mejor</b> = the best. <b>Prefiero</b> = I prefer."],
    ["ex",[["Prefiero la montaña al mar.","I prefer the mountains to the sea."],["Es más caro que en Barcelona.","It's more expensive than in Barcelona."],["Es cara, pero tiene restaurantes estupendos.","It's expensive, but it has great restaurants."]]],
    ["tip","<b>al</b> = a + el: <i>prefiero la montaña <b>al</b> mar</i>."]
   ]},
   {t:"Recommending & asking what you think", body:[
    ["p","<b>Te recomiendo…</b> = I recommend… · <b>¿Qué te parece?</b> = what do you think? · <b>Por eso</b> = that's why. This is how you steer a conversation with your own opinions."],
    ["ex",[["Te recomiendo el nuevo museo.","I recommend the new museum."],["¿Qué te parece?","What do you think?"],["Por eso quiero ir.","That's why I want to go."]]],
    ["tip","Output: 4 sentences of real opinion — your city, your food, your music. 'Me parece…' at least twice."]
   ]}
  ],
  vocab:[["opinión","opinion"],["creo","I think/believe"],["pienso","I think"],["parecer","to seem"],["de acuerdo","in agreement"],["razón","reason/right"],["aunque","although"],["mientras","while"],["mejor","better/best"],["peor","worse/worst"],["preferir","to prefer"],["recomendar","to recommend"],["tema","topic/subject"],["ciudad","city"],["caro","expensive"],["barato","cheap"]],
  phrases:[["In my opinion, it's the best city.","En mi opinión, es la mejor ciudad."],["I agree with you.","Estoy de acuerdo contigo."],["Although it's expensive, I like it.","Aunque es cara, me gusta."],["While I was traveling, I met a friend.","Mientras viajaba, me encontré con un amigo."],["That's why I want to go.","Por eso quiero ir."],["I prefer the mountains to the sea.","Prefiero la montaña al mar."],["What do you think?","¿Qué te parece?"],["I recommend the new museum.","Te recomiendo el nuevo museo."]],
  dialogueTitle:"Expressing opinions",
  dialogue:[["A","¿En tu opinión, Madrid es una buena ciudad?","In your opinion, is Madrid a good city?"],["B","Sí, creo que es la mejor ciudad de España.","Yes, I think it's the best city in Spain."],["A","Pero ¿no es demasiado cara?","But isn't it too expensive?"],["B","Es cara, pero tiene restaurantes estupendos.","It's expensive, but it has great restaurants."],["A","Estoy de acuerdo. Yo prefiero Barcelona.","I agree. I prefer Barcelona."],["B","Lo entiendo. A cada uno le gustan cosas diferentes.","I understand. Everyone likes different things."],["A","¡Pues hablemos más del tema!","Well then, let's talk more about it!"]]
}
];

// Español Studio — data part 3 (weeks 11–13)
const U3 = [
{
  title:"The Subjunctive (Part 1)", goal:"Use 'I want you to…' / 'I hope that…' constructions — the heart of B1.",
  lessons:[
   {t:"What the subjunctive is for", body:[
    ["p","The subjunctive covers <b>wishing, hoping, wanting, doubting</b> — things that are <b>not yet real</b>. The indicative covers facts. The classic triggers: <b>espero que…</b> (I hope that), <b>quiero que…</b> (I want you to), <b>ojalá</b> (I wish / hopefully)."],
    ["ex",[["Ojalá haga buen tiempo mañana.","Hopefully it's nice weather tomorrow."],["Espero que lo pases bien.","I hope you have a good time."],["Quiero que vengas a la fiesta.","I want you to come to the party."]]]
   ]},
   {t:"How to form it (present)", body:[
    ["p","The magic trick: take the <b>usted form</b> (3rd person singular present), and <b>swap the ending</b>: -ar → -e; -er/-ir → -a. hablar → <b>hable</b>; comer → <b>coma</b>; vivir → <b>viva</b>. Then the endings: -e, -es, -e, -emos, -éis, -en."],
    ["ex",[["Espero que hables con María.","I hope you talk to María."],["Espero que no haya problemas.","I hope there aren't any problems."],["Ojalá venga mañana.","Hopefully he comes tomorrow."]]],
    ["tip","-ar verbs get -e (¡contraintuitivo!), -er/-ir verbs get -a. Memorize <b>hable / coma / viva</b> and the rest follows."]
   ]},
   {t:"Ojalá + espero que", body:[
    ["p","<b>Ojalá</b> is followed by the subjunctive for wishes (often <b>ojalá que</b> + subj). <b>Espero que</b> + subj = I hope that. <b>No quiero que + subj</b> = I don't want you to."],
    ["ex",[["Ojalá llueva esta noche.","Hopefully it rains tonight."],["Espero que lo pases bien.","I hope you have a good time."],["Ojalá pueda ir a la fiesta.","Hopefully I can go to the party."]]]
   ]},
   {t:"Irregulars: sea, vaya, haya", body:[
    ["p","The irregular subjunctives you'll actually use: <b>ser</b> → sea, seas, sea, seamos, seáis, sean · <b>ir</b> → vaya, vayas, vaya… · <b>haber</b> (as auxiliary) → haya, hayas, haya… · <b>poder</b> → pueda, puedas…"],
    ["ex",[["Quiero que vengas a la fiesta.","I want you to come to the party."],["Espero que no haya problemas.","I hope there aren't any problems."],["Espero que estés bien.","I hope you're well."]]],
    ["tip","<b>vaya</b> (subjunctive of ir) = the most common irregular subjunctive. <i>¡Que vayas bien!</i>"]
   ]},
   {t:"Putting it together", body:[
    ["p","The B1 sentence shapes: <b>Espero que + subj</b> · <b>Ojalá + subj</b> · <b>Quiero que + subj</b> · <b>No creo que + subj</b> (I don't think that…). The last one is subtle: <i>No creo que venga</i> but <i>Creo que viene</i> (the negation flips to subjunctive)."],
    ["ex",[["Creo que viene esta semana.","I think he's coming this week (indicative)."],["No creo que llueva hoy.","I don't think it will rain today (subjunctive)."],["Espero que todo salga bien.","I hope everything goes well."]]],
    ["tip","Output: 4 sentences with espero que / ojalá / quiero que about your real life this month."]
   ]}
  ],
  vocab:[["ojalá","I wish/hopefully"],["espero","I hope"],["quiero","I want"],["creo","I think"],["problema","problem"],["llueva","it rains (subj)"],["vaya","he/she goes (subj)"],["haya","there is (subj)"],["pueda","I can (subj)"],["bien","well"],["mañana","tomorrow"],["fiesta","party"],["lluvia","rain"],["tiempo","time/weather"],["salir","to go out/happen"],["todo","everything"]],
  phrases:[["Hopefully it rains tonight.","Ojalá llueva esta noche."],["I hope you have a good time.","Espero que lo pases bien."],["I hope there aren't any problems.","Espero que no haya problemas."],["I want you to come to the party.","Quiero que vengas a la fiesta."],["Hopefully I can go to the party.","Ojalá pueda ir a la fiesta."],["I hope you talk to María.","Espero que hables con María."],["I hope you're well.","Espero que estés bien."],["Hopefully he comes tomorrow.","Ojalá venga mañana."]],
  dialogueTitle:"Using the subjunctive",
  dialogue:[["A","¿Estás nervioso por la reunión de mañana?","Are you nervous about tomorrow's meeting?"],["B","Sí, la verdad es que tengo un poco de miedo.","Yes, to be honest I'm a little scared."],["A","Tranquilo. Todo va a salir bien.","Relax. Everything will go well."],["B","Gracias. Espero que no haya problemas.","Thanks. I hope there aren't any problems."],["A","Ojalá llueva esta noche. Así el aire se refresca.","Hopefully it rains tonight. That way the air refreshes."],["B","Jaja, sí. Ojalá pueda ir a la fiesta el sábado.","Haha, yes. Hopefully I can go to the party on Saturday."]]
},
{
  title:"Keeping It Going (Meta-Spanish)", goal:"Talk about your own learning, habits, and future with your new grammar.",
  lessons:[
   {t:"Habitats of the imperfect: used to", body:[
    ["p","Recap for real life: <b>cuando era niño/a</b>, <b>antes</b>, <b>suelo + inf</b> (I usually). <b>Soleo</b> = I'm in the habit of: <i>soleo estudiar las tardes</i>."],
    ["ex",[["Antes vivía en Madrid.","I used to live in Madrid."],["Cuando era niña, leía muchos cuentos.","When I was a girl, I read many stories."],["Ahora estudio cada noche.","Now I study every night."]]]
   ]},
   {t:"Deciding & planning with the subjunctive", body:[
    ["p","<b>Quiero que + subj</b> for wanting others to do things; <b>espero que + subj</b> for hopes; <b>ojalá + subj</b> for wishes. Plus <b>quizá / tal vez</b> + subjunctive: <i>tal vez pueda venir</i>."],
    ["ex",[["Quiero que vengas a la fiesta.","I want you to come to the party."],["Espero que lo pases bien.","I hope you have a good time."],["Ojalá pueda descansar un poco.","Hopefully I can rest a bit."]]]
   ]},
   {t:"Comparing your progress", body:[
    ["p","<b>Mucho mejor</b> = much better · <b>cada vez más</b> = more and more · <b>desde que</b> = since. <i>Desde que estudio, entiendo mucho mejor.</i>"],
    ["ex",[["Hablo cada vez mejor.","I speak better and better."],["Entiendo mucho mejor que antes.","I understand much better than before."],["Desde que empiezo, veo progreso.","Since I started, I see progress."]]]
   ]},
   {t:"Asking for and giving feedback", body:[
    ["p","<b>¿Puedo mejorar esto? / ¿Qué piensas de…? / Me gustaría practicar…</b> — the phrases that turn solo study into real growth. <b>Me gustaría + inf</b> = I'd like to."],
    ["ex",[["¿Qué piensas de mi español?","What do you think of my Spanish?"],["Me gustaría practicar el pasado.","I'd like to practice the past tense."],["Creo que estoy mejorando.","I think I'm improving."]]]
   ]},
   {t:"Your 90-day review", body:[
    ["p","You now have: greetings→numbers→ser/estar→present→-er/-ir→reflexives→days→-ar→food→family→preterite→imperfect→narrative→future→opinions→subjunctive. Read this list out loud. Then pick your two weakest boxes and make them next week's focus. That's the whole meta-skill: <b>knowing where you're weak</b>."],
    ["ex",[["¿Qué piensas de mi español?","What do you think of my Spanish?"],["Hablo cada vez mejor.","I speak better and better."],["Espero que siga mejorando.","I hope it keeps improving."]]],
    ["tip","Final-week output: a 6-sentence monologue about your Spanish journey — at least one subjunctive and two past-tense sentences."]
   ]}
  ],
  vocab:[["progreso","progress"],["mejorar","to improve"],["cansado","tired (m)"],["cansada","tired (f)"],["preocupación","worry"],["disfrutar","to enjoy"],["descansar","to rest"],["cada vez más","more and more"],["mucho más","much more"],["desde que","since"],["práctica","practice"],["hábito","habit"],["mejor","better"],["siempre","always"],["nunca","never"],["nunca","never"]],
  phrases:[["What do you think of my Spanish?","¿Qué piensas de mi español?"],["I speak better and better.","Hablo cada vez mejor."],["I understand much better than before.","Entiendo mucho mejor que antes."],["I think I'm improving.","Creo que estoy mejorando."],["I'm very tired.","Estoy muy cansado."],["I'm a bit worried.","Tengo un poco de preocupación."],["I hope everything goes well.","Espero que todo salga bien."],["Hopefully I can rest a bit.","Ojalá pueda descansar un poco."]],
  dialogueTitle:"A conversation about Spanish",
  dialogue:[["A","¿Hace cuánto que estudias español?","How long have you been studying Spanish?"],["B","Hace tres meses. Antes vivía en Madrid, así que siempre me interesó.","For three months. I used to live in Madrid, so I was always interested in it."],["A","¿Estás cansado?","Are you tired?"],["B","Un poco, la verdad.","A bit, to be honest."],["A","Pero ¿ves progreso?","But do you see progress?"],["B","Sí, hablo cada vez mejor. Entiendo mucho mejor que antes.","Yes, I speak better and better. I understand much better than before."],["A","Espera a cuando viajes a Sevilla. ¡Vas a sorprenderte!","Wait until you travel to Seville. You'll be surprised!"]]
},
{
  title:"The Grand Finale", goal:"Pull it all together: a final check of the 13 weeks, and your next step.",
  lessons:[
   {t:"The shopping masterclass", body:[
    ["p","Everything you know, in one situation: prices (<b>¿Cuánto cuesta? / barato / caro</b>), quantity (<b>dos kilos de… / medio kilo</b>), asking (<b>tengo / no tengo / queda</b>), paying (<b>con tarjeta / en efectivo</b>)."],
    ["ex",[["Quiero dos kilos de manzanas, por favor.","I'd like two kilos of apples, please."],["¿Cuánto cuesta el café?","How much is the coffee?"],["Lo pago con tarjeta.","I'll pay by card."]]]
   ]},
   {t:"The full verb toolbox (one page)", body:[
    ["p","Say each row out loud: <b>present</b> hablo/como/vivo · <b>ser/estar</b> soy/estoy · <b>preterite</b> hablé/comí/viví (y fui/hice/vi) · <b>imperfect</b> hablaba/comía/vivía (y era/estaba) · <b>future</b> voy a hablar / hablaré · <b>subjunctive</b> hable/coma/viva. That's the whole program in 6 columns."],
    ["ex",[["Hice la compra el sábado.","I did the shopping on Saturday."],["Comimos en un restaurante pequeño.","We ate in a small restaurant."],["Espero que no haya problemas.","I hope there aren't any problems."]]]
   ]},
   {t:"Narrative masterclass: yesterday, last week, growing up", body:[
    ["p","The three stock stories every A2 tells: (1) yesterday: <i>Me levanté, desayuné, fui a…, después…</i> (2) last weekend: <i>El sábado fui a…, el domingo…</i> (3) growing up: <i>Crecí en…, era…, cuando era niño/a…</i>. Rehearse all three today."],
    ["ex",[["Crecí en un pueblo pequeño.","I grew up in a small town."],["Fui a la playa con mis amigos.","I went to the beach with my friends."],["Vi una puesta de sol preciosa.","I saw a beautiful sunset."]]]
   ]},
   {t:"Opinions & plans for life", body:[
    ["p","The B1 voice: <i>En mi opinión… / Aunque… / Prefiero… / Me parece… / Voy a… / Espero que… / Ojalá…</i>. These 8 chunks carry 80% of real conversation."],
    ["ex",[["En mi opinión, Madrid es la mejor ciudad.","In my opinion, Madrid is the best city."],["Prefiero la montaña al mar.","I prefer the mountains to the sea."],["Voy a estudiar todas las tardes.","I'm going to study every afternoon."]]]
   ]},
   {t:"Day 91: the exam & what's next", body:[
    ["p","Take the final exam (Quiz tab). ≥80% = solidly A2, early B1 territory. <b>What's next:</b> (1) find a conversation partner (language exchange apps) — 30 min/week, (2) switch immersion to real content: easy podcasts + subtitled shows, (3) keep this app's Review tab alive — 10 minutes a day is all it takes to keep the 200+ words you've learned from decaying. You built the machine. Now you just run it."],
    ["ex",[["Espero que todo salga bien.","I hope everything goes well."],["Ojalá pueda viajar a España este año.","Hopefully I can travel to Spain this year."],["¡Hasta luego!","See you later!"]]],
    ["tip","If you score <80%: review the Quiz tab's missed cards this week, then retake it. The system is designed for exactly this."]
   ]}
  ],
  vocab:[["cuesta","costs"],["barato","cheap"],["caro","expensive"],["medio","half"],["kilo","kilo"],["tarjeta","card"],["efectivo","cash"],["cuenta","bill/account"],["vino","wine"],["postre","dessert"],["manzana","apple"],["pan","bread"],["leche","milk"],["queso","cheese"],["huevo","egg"],["café","coffee"]],
  phrases:[["I'd like two kilos of apples, please.","Quiero dos kilos de manzanas, por favor."],["Do you have any cheese?","¿Tienes queso?"],["How much is the coffee?","¿Cuánto cuesta el café?"],["Yes. The total is seven euros.","Sí. Son siete euros en total."],["I'll pay by card.","Lo pago con tarjeta."],["Do you take cards?","¿Aceptan tarjeta?"],["A coffee, please.","Un café, por favor."],["Here's your change.","Aquí tiene el cambio."]],
  dialogueTitle:"At the shop",
  dialogue:[["A","Quiero dos kilos de manzanas, por favor.","I'd like two kilos of apples, please."],["B","¿Tiene algo más?","Anything else?"],["A","Sí, medio kilo de queso, por favor.","Yes, half a kilo of cheese, please."],["B","Cinco euros, por favor.","Five euros, please."],["A","¿Aceptan tarjeta?","Do you take cards?"],["B","Sí, claro. Son siete euros en total.","Yes, of course. That's seven euros in total."],["A","Aquí tiene. Gracias.","Here you go. Thanks."]]
}
];


const UNITS = U1.concat(U2, U3);
