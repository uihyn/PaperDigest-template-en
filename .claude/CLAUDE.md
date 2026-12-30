# PaperDigest

A program that finds the new papers in a field every day and mails them. The ratings and summaries in the mails (daily, weekly, monthly, quarterly) are written by the subscription or chat of the AI the user has (Claude, ChatGPT, Gemini).
The setup instructions (for people new to GitHub) are the click-through setup page (`docs/index.html`) and the front page of the repository, `README.md`. Explanations for after the setup are in `docs/guide.md`.
The procedure for ratings and summaries is `.claude/skills/paper-review/SKILL.md`, the one for filling in, reviewing and editing interests is `.claude/skills/interests/SKILL.md`,
and the one for updating the table of impact factors once a year is `.claude/skills/journal-if/SKILL.md`.
This file and the procedures are the same for every AI. `.agents/`, which Codex and Antigravity read, only holds short notes that point here (never keep a procedure in two places).

## Always
- Do not use the Claude API. No `anthropic` package, no API keys, no code that calls an API. Use free services only.
  The same goes for ChatGPT and Gemini: they are connected only through the scheduled tasks or chats of a subscription, without an API.
- Whichever of Claude, ChatGPT and Gemini someone uses, they must be able to get scores, relevance to their research and assessments in the mail.
  If you add something that works with only one AI, also give people who use another one a way. Say 'AI' in mails, logs and instructions unless the text is about a particular one.
- Never write mail addresses or passwords into files of the repository. Secrets come only from GitHub Secrets (SMTP_USER, SMTP_PASSWORD, DIGEST_TO, optional INBOX_ALLOW). Never print them in logs or error messages.
- Standard library only (Python 3.11 or later). Actions and scheduled AI tasks run `python3 -m paperdigest` without installing anything.
- Mail requests are handled only if they come from a recipient (DIGEST_TO, or INBOX_ALLOW) and pass Gmail's authentication result (the topmost Authentication-Results), and replies go only to the sender. Leave no addresses, subjects or texts of mails in records, logs or commit messages (only a hash of the Message-ID).

## Two languages in one program
- The same program serves an English and a Korean edition, so `paperdigest/` and `tests/` are identical in both. `language = "en"` in `config.toml` picks the English texts.
- Every text a user can see (mails, replies, logs, requests to an AI) is written as `say("Korean", "English")` (`paperdigest/lang.py`). To change a text here, change the English side. For a new text write both sides, or copy the English one if you do not know Korean:
  only the side that matches `language` is ever shown. `tests/test_lang.py` checks that no text is missing a side and that no Korean slips into the English side.
- What the program reads (headings and conditions in the interests, lines of mail requests) is understood in both languages, whatever `language` says.
- Code comments and docstrings are in Korean. The structure below tells you what each part does.

## Structure
- `interests.md`: the interests the user edits (read by `paperdigest/interests.py`). Lines `# Theme: name` divide it, and each theme gets its own mail.
  `python3 -m paperdigest interests` shows whether it can be read and how many Europe PMC queries it needs (8 or fewer recommended).
  The researcher writes what they know, and an AI fills in the rest with the interests skill (in a chat, with the request in step 3 of `README.md`) and reviews finished interests.
  The blank form is `tests/fixtures/interests-blank.md`. `interests.py` and `edit.py` skip empty items (`- `).
