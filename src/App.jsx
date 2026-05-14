import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// GAME CONTENT DATA
// ============================================================

const AVATARS = ["🦁","🐼","🦊","🐸","🦄","🐯","🐺","🦋","🐙","🦚","🦀","🐬","🦖","🐧","🦩","🦜","🐝","🦔","🐻","🦭"];
const COLORS = ["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#FF6FC8","#FF9A3C","#A78BFA","#34D399","#F87171","#60A5FA"];

// IMPOSTOR WORD PACKS
const IMPOSTOR_PACKS = {
  "🐾 Animals": ["Lion","Tiger","Elephant","Giraffe","Penguin","Dolphin","Eagle","Shark","Kangaroo","Panda","Gorilla","Cheetah","Flamingo","Octopus","Wolf","Bear","Zebra","Crocodile","Parrot","Koala"],
  "🍕 Food": ["Pizza","Sushi","Tacos","Burger","Pasta","Ramen","Curry","Steak","Salad","Sandwich","Dumpling","Burrito","Waffles","Pancakes","Fried Rice","Lasagna","Paella","Pho","Kebab","Cheesecake"],
  "🎬 Movies": ["Titanic","Avatar","Frozen","Jaws","Grease","Shrek","Inception","Gravity","Clueless","Matrix","Gladiator","Toy Story","Up","Mulan","Moana","Jumanji","Beetlejuice","Elf","Coraline","Interstellar"],
  "💼 Professions": ["Doctor","Pilot","Chef","Teacher","Lawyer","Engineer","Firefighter","Astronaut","Dentist","Architect","Journalist","Nurse","Mechanic","Librarian","Plumber","Judge","Farmer","Scientist","Detective","Artist"],
  "🏙️ Places": ["Paris","Tokyo","Sydney","Cairo","Mumbai","Berlin","Dubai","Seoul","Toronto","Buenos Aires","Amsterdam","Bangkok","Nairobi","Lisbon","Chicago","Oslo","Venice","Cape Town","Singapore","Havana"],
  "🎮 Video Games": ["Minecraft","Fortnite","Zelda","Mario","Pac-Man","Tetris","Pokemon","FIFA","GTA","Halo","Roblox","Among Us","Overwatch","Doom","Portal","Stardew","Sims","Sonic","Kirby","Metroid"],
  "🌿 Nature": ["Volcano","Waterfall","Desert","Glacier","Rainforest","Canyon","Coral Reef","Geyser","Swamp","Tundra","Meadow","Cave","Fjord","Savanna","Lagoon","Cliff","Dune","Bog","Delta","Peninsula"],
  "🎵 Music": ["Guitar","Drums","Piano","Violin","Trumpet","Saxophone","Flute","Harp","Ukulele","Cello","Banjo","Accordion","Clarinet","Oboe","Tuba","Bongo","Sitar","Harmonica","Bagpipe","Mandolin"],
  "🏆 Sports": ["Soccer","Basketball","Tennis","Swimming","Boxing","Gymnastics","Rugby","Baseball","Golf","Surfing","Wrestling","Volleyball","Skiing","Cycling","Hockey","Archery","Fencing","Rowing","Polo","Lacrosse"],
  "🧪 Science": ["Atom","DNA","Gravity","Laser","Robot","Vaccine","Telescope","Microscope","Rocket","Battery","Computer","X-Ray","Radar","Internet","Satellite","Enzyme","Fossil","Magnet","Prism","Echo"],
  "🏠 Household": ["Sofa","Blender","Toaster","Bathtub","Microwave","Lamp","Vacuum","Ironing Board","Bookshelf","Dishwasher","Clock","Curtains","Mirror","Mattress","Drawer","Candle","Rug","Kettle","Fan","Pillow"],
  "🎭 Emotions": ["Joy","Sadness","Anger","Fear","Surprise","Disgust","Love","Pride","Shame","Envy","Hope","Boredom","Excitement","Nostalgia","Anxiety","Awe","Relief","Guilt","Jealousy","Contentment"],
};

// WHO AM I CARDS
const WHO_AM_I_PACKS = {
  "⭐ Celebrities": ["Taylor Swift","Elon Musk","Beyoncé","LeBron James","Oprah Winfrey","Rihanna","The Rock","Adele","Cristiano Ronaldo","Billie Eilish","Kanye West","Lady Gaga","Will Smith","Zendaya","Drake","Shakira","Justin Bieber","Ariana Grande","Ryan Reynolds","Lizzo"],
  "🦸 Superheroes": ["Spider-Man","Batman","Wonder Woman","Iron Man","Captain America","Thor","Black Panther","Superman","Hulk","Flash","Aquaman","Black Widow","Deadpool","Wolverine","Doctor Strange","Shazam","Ant-Man","Hawkeye","Scarlet Witch","Green Lantern"],
  "🧸 Cartoon Characters": ["SpongeBob","Mickey Mouse","Bugs Bunny","Bart Simpson","Pikachu","Scooby-Doo","Tom Cat","Peppa Pig","Bluey","Goofy","Donald Duck","Winnie the Pooh","Elmo","Daffy Duck","Garfield","Pink Panther","Yogi Bear","Tweety Bird","Roadrunner","Dexter"],
  "📜 Historical Figures": ["Cleopatra","Napoleon","Einstein","Shakespeare","Lincoln","Gandhi","Newton","Da Vinci","Mozart","Genghis Khan","Marie Curie","Julius Caesar","Marco Polo","Columbus","Darwin","Michelangelo","Aristotle","Confucius","Copernicus","Harriet Tubman"],
  "🎬 Movie Characters": ["Harry Potter","Darth Vader","Frodo","Hermione","Gandalf","Jack Sparrow","Shrek","Sherlock Holmes","James Bond","Katniss Everdeen","Forrest Gump","Ferris Bueller","Hannibal Lecter","The Terminator","Dumbo","Simba","Mulan","Elsa","Moana","Wall-E"],
  "🐾 Animals": ["Chimpanzee","Blue Whale","Snow Leopard","Giant Panda","Emperor Penguin","Bald Eagle","Great White Shark","African Elephant","Komodo Dragon","Flamingo","Axolotl","Narwhal","Platypus","Quokka","Mantis Shrimp","Okapi","Pangolin","Aye-Aye","Capybara","Slow Loris"],
  "🌍 World Leaders": ["Barack Obama","Queen Elizabeth","Nelson Mandela","Angela Merkel","Winston Churchill","Martin Luther King","Mother Teresa","Malala Yousafzai","Mahatma Gandhi","Franklin Roosevelt","Margaret Thatcher","Fidel Castro","Nelson Mandela","Xi Jinping","Vladimir Putin","JFK","Abraham Lincoln","George Washington","Thomas Jefferson","Theodore Roosevelt"],
  "🧁 Fictional Food Characters": ["Dora the Explorer","Gingerbread Man","Count Chocula","Tony the Tiger","Ronald McDonald","The Burger King","Chef Boyardee","Betty Crocker","Cap'n Crunch","Snap Crackle Pop","Pillsbury Doughboy","Mr. Peanut","Kool-Aid Man","Jolly Green Giant","Charlie Tuna","Trix Rabbit","Lucky the Leprechaun","Toucan Sam","Chester Cheetah","Julius Pringles"],
};

// NEVER HAVE I EVER PROMPTS
const NHIE_PACKS = {
  "😂 Funny": ["...fallen asleep in public and started snoring","...sent a text to the wrong person and regretted it","...walked into a glass door","...laughed so hard I cried at a totally wrong moment","...forgotten someone's name mid-conversation","...waved back at someone who wasn't waving at me","...called a teacher 'Mom' or 'Dad'","...tripped over absolutely nothing","...spent hours looking for something that was in my hand","...worn clothes inside-out all day without noticing","...accidentally liked a very old photo while stalking someone","...answered a phone call thinking it was someone else and said something embarrassing","...eaten food off the floor and told no one","...pretended to laugh at a joke I didn't understand","...stayed in the bathroom too long to avoid social interaction","...gotten someone's name wrong... multiple times","...walked the wrong way after saying goodbye and had to pretend I meant to","...held in a sneeze so hard I made a weird noise","...rehearsed a phone call before making it","...pronounced a word wrong for years before being corrected"],
  "🌟 Adventurous": ["...gone skydiving","...eaten something I couldn't identify","...camped under the stars with no tent","...swum in the ocean at night","...hiked a mountain over 10,000 feet","...ridden a motorbike","...tried a food from another country I couldn't pronounce","...gone cliff jumping","...stayed up for 48 hours straight","...slept on a beach","...hitchhiked","...explored an abandoned building","...tried surfing","...zip-lined through a jungle","...got completely lost in a foreign country","...done karaoke in public","...gone bungee jumping","...tried an extreme sport","...traveled somewhere completely alone","...gone skinny dipping"],
  "💛 Wholesome": ["...cried at a movie or TV show","...secretly done something nice for a stranger","...kept a journal for more than a month","...baked something from scratch for someone I love","...stayed up all night talking to a friend","...written a letter by hand just because","...memorized all the words to a song and performed it for someone","...made a friend I met online in real life","...taken a photo to remember a moment before experiencing it","...helped someone without them ever knowing","...called a grandparent just to chat","...left an encouraging note for someone","...donated something meaningful","...learned a skill just to help a family member","...remembered a stranger's kindness years later","...picked up litter in a public space","...made a playlist for someone going through a hard time","...surprised someone on their birthday","...volunteered for something important","...forgiven someone I didn't have to"],
};

