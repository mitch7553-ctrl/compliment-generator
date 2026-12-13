"use strict";

/* ==========================================
   1. COMPLIMENT COLLECTION

   100 unique, quirky compliments
========================================== */

const compliments = [

    // 1 - 10

    "You're the bonus fry at the bottom of life's takeout bag.",

    "Your personality deserves its own limited-edition cereal.",

    "You're cooler than a penguin wearing sunglasses.",

    "Even Mondays would put on a nice shirt to meet you.",

    "If you were a potato, you'd be the supreme tater tot.",

    "You're the reason the universe should offer an encore.",

    "Your smile could persuade a printer to stop jamming.",

    "You're as satisfying as a perfectly peeled sticker.",

    "If good vibes were Wi-Fi, you'd have full bars everywhere.",

    "You're the plot twist that saves an otherwise boring movie.",


    // 11 - 20

    "A grumpy cat would probably let you sit on its chair.",

    "You're the secret bonus level of an ordinary Tuesday.",

    "Your personality shines brighter than a freshly polished spoon.",

    "You deserve a standing ovation from a room full of penguins.",

    "A golden retriever would absolutely write a song about you.",

    "You're the browser tab everyone actually wants to keep open.",

    "You're as delightful as finding money in an old coat.",

    "Elevator music should be replaced with your theme song.",

    "You're the actual cookie in a sewing-supply cookie tin.",

    "If compliments were pancakes, you'd get the whole stack.",


    // 21 - 30

    "You're the human version of a perfectly ripe avocado.",

    "Your ideas have more bounce than a trampoline convention.",

    "You could make a spreadsheet feel like a surprise party.",

    "You're the cherry on a sundae that already had two cherries.",

    "Even a cactus would consider giving you a hug.",

    "Your brain deserves a tiny parade with tiny trumpets.",

    "You're the popcorn kernel that got extra butter.",

    "You have the charisma of a dog riding in a convertible.",

    "You're more refreshing than finding an empty checkout line.",

    "Your laugh deserves its own ringtone.",


    // 31 - 40

    "You're the reason a group chat is worth unmuting.",

    "If charm were a vegetable, you'd be a whole farmers market.",

    "You're the deluxe edition of a perfectly good human.",

    "Your imagination could keep a unicorn employed full-time.",

    "You're the surprise mozzarella stick nobody ordered but everyone wanted.",

    "You make ordinary conversations feel like bonus footage.",

    "You're the comfy socks of the friendship world.",

    "Even a traffic cone would look stylish next to you.",

    "You're the extra scoop that the ice cream shop forgot to charge for.",

    "Your sense of humor deserves a tiny trophy shaped like a banana.",


    // 41 - 50

    "You're a walking upgrade with no annoying installation screen.",

    "If kindness were confetti, you'd need a broom.",

    "You're the person a houseplant would choose as its emergency contact.",

    "Your creativity could turn a cardboard box into a five-star resort.",

    "You're the good part of a song that everyone rewinds.",

    "Your vibes are fresher than pajamas straight from the dryer.",

    "You're the reason a boring room needs a disco ball.",

    "If smiles earned points, you'd unlock the secret dragon.",

    "You're more welcome than a snow day with no homework.",

    "Your presence is like discovering the remote was beside you all along.",


    // 51 - 60

    "You're the human equivalent of a zipper that never gets stuck.",

    "A duck would cross the entire pond just to say hello to you.",

    "You're as brilliant as a flashlight with brand-new batteries.",

    "Your personality has excellent seasoning.",

    "You're the surprise discount at the checkout of life.",

    "If coolness had a thermostat, you'd confuse it.",

    "You're the kind of rare find a treasure map would brag about.",

    "Your jokes could make a statue crack a smile.",

    "You're a five-star review in a world of buffering videos.",

    "Even a sock lost in the laundry would feel found around you.",


    // 61 - 70

    "You're the extra cheese on the pizza of existence.",

    "Your energy could power a small parade of toy robots.",

    "You're the reason imaginary high fives were invented.",

    "If you were a cloud, you'd rain tiny compliments.",

    "You're the human version of a successful first pancake.",

    "Your brain has a very entertaining collection of fireworks.",

    "You're the friend a wizard would invite on a side quest.",

    "You're as comforting as a blanket with absolutely no itchy corners.",

    "Your presence is a free upgrade to the good seats.",

    "You're the reason a rubber duck would learn to dance.",


    // 71 - 80

    "You make awkward silences feel like dramatic pauses.",

    "You're the delightful exception to Murphy's law.",

    "Your ideas could give a light bulb an inferiority complex.",

    "You're the perfect amount of weird, like a dinosaur in a bow tie.",

    "You have the energy of a birthday party that serves breakfast.",

    "You're the special ingredient nobody can quite identify but everybody loves.",

    "Your style could convince a scarecrow to change careers.",

    "You're the squeaky-clean whiteboard before a brilliant idea.",

    "You make a rainy day feel like it has a secret snack drawer.",

    "You're the golden ticket in a box of ordinary granola bars.",


    // 81 - 90

    "If enthusiasm were a kite, yours would need air traffic control.",

    "You're the tiny umbrella that makes a glass of juice fancy.",

    "Your friendliness could negotiate peace between two stubborn shopping carts.",

    "You're the reason a playlist gets a second volume.",

    "You're more entertaining than a squirrel attempting parkour.",

    "Your smile has the enthusiasm of a freshly opened bag of chips.",

    "You're the human equivalent of getting every green light.",

    "A museum of excellent humans would put you near the entrance.",

    "You make life feel like a board game with extra turns.",

    "You're the unexpectedly good pen in a drawer full of duds.",


    // 91 - 100

    "Your personality is a fruit salad with absolutely no disappointing melon.",

    "You're the reason a tiny dinosaur would wear a party hat.",

    "If good company were a currency, you'd be a very fancy bank.",

    "You're as memorable as a llama in a business meeting.",

    "Your optimism could convince a toaster to dream bigger.",

    "You're the little victory that deserves a ridiculously large medal.",

    "You're the secret ingredient in a recipe called a good day.",

    "Your presence makes even a plain bagel feel like a celebration.",

    "You're the reason the imaginary applause button is worn out.",

    "You're a certified masterpiece with a bonus side of silliness."

];