- `config.toml`: language, mail time, the maximum number of papers per mail (`max_papers` for each kind of mail; it starts at 0, which means no limit), number of papers shown as cards (`max_cards`, or `papers` for the periodic mails), number of daily summaries (`[daily] summaries`, 0 turns them off) (`paperdigest/config.py`). The time zone comes from the `timezone:` line of `.github/workflows/paper-digest.yml`, so that it is written in one place. A `timezone` in `config.toml` wins over it.
- `paperdigest/europepmc.py`: finds papers. Europe PMC alone covers PubMed (MED) and preprints (PPR), searched by `FIRST_IDATE` (the day a paper was first indexed).
  `FullText` gets full texts from PMC (NCBI efetch first, then Europe PMC) and bioRxiv. Many papers get a PMC number only after they were collected, so `find_pmcids` (NCBI ID converter) checks once a day (`run.refresh_pmcids`). 429, 5xx and lost connections are `SourceError(transient=True)`: it asks again after 10, 30 and 60 seconds, then splits the query in halves. If that fails too, `run.py` only leaves a warning (⚠) and collects again with the next run (it reports a failure once a day only if this goes on for more than a day, and a late daily mail gets one line with the reason). `Check` shows ⚠ as well. Collecting starts 7 hours before the mail time (midnight for 07:00), because GitHub often starts scheduled runs 4–7 hours late and an evening run that slips past midnight should collect too.
- `paperdigest/match.py`: the interest score, out of 20 (keywords: 3 in the title, 1 in the abstract, 10 at most; author to follow 5; similarity to the research summary up to 5), and the `(with: …)` and `(unless: …)` conditions.
  The mail shows it as a fraction, `Interest score 13/20`, and sets keywords and followed authors in bold on the cards (with a highlight where the text is bold anyway) (`Matcher.marks`, `render.marked`).
- Order of the papers in a mail: highest score first. By AI score, or by interest score without an AI rating.
  At first there is no limit on the number of papers. Only the mails of people who set `max_papers` are cut at that number. Papers shown as a title only count too, and a line at the end of the list says how many were left out (`render.left_out`).
  The suggested numbers (`config.SUGGESTED`, and `PD.SUGGESTED` on the setup page) are advice for people who want a limit. Do not make them the default.
  A followed author moves up only through the score (5 points). A paper by a followed author that the AI rated low still gets a card, right after the related papers, which is also the order in which papers are picked for a summary (`review.picks_of`).
- Affiliations and journal IF: `paperdigest/details.py` finds them after collecting. Affiliations come from Europe PMC (journal articles) and Crossref (preprints), and `affiliation.py` shortens them to 'institution, country'.
  IF is the official value in `journal-IF.md` (`impact.py`), or for other journals an estimate from OpenAlex citation counts and PubMed article counts (`impact.approximate`, stored in `journals.json` on the `data` branch, shown as `est. IF`). They are extras with a time limit:
  if they are not found, the mail goes out as it is. They never enter the interest score or the AI score, and `review start` and `ai/request.md` do not show them (only the file attached for a chat does).
- `journal-IF.md`: a table of official impact factors (licensed data from Clarivate, so it cannot be fetched) copied by hand. Write only values from the publisher's website or values that two different sources agree on, under the PubMed abbreviation that the mail shows.
  On July 1 each year a scheduled task of the user's AI can look for the new values with the journal-if skill and open a pull request, which the user merges (the schedule is in the AI, not in the repository).
  If the table is still out of date after July 15, the mails have a reminder at the bottom (`impact.outdated`: no schedule, a run that failed, or a pull request that was not merged). Empty the table before you make the repository public.
- Subjects start with the name of the mail: `Daily new papers: 4 · Dec 18`, `Weekly top papers: 3 · Dec 14–20`, without summaries `Weekly top papers (candidates): 5 · …`, tests `[Test] …`.
  The sender's name is `sender_name` in `config.toml` ('PaperDigest' unless changed).
- `paperdigest/run.py`: what one run does (collect → full texts → daily mail at 07:00 → periodic mails). However often it runs, it must never do the same thing twice.
  The daily mail carries the AI summaries that are there by then (`review.daily_results`) and does not wait. A daily summary that comes late from a working branch is not mailed again, and the weekly mail uses it.
  An answer that comes late to main (pasted by a person, or saved with their permission) sends one more mail 'with summaries' (`send_daily_again`).
  Periodic mails wait until the evening only if an AI has recently been sending summaries on time (`review.helper`). Otherwise the candidates go out in the morning.