// TRUTH OR DARE
const TRUTH_QUESTIONS = ["What's the most embarrassing thing that's happened to you in public?","If you could swap lives with anyone here for a day, who would it be and why?","What's your most bizarre food combination that you actually enjoy?","What's the weirdest dream you can remember?","If you could only eat one meal forever, what would it be?","What's a habit you have that you thought no one noticed?","What's the funniest lie you've ever told?","If animals could talk, which one do you think would be the rudest?","What's something you've done that you blamed on someone else?","If your life was a movie, what genre would it be?","What's a nickname you have or have had that you hate?","What's the most ridiculous thing you've believed as a kid?","If you had to lose one of your five senses, which would you choose?","What's your most unpopular opinion about a popular movie?","What's the strangest thing you've ever Googled?","If you could only listen to one song for the rest of your life, what would it be?","What's the laziest thing you've done recently?","If you had to be a villain, what would your evil plan be?","What would the title of your autobiography be?","What's a word you always spell wrong?","If you could swap ages with someone here, who would you pick?","What cartoon character do you think you're most like?","What's your most irrational fear?","What talent do you wish you had?","What's the funniest thing you've ever gotten in trouble for?","What's your go-to excuse when you want to cancel plans?","If you were invisible for a day, what would you do?","What's the worst haircut you ever had?","What food do you secretly hate that everyone else loves?","What's the longest you've gone without showering?","What's the funniest autocorrect fail you've had?","What would be your theme song if you had one?","If you had to wear one outfit for a whole year, what would it be?","What's a rule in your house that you think is ridiculous?","What's something you're weirdly competitive about?","What's the most embarrassing song on your playlist?","If your pet could talk, what's the first thing they'd say?","What's the funniest prank you've pulled?","What's the most embarrassing thing you've done for money?","What's your worst cooking disaster?","What's a show you watch that you'd be embarrassed to admit?","If you had one extra hour each day, how would you waste it?","What's the most childish thing you still do?","What's a lie you've gotten away with?","What's the most unusual thing in your room?","If you were famous, what would you be famous for?","What's the strangest gift you've ever received?","What's the first thing you'd do with a million dollars?","What's your weirdest talent?","What's a food combination others find disgusting that you love?","What's your most embarrassing moment at school or work?","If you could un-invent one thing, what would it be?","What's the most adventurous thing on your bucket list?","What's the funniest thing that happened to you on a trip?","What's your most unusual hobby?","What would you do if you had no social media for a year?","What character from a book or show do you relate to most?","What's your most annoying habit?","What's a compliment that secretly embarrassed you?","What's something you're bad at but love doing anyway?"],
DARE_CHALLENGES = ["Do your best impression of a famous person — everyone guesses who","Speak in an accent for the next 3 rounds","Text the 5th person in your contacts something nice, right now","Do 10 jumping jacks while singing a song","Let someone write a word on your forehead with their finger and you have to guess it","Describe your favorite movie using only animal sounds","Do your best runway walk across the room","Call a family member and say something nice, then hang up","Eat a spoonful of something from the kitchen with your eyes closed","Hold a plank for 30 seconds","Say the alphabet backwards as fast as you can","Talk like a robot for the next 2 minutes","Do your best impression of the person to your left","Make up a 30-second commercial for a potato","Try to lick your elbow for 10 seconds","Stand on one leg and sing Happy Birthday","Give a dramatic monologue about your favorite food","Do 5 push-ups and count them aloud in a foreign language","Make the group laugh in under 30 seconds without talking","Imitate your favorite cartoon character for 1 minute","Swap a clothing item with the person next to you for the next round","Draw a portrait of the person to your right in 30 seconds","Act out a movie scene in slow motion","Invent a new handshake with the person across from you","Describe what you're wearing like a fashion commentator","Do the worm or attempt to do the worm","Make up a rap about the person on your left","Pretend you're hosting a cooking show for 30 seconds","Do your best cat impression — meow and all","Let someone style your hair however they want for the next round","Speak in questions only for the next 2 minutes","Act like you're interviewing for the worst job ever","Narrate everything you do for the next 60 seconds like a nature documentary","Describe your morning routine in slow motion","Compliment every person in the group in a different language (you can make them up)","Do your best superhero landing pose","Pretend to be a game show host and ask someone a trivia question","Mimic the person to your right's voice for the next 2 minutes","Do 3 impressions of 3 different animals back to back","Pretend your chair is a roller coaster for 30 seconds"];

