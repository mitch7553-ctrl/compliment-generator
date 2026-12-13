"use strict";

/* =========================================
   1. COMPLIMENT COLLECTION

   100 unique compliments.
   5 categories with 20 compliments each.
========================================= */

const compliments = [

    // CATEGORY 1: KINDNESS AND ENCOURAGEMENT (1–20)

    "You are capable of more than you realize.",
    "The world is a better place with you in it.",
    "Your kindness makes a bigger difference than you know.",
    "You have an incredible ability to overcome challenges.",
    "Your unique perspective is something to celebrate.",
    "You are making progress, even when it doesn't feel like it.",
    "Your determination is truly inspiring.",
    "You bring something special to every room you enter.",
    "You deserve to be proud of how far you've come.",
    "Your creativity makes the ordinary extraordinary.",
    "You are stronger than you give yourself credit for.",
    "Your willingness to learn is one of your greatest strengths.",
    "You don't have to be perfect to be extraordinary.",
    "Someone appreciates you more than you realize.",
    "Your potential is greater than your doubts.",
    "You have the courage to create positive change.",
    "Your effort matters, even when nobody is watching.",
    "You have so many wonderful qualities worth celebrating.",
    "Every small step you take is something to be proud of.",
    "You are enough, exactly as you are.",

    // CATEGORY 2: FAMILY-FRIENDLY HUMOR (21–40)

    "You're the human equivalent of finding an extra fry at the bottom of the bag.",
    "If being awesome were a sport, you'd have your own cereal box.",
    "You're cooler than the other side of the pillow.",
    "You have the kind of energy that makes even Mondays reconsider their attitude.",
    "If you were a potato, you'd be a spectacular tater tot.",
    "You're proof that the universe occasionally gets its recipes exactly right.",
    "Your smile could probably get a stubborn printer to work.",
    "You're more delightful than a perfectly timed sneeze that actually happens.",
    "If good vibes were Wi-Fi, you'd have full bars everywhere.",
    "You're the plot twist that makes an ordinary day worth watching.",
    "Even a grumpy cat would consider sharing its favorite chair with you.",
    "You're like a bonus level in a game nobody knew had bonus levels.",
    "Your personality has more sparkle than a freshly cleaned spoon.",
    "You deserve a standing ovation from a room full of penguins.",
    "You're the kind of person a golden retriever would write a song about.",
    "If you were a browser tab, you'd be the one I actually meant to keep open.",
    "You're as satisfying as peeling the protective film off a new gadget.",
    "You're so delightful, even the elevator music would change to your theme song.",
    "You're the unexpected cookie in a tin that usually contains sewing supplies.",
    "If compliments were pancakes, you'd deserve the whole stack.",

    // CATEGORY 3: CONFIDENCE AND GROWTH (41–60)

    "You can be a work in progress and a masterpiece at the same time.",
    "Your quiet persistence is just as impressive as a big victory.",
    "You have a talent for turning uncertainty into opportunity.",
    "Your courage shows up in the small things you do every day.",
    "You bring your own kind of brilliance to the table.",
    "You have permission to take up space and shine.",
    "Your willingness to try again says a lot about your character.",
    "You are building something wonderful, one small decision at a time.",
    "You have the strength to change your mind and the wisdom to grow.",
    "Your best qualities aren't measured by how busy you are.",
    "You can make meaningful progress at your own pace.",
    "You have an impressive ability to learn from the unexpected.",
    "Your curiosity is a compass worth trusting.",
    "You deserve the same patience you give to others.",
    "You bring more to the world than any checklist could capture.",
    "Your imperfections make your story wonderfully human.",
    "You are allowed to celebrate the things that seem small to everyone else.",
    "Your resilience has its own quiet kind of power.",
    "You don't need permission to be proud of yourself.",
    "You have something valuable to offer before you have everything figured out.",

    // CATEGORY 4: CREATIVITY AND PERSONALITY (61–80)

    "Your imagination makes the world a little less ordinary.",
    "You notice the lovely details that other people might miss.",
    "Your ideas have a way of opening new windows in familiar rooms.",
    "You have a gift for making complicated things feel approachable.",
    "Your sense of wonder is a rare and wonderful thing.",
    "You make curiosity look like an adventure.",
    "Your perspective adds a color nobody else thought to use.",
    "You have a knack for finding interesting possibilities in everyday things.",
    "Your originality is refreshing in a world full of copies.",
    "You make the process of figuring things out feel worthwhile.",
    "Your enthusiasm is a wonderful invitation to explore.",
    "You have the kind of imagination that deserves its own little universe.",
    "Your questions are often just as valuable as your answers.",
    "You make room for ideas that haven't found their voice yet.",
    "You have a wonderful way of connecting dots others don't see.",
    "Your personality is a lovely combination of unexpected ingredients.",
    "You remind people that there's more than one way to do something well.",
    "Your thoughtful observations make conversations richer.",
    "You have a talent for making the familiar feel fresh.",
    "The world needs more of your particular flavor of interesting.",

    // CATEGORY 5: EVERYDAY MAGIC (81–100)

    "You make ordinary moments feel a little more special.",
    "Your presence is like a warm mug on a chilly morning.",
    "You have a way of making people feel included.",
    "The little things you do can leave a lasting impression.",
    "You bring a little sunshine without needing to announce it.",
    "You are the kind of company that makes time feel well spent.",
    "Your thoughtfulness is a gift that doesn't need wrapping paper.",
    "You make the world feel a little more welcoming.",
    "Your laughter is a lovely addition to any day.",
    "You deserve days filled with good snacks and even better company.",
    "You bring warmth to places that could use a little more of it.",
    "You have a way of making simple things memorable.",
    "Your genuine interest in others is something special.",
    "You are worth celebrating on the most ordinary Tuesday.",
    "Your small acts of kindness can travel farther than you imagine.",
    "You make being yourself look like a wonderful idea.",
    "Your presence can be a little pocket of calm in a busy world.",
    "You deserve to enjoy the good things without feeling you have to earn them.",
    "You are a delightful chapter in the stories of the people you meet.",
    "You make today a little brighter just by being part of it."

];


