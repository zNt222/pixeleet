export const en = {
  nav: { home: "Home", games: "Our Games", guides: "Guides", tv: "YouTube", about: "About", contact: "Contact" },
  ui: {
    dark: "Dark mode", light: "Light mode",
    language: "Language", start: "Start", play: "Play", surprise: "Surprise me", off: "Shut down",
    off1: "It's now safe to turn off", off2: "your computer.", off3: "Or click to keep playing",
    minimize: "Minimize to the desktop", maximize: "Maximize window", restore: "Restore window", close: "Close window",
    full: "Full screen", pause: "Pause the background video", resume: "Play the background video", command: "Command",
    instagram: "Follow on Instagram", youtube: "Subscribe on YouTube",
  },
  gate: { choose: "choose which version of the site to browse", institutional: "institutional version", pixeleet: "pixeleet version", change: "Change version", more: "Read more" },
  land: {
    tagline: "A club of gamers since the early nineties. For those who remember a livelier internet, and games without a battle pass.",
    enter: "Enter the Society", help: "Type a name and press Enter:", bad: "Bad command or file name. Type help.",
    opening: "Opening", welcome: "Welcome back.", popup: "You asked for it.",
  },
  home: {
    intro: "You are in the home of The Pixeleet Society, a club of gamers since the early nineties. Here are our articles, the games we make, and guides to bring old consoles back to life. Take your time.",
    articles: "Articles", rest: "And the rest", recent: "Recent articles", count: "Articles" },
  games: {
    article: "Read the article", shots: "Screenshots",
    intro: "Pick a cabinet, drop a coin and play. The coins are on us.", previous: "Previous game", next: "Next game",
    beta: "Beta", betaText: "All our games are still in beta. We keep updating them, and your feedback helps: tell us what works, what breaks and what's missing.", feedback: "Leave feedback",
    title: "Our games", now: "Play now", itch: "Page on itch.io", soon: "Coming soon", loading: "Loading", launch: "Launch game",
    count: "Games", enlarge: "Enlarge picture", size: "Download", controls: "Controls", genre: "Genre", characters: "Characters", languages: "Languages",
  },
  tv: {
    title: "Pixeleet TV", intro: "Old games, played in silence. Take one off the shelf.", ident: "Pick a game from the shelf",
    shelf: "Games on the shelf", watch: "Watch on YouTube", prev: "Previous channel", next: "Next channel", play: "Play", count: "Videos",
  },
  about: {
    title: "A club with no place on social media",
    p1: "The Pixeleet Society is a club of gamers, active since the early nineties. We don't find our place on today's platforms, where everything looks alike, scrolls past and leaves nothing behind.",
    p2: "We remember the internet as somewhere else: more beautiful, sparkling, full of new ideas. Every site was a world of its own, made by someone who felt like trying. Today's flatness has nothing to do with it.",
    p3: "We are attached to a kind of gaming that has all but disappeared. Now everything is a battle pass or a paid DLC, and along the way the spirit of play got lost. This is where we keep it.",
    link: "Try our games",
    props: [["Type", "Club of gamers"], ["Active since", "Early 1990s"], ["Runs on", "Enthusiasm"], ["Programmers", "0"], ["Battle passes", "0"]],
    beliefs: [
      ["The internet was a place", "You went there, got lost, and found something you weren't looking for. This site still tries to work that way."],
      ["Just the game", "Press play and you're in. No seasons, no shop, nothing cut out to be sold separately."],
      ["Made by players", "We are not programmers. When we put a game together, we make the thing we wanted to play."],
      ["The door is open", "You didn't have to be there. If you miss that internet, or wish you had seen it, you're in the right place."],
    ],
  },
  contact: {
    window: "New message", title: "Write to us", intro: "A question, a memory, a game we should all be playing. Say hello.",
    name: "Name", email: "Email", message: "Message", send: "Send message", sending: "Sending message",
    noName: "Enter a name, or a handle.", noEmail: "Enter an email address we can reply to, like you@example.com.", noMessage: "Write a message before sending.",
    sent: "Message sent. We will write back.", handed: "Your email app should now have the message ready to send. If nothing opened, write to", failed: "The message did not go through. Try again, or write to",
    find: "Find us on", notes: { itch: "Our games", instagram: "Pictures and clips", youtube: "Silent gameplay", discord: "Come and talk" },
  },
  post: { all: "All articles", next: "Next" },
  lang: { window: "Language Setup", title: "Choose a language", busy: "Translating" },
  pop: {
    off: "Turn off pop-ups", on: "Turn pop-ups back on",
    marquee: "*** CONGRATULATIONS *** you clicked on the internet *** CONGRATULATIONS ***", visitor: "Visitor 1337!",
    prize: "So is everybody else. The prize is that we are all here.", claim: "Claim nothing",
    warning: "Warning", virus: "was found on this computer. It cannot be removed.", keep: "Keep it",
    ram: "This computer could use more memory. Download some?", ramGo: "Download more RAM", ramDone: "0 MB installed. Feels faster, though.",
    call: "> welcome back\n> 3 friends online\n> your turn, player 2",
    links: "Our corner of the web", best: "best viewed with friends", made: "made by players",
  },
  lost: { window: "Error", title: "File not found", text: "There is no page at this address. Check it for typos, or start again from Home.", go: "Go to Home" },
};

export type Dict = typeof en;