- AI summaries come in three ways. The name in `Claude 8/10` comes from `by` in the summary file (there is no setting for it).
  1. An AI that runs commands in the repository (Claude scheduled task, Gemini's Antigravity): fills in `review/<name>.json` with `review pending|collect|start|check` and pushes it to a working branch (any name).
  2. An AI that reads GitHub and only saves files (ChatGPT scheduled task): reads `ai/request.md` on the `data` branch, which Actions rewrites with every run, and saves `review/<date>.json` on main.
  3. A free chat: the user uploads the file `papers-for-ai-….txt` attached to a mail without summaries, and pastes the JSON they get with `Give it to me for the mail` on a GitHub page.
- `paperdigest/review.py`: the commands above, and moving `review/*.json` from remote branches into the records and deleting the finished branches and the files on main (`import_reviews`, `clean_up`).
  Files from a working branch are checked strictly (`validate`) and stay on the branch if something is wrong. Answers on main are read leniently (`answer.py`).
  A daily review (`daily-<date>`) summarizes papers with 4 points or more and papers by followed authors, up to `summaries` (and never more than `max_papers`). A periodic one summarizes only the must-read papers (`picks_of`).
- `paperdigest/ask.py`: the request texts for ways 2 and 3. It copies 'How to rate' and 'How to write summaries' from the sections with those headings in `.claude/skills/paper-review/SKILL.md`, so do not change these headings.
- `paperdigest/wake.py`: `review collect`. If today's papers are not collected yet before dawn, it wakes Actions with `gh` and waits (Actions always does the collecting). An AI of way 2 cannot wake it.
- `paperdigest/render.py`, `mailer.py`: the HTML and text of the mails (and of replies to mail requests), sending by SMTP.
- Mail requests: `paperdigest/inbox.py` (reads the inbox by IMAP, does not open it if the only recipient is the sending account, checks the sender, commits interests.md on top of the latest remote main, replies), `mailcmd.py` (reads lines such as 'keyword: …'), `edit.py` (adds and removes lines and keeps the shape of interests.md), `lookup.py` ('find': searches Europe PMC right away). `tools/gmail-doorbell.gs` (the doorbell) is an optional Apps Script that wakes Actions when a new mail arrives, and every morning (see the morning alarm below).
- Morning alarm: `tools/morning-alarm.gs`. GitHub starts scheduled runs hours late almost every day, so this optional Apps Script does one thing: it wakes Actions every day around 06:45. Google rings within 15 minutes of the chosen time, so it is set to 15 minutes before the mail time, and the program waits until then (`run.MAX_WAIT`).
  It needs no permission to see mail, which makes it easier to add than the doorbell. The doorbell contains the same alarm. The setup page and step 7 of `README.md` show how to add it.
- The setup page: `docs/index.html` (a shell, one per language) and `docs/setup/` (code and pictures that both languages share). A static page served by GitHub Pages of the shared repository, without a server.
  The guide floats in a small window that always stays on top (Document Picture-in-Picture, in Chrome and Edge; in other browsers it is on the left of the tab), and the real GitHub, Google and AI windows open in the free space next to it. The tab behind always shows the same drawing of how the program works; only the mark of the part being set up moves.
  `app.js` (the screens, their order, the floating window, and what the page does with the key: `work`), `lib.js` (reading and filling in interests, locking secrets, requests to GitHub; nothing about the screens), `map.js` (the drawing of how the program works), `scenes.js` (what to do in the GitHub and Google windows, and the folded example drawings: change only this file when those pages change), `vendor/` (tweetnacl 1.0.3 unchanged, public domain).
  The texts it copies for people (`docs/requests.js`) come from README.md, the blank interests form and `tools/morning-alarm.gs`. Make them again only with `python3 tests/test_docs.py --write`.
  The automatic setup runs in the browser, with a GitHub key that the person makes for that one repository and for one day. The key and the app password are kept only in `secret`, which is gone when the window closes: never in storage, addresses, records or error messages. The page loads no code of others and calls no other addresses (CSP).
  It asks before it replaces interests or secrets that are already there. The way without a key, and the ways without an AI or with a free account, must also lead to the end.
  After the first mail it asks about the three optional things (maximum number of papers, morning alarm, AI summaries), one by one and in the same size, and only people who say yes go through the steps. What they skipped can be chosen again on the last screen. The address with `#alarm` at the end is for people who have set everything up and only want the alarm.
  Only people who want a maximum see the suggested numbers, filled in and ready to change. With the key the page changes just those numbers in `config.toml` (`PD.setMost`), and without it people change them on GitHub themselves.
  The alarm gets a key of its own, which can only handle the runs of that repository. This key is also kept only in `secret`, and goes only into the text that the person pastes into their own Google account. The page knows that the alarm rang when a new run appears on GitHub.
  The times are estimates, written in `PARTS` in `map.js`. They appear on the first screen (basic setup and the optional things separately) and in the drawing. The minute for the maximum number of papers is counted in the basic setup.
  When 'Send now' is done, `run.leave_result` uploads the result at once (`last` in `state.json`: mails sent, papers found, the names of the reasons why a mail was not sent), and the page reads it and shows what to do next.
- The records are on the `data` branch (Actions attaches it at `.data/`). Do not commit records to main, and do not edit them by hand.
  Actions soon moves and deletes the answers saved in `review/` on main.

## Instructions for users
- The readers are researchers who are new to GitHub. They make their own repository from the shared one (Use this template), so leave out anything that concerns only one person.
- People do not read much, they press buttons (feedback from colleagues, 2026-12-29). So the first instructions are the setup page, with one thing to do per screen, few words and one big button. If something needs more explanation, use a picture or let the page do it, rather than more text.
- Keep to this on the setup page (feedback from someone who tried it, 2026-12-29): the first screen says what the page is for, why it is needed, how to use it and how long each part takes. There is no practice mode; people follow along in the real windows. Typing or going on never redraws or moves anything else. When something has to be done in the other window first, the button is an outlined "Done", and the box to paste into appears only after copying.
- `README.md` is the only document people see when they open the repository. At the top is the button that opens the setup page, and below it the same steps in writing. Do not put other instructions at the top level (people would not know where to start).
  Each step asks a question, and people open the answer that fits them (a 👉 fold) and see only the boxes they have to do. Never tell people to create an account they may already have.
  It also asks which AI they use: do not assume one, and show only the boxes for the AI they choose. Keep a way for people who have only a free account.
  One action per box, buttons in bold, a link that opens the right page, and at the end of each step what it looks like when they can go on (✅). Long explanations go into an 'If you get stuck' fold or into `docs/guide.md`.
- Link to pages of the reader's own repository with relative addresses such as `../../settings/…` (`../../../settings/…` inside docs). In a repository made from the template they lead to that repository.
- Boxes in a file cannot be ticked, so there is an issue form with everything from step 3 on (`.github/ISSUE_TEMPLATE/setup.md`). Do not edit it by hand: make it again with `python3 tests/test_docs.py --write`.
- The mail picture (`.github/mail-example.png`) shows the top of `preview/example.html` (one card with a made-up paper). If the look of the mails changes a lot, make a new one.
- The pictures of GitHub pages (`docs/pictures/*.svg`) show only where to press, and the SVG text is the source. If GitHub's pages change, edit those files, and keep the numbers in line with ①②③ in the README. The checklist has links that open them instead.

## Checks
- Tests: `python3 -m unittest discover -s tests` (plays through a day and a week in temporary git repositories, without a network).
  They use `tests/fixtures/` and the default settings. Of `interests.md`, `config.toml` and `journal-IF.md`, which differ from person to person, they only check that they can be read (so the tests also pass in a repository made from the template).
- Previews of the mails: `python3 tests/preview.py` → `preview/*.html`. The setup page is there too, in one file, as `preview/setup.html` (it does the real setup, just like the page on the web).
- A real search: Actions → PaperDigest → Run workflow → `Check` (sends no mail).
