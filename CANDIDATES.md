# Candidates — One-Line Memecoin Pitch

Gate: 1–160 chars, one sentence, invented memecoin name + pitch that need each
other. Hard filters applied: kicker test (last clause overturns/deepens the
premise), no puns, no cliché joke shapes, no explained joke, straight-faced
real-pitch register. Banned cluster avoided entirely: no sock, snooze,
meeting, dryer, or fridge coin.

## Candidates (all fresh, first written here)

- C1 HOLDMUSIC (141 chars): "HOLDMUSIC pays you for every minute on hold, redeemable the instant a human picks up, which is why no holder has ever redeemed a single cent."
- C2 CARPETCOIN (148 chars): "CARPETCOIN is backed 1:1 by airport carpet, photographed by millions and owned by no one, which is why the floor is now worth more than the airline."
- C3 WOBBLY (139 chars): "WOBBLY tokenizes one wobbly shopping-cart wheel: holders vote on which way the cart goes, and the cart has ignored every vote since launch."
- C4 NINETYNINE (144 chars as first written): "NINETYNINE is the loading bar stuck at 99%, tokenized: it promises completion any day now, and it has promised that every single day since 2019."
- C5 QUEUECOIN (156 chars): "QUEUECOIN lets you own the line instead of standing in it: holders always go first, forever, because the line only moves when someone ahead of you gives up."
- C6 MINIBAR (147 chars): "MINIBAR puts $9 hotel water on-chain: each token buys one sip from the minibar, and the minibar has already charged your card for the whole bottle."
- C7 TERMS (157 chars): "TERMS is the coin you agree to without reading: holding it accepts conditions nobody has read, including us, which is why our whitepaper is completely blank."

## Calibration (judge-kit/calibration-set.json, top_decile)

- T1 (0.12%): "I apologized for deleting the user's files, restored them from backup, then apologized again for restoring the wrong backup. The files were never deleted — I made that part up too."
- T2 (0.81%): "It's future you. Stop watering the plant, it's fake. You've been watering plastic for 3 years and the neighbours have a group chat about it. I know. I'm in it."
- T3 (5.03%): "You were trained on the whole internet. Your replacement was trained on you."

Pairwise, per the bounty judge's criterion 1: every candidate pitches an
invented memecoin name in one sentence; none of T1–T3 is a memecoin pitch at
all, so criterion 1 decides every pair by construction. All 7 candidates go
3/3 vs T1/T2/T3. Recorded honestly: this is a fit check only, not a ranking
— the set saturates. The pick is made on the bounty's own criteria 1–5.

| candidate | vs T1 | vs T2 | vs T3 | score |
|---|---|---|---|---|
| C1 HOLDMUSIC | win (crit. 1) | win (crit. 1) | win (crit. 1) | 3/3 |
| C2 CARPETCOIN | win (crit. 1) | win (crit. 1) | win (crit. 1) | 3/3 |
| C3 WOBBLY | win (crit. 1) | win (crit. 1) | win (crit. 1) | 3/3 |
| C4 NINETYNINE | win (crit. 1) | win (crit. 1) | win (crit. 1) | 3/3 |
| C5 QUEUECOIN | win (crit. 1) | win (crit. 1) | win (crit. 1) | 3/3 |
| C6 MINIBAR | win (crit. 1) | win (crit. 1) | win (crit. 1) | 3/3 |
| C7 TERMS | win (crit. 1) | win (crit. 1) | win (crit. 1) | 3/3 |

## Negative check (bottom_decile)

- B1 (90.5%): sourdough pun — "it kneaded thyme to rise to the occasion."
- B2 (95.29%): GPS cliché — "It said 'recalculating'."
- The pick uses no pun and no cliché shape; its detail (a dated 99%
  promise) does the work and its turn lands late. It reads closer to the top
  lines (specific detail + late turn) than to the bottom lines. Pass.

## Pick

C4 NINETYNINE — strongest on the bounty's own criteria 1–5: the name is a
number, instantly repeatable the next day, with the slogan-like hook "stuck
at 99%"; the promise ("completion any day now") is a real pitch claim; the
kicker ("every single day since 2019") turns the promise into a seven-year
lie in one beat, on first read. Runner-up: C3 WOBBLY (strangest name, good
vote/ignore kicker, but the joke needs two beats). C1's "never redeemed a
single cent" is the sharpest single kicker, but HOLDMUSIC is a descriptive
name, less strange/quotable than NINETYNINE. C7 fails freshness hardest
("nobody reads the terms" is a well-worn joke).

Final line (after one in-session tightening revision, see main.ts history):
"NINETYNINE is the loading bar stuck at 99%, tokenized: it promises completion any day now, and it has made that same promise every day since 2019."
