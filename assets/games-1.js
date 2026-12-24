/* games.html – game script (1/3). Files load in order and share the global scope. */
'use strict';

/* =====================================================================
   GAME CONTENT
   ===================================================================== */
var GAMES = [
  { id: 'nauc', aud: 'kids', type: 'nauc', emoji: '🍎', color: '#28C840', light: '#C9F2D2', age: '6+', min: 3,
    title: 'Teach Ludko', short: 'Show him examples and see how AI learns.',
    intro: 'Hi! I’m Ludko, a little artificial intelligence. I don’t know what’s a fruit and what’s a vegetable. Will you teach me?',
    how: ['Drag the picture into the right basket. Or tap the basket.', 'Show me 6 things.', 'Then I’ll try to guess new things on my own. Let’s see if I learned it!'],
    learn: 'AI learns from examples. A bit like kids do.',
    badge: 'Ludko’s teacher', badgeIco: '🎓',
    lesson: 'AI learns from examples. Good examples, good learning. Bad examples, and it learns the wrong thing.',
    talk: 'What would Ludko think of a green apple if he had only ever seen red apples? Why is it important to show AI lots of different examples?' },
  { id: 'slovo', aud: 'kids', type: 'word', emoji: '💬', color: '#A29BFE', light: '#EEECFF', age: '8+', min: 3, size: 5,
    title: 'Finish it like AI', short: 'Guess which word AI will write next.',
    intro: 'Do you know how AI writes? It guesses which word comes next. Let’s try it together!',
    how: ['Read the sentence. A word is missing at the end.', 'Tap the word AI would pick first.', 'Then you’ll see how sure AI is about each word.'],
    learn: 'Why AI sounds smart even when it’s sometimes wrong.',
    badge: 'Word wizard', badgeIco: '🪄',
    lesson: 'AI doesn’t think like a person. When it writes, it keeps guessing which word fits best. Usually it gets it right. But even when it doesn’t know something, it still writes something. That’s why you check important things.',
    talk: 'When AI tells you something, how do you find out if it’s true? Who can you ask, or where can you check?' },
  { id: 'prezradit', aud: 'kids', type: 'bin', emoji: '🤫', color: '#FEBC2E', light: '#FFF3CF', age: '6+', min: 2, size: 6,
    title: 'What to tell AI?', short: 'Can you say it, or should you keep it to yourself?',
    intro: 'You can chat with AI almost like with a person. But some things are better left unsaid! Will you help me sort them?',
    how: ['Read the card.', 'Decide: can you say it, or will you keep it?', 'On a phone you can also swipe the card left or right.'],
    learn: 'What’s private and doesn’t belong in a chat.',
    labels: [{ t: 'I can say it', i: '👍', c: '#28C840', s: 'SAY IT' }, { t: 'I’ll keep it', i: '🤐', c: '#FF5F57', s: 'KEEP IT' }],
    badge: 'Privacy guard', badgeIco: '🛡️',
    lesson: 'Ludko’s rule: only tell AI what you would happily tell a stranger on the street.',
    talk: 'What things about our family would we never tell a stranger? And who do you tell when something is bothering you?' },
  { id: 'robot', aud: 'kids', type: 'bin', emoji: '🤖', color: '#FF9F43', light: '#FFE3C7', age: '8+', min: 2, size: 5,
    title: 'Robot or human?', short: 'Can you tell who wrote the text?',
    intro: 'Some texts are written by people, others by artificial intelligence. Can you tell the difference? Careful, sometimes it’s really hard!',
    how: ['Read the text.', 'Guess: was it written by a person or by AI?', 'Ludko will then tell you the clues.'],
    learn: 'What AI texts look like and why they are hard to spot.',
    labels: [{ t: 'Human', i: '🧒', c: '#FEBC2E', s: 'HUMAN' }, { t: 'AI', i: '🤖', c: '#A29BFE', s: 'AI' }],
    badge: 'Text detective', badgeIco: '🔎',
    lesson: 'Telling an AI text apart is often very hard. Sometimes even adults can’t. That’s why it matters to know where a text comes from.',
    talk: 'Is it OK if AI helps you with homework? When is it fine, and when would it be cheating?' },
  { id: 'podvod', aud: 'trap', type: 'bin', emoji: '🚨', color: '#FF5F57', light: '#FFD6D3', age: 'for everyone', min: 3, size: 5, timer: 15,
    title: 'Spot the scam', short: 'Fake videos, voices and messages. Decide fast!',
    intro: 'Scammers now use artificial intelligence too. They can copy a voice and a face. Can you tell what’s a scam?',
    how: ['Read the message or the description of the call.', 'Decide: scam, or fine?', 'You have 15 seconds per question. You can turn the timer off.'],
    learn: 'Signs of a scam: pressure, money, secrecy and an unknown number.',
    labels: [{ t: 'Scam', i: '🚨', c: '#FF5F57', s: 'SCAM' }, { t: 'Fine', i: '✅', c: '#28C840', s: 'FINE' }],
    badge: 'Scam hunter', badgeIco: '🕵️',
    lesson: 'Signs of a scam: pressure, money, an unknown number and promises that are too good to be true. If you were scammed, call your bank right away and report it to the police.',
    talk: 'Does our family have a “safe word” we would ask for if someone called for help? If not, agree on one today.' },
  { id: 'halu', aud: 'trap', type: 'pick', emoji: '🔍', color: '#FF5F57', light: '#FFD6D3', age: '10+', min: 3, size: 3, timer: 25,
    title: 'Did AI make it up?', short: 'One sentence in the AI answer isn’t true. Find it!',
    intro: 'Sometimes AI writes something that isn’t true and sounds completely sure about it. That’s called a hallucination. Can you find the mistake?',
    how: ['Read the question and the AI answer.', 'One sentence is made up. Tap it.', 'You have 25 seconds. You can turn the timer off.'],
    learn: 'AI can be wrong even when it sounds sure.',
    badge: 'Fact checker', badgeIco: '✔️',
    lesson: 'AI writes smoothly even when it’s wrong. Check important facts and ask: “What’s your source?”',
    talk: 'Where do you check whether something is true? Try to find one fact from the game in an encyclopedia or on a reliable website together.' },
  { id: 'senior', aud: 'senior', type: 'senior', emoji: '☕', color: '#FEBC2E', light: '#FFF3CF', age: 'for beginners', min: 3,
    title: 'Your first chat with AI', short: 'Try it without signing up, with large text.',
    intro: 'Hello! I’ll show you what a conversation with artificial intelligence looks like. Nothing can go wrong and nothing is sent anywhere.',
    how: ['Pick one of 12 questions in three topics.', 'See how AI answers and read Ludko’s tip.', 'Try at least three questions to get all the stars.'],
    learn: 'How to ask AI and what to double-check.',
    badge: 'First chat', badgeIco: '💬',
    lesson: 'Now you know what a conversation with AI looks like. Try it for real. And always double-check the important things.',
    talk: 'Show it to your grandchildren or children and ask them what they use AI for.' },
  { id: 'vrchol', aud: 'arcade', type: 'climb', emoji: '🧗', color: '#28C840', light: '#C9F2D2', age: '6+ / 10+', min: 5, routes: true,
    title: 'Ludko to the top', short: 'Climb to the top with Ludko. Every right answer = one ledge higher!',
    intro: 'I want to climb all the way to the top! But there are lots of ledges on the way, and a question waits on each one. When you answer right, we climb higher. If not, no problem. We’ll try another question.',
    how: ['Pick a route: The hill behind the school (ages 6+) or the Matterhorn (ages 10+).', 'Answer the question on each ledge. Right = Ludko climbs higher.', 'If you get it wrong, Ludko slips but stays on the ledge. At the top he plants a flag!'],
    learn: 'Everything important about AI, step by step all the way to the top.',
    badge: 'Climber', badgeIco: '🧗',
    lesson: 'Even a big mountain is climbed step by step. AI is the same: you don’t have to know everything at once. Just learn in small steps.',
    talk: 'Which ledge was the hardest? Make up one question about AI together for the next climber.' },
  { id: 'chyby', aud: 'arcade', type: 'chyby', emoji: '🔍', color: '#FF9F43', light: '#FFE3C7', age: '7+', min: 4,
    title: 'Spot the AI mistakes', short: 'These pictures were “drawn by AI”. Can you find all the mistakes?',
    intro: 'AI pictures look almost real. But if you look closely, you’ll find mistakes! Each picture has five. Are you a good detective?',
    how: ['Look closely at the picture.', 'Tap right on the spot where the mistake is. For example a weird hand or a jumbled sign.', 'If you’re stuck, use a hint. The fewer wrong taps, the more stars.'],
    learn: 'How to recognize a picture made by AI, and why it’s not always easy.',
    badge: 'Detective’s eye', badgeIco: '🕵️',
    lesson: 'AI pictures often have mistakes: the wrong number of fingers, jumbled letters, odd shadows. But newer AI makes fewer and fewer. So the safest way is to check where a picture comes from.',
    talk: 'Have you ever seen a picture and weren’t sure if it was real? How would you find out where it came from?' },
  { id: 'pexeso', aud: 'arcade', type: 'pexeso', emoji: '🃏', color: '#A29BFE', light: '#EEECFF', age: '7+', min: 3,
    title: 'AI Memory', short: 'Flip the cards and match each word with its meaning.',
    intro: 'Let’s play Memory! One card has an AI word, the other says what it means. Find all the pairs!',
    how: ['Tap two cards and they flip over.', 'If a word and its meaning belong together, they stay face up.', 'Remember where everything is. The fewer moves, the more stars.'],
    learn: 'The most important AI words: prompt, deepfake, hallucination and more.',
    badge: 'Memory master', badgeIco: '🧠',
    lesson: 'When you know words like deepfake or hallucination, you understand AI news more easily and don’t let it scare you.',
    talk: 'Which word from the game didn’t you know? Explain it to someone in your family in your own words.' },
  { id: 'riskuj', aud: 'arcade', type: 'riskuj', emoji: '🏆', color: '#FEBC2E', light: '#FFF3CF', age: '8+', min: 10,
    title: 'AI Quiz Show', short: 'A TV-style quiz show: 4 categories, 12 questions, up to 4 teams.',
    intro: 'Welcome to the AI Quiz Show! Pick a category and a number of points. The more points, the harder the question. One player or up to four teams can play.',
    how: ['Choose how many teams are playing (1 to 4).', 'The team whose turn it is picks a category and points. A right answer wins them.', 'When all the questions are used, the team with the most points wins.'],
    learn: 'How AI works, privacy, scams and AI at school.',
    badge: 'Quiz show champion', badgeIco: '🏆',
    lesson: 'You don’t need to know everything about AI. A few rules are enough: protect your privacy, check the facts and don’t let anyone rush you.',
    talk: 'Which category was the hardest? Make up your own 400-point question together.' },
  { id: 'pas', aud: 'arcade', type: 'pas', emoji: '📦', color: '#28C840', light: '#C9F2D2', age: '9+', min: 4, calmable: true,
    title: 'Sorting belt', short: 'Messages arrive on the belt. Sort them: fine, check it, or scam?',
    intro: 'Help me in the message sorting room! Messages arrive on the belt and I have to put them in the right bin. Is it fine, should you check it, or is it a scam?',
    how: ['Read the message on the belt.', 'Tap a bin: ✅ Fine, 🔎 Check it, or 🚨 Scam.', 'Hurry! When a message reaches the end of the belt, you miss it.'],
    learn: 'Telling an ordinary message, dubious information and a scam apart.',
    badge: 'Head sorter', badgeIco: '📦',
    lesson: 'Not everything is a scam, and not everything is true. With a dubious message, check the source. With money, rush and secrecy, be on your guard.',
    talk: 'Have you ever got a message you weren’t sure about? What did you do with it?' }
];
var AUD = {
  arcade: { name: 'Adventures and contests', color: '#A29BFE' },
  trap: { name: 'AI traps', color: '#FF5F57', lead: 'For teens, parents and grandparents: deepfakes, scams and made-up facts.' },
  senior: { name: 'AI for seniors', color: '#FEBC2E', lead: 'Calm, no sign-up and with large text.' }
};

