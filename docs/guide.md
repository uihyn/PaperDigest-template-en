# Guide

Look things up here after the setup. For the setup itself, follow the [front page of the repository](../README.md).

- [Everyday tasks](#everyday-tasks)
- [The mails you get](#the-mails-you-get)
- [Get AI summaries](#get-ai-summaries): with ChatGPT, Gemini or Claude
- [Write your interests](#write-your-interests)
- [Mail requests](#mail-requests): change your interests and search by mail
- [Add the doorbell](#add-the-doorbell): replies to mail requests within minutes
- [Change the settings](#change-the-settings): interests, time, number of papers, who gets the mails
- [Pause or stop](#pause-or-stop)
- [Privacy and keys](#privacy-and-keys): who can see what, why, and how to end a key
- [What it costs](#what-it-costs)
- [When something goes wrong](#when-something-goes-wrong)
- [Share it with others](#share-it-with-others)

## Everyday tasks

| What you want to do | Where |
|---|---|
| Change your interests, the time, the number of papers or the address | **Change settings** at the bottom of any mail, or [this page](https://uihyn.github.io/PaperDigest-template-en/#settings) ([more](#change-the-settings)) |
| Divide your interests into several research topics | **Add a research topic** under **Interests** in **Change settings** ([more](#divide-into-themes)) |
| Add or remove keywords and researchers | Send a mail with `keyword: …` to the sending Gmail ([how](#mail-requests)), or [edit `interests.md`](../../../edit/main/interests.md) |
| Search for recent papers on a topic right now | Send a mail with `find: piRNA, aging` to the sending Gmail |
| Summarize a mail that came without summaries | Upload the file attached to the mail to an AI chat and send `Do what the attached file says` ([how](#get-ai-summaries)) |
| Have an AI review your interests | Paste your current `interests.md` below the request in [step 3 of the front page](../README.md#step-3-which-papers-should-it-find), and send it |
| Change who gets the mails by hand | The pencil next to `DIGEST_TO` on the [secrets page](../../../settings/secrets/actions). Separate several addresses with commas (they do not see each other's address) |
| Run it by hand | **Run workflow** on the [PaperDigest page under Actions](../../../actions/workflows/paper-digest.yml) (see the table below) |
| Pause it, start it again | **Disable workflow** on the same page. Turn off the scheduled AI task and the alarm as well ([steps](#pause-it)) |
| Stop for good | Delete the scheduled AI task, the alarm, the repository and the app password, in that order ([steps](#stop-for-good)) |

These are the choices in **Run workflow**.

| What to do | What happens |
|---|---|
| `Check` | Checks the settings and secrets, really searches the papers of the last 7 days, and shows which ones match. Sends no mail |
| `Send now` | Does today's work right away without waiting for the mail time: collects papers, sends the daily mail and any periodic mail that is due |
| `Test mail` | Sends a `[Test]` mail with the papers of the last 7 days. The records stay as they are |
| `Automatic` | Does the same as a scheduled run |

## The mails you get

The sender is **PaperDigest**, and all mails are set for 7 in the morning in [your time zone](#change-the-time-zone) until you [choose another time](#change-the-mail-time). GitHub often starts a few hours late, so if you want them exactly on time, add the [alarm](../README.md#step-7-what-time-should-the-mail-come-optional).

| Mail | When | What is in it |
|---|---|---|
| **Daily new papers** | Every day that has new papers | New papers that match your interests. Ordered by AI score: must-read papers (7 or more), related papers (4–6), other papers by authors you follow. Papers that only share a keyword take one line each at the bottom |
| **Weekly top papers** | Mondays | Last week's 2–5 must-read papers and the key topics |
| **Monthly top papers** | The 1st of the month | Only last month's must-read papers |
| **Quarterly top papers** | Jan 1, Apr 1, Jul 1, Oct 1 | Only last quarter's must-read papers |
| **Half-yearly top papers** | Jan 1, Jul 1 | Only the must-read papers of the last 6 months |
| **Yearly top papers** | Jan 1 | Only last year's must-read papers |

From the weekly mail on, nothing new is searched for. These mails pick again from the papers collected in their period. The monthly and longer mails hold only papers with an AI score of 7 or more: the best 10 with a summary, the others with their title and a one-line rating. They are never filled up with other papers, so if there is no such paper, the mail just says so. Without AI summaries, the 10 papers with the highest interest scores come as candidates.

On days such as January 1, several of them arrive together. If you started only recently and they would all hold the same papers, you get just the one with the shortest period.

Every mail starts with the highest score. That is the AI score, or the interest score in mails without an AI rating. At first there is no limit on the number of papers. If you [set a maximum](../README.md#step-9-how-many-papers-may-one-mail-hold-optional), the mail stops there, counting papers that appear as a title only, and a line at the end of the list says how many were left out. Papers left out of a daily mail can still make it into the periodic mails.

What the cards show:

- **AI score** `Claude 8/10`, `ChatGPT 8/10`, `Gemini 8/10`: the score that AI gave, measured against your research summary. The reason is in the `Assessment` line. `Based on` says whether it read the full text or only the abstract.
- **Interest score** `Interest score 13/20`: the score the program gives in mails without an AI rating. A keyword in the title counts 3, a keyword only in the abstract 1 (10 at most together), an author you follow 5, and overlap with your research summary 0–5.
- **Bold words**: your keywords and the authors you follow. In titles and conclusions, which are bold anyway, they have a light highlight.
- **Affiliations**: the small number next to an author's name points to the line below (`¹ University of Toronto, Canada`).
- **IF** (journal impact factor): `IF 15.0` is the official value written in [`journal-IF.md`](../journal-IF.md). `est. IF 3.7` is an estimate from OpenAlex citation counts for journals that are not in that table. If the table is empty, every value is an estimate. Preprints have none. Affiliations and IF never change a score.

## Get AI summaries

[Step 8 of the front page](../README.md#step-8-do-you-want-ai-summaries-optional) shows how to set this up. Every AI rates by the same rules, and the mail always has the same parts: score, key conclusions, main results, relevance to your research, and assessment.

| Way | Which AI | How it works |
|---|---|---|
| **Scheduled task in the repository** | Claude Code, Gemini (Antigravity) | Opens your repository before the mail goes out, reads the papers and pushes the summaries |
| **Scheduled task that reads a request** | An AI that can read GitHub, such as ChatGPT | Reads [`ai/request.md`](../../../blob/data/ai/request.md), which the program rewrites every day, and saves its answer. If it cannot save, it writes the answer in the chat |
| **Attached file** | Any chat that takes files, free ones too | You upload `papers-for-ai-….txt` from a mail that came without summaries and send `Do what the attached file says` |

**Bring a summary from the chat into the mail**

- [ ] In the same chat, send `Give it to me for the mail`, and copy the whole box that appears.
- [ ] At the bottom of the mail, under **Get AI summaries**, open **this GitHub page**, paste, and save with **Commit changes**. A mail with summaries arrives a few minutes later. The program deletes the pasted file once it has taken it in.

**When a summary is late or missing**

- The daily mail does not wait. It goes out on time with sentences picked from the abstracts, and has the box **Get AI summaries** and an attached file at the bottom.
- If ChatGPT saves its answer late, or if you paste an answer from a chat later, a second mail called `Daily new papers with summaries: 4 · …` arrives. A daily summary that a Claude or Gemini task pushes late is not mailed again. The next weekly mail uses it.
- Without a summary, a periodic mail goes out as a list of candidates, such as `Weekly top papers (candidates): 5 · …`. If summaries have arrived on time during the last month, the program first waits until 6 in the evening (or about 4 hours, if your mails come in the evening). If the summary comes later, a mail with it follows.

### Switch to another AI

Set up the new AI as in [step 8 of the front page](../README.md#step-8-do-you-want-ai-summaries-optional), and turn off the scheduled task of the old one. No other setting has to change.

| AI | Where its scheduled tasks are |
|---|---|
| Claude | [Scheduled tasks page](https://claude.ai/code/routines) |
| Gemini | The **Automations** tab of [Antigravity](https://antigravity.google.com) |
| ChatGPT | **Scheduled** on the left in [ChatGPT](https://chatgpt.com) |

- The line `AI summaries:` in the result of `Check` tells you when the last summary came, and from which AI.
- If you do not want AI summaries, set `summaries = 0` under `[daily]` in `config.toml`. The daily mail then also comes without the box **Get AI summaries** and without the attached file.

## Write your interests

In [`interests.md`](../interests.md), write one item per line after `- ` under each `## Heading`. The program does not read lines that start with `>`, which are explanations, and it skips empty items.
Changes count from the next run. Run `Check` after a change to see right away which papers match.

| Heading | What to write | Example |
|---|---|---|
| **Research summary** | Your research as a paragraph. The AI rates papers against it, so the more specific, the better | (organism, pathway, proteins, questions, methods) |
| **Research topics** | Topics you are interested in, one per line | `- piRNA biogenesis and loading into PIWI proteins` |
| **Research claims** | Your hypotheses, one per line. The AI points out papers that support or contradict them | `- piRNAs recognize targets through imperfect base-pairing` |
| **Keywords** | Words to look for in titles and abstracts | see the table below |
| **Authors to follow** | Researchers whose new papers you never want to miss. They get extra points and are never excluded | `- Julie M. Claycomb` or `- Claycomb JM` |
| **Exclude** | Papers with these words are left out, unless one of the `unless` words is there too | `- cancer, tumor (unless: germline)` |

**How to write keywords**

| What you want | How to write it |
|---|---|
| Find words that mean the same | On one line, separated by commas: `- P granule, germ granule` |
| Narrow a word that has other meanings | It counts only when one of the `(with: …)` words is there too: `- PIWI (with: piRNA, germline, transposon)` |
| Group terms under a name (the mail shows that name) | `- Nuclear RNAi: NRDE-2, HRDE-1, nuclear RNAi (with: elegans)` |
| Every word that starts like this | `*` at the end: `- siRNA*` |

- Capitals, hyphens and plurals do not matter (`piRNA` also finds `piRNAs`).
- With an author's full name, the program is better at keeping out other people with the same surname. For a common name, add a topic: `- Hae-Chan Lee (with: piRNA, small RNA)`
- Up to about 100 terms and 20 authors work well. If the line `Search:` in the result of `Check` shows more than 8 queries, collecting gets slow.
- Papers with a low interest score (under 3, unless you change it) appear as a title only, without a card.

### Divide into themes

If you have several research topics, divide your interests into themes. Each theme has its own keywords, its own authors to follow, its own research summary for the AI to rate against, and its own mail (`Daily new papers: 4 · Dec 18 · Mitophagy`). GitHub, Gmail and the alarm are shared, so you do not need a second copy of the program. If your topics are close to each other, it is better to keep them as one and just add keywords.

In [Change settings](https://uihyn.github.io/PaperDigest-template-en/#settings), open **Interests** and press **Add a research topic**. It asks for the name and divides the file for you. You can also rename and remove topics there. To do it by hand, divide `interests.md` with lines `# Theme: name`.

```markdown
# Theme: Mitophagy
## Research summary
We study PINK1-Parkin mitophagy in models of Parkinson's disease.
## Keywords
- mitophagy
- PINK1, Parkin (with: mitochondria)
## Authors to follow
- Richard J. Youle

# Theme: Lysosome
## Keywords
- lysosome, lysosomal
## Mails
- daily, weekly
```

- What you write above the first `# Theme:` line, for example exclusions, counts for every theme.
- Every theme needs at least one keyword or author to follow.
- With `## Mails` you get only the mails you list (daily, weekly, monthly, quarterly, half-yearly, yearly). Without it you get them all.
- If you divide your interests later or rename a theme, earlier papers and AI scores carry over to the new name.

### Let an AI edit the file in your repository

Once an AI is connected to your repository ([step 8 of the front page](../README.md#step-8-do-you-want-ai-summaries-optional)), it can edit `interests.md` directly, without copying and pasting. The rules for filling in and reviewing the file are in the repository, and the AI finds them by itself.

- [ ] Choose your repository in the AI you use, and send `Review interests.md` or `Fill in the blanks in interests.md`. If you want something changed, just say so.
  - Claude: these links open with the text already typed. [Review my interests](https://claude.ai/code?prompt=Review%20interests.md) · [Fill in the blanks](https://claude.ai/code?prompt=Fill%20in%20the%20blanks%20in%20interests.md)
  - Gemini: a new conversation in the [Antigravity](https://antigravity.google.com) project you made
  - ChatGPT: choose your repository under **Work in → Cloud** of a new task ([OpenAI's instructions](https://learn.chatgpt.com/docs/cloud)). If that is too much trouble, paste your current `interests.md` below the request in [step 3 of the front page](../README.md#step-3-which-papers-should-it-find) instead.
- [ ] When it is done, press **Create PR**. If there is no such button, say `Please open a pull request`.
- [ ] In the pull request, press **Merge pull request** and **Confirm merge**. The changes are now in `interests.md`.

## Mail requests

You can change your interests and search for papers by mail, without opening GitHub. There is nothing to set up.
Write from the receiving address (`DIGEST_TO`) **to the sending Gmail address (`SMTP_USER`)**, one request per line in the body. The subject can be anything, and you can also write it as a reply to one of the paper mails.

```text
keyword: HRDE-1, SET-32 (with: elegans)
author: Germano Cecere
find: piRNA, aging
```

The reply comes with the next automatic run, around **04:47 · 06:47 · 08:47 · 10:47 · 13:47 · 15:47 · 18:47 · 21:47**. If you want it within minutes, add the [doorbell](#add-the-doorbell).

| What you write | What happens |
|---|---|
| `keyword: piRNA, PRG-1 (with: elegans)` | Adds keywords. Commas separate several, and `(with: …)` applies to all of them |
| `group: Nuclear RNAi: NRDE-2, HRDE-1 (with: elegans)` | Adds related terms as one line with a name |
| `author: Craig C. Mello, Julie M. Claycomb` | Adds authors to follow |
| `topic: piRNA biogenesis and loading` | Adds a research topic (one per line) |
| `claim: piRNAs recognize targets through imperfect base-pairing` | Adds a research claim (for several, start the next lines with `- `) |
| `exclude: cancer, tumor (unless: germline)` | Leaves out papers with these words |
| `remove: PIWI, Craig C. Mello` | Removes them from your interests (`remove keyword:` limits it to one section) |
| `find: piRNA, aging` | Searches now and leaves your interests as they are |
| `period: 90 days` | How far back to search (30 days unless you say so; `2 weeks`, `3 months` and `1 year` also work; at most 1 year) |
| `interests` | Shows your interests as they are now |
| `help` | Sends you this list |

**Changing your interests**

- The change is saved in `interests.md` right away and counts from the next automatic run. Words that are already there stay as they are, and the reply says so.
- To undo something, send it with `remove:`. On GitHub, **History** of `interests.md` shows every earlier version.
- If you divided your interests into themes, add a line `theme: name` to say which one to change (`theme: all` changes the part that all themes share).

**Searching**

- It finds the papers whose title or abstract has **all** the terms separated by commas, and shows the 15 closest to your interests.
- **Four words or more search as a sentence**: `find: piRNAs silence transposons in aging germlines`. This is good for finding papers close to a hypothesis.
- Europe PMC queries work too: `find: AUTH:"Mello CC" AND piRNA`
- One mail can hold up to three searches. A link at the bottom of the reply opens the full result.

**Who may send requests**

- Only mails from the addresses in `DIGEST_TO` are read. Mails from anyone else, or with a forged address, are ignored, and the reply goes only to the sender.
- If only some of the recipients should be able to make changes, create a [secret](../../../settings/secrets/actions/new) called `INBOX_ALLOW` with their addresses, separated by commas.
- If the sending Gmail is also the only receiving address, mail requests do not work, and the program does not open the inbox at all (it never reads mails sent from its own account). To use them, put another address of yours into `INBOX_ALLOW` and write from there.
- The program only reads the inbox. It does not delete mails or mark them as read, and it keeps no addresses, subjects or texts in its records.
- To turn mail requests off, set `enabled = false` under `[inbox]` in [`config.toml`](../config.toml).

## Add the doorbell

Google's free Apps Script can do two things for you (10 minutes, optional). If all you want is the mail on time, use the [alarm](../README.md#step-7-what-time-should-the-mail-come-optional), which is simpler.

- When a new mail reaches the sending Gmail, it wakes the program, and **the reply comes within 5–10 minutes**.
- It wakes the program once a day, around 15 minutes before your mail time, so **the mail comes on time** even on days when GitHub starts its scheduled runs late.

It has to see whether a new mail has come, so unlike the alarm, Google also asks you to give it access to Gmail. If you would rather not, use only the alarm ([Privacy and keys](#privacy-and-keys)).

**1) Make a GitHub token**

- [ ] Open [make a token](https://github.com/settings/personal-access-tokens/new?name=PaperDigest-doorbell&description=Lets%20the%20Gmail%20doorbell%20start%20PaperDigest&expires_in=none&actions=write). The name, no expiration, and **Actions: Read and write** are already filled in.
- [ ] Under **Repository access**, press **Only select repositories** and choose your `PaperDigest`.
- [ ] Press **Generate token** at the bottom, twice, and copy the token that starts with `github_pat_`. You cannot see it again.

**2) Put in the script**

- [ ] Sign in with the **sending Gmail account**, open [Apps Script](https://script.google.com) and press **New project**.
- [ ] Open [`tools/gmail-doorbell.gs`](../tools/gmail-doorbell.gs) and press the copy button (**Copy raw file**). Delete everything in the editor and paste.
- [ ] In the line `const REPO = 'OWNER/PaperDigest';` near the top, replace `OWNER` with your GitHub username. If your mail does not come at 7, change `MORNING_HOUR` and `MORNING_MINUTE` as in [this table](#change-the-mail-time), too.
- [ ] If you changed the time zone in step 5 of the setup, replace `America/New_York` in the line `const TIMEZONE` with yours. Then save (💾).
- [ ] If the sending Gmail gets other mails too, add a space and `from:your-everyday-address` after `newer_than:1d` in the line `const SEARCH`. Then it wakes the program only for your own requests.
- [ ] On the left, open ⚙️ **Project Settings**. At the bottom, under **Script Properties**, press **Add script property**, enter `GITHUB_TOKEN` as the property and the token as the value, and press **Save script properties**.

**3) Turn it on**

- [ ] Go back to **<> Editor** on the left, choose `setup` in the list of functions at the top, and press **▷ Run**.
- [ ] Under **Review permissions**, choose the sending account. If you see "Google hasn't verified this app", press **Advanced**, **Go to (project name)** and **Allow**. You see this because you made the script yourself.
- [ ] From your everyday mail, send a mail with the single line `interests` to the sending Gmail. When a reply comes within 10 minutes, you are done.

<details><summary>Good to know, and how to stop</summary>

- The token can only handle the Actions of your repository and cannot read its code. The doorbell only wakes the program, and never sends the text of a mail to GitHub.
- If you added the alarm before, delete its line `morning` under ⏰ **Triggers** in that project. The doorbell now wakes the program instead.
- If you change the mail time, change the time of the doorbell [as well](#change-the-mail-time).
- If you replace the script with a newer one, run `setup` once more. Under ⏰ **Triggers** you should see two lines, `ring` and `morning`.
- If it fails, Google sends an error mail to the sending Gmail. Check which repository the token is for and its Actions permission.
- To stop, delete both lines under ⏰ **Triggers**, and **Delete** the token on GitHub's [token page](https://github.com/settings/personal-access-tokens).

</details>

## Change the settings

Press **Change settings** at the bottom of any mail, or [open it here](https://uihyn.github.io/PaperDigest-template-en/#settings). It starts with your current settings, and you pick only what you want to change.

| What you pick | What you can do |
|---|---|
| **Interests** | Tell an AI what to change, add and remove keywords and researchers one by one, or add, rename and remove [research topics](#divide-into-themes) |
| **Mail time** | Any full hour from 5 in the morning to 9 in the evening. If you use the alarm or a scheduled AI task, it then shows you how to move their times |
| **Paper limit** | Set a maximum for each mail, or take it away |
| **Mail address** | Put in a new address and get a test mail |

These changes go into your own repository, so each time you make a [key](#privacy-and-keys) that lasts one day (about 1 minute). The page also has a way to change everything on GitHub without a key.

For anything else, open [edit `config.toml`](../../../edit/main/config.toml), change the value, and press **Commit changes**. Leave the quotes and the `=` as they are.

| What you want to change | Which line |
|---|---|
| Who gets the mails | Not in this file: the pencil next to the [secret](../../../settings/secrets/actions) `DIGEST_TO`. Separate several addresses with commas |
| Maximum number of papers per mail | `max_papers` under `[daily]`, `[weekly]`, `[monthly]`, `[quarterly]`, `[halfyearly]` and `[yearly]`. It starts at `0`, which means no limit. If you want one, we suggest 15, 5, 10, 10, 15 and 20, in that order |
| How many papers get a card (the others appear as a title only) | `max_cards = 15` under `[daily]`. In the periodic mails it is `papers`, the number of must-read papers the AI summarizes |
| Must-read papers only, or not | `only_must_read` under each periodic mail. It starts as `true` for the monthly and longer mails and as `false` for the weekly one. With `false`, the other papers are listed by title, and the next best fill up when there are too few must-read papers |
| Turn a periodic mail off | `enabled = false` under `[weekly]`, `[monthly]`, `[quarterly]`, `[halfyearly]` or `[yearly]` |
| Day of the weekly mail | `weekday = "Mon"` under `[weekly]` |
| How many papers the AI summarizes each day, or no daily summaries | `summaries = 10` under `[daily]` (0 turns them off) |
| Get a mail on days without new papers too | `send_when_empty = true` under `[daily]` |
| Leave out preprints | `preprints = false` under `[search]` |
| Name of the sender | `sender_name` under `[mail]` |
| Turn mail requests off | `enabled = false` under `[inbox]` |
| Time and time zone | see below |

### Change the mail time

Pick **Mail time** in [Change settings](https://uihyn.github.io/PaperDigest-template-en/#settings), and it takes you through the steps below. To do it by hand:

- [ ] In [`config.toml`](../../../edit/main/config.toml), change `send_time = "07:00"` to the time you want. 8 in the evening is `"20:00"`.
- [ ] If you use a [scheduled AI task](#switch-to-another-ai), change its time as in the table too. Too early, and the papers of the day are not there yet. Too late, and the summaries miss the mail.
- [ ] If you added the alarm or the doorbell, open its project in [Apps Script](https://script.google.com), change `MORNING_HOUR` and `MORNING_MINUTE` as in the table, save, and press **▷ Run** again. For the doorbell, choose `setup` in the list of functions at the top first.

| Mail time | Claude | Gemini | ChatGPT | Alarm, doorbell |
|---|---|---|---|---|
| 06:00 | 4:17 | 5:10 | 5:30 | 5:45 |
| 07:00 (as it comes) | 5:17 | 6:10 | 6:30 | 6:45 |
| 08:00 | 6:17 | 7:10 | 7:30 | 7:45 |
| 09:00 | 7:17 | 8:10 | 8:30 | 8:45 |
| 20:00 | 18:17 | 19:10 | 19:30 | 19:45 |

For any other time, keep the same distance: Claude 1 hour 43 minutes before, Gemini 50 minutes, ChatGPT 30 minutes, the alarm 15 minutes. Without the alarm or the doorbell, the mail goes out with the first automatic run after your time, which is usually a few hours late.

### Change the time zone

- [ ] In [`paper-digest.yml`](../../../edit/main/.github/workflows/paper-digest.yml), replace the name in the line `timezone: 'America/New_York'` with the **TZ identifier** of your time zone from [this list](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). The schedule and the mails both follow this line.
- [ ] If you use a scheduled AI task, check that its time is in the same time zone.
- [ ] If you added the alarm or the doorbell, change `TIMEZONE` in its script, save, and press **▷ Run** again. For the doorbell, choose `setup` in the list of functions at the top first.

### Update the journal impact factors

Every June, new official impact factors come out. An AI looks for the new values and opens a pull request that changes [`journal-IF.md`](../journal-IF.md), and all you do is look at it and merge it. You can skip this. If you leave the table empty, every journal shows `est. IF`, and there is nothing to do.

**Have it done every year on July 1** (Claude or Gemini subscription)

- [ ] Make one more task [where your scheduled AI task is](#switch-to-another-ai). Name it `Impact factors`, choose the same repository as for the summaries, and use this text as the instructions.

  ```text
  Read .claude/skills/journal-if/SKILL.md in this repository, and follow it to open a pull request that updates journal-IF.md to the impact factors that came out this year.
  ```

- [ ] Set the time to July 1 every year, 9:37 in the morning. As a cron line that is `CRON_TZ=America/New_York 37 9 1 7 *`, with the name of your time zone.
  - Claude: create the task with any schedule. Then edit it, choose **Custom**, and enter the line.
  - Gemini: put `Please make a scheduled task with the cron CRON_TZ=America/New_York 37 9 1 7 *.` in front of the instructions.
- [ ] When the pull request arrives on July 1, look at the changed values and press **Merge pull request** and **Confirm merge**. The new values appear from the next mail on.

**Without a schedule** (any AI)

If the table still has the old values, the mails show a reminder at the bottom from July 15 on. If you see it although you have a scheduled task, look in the **Pull requests** tab of your repository first: there may be one you have not merged yet.

- [ ] Send `update journal-IF.md with this year's impact factors` to an [AI that is connected to your repository](#let-an-ai-edit-the-file-in-your-repository), and merge the pull request it opens.
- [ ] If no AI is connected, [edit `journal-IF.md`](../../../edit/main/journal-IF.md) yourself. The lines look like `- Journal name: value`.

## Pause or stop

### Pause it

This keeps your repository and settings as they are. Turn off only what you have set up.

- [ ] On the [Actions page](../../../actions/workflows/paper-digest.yml), open **⋯** at the top right and press **Disable workflow**. Collecting papers, the mails, and the replies to mail requests all stop.
- [ ] If you have a scheduled AI task, turn it off [in that AI](#switch-to-another-ai). In Claude, open the task and use the on/off switch at the top.
- [ ] If you added the alarm or the doorbell, open its project in [Apps Script](https://script.google.com) with the Google account you used for it, and delete every line you see under ⏰ **Triggers** on the left (`morning`, `ring`). Otherwise it keeps trying to wake a program that is turned off, and Google sends you error mails.

✅ When the Actions page shows the button **Enable workflow**, the program is paused.

### Start it again

- [ ] On the Actions page, press **Enable workflow**.
- [ ] Turn the scheduled AI task on again.
- [ ] If you added the alarm or the doorbell, open its project and press **▷ Run**. For the doorbell, choose `setup` in the list of functions at the top first. The lines come back.

The next daily mail also brings the papers that came out during the pause, up to the last 30 days (if you set a maximum, the highest scores up to that number). To get them right away, run `Send now` under **Run workflow**.

### Stop for good

Go from top to bottom. If you delete the repository first, the scheduled task and the alarm look for a repository that is gone, and report errors.

- [ ] [In that AI](#switch-to-another-ai), delete every scheduled task that uses this repository.
- [ ] If you added the alarm or the doorbell, delete its trigger lines as under [Pause it](#pause-it).
- [ ] If you added the alarm or the doorbell, also **Delete** its key, `PaperDigest alarm …` or `PaperDigest-doorbell`, on GitHub's [token page](https://github.com/settings/personal-access-tokens).
- [ ] If you want to keep your interests, copy the text of [`interests.md`](../interests.md).
- [ ] At the bottom of the [repository settings](../../../settings), under **Danger Zone**, press **Delete this repository** and confirm as the page tells you. This deletes the program, your interests, the paper records and the secrets.
- [ ] On the [app passwords page](https://myaccount.google.com/apppasswords) of the **sending Gmail account**, delete the password you made for this program.

You can restore a repository you deleted by mistake within 90 days, on GitHub under **Settings → Repositories → Deleted repositories**.

## Privacy and keys

**Neither the developer nor anyone else can see your information or your research, or interfere with your mails.** The reason is simple: the program runs only inside your own accounts, and nothing leads from it to the developer. Only the AI you ask for summaries reads your interests and the papers.

<img src="pictures/data-flow.svg" width="480" alt="Your GitHub, your Gmail and your inbox are all inside your own accounts. Outside, paper search sites get search words, names of researchers, and the IDs of papers and journals, and send back new papers. Only if you ask for summaries, the AI you choose gets your interests and the papers, and sends back scores and summaries. Nothing goes out to the developer. All that comes in from the developer is a copy of the program, once">

### Who can see what

| | Interests and papers found | Mail addresses | App password | Sending mails |
|---|---|---|---|---|
| **You** | Yes | Yes | Not once it is in | Change or stop it any time |
| **The developer and other people** | No | No | No | Cannot interfere |
| **The AI you ask for summaries** | Reads them | No | No | Only writes the scores and summaries for the mails |
| **Paper search sites** | Get only search words, names of researchers and paper numbers. They do not know who is asking | No | No | Cannot interfere |

GitHub and Google are the companies that keep your accounts, so the repository and the mails are on their computers. GitHub treats the contents of private repositories as confidential, and its [terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#e-private-repositories) list the few cases in which it may look inside, for example for security or because the law requires it.

### Why, and how to check it

| | Why | Check it yourself |
|---|---|---|
| **Only you can see your research** | What you write and the papers it finds stay in your private repository, and the mails stay in your Gmail. The developer has no way into your repository, and cannot even tell that you use the program. | Open the address of your repository in an incognito window. Anyone who is not you only gets 404, page not found. Also look at [who has access](../../../settings/access): it should be just you. |
| **Nothing goes to the developer** | The program connects only to the places in [the table below](#where-the-program-connects-to). The developer has no server, and nothing counts who uses the program. | All of the code is public. Give your AI the address of the [shared repository](https://github.com/uihyn/PaperDigest-template-en) and ask it to "find everything this program sends out". |
| **Nobody can interfere with your mails** | The program is a copy that belongs to you, so it stays the same even if the developer changes the original. The mails go from your Gmail only to the addresses you entered. | The Sent folder of that Gmail keeps every mail the program sends. The [list of runs](../../../actions/workflows/paper-digest.yml) shows when it did what. |
| **What you type on the setup page does not leak** | It goes straight from your browser to your GitHub. If the page tried to connect to anything other than GitHub and Europe PMC, the browser would block it (CSP). | Open the Network tab of the developer tools (F12) while you do the setup. It shows every address the page connects to. |
| **The AI reads only what you give it** | To score papers it has to read your interests and the papers. Your addresses and the password are secrets, which it cannot see. If you do not ask for summaries, nothing goes to an AI. | The settings of your AI show whether it may learn from what you give it, and let you change that ([Claude](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings), [Gemini](https://support.google.com/gemini/answer/13278892), and Data Controls in the settings of ChatGPT). |

### Where the program connects to

This is the full list. If the code ever connects to a place that is not in it, an automatic test ([test_privacy.py](../tests/test_privacy.py)) fails.

| Place | What it sends | What it gets | Code |
|---|---|---|---|
| Your GitHub: `github.com`, `api.github.com` | The records and settings it keeps in your repository | The interests and records in your repository | [store.py](../paperdigest/store.py), [wake.py](../paperdigest/wake.py), [privacy.py](../paperdigest/privacy.py), [setup page](setup/lib.js) |
| Your Gmail: `smtp.gmail.com`, `imap.gmail.com` | Mails to the addresses you entered | [The requests you send by mail](#mail-requests) | [mailer.py](../paperdigest/mailer.py), [inbox.py](../paperdigest/inbox.py) |
| Europe PMC: `www.ebi.ac.uk` | Keywords, names of authors to follow, [what you search for by mail](#mail-requests), paper numbers, journal numbers (ISSN) | New papers, abstracts, full texts | [europepmc.py](../paperdigest/europepmc.py), [setup page](setup/lib.js) |
| NCBI: `eutils.ncbi.nlm.nih.gov`, `pmc.ncbi.nlm.nih.gov` | Paper numbers | Open full texts | [europepmc.py](../paperdigest/europepmc.py) |
| bioRxiv, medRxiv: `api.biorxiv.org` and the full-text address it gives | Paper numbers (DOI) | Full texts of preprints | [europepmc.py](../paperdigest/europepmc.py) |
| Crossref: `api.crossref.org` | Paper numbers (DOI) | Affiliations of the authors | [details.py](../paperdigest/details.py) |
| OpenAlex: `api.openalex.org` | Journal numbers (ISSN) | Citation counts (for estimated impact factors) | [impact.py](../paperdigest/impact.py) |

- **Your research summary, topics, claims and exclusions are never sent to a search site.** The interest score is worked out inside your GitHub.
- **GitHub's computers do the searching.** So the search sites get neither your name, nor your mail address, nor the address of your computer (IP). There is one exception: the numbers of recent papers next to your keywords on the setup page come straight from Europe PMC to your browser.
- **The mails have no hidden pictures or tracking links.** Nobody is told whether you opened a mail or what you pressed.
- **The 'Change settings' button in the mails does not give away the name of your repository either.** The name comes after the `#` in the address. Browsers do not send that part when they open a page, so only the page open in your own window reads it.

### When this no longer holds

- **If you make the repository public,** anyone can see your interests and records. The program checks this on every run, and tells you at the bottom of the mails if it is public.
- **People you invite to the repository** can see your interests and records, and **everyone in the list of recipients** gets the same mail.
- **If you write to the developer,** the developer sees that mail and your address.
- **The developer publishes the setup page and the original program.** So that you can judge for yourself whether to trust them, all of the code and [every change to it](https://github.com/uihyn/PaperDigest-template-en/commits/main) are public. If you would rather not give the page a key, follow the steps on the [front page of the repository](../README.md) and do everything on GitHub yourself.
- **Visits to the setup page** are logged by GitHub for security ([what GitHub says](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)). The developer cannot see them.

### The keys you hand over, and how to end them

| What you hand over | What it is used for | Where it is kept | How to end it |
|---|---|---|---|
| **App password** (16 letters) | Sending the paper mails from the sending Gmail, and reading [the requests you send by mail](#mail-requests) | GitHub Secrets. Once it is in, not even you can read it again | Delete it on the [app passwords page](https://myaccount.google.com/apppasswords). Changing your Google password deletes it, too |
| **Setup key** `PaperDigest setup …` | Lets the setup page put your interests, settings and secrets into your repository and send a mail. You also need one to [change the settings](#change-the-settings) | The window of the setup page. It is gone when you close it | It ends by itself after a day. You can also delete it right away on the [token page](https://github.com/settings/personal-access-tokens) |
| **Alarm key** `PaperDigest alarm …` | Waking the program once a day | Apps Script in your own Google account | Delete it on the token page |
| **Doorbell key** `PaperDigest-doorbell` | Waking the program when a new mail arrives | Apps Script in the sending Gmail account | Delete it on the token page |

- **You never enter a login password.** You sign in to GitHub and Google only in their own windows.
- **A key opens one repository.** It cannot change your other repositories or your account. The alarm key and the doorbell key can only handle runs, so they cannot change anything in the repository either.
- **Do not write the app password down anywhere else.** Anyone who knows the 16 letters can read and send the mail of that Gmail. If that makes you uneasy, make a new Gmail just for the paper mails.
- **In the inbox it opens only your requests.** It looks there only if your address is not the sending Gmail itself. It checks who sent each mail and reads only those from your address.
- **The alarm cannot see your mail or files.** You allow it two things in Google: to connect to GitHub, and to ring while you are away.
- **The doorbell needs access to Gmail.** Google has no smaller permission such as "see whether there is new mail", so it asks for reading, sending and deleting mail all at once. The script looks only at the sender and the date, and never reads the text.
- **"Google hasn't verified this app"** means that Google has not reviewed it. It is your own script, which you have just pasted, so nobody reviewed it.

[Stop for good](#stop-for-good) tells you in which order to delete everything.

## What it costs

- **GitHub:** free. A private repository gets 2,000 free minutes of running time a month, and this program uses about 700–1,400 of them, depending on the AI you use and on the alarm. If you have not registered a payment method, nothing is charged when they run out. The runs just stop.
- **AI:** a free account of ChatGPT, Gemini or Claude is enough to fill in your interests and to summarize the attached files. Automatic summaries every day use up some of the subscription you have (Claude Pro or higher, Google AI Pro or Ultra, a paid ChatGPT plan). No API key is used.
- **Gmail, Europe PMC, Crossref, OpenAlex, Google Apps Script:** free.

## When something goes wrong

First open that day's run on the [Actions page](../../../actions/workflows/paper-digest.yml) and look at the result at the bottom. A line with `✘` is the cause. A line with `⚠` is something the next run does again by itself.

If that does not help, write to the developer: [willowyu99@gmail.com](mailto:willowyu99@gmail.com). Please add the version from the bottom of your mails (the date of the program's last change) and the line with `✘`. Never send passwords or keys.

### A run does not start or fails

| What you see | What to do |
|---|---|
| No **Run workflow** button | Click **PaperDigest** in the list on the left first. If it is still not there, choose **Allow all actions and reusable workflows** under **Settings → Actions → General** and press **Save** |
| A secret is `missing` | Check the spelling of its name under [secrets](../../../settings/secrets/actions). If it is wrong, delete it and make a new one |
| `Mail sign-in failed`, `Could not sign in to the inbox` | Check that `SMTP_USER` is the sending Gmail, that `SMTP_PASSWORD` is an app password of that account, and that 2-Step Verification is on. When you change your Google password, app passwords are cancelled, so make a new one |
| `Problem in the settings` | Run `Check`. It tells you which line of `interests.md` or `config.toml` is wrong |
| **Invalid workflow file**, `Unknown timezone` | The name of your time zone is mistyped. [Enter it again](#change-the-time-zone) |
| The same error after you corrected it | **Re-run jobs** uses the files from before your correction. Start a new run with **Run workflow** |
| `Europe PMC (the paper search server) does not answer right now`, `HTTP 503` | The search server is having trouble, not your settings. The next automatic run collects the papers of the meantime too. Run `Check` again in a few minutes |
| `⚠ Search: …` | You have so many keywords and authors that collecting is slow. Merge lines that overlap, or drop some. You can also ask an AI to review the file |
| `Could not turn the answer in … into a mail` | The pasted text was cut off, or only text from outside the box was copied. Say `Give it to me for the mail again` to the AI, and paste the whole box it returns |

### No mail, or a late one

| What you see | What to do |
|---|---|
| No mail | Look in the spam folder and the Promotions tab. If you receive the mails at the sending Gmail, check that `DIGEST_TO` is exactly the same address as `SMTP_USER`, without a `+` |
| Nothing arrives at a school or work address | The spam filter of your institution may be blocking it. Have the sending address allowed, or use a personal Gmail address to receive |
| Not there at your mail time | On days without new papers no mail is sent. GitHub often starts its scheduled runs a few hours late, and the mail goes out with the run that comes late. To get it on time, add the [alarm](../README.md#step-7-what-time-should-the-mail-come-optional). If you have it already, open its project in [Apps Script](https://script.google.com) and look for the line `morning` under ⏰ **Triggers**. If it is not there, press **▷ Run** again |
| No reply to a mail request | Check that you wrote from an address in `DIGEST_TO` (or `INBOX_ALLOW`), and that the time of the next automatic run has passed. The line `Mail requests:` in the result of the run gives the reason |
| The reply says `Your interests could not be changed` | The reply gives the reason. If you use themes, you need a line `theme: name` |

### The content of a mail looks wrong

| What you see | What to do |
|---|---|
| Many papers you do not care about | See in the list of `Check` which keyword brought them in, then add `(with: …)` to it or add exclusions. If you give the result to an AI together with the request in [step 3 of the front page](../README.md#step-3-which-papers-should-it-find), it finds and corrects them for you |
| Too few papers | Add words that mean the same, or put `*` at the end of a word to widen it |
| No AI summaries in the daily mail | Look at that day's run [where the scheduled task is](#switch-to-another-ai). It did not run, it finished after the mail had gone out, or a safety filter stopped it (see the next row). ChatGPT may be waiting for you to allow it to save. If you changed the mail time, [adjust the time of the task](#change-the-mail-time) too. You can get that day's summaries right away with the file attached to the mail |
| The AI was stopped by a safety filter | This sometimes happens with life-science papers. Only the paper where it stopped is listed as `Not rated yet`, and the others have their ratings. If it happens often with Claude, open the [scheduled tasks page](https://claude.ai/code/routines), press **Edit** in the menu next to the task's name, and change the model to **Opus 5** |
| ChatGPT says that today's papers are not ready | The run that collects the papers was late that day. After the mail has arrived, say `Please try again` in the same chat, and a mail with summaries follows |
| A periodic mail came without summaries | Press **Run now** in the scheduled task (for ChatGPT, say `Please try again` in the same chat). Once the summary is there, a mail with it follows (within a week of the mail date) |
| A GitHub error or warning in the scheduled task | Check that you chose your repository in the GitHub connection (for Claude, in the app installation too), and run it again |
| A paper has no IF or affiliations | Preprints have no IF. Affiliations appear only if the publisher has submitted them. If they come in late, they are in the next periodic mail |

## Share it with others

A colleague does not use your repository. They make **their own repository** from the [shared repository](https://github.com/uihyn/PaperDigest-template-en) and use it with their own interests and Gmail. The shared repository holds nobody's interests, secrets or paper records.

**For a colleague who prefers Korean** there is a [Korean shared repository](https://github.com/uihyn/PaperDigest-template-kr), with the instructions and the mails in Korean. You share it in the same way.

- [ ] Copy this text and send it to your colleague. It also works for someone who has never used GitHub.

  ```text
  This is a free program that mails you the new papers in your field every morning.
  If you use ChatGPT, Gemini or Claude, it also summarizes them with your research in mind.

  Open the address below on a computer, answer the questions and press the blue button. You do not need to know GitHub.
  https://uihyn.github.io/PaperDigest-template-en/
  ```

In Chrome or Edge the guide floats in a small window at the side of the screen, which makes it easy to follow. In other browsers the guide is on the left, and the real GitHub and Google windows open to the right of it. The written instructions are on the [front page of the shared repository](https://github.com/uihyn/PaperDigest-template-en#readme).

The shared repository and the setup page are public, so anyone can open them without an invitation. If your colleague sees a 404 page, the page has been turned off or the repository has been made private. Its owner then turns it on or invites them, as described below.

<details><summary>If you own the shared repository</summary>

- **Turn on the setup page (once):** in the [Pages settings](https://github.com/uihyn/PaperDigest-template-en/settings/pages), choose **Deploy from a branch** as the **Source**, pick **main** and **/docs** as the **Branch**, and press **Save**. After a minute or two, `https://uihyn.github.io/PaperDigest-template-en/` opens. If you make the repository private, a free account closes the page too.
- **Invite people while it is private:** ask your colleague for their GitHub username. On the [Collaborators page](https://github.com/uihyn/PaperDigest-template-en/settings/access), press **Add people** and enter it. Your colleague presses **View invitation** in the mail from GitHub, and **Accept invitation** on the page that opens. An invited person can also change files in the shared repository, so press **Remove** once they have finished step 2. Their own repository stays.
- **Switch between public and private:** on the [settings page](https://github.com/uihyn/PaperDigest-template-en/settings), at the bottom under **Danger Zone**, press **Change visibility**. If you make it private, only people you invite can see the instructions.
- Automatic runs are turned off in the shared repository. They have to be on in your colleague's repository. If they see **Enable workflow**, tell them to press it.

</details>
