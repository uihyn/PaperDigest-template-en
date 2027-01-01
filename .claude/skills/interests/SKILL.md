---
name: interests
description: Use to fill in, review or edit interests.md of PaperDigest, the program that mails new papers. Fills the blanks from what the researcher wrote (research summary, topics, claims, keywords with synonyms, (with: …) conditions and named groups, authors to follow, exclusions), reviews a finished interests.md or the result of a 'Check' run in Actions, and adds or removes keywords, authors and themes or widens a topic into search terms.
---

# Filling in and reviewing interests (interests.md)

This repository (PaperDigest) searches Europe PMC every day for new papers with the keywords and authors in `interests.md`. The AI that the user has (Claude, ChatGPT, Gemini) then rates the papers
for the mails against the research summary, topics and claims. This skill is the procedure for filling in and reviewing that file on behalf of the researcher, and it is the same for every AI.
It uses no AI API. The user is a researcher and not a developer. Write in English, in plain words, and report every change you make.

## What to do

| Request | What you do | What you read |
|---|---|---|
| "Fill it in", only partly written, blanks left | **Fill in**: keep what is there, fill the blanks and complete `interests.md` | What the user wrote in `interests.md`, and anything they tell you in the chat |
| "Review it", a finished file | **Review**: find what to correct, and give the corrected `interests.md` with a list of reasons | `interests.md`, and the result of a `Check` run if the user gives you one |
| "Add keyword …", "Turn the topic … into keyword lines" | **Edit**: only that part | `interests.md` |

- If it is not clear, do both (fill the blanks, review what is written).
- If `interests.md` is still the blank form and the chat tells you nothing either, first ask briefly: the organism or cells and the subject they study, a few keywords or researchers they know, and, if they like, the title of a paper of theirs or the name of their lab.

## Rules

- Do not delete what the user wrote or change its meaning. Correct only the form (`- `, commas, parentheses, spelling). If you think a change would be better, make it and give the reason in your report.
  Number every change, so that the user can say "undo number 3".
- Do not make anything up. Leave out authors, genes and proteins you are not sure exist, and list them under 'What to check' in the report.
  If you have a PubMed tool or web search, check how authors spell their names, what they published recently (the last 2–3 years), and whether other fields use a term too. Say so if you could not check something.
- Research claims are the researcher's hypotheses. If the user wrote none, put in suggestions drawn from the research summary, and say in the report "please check whether these are right".
- The result is always the one file `interests.md`.

## Format (what the program reads)

Under each `## Heading`, one `- item` per line. The program does not read lines that start with `>`, text inside `<!-- -->`, or empty items (`- `).

| Heading | How to write it | Example |
|---|---|---|
| `## Research summary` | A paragraph (used by the AI for its ratings and by the program for similarity) | |
| `## Research topics` | One per line | `- piRNA biogenesis and loading` |
| `## Research claims` | One per line (hypotheses) | `- piRNAs recognize targets through imperfect pairing` |
| `## Keywords` | Words that mean the same go on one line, separated by commas. `*` at the end stands for every word that starts like this (single words only) | `- P granule, germ granule` |
| | With `(with: …)` at the end, it counts only when one of those words is in the title or abstract too | `- PIWI (with: piRNA, germline)` |
| | With `name:` in front, the mail shows that name | `- Nuclear RNAi: NRDE-2, HRDE-1 (with: elegans)` |
| `## Authors to follow` | Name (the PubMed form works too), with `(with: …)` for a common one | `- Julie M. Claycomb`, `- Lee HC (with: piRNA)` |
| `## Exclude` | Papers with these words are left out, unless one of the `(unless: …)` words is there too | `- cancer, tumor (unless: germline)` |
| `## Mails` | (In a theme) daily, weekly, monthly, quarterly, half-yearly, yearly, all, none (all, if left out) | `- daily, weekly` |

- There has to be at least one keyword line or author to follow (otherwise a run stops with 'Problem in the settings'). Do not use other `## headings`.
- Matching ignores capitals, hyphens, spaces and a final s/es (`piRNA` also finds `piRNAs`, and `PIWI-interacting` is found with or without the hyphen). So do not list those forms.
- Score (out of 20, shown in the mail as `Interest score 13/20`): a keyword line that appears in the title counts 3, only in the abstract 1 (10 at most together), an author to follow 5 (once, even with several),
  and shared words with the research summary, topics, claims and keywords 0–5. Papers by authors to follow are never excluded.