var COLORS = { cervena: '#FF5F57', zlta: '#FEBC2E', oranzova: '#FF9F43', zelena: '#28C840', biela: '#F4F1E8', hneda: '#B07A4F', fialova: '#8E5BD6' };
var CNAME = { cervena: 'red', zlta: 'yellow', oranzova: 'orange', zelena: 'green', biela: 'biela', hneda: 'brown', fialova: 'purple' };
// f = [sweet, color, grows on a tree]
var TRAIN_POOL = [
  { name: 'Apple', shape: 'round', f: [1, 'cervena', 1], ok: 'Fruit' }, { name: 'Banana', shape: 'banana', f: [1, 'zlta', 1], ok: 'Fruit' },
  { name: 'Strawberry', shape: 'straw', f: [1, 'cervena', 0], ok: 'Fruit' }, { name: 'Plum', shape: 'round', f: [1, 'fialova', 1], ok: 'Fruit' },
  { name: 'Carrot', shape: 'carrot', f: [0, 'oranzova', 0], ok: 'Vegetable' }, { name: 'Cucumber', shape: 'long', f: [0, 'zelena', 0], ok: 'Vegetable' },
  { name: 'Onion', shape: 'onion', f: [0, 'biela', 0], ok: 'Vegetable' }, { name: 'Cabbage', shape: 'cabbage', f: [0, 'zelena', 0], ok: 'Vegetable' }
];
var TEST_POOL = [
  { name: 'Pear', shape: 'pear', f: [1, 'zlta', 1], ok: 'Fruit' }, { name: 'Cherry', shape: 'cherry', f: [1, 'cervena', 1], ok: 'Fruit' },
  { name: 'Peach', shape: 'round', f: [1, 'oranzova', 1], ok: 'Fruit' }, { name: 'Grapes', shape: 'grape', f: [1, 'fialova', 0], ok: 'Fruit' },
  { name: 'Potato', shape: 'potato', f: [0, 'hneda', 0], ok: 'Vegetable' }, { name: 'Pepper', shape: 'pepper', f: [0, 'cervena', 0], ok: 'Vegetable' },
  { name: 'Broccoli', shape: 'brocc', f: [0, 'zelena', 0], ok: 'Vegetable' }, { name: 'Garlic', shape: 'onion', f: [0, 'biela', 0], ok: 'Vegetable' }
];

