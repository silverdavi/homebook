# Homeschool ops — teacher.ninja/daily

Read this before building a day, deploying, or sending a morning email.
The family folder only points here. The product lives in this repo.

**Student:** Yerachmiel (Adam), `yersilver@gmail.com`
**From:** `Dad <dad@dichotomies.me>`
**Cc:** `silverdavi@gmail.com`, `enny412@gmail.com`
**Page:** `https://teacher.ninja/daily/<YYYY-MM-DD>`
**Site:** teacher.ninja, Next.js on EC2 `ubuntu@44.209.209.79`, app dir `/home/ubuntu/homebook`
**SSH:** `ssh -i ~/.ssh/homebook-key.pem ubuntu@44.209.209.79`

He opens the page, studies alone, picks exam A or B. One attempt per version. The site grades it and stores it in `apps/web/.data/profiles.db` on the server. Parents do not coach during the block. A note on a question is how he talks back.

## Where the two folders fit

| | Path | Use it for |
|---|---|---|
| Product | `/Users/dsilver/dev/remiza/homebook` | Days, exams, emails, deploy |
| Family record | `/Users/dsilver/dev/silverdavi/family/adam/08-homeschool-loi-2026-09-18/` | LOI, IHIP, quarterly logs. Not the daily page. |

Either chat can do the work. The files that matter are in homebook.

## A day is five pieces

1. `content/daily/day-YYYY-MM-DD.md` — the brief he reads.
2. `apps/web/lib/daily/content/day-YYYY-MM-DD.ts` — version A and version B, built from the banks in `content/banks/`. Register it in `apps/web/lib/daily/week.ts`.
3. `apps/web/lib/daily/plans.ts` — the complete schedule shown above the brief. Every work step needs a realistic minute estimate and an observable “done when.” List the exact printed material. The exam estimate is realistic and the student submits when finished; never pad a short exam with sitting.
4. `apps/web/__tests__/smoke/send-dayN-kickoff.mjs` — the morning email. The ISO date must appear in the file (the page URL is enough). Dry-run with no flag. Send with `--send`.
5. Style: `.cursor/rules/email-style.mdc`. Short, one card, one link, no emoji.

The website is canonical; the email is only a link. A missing date displays a clear “Schedule missing” page. Do not tell Adam to repeat an old day or fill an empty timer. Fix the page.

`npx vitest run __tests__/daily/all-days.test.ts` from `apps/web` grades every question. Do that before pushing.

## Writing the answer choices

The wrong answers are real answers. A careful kid who half-knows the topic should find each one tempting. `lib/daily/content/banks/choice-lint.ts` checks this and the test suite runs it on every day from 2026-12-10.

- **No filler, ever.** Never stretch a wrong answer with "not quite", "wrong", "none of these", or a phrase said twice. If a wrong answer is too short, write a better wrong answer.
- **Build each wrong answer from a real mistake:** a nearby date or person from the same lesson (the 13th Amendment for Human Rights Day), the common misconception (a declaration that is a law), the wrong operation (multiply instead of divide), or a value one step off.
- **Same shape.** All four options are the same kind of thing (four dates, four reasons, four numbers with the same unit) and about the same length. No silly options (a glow, a foot, a farm in Yellowstone).
- **The right answer is not the longest one.** In each version it may be the longest in at most half the worded questions. Make it shorter, or make the wrong ones fuller; do not pad.
- **One right answer.** No option that is also true, or arguably true.
- Write the right answer first (`answerIndex` 0). `random_days.py` shuffles the order, so there is no position tell.

## Printing the sheets (this Mac)

`scripts/daily-print.sh` prints today's PDFs from `content/daily/print/` (math, World, extra) to the HP 4301, once per day. A launchd job on the M5 runs it Monday–Thursday at 8:40: `infra/launchd/me.dichotomies.daily-print.plist`, log `~/Library/Logs/daily-print.log`. The PDFs are gitignored, so they must be built on this Mac. Set `DAILY_PRINTER` to use another printer.

## Fridays are off (from 11 Dec 2026)