/* ==========================================
   2. JOKE COLLECTION

   50 family-friendly jokes
========================================== */

const jokes = [

    // Joke 1
    {
        setup: "Why don't skeletons fight each other?",
        punchline: "They don't have the guts."
    },

    // Joke 2
    {
        setup: "What do you call a bear with no teeth?",
        punchline: "A gummy bear!"
    },

    // Joke 3
    {
        setup: "Why did the scarecrow win an award?",
        punchline: "He was outstanding in his field."
    },

    // Joke 4
    {
        setup: "What do you call a fake noodle?",
        punchline: "An impasta!"
    },

    // Joke 5
    {
        setup: "Why did the bicycle fall over?",
        punchline: "It was two-tired."
    },

    // Joke 6
    {
        setup: "What do clouds wear under their clothes?",
        punchline: "Thunderwear!"
    },

    // Joke 7
    {
        setup: "Why couldn't the leopard play hide-and-seek?",
        punchline: "Because he was always spotted."
    },

    // Joke 8
    {
        setup: "What do you call cheese that isn't yours?",
        punchline: "Nacho cheese!"
    },

    // Joke 9
    {
        setup: "Why did the computer go to the doctor?",
        punchline: "It had a virus."
    },

    // Joke 10
    {
        setup: "What do you call a sleeping dinosaur?",
        punchline: "A dino-snore."
    },

    // Joke 11
    {
        setup: "Why are elevator jokes so good?",
        punchline: "They work on many levels."
    },

    // Joke 12
    {
        setup: "What did one ocean say to the other ocean?",
        punchline: "Nothing. They just waved."
    },

    // Joke 13
    {
        setup: "Why was the math book sad?",
        punchline: "It had too many problems."
    },

    // Joke 14
    {
        setup: "What do you call a pile of cats?",
        punchline: "A meowtain!"
    },

    // Joke 15
    {
        setup: "Why don't eggs tell jokes?",
        punchline: "They might crack each other up."
    },

    // Joke 16
    {
        setup: "What kind of tree fits in your hand?",
        punchline: "A palm tree."
    },

    // Joke 17
    {
        setup: "Why was the broom late?",
        punchline: "It overswept."
    },

    // Joke 18
    {
        setup: "What do you call a duck that loves fireworks?",
        punchline: "A firequacker!"
    },

    // Joke 19
    {
        setup: "Why did the cookie go to the hospital?",
        punchline: "Because it felt crummy."
    },

    // Joke 20
    {
        setup: "What do you call a cow with no legs?",
        punchline: "Ground beef."
    },

    // Joke 21
    {
        setup: "Why did the programmer quit his job?",
        punchline: "Because he didn't get arrays."
    },

    // Joke 22
    {
        setup: "Why do programmers prefer dark mode?",
        punchline: "Because light attracts bugs."
    },

    // Joke 23
    {
        setup: "Why did the smartphone need glasses?",
        punchline: "It lost its contacts."
    },

    // Joke 24
    {
        setup: "Why did the keyboard need a vacation?",
        punchline: "It was losing control."
    },

    // Joke 25
    {
        setup: "What is a computer's favorite snack?",
        punchline: "Microchips!"
    },

    // Joke 26
    {
        setup: "Why was the robot so tired?",
        punchline: "It had a hard drive."
    },

    // Joke 27
    {
        setup: "Why did the tomato turn red?",
        punchline: "It saw the salad dressing."
    },

    // Joke 28
    {
        setup: "What do you call a snowman in summer?",
        punchline: "A puddle."
    },

    // Joke 29
    {
        setup: "What did the zero say to the eight?",
        punchline: "Nice belt!"
    },

    // Joke 30
    {
        setup: "Why did the banana visit the doctor?",
        punchline: "It wasn't peeling well."
    },

    // Joke 31
    {
        setup: "What musical instrument is found in the bathroom?",
        punchline: "A tuba toothpaste."
    },

    // Joke 32
    {
        setup: "Why did the golfer bring two pairs of pants?",
        punchline: "In case he got a hole in one."
    },

    // Joke 33
    {
        setup: "Why are fish so smart?",
        punchline: "Because they live in schools."
    },

    // Joke 34
    {
        setup: "What do you call a dog that can do magic?",
        punchline: "A Labracadabrador!"
    },

    // Joke 35
    {
        setup: "What do you call a fashionable lawn?",
        punchline: "The grass is always greener on its runway."
    },

    // Joke 36
    {
        setup: "Why did the mushroom get invited to the party?",
        punchline: "Because he was a fungi."
    },

    // Joke 37
    {
        setup: "Why did the picture go to jail?",
        punchline: "It was framed."
    },

    // Joke 38
    {
        setup: "What is a pirate's favorite letter?",
        punchline: "You'd think R, but his first love is the C."
    },

    // Joke 39
    {
        setup: "Why can't your nose be twelve inches long?",
        punchline: "Because then it would be a foot."
    },

    // Joke 40
    {
        setup: "What did the left eye say to the right eye?",
        punchline: "Between us, something smells."
    },

    // Joke 41
    {
        setup: "Why was the calendar nervous?",
        punchline: "Its days were numbered."
    },

    // Joke 42
    {
        setup: "What do you call an alligator wearing a vest?",
        punchline: "An investigator!"
    },

    // Joke 43
    {
        setup: "Why did the orange stop rolling?",
        punchline: "It ran out of juice."
    },

    // Joke 44
    {
        setup: "What is a penguin's favorite relative?",
        punchline: "Aunt Arctica."
    },

    // Joke 45
    {
        setup: "Why was the belt arrested?",
        punchline: "For holding up a pair of pants."
    },

    // Joke 46
    {
        setup: "Why did the invisible man turn down the job offer?",
        punchline: "He couldn't see himself doing it."
    },

    // Joke 47
    {
        setup: "Why was the vacuum cleaner feeling unappreciated?",
        punchline: "Everyone expected it to pick up after them."
    },

    // Joke 48
    {
        setup: "Why did the pencil tell such great stories?",
        punchline: "It always had a point."
    },

    // Joke 49
    {
        setup: "What do you call a group of musical whales?",
        punchline: "An orca-stra."
    },

    // Joke 50
    {
        setup: "Why did the moon skip dinner?",
        punchline: "It was already full."
    }

];