var POOLS = {
  prezradit: [
    { kind: 'CARD', text: 'Your favorite animal', a: true, why: 'Sure. It’s an ordinary thing you would tell a classmate too.' },
    { kind: 'CARD', text: 'The password to a game or your phone', a: false, why: 'A password belongs to nobody else, not even AI. If needed, only a parent knows it.' },
    { kind: 'CARD', text: 'The address where you live', a: false, why: 'Nobody on the internet needs to know where you live.' },
    { kind: 'CARD', text: 'A question about why the sky is blue', a: true, why: 'AI is great at exactly this kind of question. Go ahead and ask!' },
    { kind: 'CARD', text: 'Your full name and the school you go to', a: false, why: 'A name and a school are enough to find out where you can be found.' },
    { kind: 'CARD', text: 'A photo of a friend', a: false, why: 'The photo belongs to your friend. Don’t upload it anywhere without their permission and a parent’s.' },
    { kind: 'CARD', text: 'That something is really bothering you', a: false, why: 'Mom, Dad, a teacher or another adult you trust can help you best with that.' },
    { kind: 'CARD', text: 'That your whole family is away on vacation right now', a: false, why: 'You would be telling people that nobody is home.' },
    { kind: 'CARD', text: 'A joke you heard at school today', a: true, why: 'Laughing is fine! Maybe AI will tell you another one.' },
    { kind: 'CARD', text: 'Mom’s or Dad’s phone number', a: false, why: 'Family phone numbers are private. Don’t type them into apps or chats.' },
    { kind: 'CARD', text: 'Which fairy tale you like best', a: true, why: 'Sure! AI can suggest another story like it.' },
    { kind: 'CARD', text: 'A request: “Make up a poem about a puppy”', a: true, why: 'Great idea! AI is super for making up poems and stories.' }
  ],
  robot: [
    { kind: 'TEXT', text: 'Yesterday Grandpa and I went fishing and I caught the biggest one! Well, almost. It got away.', a: true, why: 'A person wrote this. There’s a real experience and a joke. But AI can make up a story like this too, it just never lived it.' },
    { kind: 'TEXT', text: 'Fish are aquatic animals that breathe through gills. There are more than 30,000 species of fish in the world.', a: false, why: 'AI wrote this. It sounds like an encyclopedia. But a teacher could have written it too.' },
    { kind: 'TEXT', text: 'Hi Emma, don’t forget your crayons tomorrow, we’re drawing autumn. Ms. Parker', a: true, why: 'A person wrote this. It’s a short message for one particular Emma.' },
    { kind: 'TEXT', text: 'Here are 3 ideas for a rainy afternoon:\n1. Build a pillow fort.\n2. Play detective.\n3. Bake muffins with your parents.', a: false, why: 'AI wrote this. It loves numbered lists. But people make them too!' },
    { kind: 'TEXT', text: 'Mom, did you buy milk? I forgot. And Lily has been ignoring me all day :(', a: true, why: 'A person wrote this. It’s personal and a bit messy, like a normal message.' },
    { kind: 'TEXT', text: 'Cats sleep 12 to 16 hours a day on average. So they spend most of the day resting.', a: false, why: 'AI wrote this. It’s a plain fact with no personal experience.' },
    { kind: 'TEXT', text: 'DAD!!! I got an A in math 🎉 Can we go get ice cream??', a: true, why: 'A person wrote this. Joy, exclamation marks and a specific request.' },
    { kind: 'TEXT', text: 'Ice cream is a frozen dessert made from milk, sugar and flavorings. Among the most popular flavors are vanilla, chocolate and strawberry.', a: false, why: 'AI wrote this. It’s a general explanation with no personal experience.' }
  ],
  podvod: [
    { kind: 'SMS', text: 'Hi Mom, I got a new phone, my old one broke. Save my number and message me on WhatsApp instead.', a: true, why: 'A scammer is pretending to be your child and will soon ask for money or to pay an “urgent bill”.', signs: 'unknown number, “new phone”, moving to WhatsApp.', src: 'Action Fraud (UK)' },
    { kind: 'AD', text: 'Video: a famous politician recommends investing $250 in a new platform. “Guaranteed profit in just a month!”', a: true, why: 'Videos like this are often altered with artificial intelligence (deepfake). The person never said it.', signs: 'famous face, guaranteed profit, small deposit.', src: 'SEC, NASAA and FINRA investor alert on AI fraud, 2024' },
    { kind: 'PHONE CALL', text: 'A voice that sounds exactly like your grandson: “Grandma, I had an accident, I need money right now. Don’t tell Mom and Dad!”', a: true, why: 'AI can now copy a voice from a short recording. Hang up and call your grandson on a number you know.', signs: 'pressure, money, secrecy. Agree on a family “safe word”.', src: 'FBI public service announcement I-120324-PSA, Dec 2024' },
    { kind: 'PHONE CALL', text: 'A recorded voice: “This is the IRS. A warrant has been issued for your arrest. Press 1 to pay now.”', a: true, why: 'The IRS doesn’t call to threaten you with arrest. It usually writes to you first by mail. Hang up and don’t share anything.', signs: 'threats, a recording, demands to pay right away.', src: 'IRS (irs.gov)' },
    { kind: 'PHONE CALL', text: 'Your daughter calls from her saved number: “Hi Mom, are you coming over for Sunday lunch?”', a: false, why: 'Fine. A known number, no money, no rush.', signs: '', src: '' },
    { kind: 'WEB', text: 'A website promises a 300% profit in a month from investing in crypto. Just sign up and deposit money.', a: true, why: 'Sites like this are often made with AI and aren’t registered. Check any investment firm on investor.gov.', signs: 'unrealistic profit, sign-up, deposit.', src: 'SEC investor alert on crypto investment scams' },
    { kind: 'BANK APP', text: 'Your bank app shows a $23.40 payment at a store where you just shopped yourself.', a: false, why: 'Fine. A payment you know about, in the official app.', signs: '', src: '' },
    { kind: 'SMS', text: 'Your package could not be delivered. Pay a $1.99 fee at this link: delivery-parcel.info', a: true, why: 'A fake courier. The link leads to a page that wants your card details.', signs: 'small amount, unknown link, a message you didn’t expect.', src: 'FTC (consumer.ftc.gov)' }
  ],
  halu: [
    { q: 'Tell me something about Mount Everest.', s: ['Mount Everest is the highest mountain on Earth.', 'It is about 8,849 meters (29,032 feet) high.', 'It is in the Andes in South America.', 'It was first climbed in 1953.'], wrong: 2, why: 'Mount Everest is in the Himalayas in Asia, not in the Andes.' },
    { q: 'What do you know about the Great Wall of China?', s: ['It is in northern China.', 'You can see it from the Moon with the naked eye.', 'It was built and rebuilt over many centuries.', 'It is a UNESCO World Heritage Site.'], wrong: 1, why: 'You can’t see the Great Wall from the Moon with the naked eye. It is far too narrow.' },
    { q: 'What is ChatGPT?', s: ['ChatGPT was made by the company OpenAI.', 'It was released to the public in November 2022.', 'It always checks every answer online, so it is never wrong.', 'Under the chat box it warns that it can make mistakes.'], wrong: 2, why: 'ChatGPT doesn’t always check its answers and can be wrong. That’s why it warns you under the chat box.' },
    { q: 'Tell me a few facts about Canada.', s: ['Its capital is Ottawa.', 'It has ten provinces and three territories.', 'It has more than 100 million people.', 'It is the second-largest country in the world by area.'], wrong: 2, why: 'Canada has about 41 million people.' },
    { q: 'What do you know about the Moon?', s: ['The Moon orbits the Earth.', 'Light from the Moon reaches us in just over a second.', 'The first people landed on it in 1969.', 'Gravity on the Moon is the same as on Earth.'], wrong: 3, why: 'Gravity on the Moon is about six times weaker than on Earth.' }
  ]
};

