// config/eventsConfig.js
// Passes for live events, the quarterly crypto seminar and weekend classes in the Lecture
// Theater. Each pass is for one event or one class, bought through the catalogue cart.
// Seminar access tiers include everything in the tiers below them.

export const EVENT_KINDS = ["event", "seminar", "class"];

// What each kind of event sells. `rank` orders seminar tiers; `gives` is what the pass opens.
export const PASSES = {
  event: {
    pass: { label: "Event pass", priceUsd: 200, rank: 1, gives: ["text", "podcast", "stream", "recording"] },
  },
  class: {
    // Weekend classes: members with an active mentorship plan get everything without a pass.
    text: { label: "Weekend class: text pass", priceUsd: 100, rank: 1, gives: ["text"] },
    video: { label: "Weekend class: video pass", priceUsd: 150, rank: 2, gives: ["text", "stream", "recording"] },
    // No longer sold; kept so tickets bought before December 2026 still open the live class.
    support: { label: "Weekend class ticket: live class", priceUsd: 100, rank: 1, gives: ["text", "stream"], retired: true },
  },
  seminar: {
    text: { label: "Common access (text)", priceUsd: 100, rank: 1, gives: ["text"] },
    podcast: { label: "Standard access (voice podcast)", priceUsd: 300, rank: 2, gives: ["text", "podcast"] },
    stream: { label: "Elite access (live video stream)", priceUsd: 700, rank: 3, gives: ["text", "podcast", "stream", "recording"] },
    seat: { label: "VIP access (seat at the venue)", priceUsd: 1500, rank: 4, seat: true, gives: ["text", "podcast", "stream", "recording", "venue"] },
    "pack-starter": { label: "Starter pack", priceUsd: 4000, rank: 5, seat: true, travel: true, includes: "Event seat, economy flight, 4-star hotel and meals", gives: ["text", "podcast", "stream", "recording", "venue", "travel"] },
    "pack-returner": { label: "Returner pack", priceUsd: 6000, rank: 6, seat: true, travel: true, includes: "Event seat, economy flight, 5-star hotel and meals", gives: ["text", "podcast", "stream", "recording", "venue", "travel"] },
    "pack-high": { label: "High profile pack", priceUsd: 10000, rank: 7, seat: true, travel: true, includes: "Front-row event seat, first-class flight, 5-star hotel and meals", gives: ["text", "podcast", "stream", "recording", "venue", "travel"] },
    "pack-vip": { label: "VIP pack", priceUsd: 15000, rank: 8, seat: true, travel: true, includes: "VIP-section event seat, first-class flight, 5-star hotel and meals", gives: ["text", "podcast", "stream", "recording", "venue", "travel"] },
  },
};

export const EVENTS_TERMS = [
  "Each pass is for the one event or class it names. It isn't a subscription and has no cash value.",
  "Seminar access tiers include everything in the tiers below them. In-person seats are limited; if the last seat goes before your payment confirms, your payment for it is refunded in Bitcoin.",
  "If MetaTrader X cancels an event or class, passes for it are refunded in Bitcoin. Travel packs follow the refund terms shown on their event.",
  "Links to streams, podcasts and recordings are for you alone. Sharing them can end your access.",
];
