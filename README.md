# Good Vibes Club — Happiness Deck

Draw a card for a quirky compliment or a family-friendly joke. The app includes 100 compliments and 50 jokes, all built into the page.

## Getting started

Download or clone the repository, then open `index.html` in your browser. The app runs offline without a server, build step, or package installation.

## How to play

- Choose **♥ Compliment** to draw a new compliment.
- Choose **♣ Joke** to see the setup. The punchline appears three seconds later.
- Draw another card at any time to skip a pending punchline.

Each deck shuffles separately. Once you’ve seen every card in one deck, that deck reshuffles, even if you’re still working through the other one.

**Cards discovered** counts unique cards across both decks. After you reach 150, the next draw starts a new round. Refreshing the page resets your progress.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Playing card, buttons, and progress indicator |
| `style.css` | Responsive layout, pastel colors, and reduced-motion support |
| `script.js` | Card content, shuffling, punchline timing, and progress tracking |
| `favicon.svg` | Midnight Blue playing-card icon for the browser tab |

## Customization

Edit the `compliments` and `jokes` arrays in `script.js` to add cards. Each compliment is a string. Each joke has a `setup` and a `punchline`.

To change how long the app waits before revealing a punchline, set `punchlineDelay` in milliseconds. The default is `3000`.