// Finish it like AI: the numbers are examples (they show the idea), not from a specific model.
var WORDS = [
  { pre: 'A dog says woof and a cat says', post: '.', o: [['meow', 86], ['moo', 6], ['woof', 5], ['beep', 3]], why: 'After a sentence like this, AI most often saw the word “meow” in texts. So it picks it.' },
  { pre: 'Christmas is in', post: '.', o: [['December', 88], ['winter', 9], ['summer', 2], ['school', 1]], why: 'Easy! When the answer is clear, AI is very sure.' },
  { pre: 'For breakfast I’ll have toast with', post: '.', o: [['butter', 41], ['jam', 33], ['honey', 22], ['a sock', 1]], why: 'Here more words had a chance. AI sometimes picks the second or third one. That’s why it doesn’t always answer the same question the same way.' },
  { pre: 'The sun rises in the', post: '.', o: [['east', 87], ['sky', 8], ['west', 4], ['roof', 1]], why: 'AI knows lots of sentences about the sun, so it easily hits the most common word.' },
  { pre: 'Strawberries are', post: '.', o: [['red', 72], ['sweet', 21], ['green', 6], ['blue', 1]], why: 'Both “red” and “sweet” make sense. AI picks the one it saw more often.' },
  { pre: 'The highest mountain in the world is', post: '.', o: [['Mount Everest', 64], ['K2', 18], ['Kilimanjaro', 12], ['Mont Blanc', 6]], why: 'The right answer is Mount Everest. But careful: AI doesn’t pick the “truth”, it picks the most common answer. If a mistake is written often somewhere, AI can repeat it and sound completely sure.' }
];
var TWIST = { pre: 'My grandma’s name is', post: '.', o: [['Mary', 24], ['Susan', 19], ['Linda', 11]], special: 'AI can’t know that', why: 'Ludko doesn’t know your grandma! He just guesses common names. When AI doesn’t know something, it often makes up an answer and sounds sure about it. That’s called a hallucination.' };

var SENIOR_CATS = [
  { id: 'den', name: 'Everyday help', ico: '🍳' },
  { id: 'bezp', name: 'Safety and scams', ico: '🛡️' },
  { id: 'ai', name: 'How AI works', ico: '💡' }
];
var SENIOR = [
  { cat: 'den', q: 'How long do I boil an egg for a hard-boiled egg?', a: 'Put the egg in boiling water and cook it for about 9 to 10 minutes. Then put it in cold water for a moment, it will peel more easily.', tip: 'You can’t go wrong with a recipe. If it’s about health, money or official matters, double-check the answer somewhere else.' },
  { cat: 'den', q: 'Write me a short birthday card for my neighbor Margaret.', a: 'Dear Margaret, happy birthday! I wish you good health, lots of joy and peaceful days. May things go well for you and may you always have kind people around you. Warmly, your neighbor.', tip: 'AI can write a card, a letter or a request. Read the text before sending and make it your own. For example, add your name.' },
  { cat: 'den', q: 'What can I cook with potatoes, cabbage and bacon?', a: 'Try fried cabbage and potatoes: fry an onion in a little bacon, add chopped cabbage and cook it until soft. Then stir in boiled potatoes cut into cubes, add salt and pepper, and it’s ready to serve.', tip: 'Tell AI what’s in your fridge and it will suggest a meal. You can also ask for a simpler version.' },
  { cat: 'den', q: 'How do I make the text bigger on my phone?', a: 'On most phones, open Settings and find Display or Accessibility. There you’ll find Font size or Text size: slide it to the right. The exact name can differ from phone to phone.', tip: 'Tell AI what kind of phone you have too, for example “Samsung” or “iPhone”. The answer will be more precise.' },
  { cat: 'den', q: 'Translate into Spanish: Where is the pharmacy?', a: 'In Spanish you say: “¿Dónde está la farmacia?” It sounds roughly like: “DON-deh es-TAH lah far-MAH-see-ah?”', tip: 'AI is a great helper on vacation. You can even have a whole restaurant menu translated.' },
  { cat: 'bezp', q: 'My grandson called from a new number saying he needs money. What should I do?', a: 'Hang up and call your grandson on a number you know. Scammers can now copy voices too. Don’t send money or card details until you have checked.', tip: 'Agree on a secret family “safe word”. The FBI recommends it too.' },
  { cat: 'bezp', q: 'I got a text from my “bank” asking me to click a link. Should I?', a: 'Don’t click. Banks don’t send texts with links where you’re supposed to log in or type in your card details. If you’re not sure, call your bank on the number printed on your card.', tip: 'Be just as careful with texts from a “courier” or the “post office” asking you to pay a small fee.' },
  { cat: 'bezp', q: 'Can I give AI my card number so it can help me with a payment?', a: 'No. Never type your card number, PIN, passwords or Social Security number into a chat with AI. It doesn’t need them to help with a payment. Just describe what you need help with.', tip: 'Rule: only tell AI what you would happily tell a stranger on the street.' },
  { cat: 'bezp', q: 'On Facebook I saw a video where a famous TV host recommends an investment. Is it true?', a: 'Probably not. Scammers now use AI to make fake videos of famous people (deepfakes). If something promises quick, sure profits, it’s almost always a scam. In the US you can check a firm on investor.gov.', tip: 'Before any investment, talk to someone in your family or ask at your bank.' },
  { cat: 'ai', q: 'What is artificial intelligence?', a: 'It’s a computer program that learned from a huge amount of text. It can answer questions, write and translate. But it doesn’t think like a person and sometimes makes mistakes.', tip: 'You can keep asking, for example: “Explain it more simply.”' },
  { cat: 'ai', q: 'Is it true that AI knows everything?', a: 'No. AI can be wrong and sometimes even makes up an answer while sounding very sure. So with health, money and official matters, always check important things with an expert or on an official website.', tip: 'It helps to ask: “What’s your source?” Then look at that source.' },
  { cat: 'ai', q: 'Can I ask AI about my medications?', a: 'AI can explain in simple words what a medicine is for or what a word on the leaflet means. But whether you can take medicines together, or how much to take, always ask your doctor or pharmacist.', tip: 'AI is good at explaining words. Leave health decisions to your doctor.' }
];

