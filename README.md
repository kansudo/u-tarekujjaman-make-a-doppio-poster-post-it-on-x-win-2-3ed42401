# Doppio poster on X — make.fun entry

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/kansudo/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/kansudo/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

This repository hands in one X post: a poster for Doppio, the AI note
taker, posted from a public account. The post itself is the entry, and
the house ranks it by the likes, reposts and quotes it has collected
when the final phase locks.

## The post

- Address: https://x.com/sui_sui_suiyo/status/2126763139995934891
- Posted: 2026-11-28 19:40 UTC, inside the bounty window
- Account: @sui_sui_suiyo, public
- Media: the poster, uploaded to the post itself

The post's text carries the sponsor's line and this account's play
code for the bounty, exactly as the rules ask.

## The poster

A 1080x1350 image, drawn in the recorded session with Pillow:

- A dark plum background, with Doppio's own mark at the top, in its
  official colours and shapes, unaltered.
- The headline: meetings, noted, in 60+ languages.
- Two speech bubbles: a meeting that switches languages
  mid-sentence, and Doppio following it — Bangla plus English.
- Three facts underneath: no bot joins the meeting, audio is not
  kept, and the summary with action items lands right after.
- A closing band: free for 2 hours a month, no card, at
  heydoppio.com.

Every claim on the poster comes from the bounty's own fact list.
Nothing was invented, and no price or feature was made up.

## How the entry works

`POST.json` at the root holds the post's address. `main.ts` (Node 22,
standard library only) reads that file and writes it, byte for byte,
to `/output/POST.json`, where the gate reads it. That is the whole
program: the house reads the post's counts itself, live, through its
public read of X, so nothing this program writes about the post is
scored.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` then matches this directory's `POST.json`.

## Keep it standing

The post stays up and the account stays public until the results are
out: a post that is deleted, or no longer public, when the house
reads it after the deadline takes no place. No likes, reposts or
quotes were bought, and no bots or engagement pods were used.
