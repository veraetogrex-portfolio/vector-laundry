# VECTOR Laundry — Start a Wash: Machines, My wash & Receipts

**Laundry app starts Washer 04 with one tap.**

![VECTOR Laundry — Start a Wash: Machines, My wash & Receipts preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-laundry/start-wash](https://veraetogrex-portfolio.github.io/vector-laundry/start-wash/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-laundry/start-wash/mockup/vector-laundry-start-wash.html)

A self-service laundry app on frosted glass over the laundromat: start a paid washer and watch the drum turn behind the glass, see when the wash ends on the cycle bar, open the receipt line by line. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The app opens on Machines at Linden Laundry, 214 Elm Street, Tue, Dec 22 · 14:02. Washer 04 in row B is paid ($5.00 at 14:01) and ready: its front photo shows folded laundry behind the closed door, the door lock is off and the panel reads 04 · Ready to start · Program time 27:00 · Ends 14:29 if started now.
- Click Start wash (or press Enter on it): the lock on the door ring lights amber, the glass disc with the drum and the laundry turns 34° — the laundry lifts and falls — and the drum keeps rocking. The pill becomes Washing, the timer counts down from 27:00, the button gives way to Washing · door locked, and the header chip, the 04 tile and Today follow.
- Click My wash: the session of Washer 04 with the time left, Started 14:02 · Ends 14:29 and the Wash / Rinse / Spin bar, 14 + 8 + 5 min, the current Wash lit.
- Click Finish time: the clock comes in under the bar left to right — 14:02, 14:10, 14:16, 14:20, 14:24, 14:29 — the highlight stays on Wash and Ready at 14:29 lands at the right end. Phases brings the durations back.
- Click Receipts: the December payments, Dec 22 · Washer 04 · $5.00 selected, with the receipt of that wash and a photo of the same machine.
- Click Price details: the row folds open into Quick wash $4.50 and Extra rinse $0.50, and Paid $5.00 stays under them.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `start-wash/index.html`, or copy the three files from `start-wash/` into your project.

## License

MIT