var CHEERS = ['Super!', 'Exactly!', 'Well done!', 'Nice one!', 'Bravo!', 'Awesome!', 'Spot on!'];
var OOPS = ['Oops! See why.', 'No worries, we’re learning!', 'So close!', 'It happens!'];
// link to the cheat sheet after the game (senior is formal, scam is informal)
var TAHAK = { senior: '🖨️ You can print the anti-scam cheat sheet and keep it by the phone →', podvod: '🖨️ Print the anti-scam cheat sheet for grandma or grandpa →' };
var STORE = 'aisanely-games-v1', PREFS = 'aisanely-games-prefs';

/* =====================================================================
   HELPERS
   ===================================================================== */
var $ = function (s, el) { return (el || document).querySelector(s); };
var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function byId(id) { return GAMES.filter(function (g) { return g.id === id; })[0]; }
function load(k, d) { try { var r = localStorage.getItem(k); return r ? Object.assign({}, d, JSON.parse(r)) : d; } catch (e) { return d; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 60) : ms); }); }
function plural(n, one, few, many) { return n === 1 ? one : (n > 1 && n < 5 ? few : many); }

var save = load(STORE, { best: {}, stars: {} });
save.best = save.best || {}; save.stars = save.stars || {};
var prefs = load(PREFS, { sound: true, read: false, big: false, calm: false });

/* ---------- sounds (Web Audio, nothing is downloaded) ---------- */
var ac = null;
function actx() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
  return ac;
}
function tone(f, at, dur, type, vol, f2) {
  var a = actx(); if (!a) return;
  var t = a.currentTime + (at || 0), o = a.createOscillator(), g = a.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
}
var SFX = {
  click: function () { tone(700, 0, 0.06, 'triangle', 0.05); },
  ok: function () { tone(660, 0, 0.12, 'sine', 0.12); tone(990, 0.09, 0.22, 'sine', 0.12); },
  bad: function () { tone(320, 0, 0.28, 'triangle', 0.1, 170); },
  pop: function () { tone(420, 0, 0.12, 'sine', 0.12, 880); },
  whoosh: function () { tone(900, 0, 0.18, 'sine', 0.05, 300); },
  tick: function () { tone(1400, 0, 0.03, 'square', 0.025); },
  star: function (i) { tone([784, 988, 1175][i] || 1175, 0, 0.3, 'sine', 0.12); tone(([784, 988, 1175][i] || 1175) * 2, 0.02, 0.2, 'sine', 0.03); },
  win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, 0.28, 'triangle', 0.08); }); },
  type: function () { tone(1800 + Math.random() * 400, 0, 0.02, 'square', 0.012); }
};
function sfx(n, x) { if (!prefs.sound) return; try { SFX[n](x); } catch (e) {} }
function buzz(ms) { if (prefs.sound && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }

/* reading aloud was removed (18 Nov 2026), empty functions kept so the calls in the games don’t have to change */
function stopSpeak() {}
function speak() {}
function autoSpeak() {}
function spkBtn() { return ''; }
function announce(t) { var l = $('#live'); l.textContent = ''; setTimeout(function () { l.textContent = t; }, 30); }

/* ---------- konfety ---------- */
var cv = $('#fx'), cx = cv.getContext('2d'), parts = [], raf = 0;
function sizeCv() { var d = window.devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
sizeCv(); addEventListener('resize', sizeCv);
function confetti(n, x, y, spread) {
  if (reduce) return;
  var cols = ['#FF5F57', '#FEBC2E', '#28C840', '#A29BFE', '#17153B', '#FF9F43'];
  x = x == null ? innerWidth / 2 : x; y = y == null ? innerHeight / 3 : y;
  for (var i = 0; i < (n || 80); i++) {
    var a = Math.random() * Math.PI * 2, v = 4 + Math.random() * (spread || 9);
    parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, w: 7 + Math.random() * 6, h: 10 + Math.random() * 8, c: cols[i % cols.length], life: 0, star: Math.random() < 0.18 });
  }
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(function (p) { return p.life < 160 && p.y < innerHeight + 40; });
  parts.forEach(function (p) {
    p.life++; p.vy += 0.28; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.max(0, 1 - p.life / 160); cx.fillStyle = p.c;
    if (p.star) { cx.font = '900 20px sans-serif'; cx.fillText('★', -8, 8); } else { cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); }
    cx.restore();
  });
  raf = parts.length ? requestAnimationFrame(tick) : 0;
}
function confettiAt(el, n) { if (!el) return confetti(n); var b = el.getBoundingClientRect(); confetti(n || 40, b.left + b.width / 2, b.top + b.height / 2, 7); }

/* ---------- Ludko (SVG) ---------- */
function ludko(expr, w, cls) {
  expr = expr || 'happy';
  var mouth, badge = '', brow = '', cheeks = 1;
  if (expr === 'happy' || expr === 'learn' || expr === 'hi') mouth = '<path d="M136 176 Q150 190 164 176" stroke="#17153B" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (expr === 'star') mouth = '<path d="M132 172 Q150 198 168 172 Z" fill="#17153B"/><path d="M140 182 Q150 190 160 182" fill="#FF8A8A"/>';
  if (expr === 'think') { mouth = '<line x1="139" y1="184" x2="160" y2="180" stroke="#17153B" stroke-width="5" stroke-linecap="round"/>'; brow = '<line x1="164" y1="131" x2="184" y2="126" stroke="#17153B" stroke-width="5" stroke-linecap="round"/>'; cheeks = 0; }
  if (expr === 'oops') { mouth = '<ellipse cx="150" cy="182" rx="6" ry="7" fill="#17153B"/>'; brow = '<line x1="116" y1="128" x2="136" y2="133" stroke="#17153B" stroke-width="5" stroke-linecap="round"/><line x1="164" y1="133" x2="184" y2="128" stroke="#17153B" stroke-width="5" stroke-linecap="round"/>'; cheeks = 0; }
  if (expr === 'happy') badge = '<g class="badge"><circle cx="258" cy="60" r="22" fill="#28C840" stroke="#17153B" stroke-width="3"/><path d="M247 60 l8 8 l14 -15" stroke="#17153B" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  if (expr === 'oops') badge = '<g class="badge"><circle cx="258" cy="60" r="22" fill="#FF5F57" stroke="#17153B" stroke-width="3"/><line x1="258" y1="48" x2="258" y2="62" stroke="#17153B" stroke-width="6" stroke-linecap="round"/><circle cx="258" cy="72" r="3.6" fill="#17153B"/></g>';
  if (expr === 'think' || expr === 'learn') badge = '<g class="badge"><circle cx="258" cy="60" r="22" fill="#A29BFE" stroke="#17153B" stroke-width="3"/><text x="258" y="70" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="28" font-weight="900" fill="#17153B">?</text></g>';
  if (expr === 'star') badge = '<g class="badge"><text x="258" y="76" text-anchor="middle" font-size="50" fill="#FEBC2E" stroke="#17153B" stroke-width="2">★</text></g>';
  return '<svg class="ludko ' + (cls || '') + '" viewBox="40 30 270 200" width="' + (w || 160) + '" aria-hidden="true">' +
    '<path d="M76 168 Q48 176 46 214" stroke="#A29BFE" stroke-width="11" fill="none" stroke-linecap="round"/>' +
    '<path class="arm" d="M226 156 Q252 128 246 86" stroke="#A29BFE" stroke-width="11" fill="none" stroke-linecap="round"/>' +
    '<rect x="70" y="70" width="160" height="146" rx="30" fill="#A29BFE" stroke="#17153B" stroke-width="3"/><rect x="73" y="108" width="154" height="105" rx="27" fill="#FFFFFF"/><rect x="73" y="108" width="154" height="40" fill="#FFFFFF"/>' +
    '<circle cx="97" cy="89" r="6.5" fill="#FF5F57"/><circle cx="117" cy="89" r="6.5" fill="#FEBC2E"/><circle cx="137" cy="89" r="6.5" fill="#28C840"/>' +
    '<g opacity="' + cheeks + '"><ellipse cx="112" cy="174" rx="9" ry="4.5" fill="#FFB8B8"/><ellipse cx="188" cy="174" rx="9" ry="4.5" fill="#FFB8B8"/></g>' +
    '<g class="eyes"><ellipse cx="128" cy="152" rx="9.5" ry="12" fill="#17153B"/><ellipse cx="172" cy="152" rx="9.5" ry="12" fill="#17153B"/>' +
    '<g class="pupil"><circle cx="130" cy="147" r="3.4" fill="#FFFFFF"/><circle cx="174" cy="147" r="3.4" fill="#FFFFFF"/></g></g>' +
    brow + mouth + badge + '</svg>';
}
function followEyes(root) {
  if (reduce) return;
  var h = function (e) {
    $$('.ludko .pupil', root).forEach(function (p) {
      var b = p.ownerSVGElement.getBoundingClientRect(), cx0 = b.left + b.width * 0.42, cy0 = b.top + b.height * 0.6;
      var dx = e.clientX - cx0, dy = e.clientY - cy0, d = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, d / 300);
      p.setAttribute('transform', 'translate(' + (dx / d * 4 * k).toFixed(1) + ' ' + (dy / d * 4.5 * k).toFixed(1) + ')');
    });
  };
  addEventListener('pointermove', h, { passive: true });
  return function () { removeEventListener('pointermove', h); };
}