/* =========================================
   2. CATEGORY THEMES
========================================= */

const themes = [

    {
        name: "A little kindness",
        key: "kindness",
        emojis: [
            "💛", "☀️", "🌻", "🫶", "✨"
        ]
    },

    {
        name: "A little laughter",
        key: "funny",
        emojis: [
            "🍟", "🥳", "😎", "🦦", "🥔",
            "🌈", "🖨️", "😄", "📶", "🎬",
            "🐈", "🎮", "✨", "🐧", "🐶",
            "💻", "🎁", "🎵", "🍪", "🥞"
        ]
    },

    {
        name: "A confidence boost",
        key: "confidence",
        emojis: [
            "🚀", "🌟", "💪", "🦋", "🏆"
        ]
    },

    {
        name: "Creative energy",
        key: "creative",
        emojis: [
            "🎨", "💡", "🪄", "🧩", "🌱"
        ]
    },

    {
        name: "Everyday magic",
        key: "everyday",
        emojis: [
            "🌷", "☕", "🌈", "🍓", "💖"
        ]
    }

];


/* =========================================
   3. DOM ELEMENTS
========================================= */

// Select the HTML elements that JavaScript controls.

const complimentText =
    document.getElementById("compliment-text");

const generateButton =
    document.getElementById("generate-btn");

const display =
    document.getElementById("compliment-display");

const content =
    document.getElementById("compliment-content");

const categoryTag =
    document.getElementById("category-tag");

const emoji =
    document.getElementById("compliment-emoji");

const progress =
    document.getElementById("compliment-progress");

const progressCount =
    document.getElementById("progress-count");

const sparkleLayer =
    document.getElementById("sparkle-layer");


// Detect whether the user prefers reduced animations.

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* =========================================
   4. APPLICATION STATE
========================================= */

// Each category contains 20 compliments.

const groupSize = 20;

// Stores the indexes of compliments not yet displayed.

let remaining = [];

// Tracks the most recently displayed compliment.

let previousIndex = -1;

// Tracks the number of compliments discovered.

let discovered = 0;


/* =========================================
   5. FISHER-YATES SHUFFLE
========================================= */

// Randomizes an array without introducing duplicates.

function shuffle(items) {

    for (let i = items.length - 1; i > 0; i--) {

        // Generate a random index between 0 and i.

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        // Swap the two array elements.

        [items[i], items[j]] = [items[j], items[i]];

    }

    return items;

}


/* =========================================
   6. START A NEW ROUND
========================================= */