No school page and no exam on a Friday. Do not write `day-<Friday>.md` or a kickoff for a Friday; the test suite fails if a day lands on one. Every Friday at 8:50, `scripts/daily-morning.sh` sends `__tests__/smoke/friday-note.mjs` instead: subject "Day off", one optional idea, "See you Monday". `/daily/<Friday>` shows the same day-off card. The ideas rotate from `lib/daily/fridays.json`; to set one Friday's idea, add its date under `"dates"`.

## Deploy

Push to `main`. `.github/workflows/deploy-frontend.yml` runs when the commit touches `apps/web/**`, `content/daily/**`, or the workflow file. The job SSHs in, `git reset --hard origin/main`, `npm ci`, `npm run build`, `sudo systemctl restart homebook-web`.

Check it:

```bash
gh run list --repo silverdavi/homebook --workflow "Deploy Frontend" --limit 3
curl -sf -o /dev/null -w "%{http_code}\n" https://teacher.ninja/daily/YYYY-MM-DD
```

A markdown-only edit still deploys, because `content/daily/**` is in the path filter. Secrets (`RESEND_API_KEY` and the rest) are rewritten on the server from GitHub secrets on every deploy. Do not hand-edit `.env` on the box and expect it to stick.

## Morning email — one standing job

`scripts/daily-morning.sh` looks up today's New York date, finds the kickoff script that mentions it, and sends it. A stamp in `~/.daily-kickoff/<date>` stops a second send. No script for that date (weekend, holiday, day not written) exits quietly.

**Arm it in one place.** Two armed jobs send two emails.

### On the server (this is the one that is armed)

```bash
sudo cp /home/ubuntu/homebook/infra/systemd/daily-kickoff.service /etc/systemd/system/
sudo cp /home/ubuntu/homebook/infra/systemd/daily-kickoff.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now daily-kickoff.timer
systemctl list-timers daily-kickoff.timer
```

Weekdays 8:50 AM America/New_York (Fridays send the day-off note). `Persistent=true` runs it after a reboot if 8:50 was missed. Log: `/home/ubuntu/daily-kickoff.log`.

### On this Mac (only if the server timer is off)

```bash
cp /Users/dsilver/dev/remiza/homebook/infra/launchd/me.dichotomies.daily-kickoff.plist ~/Library/LaunchAgents/
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/me.dichotomies.daily-kickoff.plist
```

Same clock, weekdays 8:50. Log: `~/Library/Logs/daily-kickoff.log`. Unload with `launchctl bootout gui/$(id -u)/me.dichotomies.daily-kickoff`.

Cron does the same job if launchd is unwanted. Only one of the three.

```cron
50 8 * * 1-5 /bin/bash /Users/dsilver/dev/remiza/homebook/scripts/daily-morning.sh >> "$HOME/Library/Logs/daily-kickoff.log" 2>&1
```

Send by hand, from `apps/web`:

```bash
node __tests__/smoke/send-dayN-kickoff.mjs          # dry run
node __tests__/smoke/send-dayN-kickoff.mjs --send   # dispatch
```

Last spring each day was a one-shot `systemd-run --on-calendar=...` unit (`day7-kickoff`, `day10-kickoff`, …). Those units do not survive as a system. The standing timer replaced them. Do not add another `dayN-kickoff` timer.

## Clock he is on (from 24 Sep 2026)

2 hours 30 minutes of work. A 20-minute break, no phone, after every 40 minutes. Exam 12:30–1:00. Phones off until 1:30.

## Retired for now

Peace dates, and Westphalia in particular, were on almost every exam from 26 May through 25 Sep 2026. Do not put a peace question on a new day unless David asks. Week 7 (29 Sep–1 Oct) is the first week with none.

## What the May–June trial was

Twenty days, 12 May–12 Jun 2026. GCF, LCM, four fraction operations, inverses, times tables through 15×15, periodic table H–Ar, valence, 15 wars, peace dates, evolution timeline. The leaks he was still missing in June: valence off by one or two, the last addition on a two-digit multiply, Westphalia **1648**, Versailles **1919**. Days 21–22 (24–25 Sep 2026) review that. They do not add a subject.