/* ==========================================
   3. CORNER ICON COLLECTION
========================================== */

const icons = [

    // Animals
    "🐶", "🐱", "🐼", "🐨", "🦊",
    "🐸", "🐧", "🦉", "🦋", "🐝",
    "🦄", "🐙", "🦦", "🐢", "🦩",

    // Food
    "🍕", "🍔", "🍟", "🍩", "🍪",
    "🍉", "🍓", "🍒", "🥑", "🥨",
    "🍦", "🧁", "🥞", "🍿", "🥔",

    // Nature
    "🌻", "🌷", "🌵", "🌈", "☀️",
    "🌙", "⭐", "🌸", "🍀", "🌴",
    "🌊", "🍄", "❄️", "🌺", "🍁",

    // Activities
    "🎮", "🎨", "🎸", "🎵", "🎈",
    "🎉", "🎲", "🧩", "🎯", "🏆",
    "🚀", "🛸", "🪁", "🎪", "🎩",

    // Expressions
    "😎", "🥳", "😄", "🤩", "🤓",
    "😂", "😊", "😉", "😇", "🤠",

    // Decorative symbols
    "💛", "💜", "💚", "💙", "🧡",
    "✨", "💎", "👑", "💡", "🎁",
    "🪄", "💫", "🫶", "✌️", "🔥",

    // Technology and miscellaneous
    "🤖", "💻", "📷", "🕹️", "⌚",
    "🧸", "🛼", "🪩", "🧃", "☕"

];