// TRIVIA QUESTIONS
const TRIVIA_PACKS = {
  "🔬 Science": [
    {q:"What planet is known as the Red Planet?",a:"Mars",opts:["Mars","Venus","Jupiter","Saturn"]},
    {q:"What gas do plants absorb from the air?",a:"Carbon Dioxide",opts:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"]},
    {q:"How many bones are in the adult human body?",a:"206",opts:["196","206","216","226"]},
    {q:"What is the powerhouse of the cell?",a:"Mitochondria",opts:["Nucleus","Mitochondria","Ribosome","Golgi Body"]},
    {q:"What element has the symbol 'Au'?",a:"Gold",opts:["Silver","Gold","Aluminum","Argon"]},
    {q:"At what temperature does water freeze (°C)?",a:"0°C",opts:["-5°C","0°C","4°C","10°C"]},
    {q:"How many planets are in our solar system?",a:"8",opts:["7","8","9","10"]},
    {q:"What is the hardest natural substance on Earth?",a:"Diamond",opts:["Gold","Iron","Diamond","Quartz"]},
    {q:"Which organ pumps blood through the body?",a:"Heart",opts:["Liver","Kidney","Heart","Lungs"]},
    {q:"What is the speed of light (approx)?",a:"300,000 km/s",opts:["150,000 km/s","300,000 km/s","500,000 km/s","1,000,000 km/s"]},
    {q:"What is H2O commonly known as?",a:"Water",opts:["Salt","Water","Alcohol","Acid"]},
    {q:"How many chromosomes do humans have?",a:"46",opts:["23","36","46","56"]},
  ],
  "📜 History": [
    {q:"Who was the first person to walk on the moon?",a:"Neil Armstrong",opts:["Buzz Aldrin","Neil Armstrong","Yuri Gagarin","John Glenn"]},
    {q:"In what year did World War II end?",a:"1945",opts:["1943","1944","1945","1946"]},
    {q:"Who painted the Mona Lisa?",a:"Leonardo da Vinci",opts:["Michelangelo","Leonardo da Vinci","Raphael","Donatello"]},
    {q:"Which ancient wonder was located in Egypt?",a:"Great Pyramid of Giza",opts:["Colossus of Rhodes","Great Pyramid of Giza","Hanging Gardens","Lighthouse of Alexandria"]},
    {q:"Who discovered America in 1492?",a:"Christopher Columbus",opts:["Magellan","Christopher Columbus","Vasco da Gama","Amerigo Vespucci"]},
    {q:"What was the largest empire in history?",a:"British Empire",opts:["Roman Empire","British Empire","Mongol Empire","Ottoman Empire"]},
    {q:"Which country invented paper?",a:"China",opts:["Egypt","India","China","Japan"]},
    {q:"Who was the first female Nobel Prize winner?",a:"Marie Curie",opts:["Ada Lovelace","Marie Curie","Florence Nightingale","Amelia Earhart"]},
    {q:"The Great Wall of China was primarily built to keep out which group?",a:"Mongols",opts:["Romans","Persians","Mongols","Vikings"]},
    {q:"In which year did the Berlin Wall fall?",a:"1989",opts:["1985","1987","1989","1991"]},
  ],
  "🎬 Pop Culture": [
    {q:"Who plays Iron Man in the MCU?",a:"Robert Downey Jr.",opts:["Chris Evans","Robert Downey Jr.","Chris Hemsworth","Mark Ruffalo"]},
    {q:"Which show features the phrase 'Winter is Coming'?",a:"Game of Thrones",opts:["Vikings","Game of Thrones","The Witcher","House of the Dragon"]},
    {q:"What color is SpongeBob SquarePants?",a:"Yellow",opts:["Orange","Yellow","Green","Blue"]},
    {q:"Who sang 'Shape of You'?",a:"Ed Sheeran",opts:["Justin Bieber","Ed Sheeran","Bruno Mars","Harry Styles"]},
    {q:"Which movie features the character Simba?",a:"The Lion King",opts:["Jungle Book","The Lion King","Madagascar","Tarzan"]},
    {q:"What is the highest-grossing movie of all time (unadjusted)?",a:"Avatar",opts:["Avengers: Endgame","Avatar","Titanic","Star Wars"]},
    {q:"In Friends, what is Joey's famous catchphrase?",a:"How you doin'?",opts:["Oh my god!","How you doin'?","Could this BE any more?","We were on a break!"]},
    {q:"Which band performed at the Super Bowl LVII halftime show?",a:"Rihanna",opts:["Beyoncé","Rihanna","Lady Gaga","Shakira"]},
    {q:"What fictional school does Harry Potter attend?",a:"Hogwarts",opts:["Beauxbatons","Hogwarts","Durmstrang","Oxford"]},
    {q:"Which streaming platform produces 'Stranger Things'?",a:"Netflix",opts:["HBO","Netflix","Disney+","Amazon Prime"]},
  ],
  "🌿 Nature": [
    {q:"What is the tallest animal in the world?",a:"Giraffe",opts:["Elephant","Giraffe","Ostrich","Camel"]},
    {q:"What is the largest ocean on Earth?",a:"Pacific Ocean",opts:["Atlantic Ocean","Pacific Ocean","Indian Ocean","Arctic Ocean"]},
    {q:"How many legs does a spider have?",a:"8",opts:["6","8","10","12"]},
    {q:"What tree produces acorns?",a:"Oak",opts:["Maple","Oak","Pine","Birch"]},
    {q:"Which is the fastest land animal?",a:"Cheetah",opts:["Lion","Cheetah","Jaguar","Horse"]},
    {q:"What do caterpillars transform into?",a:"Butterflies or moths",opts:["Dragonflies","Butterflies or moths","Beetles","Bees"]},
    {q:"What is the longest river in the world?",a:"Nile",opts:["Amazon","Nile","Yangtze","Mississippi"]},
    {q:"What is the largest desert in the world?",a:"Antarctic Desert",opts:["Sahara","Gobi","Antarctic Desert","Arabian"]},
    {q:"Which mammal can fly?",a:"Bat",opts:["Flying squirrel","Bat","Flying fish","Sugar glider"]},
    {q:"What color is the blood of an octopus?",a:"Blue",opts:["Red","Green","Blue","Clear"]},
  ],
  "⚽ Sports": [
    {q:"How many players are on a soccer team?",a:"11",opts:["9","10","11","12"]},
    {q:"In which sport would you perform a 'slam dunk'?",a:"Basketball",opts:["Volleyball","Basketball","Baseball","Tennis"]},
    {q:"How many rings are on the Olympic flag?",a:"5",opts:["3","4","5","6"]},
    {q:"Which country has won the most FIFA World Cups?",a:"Brazil",opts:["Germany","Brazil","Italy","France"]},
    {q:"How long is an Olympic swimming pool (meters)?",a:"50m",opts:["25m","50m","75m","100m"]},
    {q:"In tennis, what is a score of 40-40 called?",a:"Deuce",opts:["Tie","Draw","Deuce","Love"]},
    {q:"How many players are on a volleyball team on the court?",a:"6",opts:["5","6","7","8"]},
    {q:"What sport does Serena Williams play?",a:"Tennis",opts:["Golf","Tennis","Badminton","Squash"]},
    {q:"How many holes are in a standard golf course?",a:"18",opts:["12","15","18","21"]},
    {q:"Which country invented the sport of judo?",a:"Japan",opts:["China","Japan","Korea","Brazil"]},
  ],
  "🧒 Kids": [
    {q:"What color do you get when you mix red and blue?",a:"Purple",opts:["Green","Orange","Purple","Brown"]},
    {q:"How many sides does a triangle have?",a:"3",opts:["2","3","4","5"]},
    {q:"What sound does a cow make?",a:"Moo",opts:["Baa","Moo","Oink","Cluck"]},
    {q:"What is 5 × 5?",a:"25",opts:["20","25","30","35"]},
    {q:"What do bees make?",a:"Honey",opts:["Milk","Honey","Wax","Silk"]},
    {q:"What shape is a pizza usually cut into?",a:"Triangle",opts:["Square","Triangle","Circle","Rectangle"]},
    {q:"How many letters are in the alphabet?",a:"26",opts:["24","25","26","27"]},
    {q:"What is the name of the fairy in Peter Pan?",a:"Tinker Bell",opts:["Fawn","Tinker Bell","Silvermist","Rosetta"]},
    {q:"What planet do we live on?",a:"Earth",opts:["Mars","Venus","Earth","Jupiter"]},
    {q:"What is frozen water called?",a:"Ice",opts:["Snow","Ice","Frost","Hail"]},
  ],
};

// CHARADES
const CHARADES_PACKS = {
  "🎬 Movies": ["Star Wars","The Lion King","Titanic","Jurassic Park","Home Alone","The Matrix","Finding Nemo","Avengers","Frozen","Black Panther","Harry Potter","Shrek","Pirates of the Caribbean","The Wizard of Oz","Toy Story","Ghostbusters","Batman","Spider-Man","Wonder Woman","Back to the Future"],
  "🏃 Actions": ["Swimming","Jumping rope","Eating spaghetti","Riding a horse","Brushing teeth","Playing guitar","Opening a jar","Climbing a ladder","Texting on a phone","Making pancakes","Walking a tightrope","Chasing a butterfly","Rowing a boat","Sneaking around","Hula hooping","Baking a cake","Ironing clothes","Knitting","Doing yoga","Building a sandcastle"],
  "🐾 Animals": ["Elephant walking","Cat washing face","Snake slithering","Monkey swinging","Penguin waddling","Kangaroo jumping","Dog fetching","Horse galloping","Crab walking sideways","Flamingo standing","Bear fishing","Chameleon changing color","Eagle soaring","Bee buzzing","Lobster swimming","Gorilla chest pounding","Meerkat standing guard","Peacock displaying feathers","Giraffe eating leaves","Frog jumping"],
  "🌟 Famous People": ["Albert Einstein","Michael Jackson","Oprah Winfrey","Charlie Chaplin","Marilyn Monroe","Muhammad Ali","Elvis Presley","The Queen of England","Santa Claus","Sherlock Holmes","Dracula","Frankenstein","The Mona Lisa","Julius Caesar","Napoleon Bonaparte","Cleopatra","Gandhi","Leonardo da Vinci","Shakespeare","Mozart"],
  "📦 Objects": ["Umbrella","Rocking chair","Blender","Telescope","Typewriter","Accordion","Boomerang","Hourglass","Compass","Thermometer","Periscope","Magnifying glass","Sewing machine","Watering can","Pogo stick","Windmill","Catapult","Kaleidoscope","Puppet","Metronome"],
};

// WOULD YOU RATHER
const WYR_PACKS = {
  "😜 Silly": [
    "Have spaghetti for hair OR ketchup for blood?",
    "Only be able to hop everywhere OR only walk backwards?",
    "Have a horn on your head OR a tail on your back?",
    "Sneeze glitter every time OR hiccup bubbles every time?",
    "Have feet for hands OR hands for feet?",
    "Only speak in rhymes OR only speak in questions?",
    "Have a laugh that sounds like a goat OR sneeze that sounds like a foghorn?",
    "Be 1 inch tall OR 50 feet tall?",
    "Have eyes that zoom like binoculars OR ears that spin like satellite dishes?",
    "Eat only hot dogs forever OR only cotton candy forever?",
    "Have a dog with a cat's personality OR a cat with a dog's personality?",
    "Only be able to eat soup with a fork OR eat rice with a straw?",
    "Smell like a skunk but not know it OR always smell a phantom skunk no one else can?",
    "Have to wear a snorkel at all times OR roller blades at all times?",
    "Never age but look exactly like you do now OR age normally but always feel young?",
    "Live in a bouncy castle forever OR live on a trampoline forever?",
    "Have sandpaper as your skin OR water balloons as your muscles?",
    "Only be able to communicate via email in real life OR only via interpretive dance?",
    "Have a pet dinosaur OR a pet dragon?",
    "Turn into a dolphin at random OR turn into a penguin at random?",
  ],
  "🤔 Hypothetical": [
    "Be able to fly OR be able to breathe underwater?",
    "Know every language in the world OR be an expert in every instrument?",
    "Live 200 years in the past OR 200 years in the future?",
    "Have the ability to read minds OR be invisible whenever you want?",
    "Never need to sleep OR never need to eat?",
    "Have a personal chef OR a personal driver?",
    "Be famous for something embarrassing OR anonymous but brilliant?",
    "Explore the deep ocean OR outer space?",
    "Have unlimited money but no friends OR have amazing friends but be broke?",
    "Know how you die but not when OR know when you die but not how?",
    "Live in a world without internet OR without cars?",
    "Be the best player on a losing team OR the worst player on a championship team?",
    "Have a photographic memory OR the ability to learn any skill in one day?",
    "Be able to teleport OR time travel?",
    "Solve world hunger OR end all wars?",
    "Have one trusted superpower OR a new random superpower every day?",
    "Experience your best day ever on repeat OR live through many average days?",
    "Be a professional athlete OR world-famous musician?",
    "Only be able to whisper OR only be able to shout?",
    "Switch bodies with your best friend for a week OR your worst enemy for a day?",
  ],
  "🌍 Real Life": [
    "Work from home forever OR always work in an office?",
    "Always be too hot OR always be too cold?",
    "Have a 3-day weekend every week OR get an extra month of vacation?",
    "Cook every meal at home OR eat every meal at a restaurant?",
    "Never use social media again OR never watch TV again?",
    "Own a beach house OR a mountain cabin?",
    "Travel alone OR always with a group?",
    "Be an only child OR have 10 siblings?",
    "Live in the city OR the countryside?",
    "Always be overdressed OR always be underdressed?",
    "Have a job you love but low pay OR a job you hate but great pay?",
    "Read the book first OR watch the movie first?",
    "Take a long road trip OR a short flight?",
    "Have a messy room but organized mind OR a tidy room but chaotic thoughts?",
    "Be an early bird OR a night owl?",
    "Have a superpower no one knows about OR be famous with no powers?",
    "Live in summer forever OR winter forever?",
    "Only eat spicy food forever OR only eat bland food forever?",
    "Exercise daily for 30 min OR diet strictly forever?",
    "Have a dog OR a cat (you must choose!)?",
  ],
};

// HOT TAKES (bonus game)
const HOT_TAKES = ["Pineapple on pizza is actually good","Breakfast foods are better for dinner","The gym is overrated","Summer is the worst season","Coffee is disgusting","Cats are better pets than dogs","Superheroes are boring","Vegetables taste better raw","The sequel is always better than the original","Texting is better than calling","Mornings are amazing","Reality TV is high art","Social media has ruined fun","Going to the cinema is overrated","Hiking is basically just walking","Dessert should come before the main meal","Print books are better than e-books","Board games are more fun than video games","Naps are a waste of time","Emojis have made us worse communicators","Driving is more fun than flying","Snow days are better as an adult than as a child","Hot chocolate beats coffee every time","The office is a necessary evil","Silence is better than background music"];

// EMOJI RIDDLES (bonus game)
const EMOJI_RIDDLES = [
  {clue:"🦁 + 👑",answer:"Lion King"},
  {clue:"🕷️ + 👨",answer:"Spider-Man"},
  {clue:"❄️ + ❤️",answer:"Frozen"},
  {clue:"🦇 + 🧔",answer:"Batman"},
  {clue:"🧊 + 🏰",answer:"Frozen"},
  {clue:"🌊 + 🐟 + 🔍",answer:"Finding Nemo"},
  {clue:"⚡ + 🧙",answer:"Harry Potter"},
  {clue:"🦸 + 🕸️",answer:"Spider-Man"},
  {clue:"🍄 + 🎮 + 👨‍🔧",answer:"Super Mario"},
  {clue:"🐉 + 🏔️ + 💍",answer:"Lord of the Rings"},
  {clue:"👸 + 💤 + ❤️",answer:"Sleeping Beauty"},
  {clue:"🐻 + 🍯 + 🌳",answer:"Winnie the Pooh"},
  {clue:"🦁 + 🌍 + 🎵",answer:"The Lion King"},
  {clue:"🚀 + 👨‍🚀 + 🪐",answer:"Interstellar"},
  {clue:"🦊 + 🌲 + 🦌",answer:"Bambi"},
  {clue:"⬆️ + 🎈 + 🏠",answer:"UP"},
  {clue:"🤖 + ❤️ + 🗑️",answer:"Wall-E"},
  {clue:"🔫 + 💼 + 🕵️",answer:"James Bond"},
  {clue:"🌙 + 🐠 + 🐠",answer:"Finding Nemo"},
  {clue:"🎪 + 🤹 + 🎡",answer:"Dumbo"},
];

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const pickN = (arr, n) => shuffle(arr).slice(0, n);

// ============================================================
// GAME DEFINITIONS
// ============================================================
const GAMES = [
  { id:"impostor", name:"Impostor", emoji:"🕵️", color:"#FF6B6B", gradient:"linear-gradient(135deg,#FF6B6B,#ee0979)", desc:"Find the odd one out before they fool everyone!" },
  { id:"whoami", name:"Who Am I?", emoji:"🎭", color:"#FFD93D", gradient:"linear-gradient(135deg,#FFD93D,#FF6B6B)", desc:"Hold the phone to your forehead and guess your identity!" },
  { id:"nhie", name:"Never Have I Ever", emoji:"🤚", color:"#6BCB77", gradient:"linear-gradient(135deg,#6BCB77,#4D9DE0)", desc:"Lower a finger if you've done it. Last one standing wins!" },
  { id:"tod", name:"Truth or Dare", emoji:"🎲", color:"#A78BFA", gradient:"linear-gradient(135deg,#A78BFA,#EC4899)", desc:"Pick your fate — truth or dare. No backing out!" },
  { id:"trivia", name:"Trivia Showdown", emoji:"🧠", color:"#4D96FF", gradient:"linear-gradient(135deg,#4D96FF,#7C3AED)", desc:"Quick-fire trivia questions across 6 categories!" },
  { id:"charades", name:"Charades", emoji:"🎬", color:"#FF9A3C", gradient:"linear-gradient(135deg,#FF9A3C,#FF6B6B)", desc:"Act it out! No talking. 60 seconds on the clock!" },
  { id:"wyr", name:"Would You Rather?", emoji:"🤔", color:"#34D399", gradient:"linear-gradient(135deg,#34D399,#059669)", desc:"Epic dilemmas. Everyone votes. Debates happen!" },
  { id:"hottakes", name:"Hot Takes", emoji:"🌶️", color:"#F97316", gradient:"linear-gradient(135deg,#F97316,#DC2626)", desc:"Defend your spicy opinion or fold under pressure!" },
  { id:"emoji", name:"Emoji Riddles", emoji:"🎯", color:"#EC4899", gradient:"linear-gradient(135deg,#EC4899,#8B5CF6)", desc:"Decode the emoji clues to guess movies & shows!" },
];

// ============================================================
// CSS STYLES
// ============================================================
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
  :root{
    --bg:#0F0E17;--surface:#1a1829;--surface2:#252338;--text:#fffffe;--text2:#a8a4c0;
    --radius:20px;--shadow:0 8px 32px rgba(0,0,0,0.4);
  }
  body{font-family:'Nunito',sans-serif;background:var(--bg);color:var(--text);min-height:100vh;overflow-x:hidden}
  .app{max-width:480px;margin:0 auto;min-height:100vh;position:relative;padding-bottom:20px}
  h1,h2,.game-title{font-family:'Fredoka One',cursive}
  
  /* HOME */
  .home-header{padding:24px 20px 12px;text-align:center}
  .logo{font-size:2.4rem;background:linear-gradient(135deg,#FFD93D,#FF6B6B,#A78BFA);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .logo-sub{color:var(--text2);font-size:.9rem;margin-top:4px}
  .section-title{padding:0 20px;font-size:1rem;color:var(--text2);font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px}
  .game-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 16px}
  .game-card{border-radius:var(--radius);padding:16px;cursor:pointer;transition:transform .15s,box-shadow .15s;position:relative;overflow:hidden;min-height:110px;display:flex;flex-direction:column;justify-content:flex-end}
  .game-card:active{transform:scale(.97)}
  .game-card::before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.25)}
  .game-card-emoji{font-size:2.2rem;position:absolute;top:12px;right:12px;z-index:1}
  .game-card-name{font-family:'Fredoka One',cursive;font-size:1.1rem;color:#fff;z-index:1;position:relative;line-height:1.2}
  .game-card-desc{font-size:.72rem;color:rgba(255,255,255,.75);z-index:1;position:relative;margin-top:3px;line-height:1.3}
  
  /* PLAYERS */
  .players-screen{padding:20px}
  .back-btn{display:flex;align-items:center;gap:8px;color:var(--text2);font-weight:700;cursor:pointer;padding:8px 0;font-size:1rem;background:none;border:none;font-family:'Nunito',sans-serif}
  .screen-title{font-family:'Fredoka One',cursive;font-size:1.8rem;margin:16px 0 4px}
  .screen-sub{color:var(--text2);font-size:.9rem;margin-bottom:20px}
  .player-row{display:flex;align-items:center;gap:10px;padding:10px;background:var(--surface);border-radius:14px;margin-bottom:10px}
  .player-avatar{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;cursor:pointer;flex-shrink:0;border:2px solid transparent;transition:transform .15s}
  .player-avatar:active{transform:scale(.9)}
  .player-input{flex:1;background:var(--surface2);border:none;color:var(--text);padding:10px 14px;border-radius:10px;font-size:1rem;font-family:'Nunito',sans-serif;font-weight:700;outline:none}
  .player-input:focus{outline:2px solid rgba(255,255,255,.2)}
  .remove-btn{color:var(--text2);font-size:1.3rem;cursor:pointer;background:none;border:none;padding:4px 8px;border-radius:8px;transition:color .15s}
  .remove-btn:active{color:#FF6B6B}
  .add-player-btn{width:100%;padding:14px;border:2px dashed var(--surface2);background:transparent;color:var(--text2);border-radius:14px;font-size:1rem;font-family:'Nunito',sans-serif;font-weight:700;cursor:pointer;transition:all .15s}
  .add-player-btn:active{background:var(--surface);color:var(--text)}
  .start-btn{width:100%;padding:18px;border:none;border-radius:var(--radius);font-family:'Fredoka One',cursive;font-size:1.5rem;color:#fff;cursor:pointer;margin-top:20px;transition:transform .15s,box-shadow .15s;box-shadow:0 4px 20px rgba(0,0,0,.3)}
  .start-btn:active{transform:scale(.97)}
  
  /* GAME SCREEN */
  .game-screen{padding:16px;min-height:100vh;display:flex;flex-direction:column}
  .game-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
  .game-title-bar{font-family:'Fredoka One',cursive;font-size:1.4rem}
  .score-pill{background:var(--surface);padding:6px 14px;border-radius:100px;font-size:.85rem;font-weight:700;color:var(--text2)}
  .card-area{flex:1;display:flex;align-items:center;justify-content:center;padding:10px 0}
  .big-card{background:var(--surface);border-radius:24px;padding:28px 24px;width:100%;text-align:center;box-shadow:var(--shadow);position:relative;overflow:hidden}
  .big-card::after{content:'';position:absolute;top:-40px;right:-40px;width:140px;height:140px;border-radius:50%;background:rgba(255,255,255,.04)}
  .card-label{font-size:.8rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--text2);margin-bottom:12px}
  .card-main{font-family:'Fredoka One',cursive;font-size:2.4rem;line-height:1.15;margin-bottom:8px}
  .card-sub{color:var(--text2);font-size:.9rem}
  .btn-row{display:flex;gap:10px;padding:10px 0}
  .btn{flex:1;padding:16px;border:none;border-radius:16px;font-family:'Fredoka One',cursive;font-size:1.15rem;color:#fff;cursor:pointer;transition:transform .15s;box-shadow:0 4px 14px rgba(0,0,0,.3)}
  .btn:active{transform:scale(.96)}
  .btn-secondary{background:var(--surface2);color:var(--text2)}
  .btn-outline{background:transparent;border:2px solid var(--surface2);color:var(--text2)}
  
  /* CATEGORY PICKER */
  .category-screen{padding:20px}
  .cat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
  .cat-card{background:var(--surface);border-radius:14px;padding:16px 14px;cursor:pointer;transition:transform .15s,box-shadow .15s;border:2px solid transparent;text-align:center}
  .cat-card:active{transform:scale(.96)}
  .cat-card.selected{border-color:rgba(255,255,255,.4)}
  .cat-emoji{font-size:1.8rem;margin-bottom:6px}
  .cat-name{font-weight:800;font-size:.9rem}
  
  /* TIMER */
  .timer-ring{position:relative;width:80px;height:80px;margin:0 auto 16px}
  .timer-svg{transform:rotate(-90deg)}
  .timer-circle-bg{fill:none;stroke:var(--surface2);stroke-width:6}
  .timer-circle{fill:none;stroke-width:6;stroke-linecap:round;transition:stroke-dashoffset .9s linear}
  .timer-text{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-family:'Fredoka One',cursive;font-size:1.6rem}
  
  /* IMPOSTOR */
  .player-reveal-card{background:var(--surface);border-radius:20px;padding:24px;text-align:center;cursor:pointer}
  .reveal-prompt{color:var(--text2);font-size:.9rem;margin-bottom:4px}
  .reveal-name{font-family:'Fredoka One',cursive;font-size:2rem;margin-bottom:16px}
  .reveal-word{font-family:'Fredoka One',cursive;font-size:2.8rem;padding:20px;background:var(--surface2);border-radius:16px;min-height:80px;display:flex;align-items:center;justify-content:center}
  .tap-hint{color:var(--text2);font-size:.8rem;margin-top:12px}
  
  /* VOTE SCREEN */
  .vote-player{display:flex;align-items:center;gap:12px;padding:14px;background:var(--surface);border-radius:14px;margin-bottom:10px;cursor:pointer;transition:all .15s;border:2px solid transparent}
  .vote-player.voted{border-color:rgba(255,255,255,.3);background:var(--surface2)}
  .vote-avatar{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.6rem;flex-shrink:0}
  .vote-name{font-weight:800;font-size:1.1rem}
  .vote-count{margin-left:auto;font-family:'Fredoka One',cursive;font-size:1.4rem;min-width:32px;text-align:right}
  
  /* FOREHEAD GAME */
  .forehead-card{background:var(--surface);border-radius:24px;padding:32px 24px;text-align:center;position:relative}
  .forehead-identity{font-family:'Fredoka One',cursive;font-size:3rem;line-height:1.1;padding:24px;background:var(--surface2);border-radius:16px;min-height:120px;display:flex;align-items:center;justify-content:center}
  
  /* TRIVIA */
  .trivia-options{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
  .trivia-opt{padding:16px;background:var(--surface2);border-radius:14px;cursor:pointer;transition:all .15s;border:2px solid transparent;font-weight:700;font-size:.95rem;text-align:center;border:none;color:var(--text);font-family:'Nunito',sans-serif}
  .trivia-opt:active{transform:scale(.97)}
  .trivia-opt.correct{background:#6BCB77;border-color:#4ade80;color:#fff}
  .trivia-opt.wrong{background:#FF6B6B;border-color:#f87171;color:#fff}
  
  /* NHIE */
  .finger-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0}
  .finger{font-size:2.2rem;cursor:pointer;transition:transform .15s;filter:none}
  .finger.down{filter:grayscale(1);transform:scale(.8);opacity:.4}
  .nhie-players{display:flex;flex-direction:column;gap:8px;margin-top:12px}
  .nhie-player{display:flex;align-items:center;justify-content:space-between;background:var(--surface);padding:12px 16px;border-radius:14px}
  .nhie-left{display:flex;align-items:center;gap:10px}
  .nhie-fingers{display:flex;gap:3px}
  .nhie-finger{font-size:1.2rem;cursor:pointer;transition:all .15s}
  .nhie-finger.down{filter:grayscale(1);opacity:.35;transform:scale(.85)}
  
  /* SCOREBOARD */
  .score-row{display:flex;align-items:center;gap:12px;padding:12px 16px;background:var(--surface);border-radius:14px;margin-bottom:8px}
  .score-rank{font-family:'Fredoka One',cursive;font-size:1.4rem;min-width:36px;text-align:center;color:var(--text2)}
  .score-rank.first{color:#FFD93D}
  .score-points{margin-left:auto;font-family:'Fredoka One',cursive;font-size:1.6rem}
  
  /* ANIMATIONS */
  @keyframes pop{0%{transform:scale(0.8);opacity:0}70%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  @keyframes confetti-fall{0%{transform:translateY(-20px) rotate(0deg);opacity:1}100%{transform:translateY(110vh) rotate(720deg);opacity:0}}
  @keyframes slide-up{0%{transform:translateY(30px);opacity:0}100%{transform:translateY(0);opacity:1}}
  .pop{animation:pop .3s ease}
  .slide-up{animation:slide-up .35s ease}
  .confetti-piece{position:fixed;width:10px;height:10px;border-radius:2px;animation:confetti-fall 2s ease forwards;pointer-events:none;z-index:999}
  
  /* MISC */
  .hot-take-card{background:var(--surface);border-radius:24px;padding:28px;text-align:center;min-height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center}
  .hot-take-text{font-family:'Fredoka One',cursive;font-size:1.8rem;line-height:1.2;margin-bottom:8px}
  .vote-bar{display:flex;gap:10px;margin-top:16px}
  .vote-btn{flex:1;padding:16px;border-radius:14px;font-family:'Fredoka One',cursive;font-size:1.15rem;border:none;cursor:pointer;transition:transform .15s}
  .vote-btn:active{transform:scale(.96)}
  .emoji-clue{font-size:3rem;letter-spacing:8px;margin:16px 0}
  .emoji-input{width:100%;padding:14px;background:var(--surface2);border:2px solid transparent;border-radius:14px;color:var(--text);font-size:1.1rem;font-family:'Nunito',sans-serif;font-weight:700;outline:none;margin-top:8px;text-align:center}
  .emoji-input:focus{border-color:rgba(255,255,255,.2)}
  .scroll-area{overflow-y:auto;-webkit-overflow-scrolling:touch}
`;

// ============================================================
// CONFETTI
// ============================================================
function Confetti({ active }) {
  useEffect(() => {
    if (!active) return;
    const colors = ["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#FF6FC8","#A78BFA"];
    const pieces = Array.from({length:40}, (_,i) => {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.cssText = `left:${Math.random()*100}vw;background:${pick(colors)};animation-delay:${Math.random()*0.8}s;animation-duration:${1.5+Math.random()}s;border-radius:${Math.random()>0.5?"50%":"2px"}`;
      document.body.appendChild(el);
      return el;
    });
    const t = setTimeout(() => pieces.forEach(el => el.remove()), 3000);
    return () => { clearTimeout(t); pieces.forEach(el => el.remove()); };
  }, [active]);
  return null;
}

// ============================================================
// TIMER COMPONENT
// ============================================================
function Timer({ seconds, onDone, color="#4D96FF" }) {
  const [left, setLeft] = useState(seconds);
  const total = useRef(seconds);
  useEffect(() => {
    setLeft(seconds);
    total.current = seconds;
    const iv = setInterval(() => {
      setLeft(p => {
        if (p <= 1) { clearInterval(iv); onDone && onDone(); return 0; }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [seconds]);
  const r = 32, circ = 2*Math.PI*r;
  const pct = left / total.current;
  const dashoff = circ * (1 - pct);
  const col = left <= 10 ? "#FF6B6B" : color;
  return (
    <div className="timer-ring">
      <svg className="timer-svg" width="80" height="80" viewBox="0 0 80 80">
        <circle className="timer-circle-bg" cx="40" cy="40" r={r}/>
        <circle className="timer-circle" cx="40" cy="40" r={r} stroke={col} strokeDasharray={circ} strokeDashoffset={dashoff}/>
      </svg>
      <div className="timer-text" style={{color: col}}>{left}</div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedGame, setSelectedGame] = useState(null);
  const [players, setPlayers] = useState([
    {id:1,name:"Player 1",avatar:"🦁",color:COLORS[0],score:0},
    {id:2,name:"Player 2",avatar:"🐼",color:COLORS[1],score:0},
  ]);
  const [category, setCategory] = useState(null);
  const [gameState, setGameState] = useState({});
  const [showScoreboard, setShowScoreboard] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const navigate = (s) => setScreen(s);

  const triggerConfetti = () => { setConfetti(true); setTimeout(()=>setConfetti(false), 100); };
  const addScore = (playerId, pts=1) => {
    setPlayers(ps => ps.map(p => p.id===playerId ? {...p, score:p.score+pts} : p));
    triggerConfetti();
  };

  const startGame = (game) => {
    setSelectedGame(game);
    const packs = game.id==="impostor" ? IMPOSTOR_PACKS : game.id==="whoami" ? WHO_AM_I_PACKS :
      game.id==="nhie" ? NHIE_PACKS : game.id==="trivia" ? TRIVIA_PACKS :
      game.id==="charades" ? CHARADES_PACKS : game.id==="wyr" ? WYR_PACKS : null;
    if (packs) {
      navigate("category");
    } else {
      setCategory(null);
      navigate("gameplay");
    }
  };

  const beginGameplay = (cat) => {
    setCategory(cat);
    setGameState({});
    navigate("gameplay");
  };

  if (screen === "home") return <HomeScreen players={players} games={GAMES} onSelectGame={startGame} onPlayers={()=>navigate("players")} onScores={()=>setShowScoreboard(true)} showScoreboard={showScoreboard} setShowScoreboard={setShowScoreboard} />;
  if (screen === "players") return <PlayersScreen players={players} setPlayers={setPlayers} onBack={()=>navigate("home")} />;
  if (screen === "category" && selectedGame) return <CategoryScreen game={selectedGame} onBack={()=>navigate("home")} onSelect={beginGameplay} />;
  if (screen === "gameplay" && selectedGame) return (
    <GameplayScreen game={selectedGame} players={players} category={category}
      addScore={addScore} onBack={()=>navigate("home")}
      confetti={confetti} triggerConfetti={triggerConfetti} />
  );
  return <HomeScreen players={players} games={GAMES} onSelectGame={startGame} onPlayers={()=>navigate("players")} onScores={()=>setShowScoreboard(true)} showScoreboard={showScoreboard} setShowScoreboard={setShowScoreboard} />;
}

// ============================================================
// HOME SCREEN
// ============================================================
function HomeScreen({ players, games, onSelectGame, onPlayers, onScores, showScoreboard, setShowScoreboard }) {
  const sorted = [...players].sort((a,b)=>b.score-a.score);
  return (
    <div className="app scroll-area">
      <style>{styles}</style>
      <Confetti active={false} />
      <div className="home-header">
        <div className="logo">🎉 Game Night!</div>
        <div className="logo-sub">The ultimate family party experience</div>
        <div style={{display:"flex",gap:10,justifyContent:"center",marginTop:16}}>
          <button className="btn btn-secondary" style={{flex:"none",padding:"10px 18px",fontSize:".9rem"}} onClick={onPlayers}>
            👥 {players.length} Players
          </button>
          <button className="btn btn-secondary" style={{flex:"none",padding:"10px 18px",fontSize:".9rem"}} onClick={onScores}>
            🏆 Scores
          </button>
        </div>
      </div>
      <div className="section-title" style={{marginTop:8}}>Choose a Game</div>
      <div className="game-grid">
        {games.map(g => (
          <div key={g.id} className="game-card" style={{background:g.gradient}} onClick={()=>onSelectGame(g)}>
            <div className="game-card-emoji">{g.emoji}</div>
            <div className="game-card-name">{g.name}</div>
            <div className="game-card-desc">{g.desc}</div>
          </div>
        ))}
      </div>
      {showScoreboard && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.7)",zIndex:100,display:"flex",alignItems:"flex-end"}} onClick={()=>setShowScoreboard(false)}>
          <div style={{background:"var(--surface)",borderRadius:"24px 24px 0 0",padding:24,width:"100%",maxWidth:480,margin:"0 auto"}} onClick={e=>e.stopPropagation()}>
            <div style={{fontFamily:"'Fredoka One',cursive",fontSize:"1.6rem",marginBottom:16,textAlign:"center"}}>🏆 Scoreboard</div>
            {sorted.map((p,i) => (
              <div key={p.id} className="score-row">
                <div className={`score-rank ${i===0?"first":""}`}>{i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1}</div>
                <div style={{width:40,height:40,borderRadius:"50%",background:p.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem"}}>{p.avatar}</div>
                <div style={{fontWeight:800}}>{p.name}</div>
                <div className="score-points">{p.score} pts</div>
              </div>
            ))}
            <button className="btn" style={{background:"var(--surface2)",marginTop:12,width:"100%",color:"var(--text)"}} onClick={()=>setShowScoreboard(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// PLAYERS SCREEN
// ============================================================
function PlayersScreen({ players, setPlayers, onBack }) {
  const addPlayer = () => {
    if (players.length >= 10) return;
    const id = Date.now();
    const idx = players.length % AVATARS.length;
    setPlayers(ps => [...ps, {id,name:`Player ${ps.length+1}`,avatar:AVATARS[idx],color:COLORS[idx%COLORS.length],score:0}]);
  };
  const remove = (id) => { if (players.length <= 2) return; setPlayers(ps => ps.filter(p=>p.id!==id)); };
  const update = (id, field, val) => setPlayers(ps => ps.map(p => p.id===id ? {...p,[field]:val} : p));
  const cycleAvatar = (p) => {
    const idx = (AVATARS.indexOf(p.avatar)+1)%AVATARS.length;
    update(p.id, "avatar", AVATARS[idx]);
    update(p.id, "color", COLORS[idx%COLORS.length]);
  };
  return (
    <div className="app scroll-area">
      <style>{styles}</style>
      <div className="players-screen">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="screen-title">Players 👥</div>
        <div className="screen-sub">Tap the avatar to change it. 2–10 players.</div>
        {players.map(p => (
          <div key={p.id} className="player-row">
            <div className="player-avatar" style={{background:p.color}} onClick={()=>cycleAvatar(p)}>{p.avatar}</div>
            <input className="player-input" value={p.name} onChange={e=>update(p.id,"name",e.target.value)} maxLength={20}/>
            <button className="remove-btn" onClick={()=>remove(p.id)}>✕</button>
          </div>
        ))}
        {players.length < 10 && <button className="add-player-btn" onClick={addPlayer}>+ Add Player</button>}
        <button className="start-btn" style={{background:"linear-gradient(135deg,#FF6B6B,#A78BFA)"}} onClick={onBack}>Save Players ✓</button>
      </div>
    </div>
  );
}

// ============================================================
// CATEGORY SCREEN
// ============================================================
function CategoryScreen({ game, onBack, onSelect }) {
  const packs = game.id==="impostor" ? IMPOSTOR_PACKS : game.id==="whoami" ? WHO_AM_I_PACKS :
    game.id==="nhie" ? NHIE_PACKS : game.id==="trivia" ? TRIVIA_PACKS :
    game.id==="charades" ? CHARADES_PACKS : WYR_PACKS;
  const [sel, setSel] = useState(null);
  return (
    <div className="app scroll-area">
      <style>{styles}</style>
      <div className="category-screen">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="screen-title">Pick a Category</div>
        <div className="screen-sub">Choose a theme for {game.name}</div>
        <div style={{marginBottom:12}}>
          <div className={`cat-card ${!sel?"selected":""}`} onClick={()=>setSel(null)} style={{borderColor:!sel?game.color:"transparent",textAlign:"center",marginBottom:10}}>
            <div className="cat-emoji">🎲</div>
            <div className="cat-name">Random Mix</div>
          </div>
        </div>
        <div className="cat-grid">
          {Object.keys(packs).map(k => (
            <div key={k} className={`cat-card ${sel===k?"selected":""}`} onClick={()=>setSel(k)}
              style={{borderColor:sel===k?game.color:"transparent"}}>
              <div className="cat-emoji">{k.split(" ")[0]}</div>
              <div className="cat-name">{k.split(" ").slice(1).join(" ")}</div>
            </div>
          ))}
        </div>
        <button className="start-btn" style={{background:game.gradient}} onClick={()=>onSelect(sel)}>
          {game.emoji} Let's Play!
        </button>
      </div>
    </div>
  );
}

// ============================================================
// GAMEPLAY SCREEN ROUTER
// ============================================================
function GameplayScreen({ game, players, category, addScore, onBack, confetti, triggerConfetti }) {
  return (
    <div className="app">
      <style>{styles}</style>
      <Confetti active={confetti} />
      {game.id==="impostor" && <ImpostorGame game={game} players={players} category={category} addScore={addScore} onBack={onBack} />}
      {game.id==="whoami" && <WhoAmIGame game={game} players={players} category={category} addScore={addScore} onBack={onBack} />}
      {game.id==="nhie" && <NHIEGame game={game} players={players} category={category} onBack={onBack} />}
      {game.id==="tod" && <TruthOrDareGame game={game} players={players} addScore={addScore} onBack={onBack} triggerConfetti={triggerConfetti} />}
      {game.id==="trivia" && <TriviaGame game={game} players={players} category={category} addScore={addScore} onBack={onBack} triggerConfetti={triggerConfetti} />}
      {game.id==="charades" && <CharadesGame game={game} players={players} category={category} addScore={addScore} onBack={onBack} triggerConfetti={triggerConfetti} />}
      {game.id==="wyr" && <WYRGame game={game} players={players} category={category} onBack={onBack} />}
      {game.id==="hottakes" && <HotTakesGame game={game} players={players} onBack={onBack} addScore={addScore} />}
      {game.id==="emoji" && <EmojiGame game={game} players={players} addScore={addScore} onBack={onBack} triggerConfetti={triggerConfetti} />}
    </div>
  );
}

// ============================================================
// IMPOSTOR GAME
// ============================================================
function ImpostorGame({ game, players, category, addScore, onBack }) {
  const [phase, setPhase] = useState("reveal"); // reveal | vote | result
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [shown, setShown] = useState(false);
  const [votes, setVotes] = useState({});
  const [round, setRound] = useState(null);

  useEffect(() => {
    // Setup round
    const packs = IMPOSTOR_PACKS;
    const pack = category ? packs[category] : pick(Object.values(packs));
    const words = shuffle(pack);
    const impostorIdx = Math.floor(Math.random() * players.length);
    const realWord = words[0];
    const fakeWord = words[1];
    setRound({ impostorIdx, realWord, fakeWord, impostorId: players[impostorIdx].id });
    setCurrentPlayerIdx(0); setShown(false); setVotes({});
  }, []);

  if (!round) return null;

  const allRevealed = currentPlayerIdx >= players.length;
  const currentPlayer = players[currentPlayerIdx];

  const handleVote = (targetId) => {
    setVotes(v => { const nv={...v}; nv[targetId]=(nv[targetId]||0)+1; return nv; });
  };

  const voteCount = Object.values(votes).reduce((a,b)=>a+b,0);
  const allVoted = voteCount >= players.length;
  const mostVoted = allVoted ? Object.entries(votes).sort((a,b)=>b[1]-a[1])[0]?.[0] : null;
  const caughtImpostor = mostVoted === String(round.impostorId);

  if (phase === "vote") return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🕵️ Vote!</div>
        <div/>
      </div>
      <div style={{marginBottom:16}}>
        <div className="big-card" style={{marginBottom:12}}>
          <div className="card-label">The Category Word Was</div>
          <div className="card-main">{round.realWord}</div>
          <div className="card-sub">The Impostor got: {round.fakeWord}</div>
        </div>
      </div>
      <div className="card-label" style={{padding:"0 4px",marginBottom:8}}>Who is the Impostor?</div>
      {players.map(p => (
        <div key={p.id} className={`vote-player ${votes[p.id]?"voted":""}`} onClick={()=>!allVoted&&handleVote(p.id)}>
          <div className="vote-avatar" style={{background:p.color}}>{p.avatar}</div>
          <div className="vote-name">{p.name}</div>
          <div className="vote-count">{votes[p.id]||""}</div>
        </div>
      ))}
      {allVoted && (
        <div>
          <div className="big-card" style={{marginTop:16,background:caughtImpostor?"#1a3d1a":"#3d1a1a"}}>
            <div className="card-main" style={{fontSize:"2rem"}}>
              {caughtImpostor ? "✅ Impostor Caught!" : "😈 Impostor Escaped!"}
            </div>
            <div className="card-sub" style={{marginTop:8}}>
              {players.find(p=>p.id===round.impostorId)?.name} was the impostor!
            </div>
          </div>
          <button className="btn" style={{background:game.gradient,marginTop:12,width:"100%"}} onClick={onBack}>Back to Menu</button>
        </div>
      )}
    </div>
  );

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🕵️ Impostor</div>
        <div className="score-pill">{currentPlayerIdx+1}/{players.length}</div>
      </div>
      {!allRevealed ? (
        <div className="card-area">
          <div style={{width:"100%"}}>
            <div className="player-reveal-card slide-up" key={currentPlayerIdx}>
              <div className="reveal-prompt">Pass to</div>
              <div className="reveal-name">
                <span style={{display:"inline-block",width:40,height:40,borderRadius:"50%",background:currentPlayer.color,fontSize:"1.3rem",textAlign:"center",lineHeight:"40px",marginRight:8}}>{currentPlayer.avatar}</span>
                {currentPlayer.name}
              </div>
              {!shown ? (
                <button className="btn" style={{background:game.gradient,width:"100%",marginTop:8}} onClick={()=>setShown(true)}>
                  👁️ Reveal My Word
                </button>
              ) : (
                <>
                  <div className="reveal-word" key="word">
                    {currentPlayer.id === round.impostorId ? round.fakeWord : round.realWord}
                  </div>
                  {currentPlayer.id === round.impostorId && (
                    <div style={{color:"#FF6B6B",fontWeight:800,marginTop:8,fontSize:".9rem"}}>🕵️ You are the Impostor — don't get caught!</div>
                  )}
                  <div className="tap-hint">Memorize your word, then pass the phone</div>
                  <button className="btn btn-secondary" style={{width:"100%",marginTop:12}} onClick={()=>{setShown(false);setCurrentPlayerIdx(i=>i+1)}}>
                    Done, Next Player →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="card-area">
          <div style={{width:"100%",textAlign:"center"}}>
            <div className="big-card slide-up">
              <div style={{fontSize:"3rem",marginBottom:12}}>🗣️</div>
              <div className="card-main" style={{fontSize:"1.8rem"}}>Discussion Time!</div>
              <div className="card-sub" style={{marginTop:8}}>Talk about your word. Try to figure out who the Impostor is without giving away too much!</div>
            </div>
            <button className="btn" style={{background:game.gradient,marginTop:16,width:"100%"}} onClick={()=>setPhase("vote")}>
              Vote for the Impostor →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// WHO AM I GAME
// ============================================================
function WhoAmIGame({ game, players, category, addScore, onBack }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [cards, setCards] = useState([]);
  const [shown, setShown] = useState(false);
  const [guessed, setGuessed] = useState(false);
  const [timer, setTimer] = useState(false);

  useEffect(() => {
    const packs = WHO_AM_I_PACKS;
    const pool = category ? packs[category] : Object.values(packs).flat();
    setCards(shuffle(pool));
  }, []);

  const currentPlayer = players[currentIdx % players.length];
  const currentCard = cards[currentIdx];

  const next = (won) => {
    if (won) addScore(currentPlayer.id, 1);
    setCurrentIdx(i => i+1);
    setShown(false); setGuessed(false); setTimer(false);
  };

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🎭 Who Am I?</div>
        <div className="score-pill">Round {currentIdx+1}</div>
      </div>
      {currentCard && (
        <div className="card-area">
          <div style={{width:"100%"}}>
            <div className="big-card slide-up" key={currentIdx}>
              <div style={{display:"flex",alignItems:"center",gap:12,justifyContent:"center",marginBottom:16}}>
                <div style={{width:48,height:48,borderRadius:"50%",background:currentPlayer.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.6rem"}}>{currentPlayer.avatar}</div>
                <div style={{fontWeight:800,fontSize:"1.1rem"}}>{currentPlayer.name}'s turn</div>
              </div>
              {!shown ? (
                <>
                  <div className="card-label">Hold the phone to your forehead, then tap!</div>
                  <div style={{fontSize:"4rem",margin:"16px 0"}}>📱</div>
                  <div className="card-sub">Others can see who you are. Ask yes/no questions!</div>
                  <button className="btn" style={{background:game.gradient,width:"100%",marginTop:16}} onClick={()=>{setShown(true);setTimer(true)}}>
                    Show My Identity
                  </button>
                </>
              ) : (
                <>
                  {timer && <Timer seconds={60} color={game.color} onDone={()=>setTimer(false)} />}
                  <div className="forehead-identity">{currentCard}</div>
                  <div className="card-sub" style={{marginTop:8}}>Ask yes/no questions to guess who you are!</div>
                  {!guessed ? (
                    <div className="btn-row">
                      <button className="btn btn-secondary" onClick={()=>next(false)}>⏭ Skip</button>
                      <button className="btn" style={{background:game.gradient}} onClick={()=>next(true)}>✅ Guessed!</button>
                    </div>
                  ) : null}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// NHIE GAME
// ============================================================
function NHIEGame({ game, players, category, onBack }) {
  const [prompts, setPrompts] = useState([]);
  const [idx, setIdx] = useState(0);
  const [fingers, setFingers] = useState(() => Object.fromEntries(players.map(p=>[p.id,5])));

  useEffect(() => {
    const packs = NHIE_PACKS;
    const pool = category ? packs[category] : Object.values(packs).flat();
    setPrompts(shuffle(pool));
  }, []);

  const toggleFinger = (pid) => setFingers(f => ({...f,[pid]:Math.max(0,f[pid]-1)}));
  const next = () => setIdx(i=>i+1);

  const prompt = prompts[idx];
  const eliminated = players.filter(p=>fingers[p.id]<=0);
  const active = players.filter(p=>fingers[p.id]>0);

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🤚 Never Have I Ever</div>
        <div className="score-pill">{idx+1}</div>
      </div>
      {prompt && (
        <>
          <div className="big-card slide-up" key={idx}>
            <div className="card-label">Never Have I Ever...</div>
            <div className="card-main" style={{fontSize:"1.6rem"}}>{prompt}</div>
            <div className="card-sub" style={{marginTop:12}}>Tap your finger if you HAVE done this</div>
          </div>
          <div className="nhie-players" style={{marginTop:16}}>
            {players.map(p => (
              <div key={p.id} className="nhie-player" style={{opacity:fingers[p.id]<=0?.5:1}}>
                <div className="nhie-left">
                  <div style={{width:40,height:40,borderRadius:"50%",background:p.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>{p.avatar}</div>
                  <div style={{fontWeight:800}}>{p.name}</div>
                  {fingers[p.id]<=0&&<div style={{fontSize:".75rem",color:"#FF6B6B",fontWeight:700}}>OUT</div>}
                </div>
                <div className="nhie-fingers">
                  {Array.from({length:5},(_,i)=>(
                    <div key={i} className={`nhie-finger ${i>=fingers[p.id]?"down":""}`} onClick={()=>fingers[p.id]>0&&toggleFinger(p.id)}>
                      {i<fingers[p.id]?"☝️":"✊"}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {active.length === 1 && (
            <div className="big-card" style={{marginTop:12,background:"linear-gradient(135deg,#6BCB77,#4D9DE0)"}}>
              <div className="card-main">🏆 {active[0].name} wins!</div>
            </div>
          )}
          <button className="btn" style={{background:game.gradient,marginTop:12}} onClick={next}>Next Prompt →</button>
        </>
      )}
    </div>
  );
}

// ============================================================
// TRUTH OR DARE
// ============================================================
function TruthOrDareGame({ game, players, addScore, onBack, triggerConfetti }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [choice, setChoice] = useState(null);
  const [prompt, setPrompt] = useState(null);
  const [timerKey, setTimerKey] = useState(0);

  const currentPlayer = players[currentIdx % players.length];

  const pick_prompt = (type) => {
    const p = type==="truth" ? pick(TRUTH_QUESTIONS) : pick(DARE_CHALLENGES);
    setPrompt(p); setChoice(type); setTimerKey(k=>k+1);
  };

  const next = (completed) => {
    if (completed) { addScore(currentPlayer.id); }
    setChoice(null); setPrompt(null);
    setCurrentIdx(i=>i+1);
  };

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🎲 Truth or Dare</div>
        <div className="score-pill">Round {Math.floor(currentIdx/players.length)+1}</div>
      </div>
      <div className="card-area">
        <div style={{width:"100%"}}>
          {!choice ? (
            <div className="big-card slide-up" key={currentIdx}>
              <div style={{width:56,height:56,borderRadius:"50%",background:currentPlayer.color,margin:"0 auto 12px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem"}}>{currentPlayer.avatar}</div>
              <div className="card-main" style={{fontSize:"1.8rem"}}>{currentPlayer.name}</div>
              <div className="card-sub">Choose your fate!</div>
              <div className="btn-row" style={{marginTop:20}}>
                <button className="btn" style={{background:"linear-gradient(135deg,#4D96FF,#7C3AED)",flex:1}} onClick={()=>pick_prompt("truth")}>
                  💬 Truth
                </button>
                <button className="btn" style={{background:"linear-gradient(135deg,#FF6B6B,#FF9A3C)",flex:1}} onClick={()=>pick_prompt("dare")}>
                  🔥 Dare
                </button>
              </div>
            </div>
          ) : (
            <div className="big-card slide-up" key={choice+timerKey}>
              {choice==="dare" && <Timer seconds={60} color="#FF6B6B" key={timerKey} />}
              <div className="card-label" style={{color:choice==="truth"?"#4D96FF":"#FF6B6B"}}>
                {choice==="truth"?"💬 TRUTH":"🔥 DARE"}
              </div>
              <div className="card-main" style={{fontSize:"1.5rem",lineHeight:1.3}}>{prompt}</div>
              <div className="btn-row" style={{marginTop:20}}>
                <button className="btn btn-secondary" onClick={()=>next(false)}>⏭ Skip</button>
                <button className="btn" style={{background:game.gradient}} onClick={()=>next(true)}>✅ Done!</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TRIVIA GAME
// ============================================================
function TriviaGame({ game, players, category, addScore, onBack, triggerConfetti }) {
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timeUp, setTimeUp] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    const packs = TRIVIA_PACKS;
    const pool = category ? packs[category] : Object.values(packs).flat();
    setQuestions(shuffle(pool));
  }, []);

  const q = questions[qIdx];
  const currentPlayer = players[currentIdx % players.length];

  const handleAnswer = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.a) { addScore(currentPlayer.id, 2); triggerConfetti(); }
  };

  const next = () => {
    setSelected(null); setTimeUp(false);
    setQIdx(i=>i+1);
    setCurrentIdx(i=>i+1);
    setTimerKey(k=>k+1);
  };

  if (!q) return (
    <div className="game-screen">
      <div className="game-header"><button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button><div className="game-title-bar">🧠 Trivia</div><div/></div>
      <div className="card-area"><div className="big-card"><div className="card-main">All done! 🎉</div></div></div>
    </div>
  );

  const opts = shuffle(q.opts);

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🧠 Trivia</div>
        <div className="score-pill">Q{qIdx+1}</div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
        <div style={{width:40,height:40,borderRadius:"50%",background:currentPlayer.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>{currentPlayer.avatar}</div>
        <div style={{fontWeight:800}}>{currentPlayer.name}'s Question</div>
      </div>
      <Timer seconds={20} color={game.color} key={timerKey} onDone={()=>setTimeUp(true)} />
      <div className="big-card" style={{marginBottom:16}}>
        <div className="card-main" style={{fontSize:"1.4rem",lineHeight:1.3}}>{q.q}</div>
      </div>
      <div className="trivia-options">
        {opts.map(opt => (
          <button key={opt} className={`trivia-opt ${selected?opt===q.a?"correct":opt===selected?"wrong":"":""}`}
            onClick={()=>handleAnswer(opt)} disabled={!!selected||timeUp}>
            {opt}
          </button>
        ))}
      </div>
      {(selected||timeUp) && (
        <button className="btn" style={{background:game.gradient,marginTop:16,width:"100%"}} onClick={next}>
          Next Question →
        </button>
      )}
      {timeUp && !selected && <div style={{textAlign:"center",color:"#FF6B6B",fontWeight:700,marginTop:8}}>⏱ Time's up! Answer: {q.a}</div>}
    </div>
  );
}

// ============================================================
// CHARADES GAME
// ============================================================
function CharadesGame({ game, players, category, addScore, onBack, triggerConfetti }) {
  const [cards, setCards] = useState([]);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState("ready");
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    const packs = CHARADES_PACKS;
    const pool = category ? packs[category] : Object.values(packs).flat();
    setCards(shuffle(pool));
  }, []);

  const currentPlayer = players[idx % players.length];
  const card = cards[idx];

  const start = () => { setPhase("go"); setTimerKey(k=>k+1); };
  const done = (won) => {
    if (won) { addScore(currentPlayer.id, 2); triggerConfetti(); }
    setPhase("ready"); setIdx(i=>i+1);
  };

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🎬 Charades</div>
        <div className="score-pill">Round {idx+1}</div>
      </div>
      {card && (
        <div className="card-area">
          <div style={{width:"100%"}}>
            {phase==="ready" ? (
              <div className="big-card slide-up" key={idx}>
                <div style={{width:56,height:56,borderRadius:"50%",background:currentPlayer.color,margin:"0 auto 12px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem"}}>{currentPlayer.avatar}</div>
                <div className="card-main" style={{fontSize:"1.8rem"}}>{currentPlayer.name}</div>
                <div className="card-sub">You'll have 60 seconds to act it out — no talking!</div>
                <button className="btn" style={{background:game.gradient,width:"100%",marginTop:16}} onClick={start}>
                  🎬 See My Word
                </button>
              </div>
            ) : (
              <div className="big-card slide-up" key={"go"+idx}>
                <Timer seconds={60} color={game.color} key={timerKey} onDone={()=>done(false)} />
                <div className="card-label">Act this out!</div>
                <div className="card-main" style={{fontSize:"2.4rem"}}>{card}</div>
                <div className="card-sub">No talking, no sounds!</div>
                <div className="btn-row" style={{marginTop:20}}>
                  <button className="btn btn-secondary" onClick={()=>done(false)}>⏭ Skip</button>
                  <button className="btn" style={{background:game.gradient}} onClick={()=>done(true)}>✅ Guessed!</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// WOULD YOU RATHER
// ============================================================
function WYRGame({ game, players, category, onBack }) {
  const [prompts, setPrompts] = useState([]);
  const [idx, setIdx] = useState(0);
  const [votes, setVotes] = useState({A:0,B:0});
  const [voted, setVoted] = useState(false);

  useEffect(() => {
    const packs = WYR_PACKS;
    const pool = category ? packs[category] : Object.values(packs).flat();
    setPrompts(shuffle(pool));
  }, []);

  const prompt = prompts[idx];
  const next = () => { setIdx(i=>i+1); setVotes({A:0,B:0}); setVoted(false); };

  if (!prompt) return null;
  const [optA, optB] = prompt.split(" OR ");

  const vote = (side) => {
    setVotes(v => ({...v,[side]:v[side]+1}));
    setVoted(true);
  };

  const total = votes.A + votes.B;

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🤔 Would You Rather</div>
        <div className="score-pill">{idx+1}</div>
      </div>
      <div className="card-area">
        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:12}}>
          <div style={{textAlign:"center",color:"var(--text2)",fontWeight:800,fontSize:".9rem",letterSpacing:".1em",textTransform:"uppercase",marginBottom:4}}>Would you rather...</div>
          <div className="big-card" style={{background:"linear-gradient(135deg,#4D96FF22,#4D96FF11)",border:"2px solid #4D96FF44",cursor:"pointer"}} onClick={()=>!voted&&vote("A")}>
            <div className="card-main" style={{fontSize:"1.5rem",color:"#4D96FF"}}>{optA?.trim()}</div>
            {voted && <div style={{marginTop:8,fontFamily:"'Fredoka One',cursive",fontSize:"1.3rem"}}>{Math.round((votes.A/Math.max(total,1))*100)}% 👆</div>}
          </div>
          <div style={{textAlign:"center",fontFamily:"'Fredoka One',cursive",fontSize:"1.4rem",color:"var(--text2)"}}>OR</div>
          <div className="big-card" style={{background:"linear-gradient(135deg,#FF6B6B22,#FF6B6B11)",border:"2px solid #FF6B6B44",cursor:"pointer"}} onClick={()=>!voted&&vote("B")}>
            <div className="card-main" style={{fontSize:"1.5rem",color:"#FF6B6B"}}>{optB?.trim()}</div>
            {voted && <div style={{marginTop:8,fontFamily:"'Fredoka One',cursive",fontSize:"1.3rem"}}>{Math.round((votes.B/Math.max(total,1))*100)}% 👆</div>}
          </div>
          {voted && <button className="btn" style={{background:game.gradient}} onClick={next}>Next Dilemma →</button>}
          {!voted && <div style={{textAlign:"center",color:"var(--text2)",fontSize:".85rem"}}>Tap a card to vote!</div>}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// HOT TAKES GAME
// ============================================================
function HotTakesGame({ game, players, onBack, addScore }) {
  const [takes, setTakes] = useState(() => shuffle(HOT_TAKES));
  const [idx, setIdx] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [voted, setVoted] = useState(false);
  const [votes, setVotes] = useState({agree:0,disagree:0});

  const take = takes[idx];
  const currentPlayer = players[currentIdx % players.length];

  const vote = (side) => {
    setVotes(v => ({...v,[side]:v[side]+1}));
    setVoted(true);
  };
  const next = () => {
    setIdx(i=>i+1); setVoted(false); setVotes({agree:0,disagree:0});
    setCurrentIdx(i=>i+1);
  };

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🌶️ Hot Takes</div>
        <div className="score-pill">{idx+1}</div>
      </div>
      {take && (
        <div className="card-area">
          <div style={{width:"100%"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12,justifyContent:"center"}}>
              <div style={{width:40,height:40,borderRadius:"50%",background:currentPlayer.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>{currentPlayer.avatar}</div>
              <div style={{fontWeight:800}}>{currentPlayer.name} defends:</div>
            </div>
            <div className="hot-take-card slide-up" key={idx}>
              <div style={{fontSize:"2.5rem",marginBottom:12}}>🌶️</div>
              <div className="hot-take-text">"{take}"</div>
              <div style={{color:"var(--text2)",fontSize:".85rem",marginTop:8}}>Defend this hot take for 30 seconds!</div>
            </div>
            <div className="vote-bar" style={{marginTop:12}}>
              <button className="vote-btn" style={{background:"#6BCB77",fontSize:"1rem"}} onClick={()=>vote("agree")}>
                👍 Agree {voted?`${Math.round((votes.agree/Math.max(votes.agree+votes.disagree,1))*100)}%`:""}
              </button>
              <button className="vote-btn" style={{background:"#FF6B6B",fontSize:"1rem"}} onClick={()=>vote("disagree")}>
                👎 Disagree {voted?`${Math.round((votes.disagree/Math.max(votes.agree+votes.disagree,1))*100)}%`:""}
              </button>
            </div>
            {voted && (
              <button className="btn" style={{background:game.gradient,marginTop:12,width:"100%"}} onClick={next}>
                Next Hot Take 🌶️
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// EMOJI RIDDLES GAME
// ============================================================
function EmojiGame({ game, players, addScore, onBack, triggerConfetti }) {
  const [riddles] = useState(() => shuffle(EMOJI_RIDDLES));
  const [idx, setIdx] = useState(0);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);

  const riddle = riddles[idx];
  const currentPlayer = players[currentIdx % players.length];

  const check = () => {
    const correct = guess.trim().toLowerCase() === riddle.answer.toLowerCase();
    setResult(correct ? "correct" : "wrong");
    if (correct) { addScore(currentPlayer.id, 2); triggerConfetti(); }
  };

  const next = () => {
    setIdx(i=>i+1); setGuess(""); setResult(null);
    setCurrentIdx(i=>i+1);
  };

  if (!riddle) return (
    <div className="game-screen">
      <div className="game-header"><button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button><div className="game-title-bar">🎯 Emoji Riddles</div><div/></div>
      <div className="card-area"><div className="big-card"><div className="card-main">All done! 🎉</div></div></div>
    </div>
  );

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" style={{padding:"8px 0"}} onClick={onBack}>← Exit</button>
        <div className="game-title-bar">🎯 Emoji Riddles</div>
        <div className="score-pill">{idx+1}/{riddles.length}</div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
        <div style={{width:40,height:40,borderRadius:"50%",background:currentPlayer.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>{currentPlayer.avatar}</div>
        <div style={{fontWeight:800}}>{currentPlayer.name}'s turn</div>
      </div>
      <div className="big-card slide-up" key={idx}>
        <div className="card-label">What movie/show is this?</div>
        <div className="emoji-clue">{riddle.clue}</div>
        {!result ? (
          <>
            <input className="emoji-input" placeholder="Type your answer..." value={guess} onChange={e=>setGuess(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&guess.trim()&&check()} />
            <button className="btn" style={{background:game.gradient,width:"100%",marginTop:12}} onClick={check} disabled={!guess.trim()}>
              Submit Answer →
            </button>
          </>
        ) : (
          <div>
            <div style={{fontSize:"2rem",textAlign:"center",margin:"12px 0"}}>{result==="correct"?"✅ Correct!":"❌ Wrong!"}</div>
            {result==="wrong" && <div style={{textAlign:"center",color:"var(--text2)",marginBottom:12}}>Answer: <strong>{riddle.answer}</strong></div>}
            <button className="btn" style={{background:game.gradient,width:"100%"}} onClick={next}>Next Riddle →</button>
          </div>
        )}
        <button className="btn btn-secondary" style={{width:"100%",marginTop:10}} onClick={()=>next()}>⏭ Skip</button>
      </div>
    </div>
  );
}