function startRound() {

    // Create an array of indexes from 0 to 99.
    // Shuffle the array into a random order.

    remaining = shuffle(
        compliments.map((_, index) => index)
    );

    // Reset the progress counter.

    discovered = 0;

    // Prevent the final compliment from the previous
    // round from immediately repeating.

    const last = remaining.length - 1;

    if (
        remaining[last] === previousIndex &&
        last > 0
    ) {

        const swapIndex = Math.floor(
            Math.random() * last
        );

        [remaining[last], remaining[swapIndex]] =
            [remaining[swapIndex], remaining[last]];

    }

}


/* =========================================
   7. DISPLAY A COMPLIMENT
========================================= */

function showCompliment(index, animate = true) {

    // Update application state.

    previousIndex = index;

    discovered++;


    // Determine which of the five categories
    // the selected compliment belongs to.

    const theme = themes[
        Math.floor(index / groupSize)
    ];


    // Select the appropriate emoji.

    const emojiIndex =
        (index % groupSize) % theme.emojis.length;


    // Update the card's color theme.

    display.dataset.theme = theme.key;


    // Update the category label and emoji.

    categoryTag.textContent = theme.name;

    emoji.textContent = theme.emojis[emojiIndex];


    // Display the selected compliment.

    complimentText.textContent = compliments[index];

    complimentText.scrollTop = 0;


    // Update the progress tracker.

    progress.max = compliments.length;

    progress.value = discovered;

    progress.textContent =
        `${discovered} of ${compliments.length}`;


    // Format the progress counter as 01 / 100.

    progressCount.textContent =
        `${String(discovered).padStart(2, "0")} / ${compliments.length}`;


    // Trigger animations unless reduced motion is enabled.

    if (animate && !reducedMotion.matches) {

        animateCompliment();

        createSparkles();

    }

}


/* =========================================
   8. GENERATE A NEW COMPLIMENT
========================================= */

function generateCompliment() {

    // If all 100 compliments have been displayed,
    // start another randomized round.

    if (remaining.length === 0) {

        startRound();

    }


    // Remove the next index from the shuffled array.
    // Removing it prevents repetition during the round.

    const nextIndex = remaining.pop();


    // Display the selected compliment.

    showCompliment(nextIndex);

}


/* =========================================
   9. COMPLIMENT REVEAL ANIMATION
========================================= */

function animateCompliment() {

    // Remove the previous animation class.

    content.classList.remove("fade-in");


    // Force the browser to recalculate the layout.
    // This allows the animation to restart.

    void content.offsetWidth;


    // Replay the animation.

    content.classList.add("fade-in");

}


/* =========================================
   10. SPARKLE PARTICLE ANIMATION
========================================= */

function createSparkles() {

    // Remove any remaining particles from
    // the previous animation.

    sparkleLayer.replaceChildren();


    // Generate nine decorative particles.

    for (let i = 0; i < 9; i++) {

        const sparkle = document.createElement("span");


        // Calculate the direction of each particle.

        const angle = (i / 9) * Math.PI * 2;


        // Randomize its travel distance.

        const distance = 65 + Math.random() * 55;


        // Apply the sparkle CSS class.

        sparkle.className = "sparkle";


        // Alternate between two sparkle shapes.

        sparkle.textContent =
            i % 2 === 0 ? "✦" : "✧";


        // Calculate horizontal movement.

        sparkle.style.setProperty(
            "--dx",
            `${Math.cos(angle) * distance}px`
        );


        // Calculate vertical movement.

        sparkle.style.setProperty(
            "--dy",
            `${Math.sin(angle) * distance}px`
        );


        // Rotate the particle during its animation.

        sparkle.style.setProperty(
            "--spin",
            `${i * 35}deg`
        );


        // Automatically remove the particle when
        // the animation has finished.

        sparkle.addEventListener(
            "animationend",
            () => sparkle.remove(),
            { once: true }
        );


        // Add the particle to the animation layer.

        sparkleLayer.appendChild(sparkle);

    }

}


/* =========================================
   11. APPLICATION INITIALIZATION
========================================= */

// Prepare the first randomized round.

startRound();


// Remove the welcome compliment from the shuffled
// collection because it will be displayed first.

remaining = remaining.filter(
    index => index !== 0
);


// Display the welcome compliment without animation.

showCompliment(0, false);


// Listen for button clicks.

generateButton.addEventListener(
    "click",
    generateCompliment
);