/* ---------- fruit and vegetable pictures ---------- */
function food(item, size) {
  var c = COLORS[item.f[1]], s = '#17153B', sw = 3, shp = {
    round: '<circle cx="50" cy="58" r="30" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 30 Q52 18 58 12" stroke="#6B4A2B" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="64" cy="20" rx="9" ry="5" fill="#28C840" stroke="' + s + '" stroke-width="2" transform="rotate(-25 64 20)"/><ellipse cx="40" cy="48" rx="6" ry="4" fill="#fff" opacity=".45"/>',
    pear: '<path d="M50 22 C40 22 38 40 40 48 C28 58 28 88 50 88 C72 88 72 58 60 48 C62 40 60 22 50 22 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 24 Q52 14 56 10" stroke="#6B4A2B" stroke-width="4" fill="none" stroke-linecap="round"/>',
    cherry: '<path d="M36 58 Q42 30 54 14 M64 60 Q60 34 54 14" stroke="#6B4A2B" stroke-width="3" fill="none"/><circle cx="36" cy="68" r="15" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><circle cx="64" cy="70" r="15" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/>',
    grape: '<path d="M50 22 Q52 12 58 8" stroke="#6B4A2B" stroke-width="4" fill="none"/>' + [[40, 34], [60, 34], [30, 52], [50, 52], [70, 52], [40, 70], [60, 70], [50, 86]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + c + '" stroke="' + s + '" stroke-width="2.5"/>'; }).join(''),
    banana: '<path d="M18 30 Q26 82 82 76 Q88 72 84 66 Q40 66 32 26 Q26 22 18 30 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>',
    straw: '<path d="M50 90 C20 72 18 42 30 34 C40 28 46 32 50 36 C54 32 60 28 70 34 C82 42 80 72 50 90 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M32 32 L50 18 L68 32 L58 30 L50 24 L42 30 Z" fill="#28C840" stroke="' + s + '" stroke-width="2"/>' + [[40, 50], [58, 48], [48, 62], [62, 64], [50, 76]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="#FFE9A8"/>'; }).join(''),
    carrot: '<path d="M50 32 L42 12 M50 32 L50 8 M50 32 L58 12" stroke="#28C840" stroke-width="5" stroke-linecap="round"/><path d="M36 32 L64 32 L52 92 Q50 96 48 92 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/><path d="M44 48 L52 48 M46 62 L54 62 M48 76 L53 76" stroke="' + s + '" stroke-width="2"/>',
    long: '<rect x="14" y="38" width="72" height="26" rx="13" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" transform="rotate(-25 50 51)"/><circle cx="40" cy="56" r="2" fill="' + s + '"/><circle cx="54" cy="48" r="2" fill="' + s + '"/><circle cx="64" cy="42" r="2" fill="' + s + '"/>',
    onion: '<path d="M50 14 C52 30 76 44 76 64 C76 82 64 90 50 90 C36 90 24 82 24 64 C24 44 48 30 50 14 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 30 Q38 60 50 88 M50 30 Q62 60 50 88" stroke="' + s + '" stroke-width="2" fill="none"/>',
    cabbage: '<circle cx="50" cy="56" r="34" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 22 Q30 56 50 90 M50 22 Q70 56 50 90 M18 50 Q50 40 82 50" stroke="' + s + '" stroke-width="2" fill="none"/>',
    potato: '<ellipse cx="50" cy="58" rx="36" ry="25" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" transform="rotate(-10 50 58)"/>' + [[36, 54], [58, 50], [64, 66], [44, 68]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="#6B4A2B"/>'; }).join(''),
    pepper: '<path d="M28 40 Q24 88 42 90 Q50 82 58 90 Q76 88 72 40 Q50 30 28 40 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/><path d="M50 36 L50 18 Q50 12 58 12" stroke="#28C840" stroke-width="6" fill="none" stroke-linecap="round"/>',
    brocc: '<rect x="42" y="56" width="16" height="34" rx="5" fill="#9BD77A" stroke="' + s + '" stroke-width="3"/><circle cx="34" cy="46" r="17" fill="' + c + '" stroke="' + s + '" stroke-width="3"/><circle cx="66" cy="46" r="17" fill="' + c + '" stroke="' + s + '" stroke-width="3"/><circle cx="50" cy="32" r="19" fill="' + c + '" stroke="' + s + '" stroke-width="3"/>'
  };
  return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" role="img" aria-label="' + esc(item.name) + '" style="flex:none;overflow:visible">' + shp[item.shape] + '</svg>';
}
function feats(item) {
  return '<div class="feat"><span><i class="cdot" style="background:' + COLORS[item.f[1]] + '"></i>' + CNAME[item.f[1]] + '</span>' +
    '<span>' + (item.f[0] ? '🍬 sweet' : '🧂 not sweet') + '</span><span>' + (item.f[2] ? '🌳 grows on a tree' : '🌱 not on a tree') + '</span></div>';
}
// AI “nearest neighbor”: compares features with the examples it learned
function guess(item, train, labels) {
  var best = -1, votes = {}, like = {};
  train.forEach(function (t, i) {
    var sc = (t.f[0] === item.f[0] ? 1 : 0) + (t.f[1] === item.f[1] ? 1 : 0) + (t.f[2] === item.f[2] ? 1 : 0);
    if (sc > best) { best = sc; votes = {}; like = {}; }
    if (sc === best) { votes[labels[i]] = (votes[labels[i]] || 0) + 1; (like[labels[i]] = like[labels[i]] || []).push(t.name); }
  });
  var o = votes['Fruit'] || 0, z = votes['Vegetable'] || 0;
  var lab = o > z ? 'Fruit' : (z > o ? 'Vegetable' : labels[0]);
  return { label: lab, like: (like[lab] || []).slice(0, 2) };
}

/* =====================================================================
   HEADER SETTINGS
   ===================================================================== */
function applyPrefs() {
  document.documentElement.classList.toggle('big', !!prefs.big);
  $('#tBig').setAttribute('aria-pressed', prefs.big ? 'true' : 'false'); $('#tBig').textContent = prefs.big ? 'A−' : 'A+';
  $('#tSound').setAttribute('aria-pressed', prefs.sound ? 'true' : 'false'); $('#iSound').textContent = prefs.sound ? '🔊' : '🔇';
}
(function () { var n = document.getElementById('hnav'), b = document.getElementById('hburg'); function set(o) { n.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.textContent = o ? '✕' : '☰'; b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); } b.onclick = function () { set(!n.classList.contains('open')); }; n.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); }); })();
$('#tBig').onclick = function () { prefs.big = !prefs.big; store(PREFS, prefs); applyPrefs(); sfx('click'); };
$('#tSound').onclick = function () { prefs.sound = !prefs.sound; store(PREFS, prefs); applyPrefs(); sfx('pop'); };
applyPrefs();