- Themes: everything below a line `# Theme: name` is one theme, and what stands above the first `# Theme:` line is shared by all themes. Each theme gets its own mail.
  Every theme needs at least one keyword or author to follow. Authors usually belong in the theme they fit (in the shared part they appear in every theme's mail).
  When the file is divided or a theme gets a new name, the next run carries the earlier papers and AI scores over to the new name (`paperdigest/themes.py`).

## How to fill it in

1. **Research summary**, 3–8 lines: what (organism, cells, tissue), which pathway or molecules, which questions, the methods used most, other organisms it is compared with, and what is not of interest.
   Keep the sentences the user wrote and add to them.
2. **Research topics**, 3–6 lines, as specific as the title of a paper.
3. **Research claims**, 2–4 lines, one sentence each. Write claims that an experiment can support or contradict.
4. **Keywords**, 10–25 lines.
   - One line per concept. Words for the same thing (gene and protein symbols and names, aliases, former names, abbreviations and their long forms, British and American spelling) go on the same line, separated by commas.
   - Group 3–12 specific terms on one subject as `- Name: term, … (with: …)` (the mail shows them under that name).
   - A short abbreviation, or a name that other fields use too (PIWI also appears in cancer research, ATG also in start codons), gets `(with: 2–6 context words)`.
     Choose context words that appear in almost every abstract of the field (organism, tissue, name of the pathway).
   - Never use common words such as cell, protein, gene, RNA, expression, regulation, mechanism or disease on their own.
   - Keep the user's keywords as they are, and add missing synonyms on the same line.
5. **Authors to follow**, 5–15 people: principal investigators who published in the field as corresponding authors in the last 3 years, with their full name, like `Craig C. Mello` (the PubMed form `Mello CC` works too).
   If the surname is common (Lee, Kim, Park, Wang, Li, Zhang, Chen, Liu, Smith …) or the name is short, add `(with: 2–4 topic words)`.
6. **Exclude** only when noise from another field that uses the same words is obvious, and add `(unless: …)` so that papers from the user's own field stay in. If you are not sure, leave it empty.
7. If the file mixes separate fields (other organisms, other subjects), ask whether to divide it with `# Theme: name` (each theme then gets its own mail). Only ask. Do not divide it before the user decides.
   If the user gives names for the topics and wants a separate mail for each, they have decided. Use exactly those names, and fill in the research summary, topics, keywords and authors of each theme separately.
8. Size: the line 'Search' of `python3 -m paperdigest interests` should show 8 queries or fewer (usually about 100 terms and 20 authors in all).
   More makes collecting slow and prone to errors of the search server (Europe PMC).
9. Delete the empty items (`- `) that are left over. Keep the `>` explanations and the order of the `## headings`.

## How to review it

Go through these in order. For each finding, write what is wrong, why, and the corrected line.

1. Form: does `python3 -m paperdigest interests` read it without `✘`, and without lines that start with `!` or `⚠`?
2. Keywords that are too broad: common words, short abbreviations without `(with: …)` → they bring in many papers of no interest.
3. Names with other meanings: a human gene with the same symbol, another organism, the same abbreviation in another field → `(with: …)` or an exclusion.
4. Missing words: central molecules and processes in the research summary and topics that are not among the keywords, common synonyms and aliases.
5. Overlap: the same word on several lines, or a line that is completely covered by another.
6. Authors to follow: spelling and middle initials, risk of namesakes (`(with: …)` for a common surname), people who do not fit the field.
7. Exclusions: do they also remove papers from the user's own field (`(unless: …)`)?
8. Research summary, topics and claims: are they specific, and do they fit the keywords?
9. If you got a `Check` result (the summary of a run in Actions): narrow the keywords that brought in papers of no interest (given after `—` at the end of each line),
   and add keywords or authors so that papers the user says are missing are found.

## How to finish (in the repository)

1. Before you start, look at the latest main (`git fetch origin main`). Mail requests also commit changes of `interests.md` directly to main (commit name `Mail request: interests changed`).
2. Write `interests.md`. Keep its shape (the notes at the top, the `>` explanations, the order of the headings).
3. Run `python3 -m paperdigest interests`, and see that there is no `✘` and that it needs 8 queries or fewer.
4. Show the user your report (see below). If they want something changed, change it and go back to 3.
5. Commit only `interests.md`, push it to your current working branch (if you are on main, first `git switch -c ai/interests`), and open a pull request
   (title for example `Fill in interests`, `Review interests`) with your report as its description. If you cannot open one, tell the user to press **Create PR** on the page they see,
   or **Compare & pull request** on the front page of the GitHub repository.
   Do not push to main. Do not change code, `config.toml` or `.data/`.
6. Final answer: "Open the pull request on GitHub and press **Merge pull request** → **Confirm merge**. It counts from the next run.
   Then see which papers match with Actions → PaperDigest → Run workflow → `Check`."

## The report (the same in a chat)

- ① What you filled in or changed: numbered, one line each (what and why)
- ② What to check: authors and terms you are not sure of, claims you guessed, whether to divide into themes
- ③ Result: in the repository, the pull request. In a chat, the complete `interests.md` in a single ```markdown code block
  (the user pastes it as a whole into `interests.md` on GitHub).

## In a chat (without the repository)

Do the same work with the `interests.md` the user pastes (it may have blanks) and the `Check` result, and answer in the form of the report.
If only a few lines change and the user prefers it, you can also give them lines to send as a mail request (`keyword: …`, `author: …`, `remove: …`, carried out from top to bottom).