/* ==========================================
   4. CORNER COLOR COLLECTION
========================================== */

const colors = [

    "#FFD166",
    "#FFADAD",
    "#BCE8D5",
    "#D9C5FF",
    "#A0C4FF",
    "#FFC6FF",
    "#CAFFBF",
    "#FDFFB6",
    "#FFB884",
    "#BDB2FF",
    "#9BF6FF",
    "#F4A7B9",
    "#C7E9B0",
    "#BDE0FE",
    "#E7C6FF",
    "#F9DCC4",
    "#FFE5A5",
    "#A8E6CF",
    "#FFAAA5",
    "#CDB4DB"

];


/* ==========================================
   5. DOM ELEMENTS
========================================== */

const card = document.getElementById("card");

const message = document.getElementById("message");

const punchline = document.getElementById("punch");

const dots = document.getElementById("dots");

const topCircle = document.getElementById("top");

const bottomCircle = document.getElementById("bottom");

const complimentButton =
    document.getElementById("compliment");

const jokeButton =
    document.getElementById("joke");

const progressBar =
    document.getElementById("progress");

const progressCount =
    document.getElementById("count");

const ranks =
    document.querySelectorAll(".rank");


/* ==========================================
   6. APPLICATION STATE
========================================== */

// Total number of available cards.

const totalCards = compliments.length + jokes.length;


// Delay before displaying a joke's punchline.

const punchlineDelay = 3000;


// Separate decks prevent repeated content.

let complimentDeck = [];

let jokeDeck = [];


// Track previous cards.

let previousCompliment = -1;

let previousJoke = -1;


// Track previous corner decorations.

let previousIcons = [];

let previousTopColor = "";

let previousBottomColor = "";


// Track the active joke timer.

let punchlineTimer = null;


// Store unique cards discovered by the user.

const discoveredCards = new Set();


/* ==========================================
   7. RANDOM ITEM SELECTION
========================================== */

// Select a random item from an array.

function randomItem(items) {

    const index = Math.floor(
        Math.random() * items.length
    );

    return items[index];

}


// Select a random item while excluding previous values.

function randomDifferent(items, excluded = []) {

    const availableItems = items.filter(
        item => !excluded.includes(item)
    );

    return randomItem(availableItems);

}


/* ==========================================
   8. FISHER-YATES SHUFFLE
========================================== */

// Shuffle an array into a randomized order.

function shuffle(items) {

    for (let i = items.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [items[i], items[j]] =
            [items[j], items[i]];

    }

    return items;

}


/* ==========================================
   9. CREATE A SHUFFLED DECK
========================================== */

function createDeck(collection, previousIndex) {

    // Generate an array containing all collection indexes.

    const deck = collection.map(
        (_, index) => index
    );


    // Randomize the order.

    shuffle(deck);


    // Prevent immediate repetition between rounds.

    const lastIndex = deck.length - 1;

    if (
        lastIndex > 0 &&
        deck[lastIndex] === previousIndex
    ) {

        [deck[0], deck[lastIndex]] =
            [deck[lastIndex], deck[0]];

    }

    return deck;

}


/* ==========================================
   10. RANDOMIZE CORNER DECORATIONS
========================================== */

function updateDecorations() {

    // Give each corner a distinct icon and refresh both on every draw.
    const topIcon = randomDifferent(icons, previousIcons);
    const bottomIcon = randomDifferent(icons, [...previousIcons, topIcon]);


    // The circles use different background colors.

    const topColor = randomDifferent(
        colors,
        [previousTopColor]
    );

    const bottomColor = randomDifferent(
        colors,
        [topColor, previousBottomColor]
    );


    // Apply the new decorations.

    topCircle.textContent = topIcon;

    bottomCircle.textContent = bottomIcon;

    topCircle.style.backgroundColor = topColor;

    bottomCircle.style.backgroundColor = bottomColor;


    // Remember these values for the next card.

    previousIcons = [topIcon, bottomIcon];

    previousTopColor = topColor;

    previousBottomColor = bottomColor;

}


/* ==========================================
   11. CANCEL PREVIOUS PUNCHLINE
========================================== */

// Prevent an old punchline from appearing when
// another compliment or joke has been selected.

function cancelPunchline() {

    clearTimeout(punchlineTimer);

    punchlineTimer = null;

    punchline.hidden = true;

    punchline.textContent = "";

    dots.hidden = true;

}