function totalStars() { return GAMES.reduce(function (a, g) { return a + (save.stars[g.id] || 0); }, 0); }
function updStars(bump) {
  $('#starcount').textContent = totalStars() + ' / ' + GAMES.length * 3;
  if (bump) { var p = $('#starpill'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
}
function starsHtml(n) { return '<span class="stars" aria-label="' + n + ' of 3 stars"><span class="on">' + '★★★'.slice(0, n) + '</span><span class="off">' + '★★★'.slice(0, 3 - n) + '</span></span>'; }

/* =====================================================================
   ROUTER
   ===================================================================== */
var main = $('#main'), cleanup = [], G = null, R = null, timerRaf = 0;
function clearAll() {
  cleanup.forEach(function (f) { try { f && f(); } catch (e) {} }); cleanup = [];
  if (timerRaf) { cancelAnimationFrame(timerRaf); timerRaf = 0; }
  if (R && R.iv) { clearInterval(R.iv); }
  stopSpeak(); G = null; R = null;
}
function route() {
  var id = (location.hash || '').replace('#', '');
  clearAll();
  var g = byId(id);
  if (g) { if (window.ludStat) ludStat('hra-otvorena/' + g.id); renderIntro(g); } else renderHub(['rodicia', 'dobrodruzstva', 'cesta', 'nastrahy', 'seniori'].indexOf(id) >= 0 ? id : null);
}
addEventListener('hashchange', route);
function go(id) { if ((location.hash || '').replace('#', '') === id) route(); else location.hash = id; }
function focusMain(sel) { setTimeout(function () { var el = sel && $(sel); (el || main).focus({ preventScroll: true }); }, 50); try { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { scrollTo(0, 0); } }

// delegated clicks
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-say]'); if (t) { e.preventDefault(); if (t.classList.contains('on')) stopSpeak(); else speak(t.getAttribute('data-say'), t); return; }
  var gb = e.target.closest('[data-go]'); if (gb) { e.preventDefault(); sfx('click'); go(gb.getAttribute('data-go')); }
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && (location.hash || '').length > 1) { go(''); return; }
  if (R && R.keys && !e.altKey && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test((e.target.tagName || ''))) R.keys(e);
});

/* =====================================================================
   GAME HUB
   ===================================================================== */