/* ==========================================
   12. UPDATE PLAYING CARD SYMBOLS
========================================== */

function updateRanks(type) {

    ranks.forEach(rank => {

        if (type === "compliment") {

            rank.innerHTML = "C<br>♥";

        } else {

            rank.innerHTML = "J<br>♣";

        }

    });

}


/* ==========================================
   13. UPDATE COLLECTION PROGRESS
========================================== */

function updateProgress(type, index) {

    // Begin a new collection round after
    // all 150 cards have been discovered.

    if (discoveredCards.size === totalCards) {

        discoveredCards.clear();

    }


    // Store the unique card identifier.

    discoveredCards.add(
        `${type}:${index}`
    );


    const discovered = discoveredCards.size;


    // Update the progress bar.

    progressBar.max = totalCards;

    progressBar.value = discovered;


    // Update the numerical progress.

    progressCount.textContent =
        `${discovered} / ${totalCards}`;

}


/* ==========================================
   14. CARD-DEALING ANIMATION
========================================== */

function animateCard() {

    // Respect the user's reduced-motion preference.

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        return;

    }


    // Remove the animation class.

    card.classList.remove("deal");


    // Force the browser to recalculate the layout.

    void card.offsetWidth;


    // Restart the animation.

    card.classList.add("deal");

}


/* ==========================================
   15. DISPLAY A COMPLIMENT
========================================== */

function showCompliment(index, initial = false) {

    // Stop any pending joke punchline.

    cancelPunchline();


    // Set the card type.

    card.dataset.type = "compliment";


    // Update playing card symbols.

    updateRanks("compliment");


    // Display the selected compliment.

    message.textContent = compliments[index];


    // Track the selected compliment.

    previousCompliment = index;


    // Randomize the corner decorations.

    updateDecorations();


    // Update the progress tracker.

    updateProgress("compliment", index);


    // Animate unless this is the initial card.

    if (!initial) {

        animateCard();

    }

}


/* ==========================================
   16. GENERATE A COMPLIMENT
========================================== */

function generateCompliment() {

    // Refill the deck when all compliments
    // have been displayed.

    if (complimentDeck.length === 0) {

        complimentDeck = createDeck(
            compliments,
            previousCompliment
        );

    }


    // Remove the next compliment from the deck.

    const index = complimentDeck.pop();


    // Display the compliment.

    showCompliment(index);

}


/* ==========================================
   17. DISPLAY A JOKE
========================================== */

function showJoke(index) {

    // Cancel any previous joke timer.

    cancelPunchline();


    // Select the joke object.

    const selectedJoke = jokes[index];


    // Change the card type.

    card.dataset.type = "joke";


    // Update playing card symbols.

    updateRanks("joke");


    // Display the setup immediately.

    message.textContent = selectedJoke.setup;


    // Display the waiting indicator.

    dots.hidden = false;


    // Track the selected joke.

    previousJoke = index;


    // Update decorations and progress.

    updateDecorations();

    updateProgress("joke", index);

    animateCard();


    // Reveal the punchline after three seconds.

    punchlineTimer = setTimeout(() => {

        // Hide the waiting indicator.

        dots.hidden = true;


        // Display the joke's punchline.

        punchline.textContent =
            selectedJoke.punchline;

        punchline.hidden = false;


        // Clear the timer reference.

        punchlineTimer = null;

    }, punchlineDelay);

}


/* ==========================================
   18. GENERATE A JOKE
========================================== */

function generateJoke() {

    // Refill the joke deck when it is empty.

    if (jokeDeck.length === 0) {

        jokeDeck = createDeck(
            jokes,
            previousJoke
        );

    }


    // Remove the next joke from the deck.

    const index = jokeDeck.pop();


    // Display the selected joke.

    showJoke(index);

}


/* ==========================================
   19. EVENT LISTENERS
========================================== */

// Generate a compliment when the first button is clicked.

complimentButton.addEventListener(
    "click",
    generateCompliment
);


// Generate a joke when the second button is clicked.

jokeButton.addEventListener(
    "click",
    generateJoke
);


/* ==========================================
   20. APPLICATION INITIALIZATION
========================================== */

// Prepare the two randomized decks.

complimentDeck = createDeck(
    compliments,
    previousCompliment
);

jokeDeck = createDeck(
    jokes,
    previousJoke
);


// Remove the first compliment because it
// will automatically appear on page load.

complimentDeck = complimentDeck.filter(
    index => index !== 0
);


// Display the welcome compliment.

showCompliment(0, true);