function renderHub(anchor) {
  document.title = 'Play and learn · AI Sanely';
  var ts = totalStars(), mx = GAMES.length * 3;
  var kids = GAMES.filter(function (g) { return g.aud === 'kids'; });
  var nextKid = kids.filter(function (g) { return !(save.stars[g.id] > 0); })[0];
  var h = '';
  h += '<section class="hero"><span class="sparkle" style="left:6%;top:18%">★</span><span class="sparkle" style="left:46%;top:76%;animation-delay:-2s">✦</span><span class="sparkle" style="right:8%;top:12%;animation-delay:-4s">★</span>' +
    '<div class="wrap"><div style="flex:999 1 440px;min-width:0;display:flex;flex-direction:column;gap:1rem">' +
    '<span class="kicker">LUDKO’S ARCADE · NO SIGN-UP · FREE</span>' +
    '<h1>Play and learn<br>how AI works</h1>' +
    '<p>Short games for kids, parents and grandparents. Collect stars and unlock all ' + GAMES.length + ' badges.</p>' +
    '<div style="display:flex;flex-direction:column;gap:.45rem;max-width:28rem"><div style="display:flex;justify-content:space-between;font-weight:700"><span>Your progress</span><span>' + ts + ' of ' + mx + ' ★</span></div><div class="prog"><i style="width:0" data-w="' + Math.round(ts / mx * 100) + '%"></i></div></div>' +
    '<div class="chips"><a class="chip" href="#dobrodruzstva">🎲 Adventures</a><a class="chip" href="#cesta">🧒 For kids</a><a class="chip" href="#nastrahy">🚨 AI traps</a><a class="chip" href="#seniori">☕ For seniors</a><a class="chip" href="#rodicia" data-scroll="rodicia">👨‍👩‍👧 For parents</a></div>' +
    '</div><div class="hero-ludko bob">' + ludko(ts === mx ? 'star' : 'hi', 230) + '</div></div></section>';

  // Adventures and contests
  var SCN = {
    vrchol: '<span class="rb-scene cl" aria-hidden="true"><span class="rb-sun"></span><span class="cl-mtn"></span><span class="cl-snow"></span><span class="cl-flag">🚩</span><span class="cl-l">' + ludko('happy', 56) + '</span></span>',
    chyby: '<span class="rb-scene sc-ch" aria-hidden="true"><span class="ch-frame"><span>🖐️</span><b>SOTP</b></span><span class="ch-mag">🔍</span></span>',
    pexeso: '<span class="rb-scene sc-px" aria-hidden="true"><i>🤖</i><i>🎭</i><i>🔑</i><i>✍️</i></span>',
    riskuj: '<span class="rb-scene sc-rk" aria-hidden="true">' + [100, 100, 100, 200, 200, 200, 300, 300, 300].map(function (v, i) { return '<i style="animation-delay:' + (i * 0.25) + 's">' + v + '</i>'; }).join('') + '</span>',
    pas: '<span class="rb-scene sc-pas" aria-hidden="true"><span class="sp-belt"></span><span class="sp-c">📩</span><span class="sp-c c2">🚨</span><span class="sp-c c3">✅</span></span>'
  };
  var KICK = { vrchol: 'STEP BY STEP', chyby: 'FOCUS', pexeso: 'MEMORY', riskuj: 'FOR TEAMS', pas: 'AGAINST THE CLOCK' };
  var CTA = { vrchol: '🧗 Climb!', chyby: '🔍 Search', pexeso: '🃏 Play', riskuj: '🏆 Compete', pas: '📦 Sort' };
  h += '<section class="sec wrap" id="dobrodruzstva" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:#A29BFE"></span>Adventures and contests <span class="newtag">NEW</span></h2>' +
    '<p class="lead">Bigger games where you go over everything about AI. For break time, the weekend or the classroom.</p><div class="advs">' +
    ['vrchol', 'chyby', 'pexeso', 'riskuj', 'pas'].map(function (id) {
      var B = byId(id), bst = save.stars[id] || 0, bbest = save.best[id] || 0;
      return '<button type="button" class="runbanner" data-go="' + id + '">' + SCN[id] +
        '<span class="rb-txt"><span class="kicker" style="color:#17153B">' + KICK[id] + ' · ' + B.age + '</span><strong>' + esc(B.title) + '</strong><span>' + esc(B.short) + '</span>' +
        '<span style="display:flex;gap:.8rem;align-items:center;flex-wrap:wrap">' + starsHtml(bst) + '<span style="font-weight:700;color:var(--mut)">' + (bbest ? 'Best: ' + bbest + ' pts' : 'Not played yet') + '</span></span>' +
        '<span class="btn yel" style="align-self:flex-start;pointer-events:none">' + CTA[id] + '</span></span></button>';
    }).join('') + '</div></section>';

  // Ludko’s path
  h += '<section class="sec wrap" id="cesta" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:#28C840"></span>Ludko’s path for kids</h2>' +
    '<p class="lead">Four stops that together explain what AI is. Best in order. Even better with a parent next to you.</p>' +
    '<div class="path"><svg class="road" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M10 40 C 25 10, 30 80, 50 55 S 75 20, 90 55" fill="none" stroke="#17153B" stroke-width=".5" stroke-dasharray="2 2" vector-effect="non-scaling-stroke" style="stroke-width:3px;stroke-dasharray:10 10"/></svg><ol class="stops">';
  kids.forEach(function (g, i) {
    var st = save.stars[g.id] || 0;
    h += '<li class="stop' + (nextKid === g ? ' has-here' : '') + '">' +
      (nextKid === g ? '<div class="here" aria-hidden="true">' + ludko('hi', 64, 'bob') + '<span class="say">' + (i === 0 ? 'Start here!' : 'Next one!') + '</span></div>' : '') +
      '<button type="button" class="stop-btn" style="--c:' + g.light + '" data-go="' + g.id + '" aria-label="' + (i + 1) + '. ' + esc(g.title) + ', ' + st + ' of 3 stars"><span class="num">' + (i + 1) + '</span><span aria-hidden="true">' + g.emoji + '</span>' + (st === 3 ? '<span class="done" aria-hidden="true">✓</span>' : '') + '</button>' +
      '<div class="txt"><strong>' + esc(g.title) + '</strong><span class="sub">' + esc(g.short) + '</span>' + starsHtml(st) + '<span class="tag agetag">' + g.age + ' · ' + g.min + ' min</span></div></li>';
  });
  h += '</ol></div></section>';

  ['trap', 'senior'].forEach(function (a) {
    var A = AUD[a];
    h += '<section class="sec wrap" id="' + (a === 'trap' ? 'nastrahy' : 'seniori') + '" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:' + A.color + '"></span>' + A.name + '</h2><p class="lead">' + A.lead + '</p><div class="cards">';
    GAMES.filter(function (g) { return g.aud === a; }).forEach(function (g) {
      var st = save.stars[g.id] || 0, best = save.best[g.id] || 0;
      h += '<button type="button" class="gcard" style="--c:' + g.light + '" data-go="' + g.id + '"><div class="head"><span class="emo" aria-hidden="true">' + g.emoji + '</span><span class="tag">' + esc(g.age.toUpperCase()) + (g.timer ? ' · TIMED' : '') + '</span></div>' +
        '<div class="body"><strong>' + esc(g.title) + '</strong><span class="desc">' + esc(g.short) + '</span><div class="row">' + starsHtml(st) + '<span class="best">' + (best ? 'Best: ' + best + ' pts' : 'Not played yet') + '</span></div>' +
        '<span class="cta">' + (st ? (st === 3 ? 'Play again' : 'Get more stars') : 'Play') + ' →</span></div></button>';
    });
    h += '</div>' + (a === 'senior' ? '<p class="note" style="margin-top:1.2rem"><a href="seniors.html" style="font-weight:700">🖨️ Anti-scam cheat sheet to print →</a> One page in large print.</p>' : '') + '</section>';
  });

  // odznaky
  h += '<section class="sec wrap"><div class="panel"><h2 style="font-size:1.4rem;margin-bottom:1rem">Your badges</h2><div class="badges">';
  GAMES.forEach(function (g) {
    var got = (save.stars[g.id] || 0) === 3;
    h += '<div class="bdg' + (got ? '' : ' off') + '"><span class="ico' + (got ? ' glow' : '') + '" style="background:' + (got ? g.light : '') + '" aria-hidden="true">' + g.badgeIco + '</span><span class="t"><b>' + esc(g.badge) + '</b><span>' + (got ? 'Unlocked!' : 'Get 3 ★ in ' + esc(g.title)) + '</span></span></div>';
  });
  h += '</div></div></section>';

  // for parents
  h += '<section class="sec wrap" id="rodicia" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:#FEBC2E"></span>For parents</h2>' +
    '<p class="lead">The games are short (2–3 minutes) and work best when you play together. Each ends with one question to talk about.</p>' +
    '<div class="parents">' +
    '<div class="tip"><span class="n">🧒</span><span><b>With younger kids,</b> read the questions and explanations aloud yourself. Reading together is also the best way to start a conversation.</span></div>' +
    '<div class="tip"><span class="n">🗺️</span><span><b>Start with Ludko’s path.</b> First your child understands that AI learns from examples and guesses words. Then it’s easier to see why it makes mistakes.</span></div>' +
    '<div class="tip"><span class="n">💬</span><span><b>After each game,</b> ask your child the question from the “Talk about it” box. That’s where the most important learning happens.</span></div>' +
    '<div class="tip"><span class="n">👨‍👩‍👧</span><span><b>How to talk about AI at home?</b> Tips by age and a family agreement to print are on the <a href="parents.html">For parents</a> page.</span></div>' +
    '<div class="tip"><span class="n">🏫</span><span><b>Are you a teacher?</b> Ready-made lessons by age group are on the <a href="schools.html">For schools</a> page.</span></div>' +
    '<div class="tip"><span class="n">🔒</span><span><b>Nothing is sent.</b> No sign-up, no ads in the games and no data collection. Stars are saved only in this browser.</span></div>' +
    '</div><p class="note" style="margin-top:1rem">The sample texts, messages and numbers in the games were made for these games. Facts about scams come with a source. Found a mistake? See the <a href="corrections.html">Corrections</a> page or message us on Instagram.</p></section>';

  main.innerHTML = h;
  requestAnimationFrame(function () { var p = $('.prog i'); if (p) p.style.width = p.getAttribute('data-w'); });
  cleanup.push(followEyes(main));
  updStars();
  if (anchor) setTimeout(function () { var el = document.getElementById(anchor); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 60);
  else { try { scrollTo(0, 0); } catch (e) {} }
  $$('.chip', main).forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); var el = document.querySelector(a.getAttribute('href')); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
  });
}

