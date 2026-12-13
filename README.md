# Elasticity Lab

A Microeconomics review site for **elasticity**, built from the two slide decks in this folder:

- `Section 5-Microeconomics (2).pptx` — 29 slides
- `Section 6.pptx` — 21 slides

Both decks cover the same elasticity unit (the decks label it "Section 6" internally). The site turns every question in them into practice, adds written questions for the concepts the decks explain but do not test, and tags each item by source so nothing is ambiguous.

## What is in the bank

**67 questions total**

| Source | Count | What it is |
| --- | --- | --- |
| From the slides | 37 | Questions reproduced from the two decks, with their slide numbers |
| Practice | 30 | Questions written for this site to cover the rest of the slide content |

- **37 slide questions:** 34 unique multiple-choice questions (18 from Section 5, 16 unique from Section 6) plus 3 true/false statements. Two Section 6 questions repeat Section 5 items word for word; they are included once and tagged with both slide references.
- **30 practice questions:** written in the same multiple-choice / true-false style, covering definitions, the midpoint formula, the total-revenue table, straight-line demand curves, and calculation questions for PED, YED, XED, and PES.

Every question in the app carries a badge:

- `From the slides · S5 · Q14` — original wording and answer from the deck.
- `Practice · written for this site` — written for this project.

## Coverage

| Topic | Questions | Slides | Practice |
| --- | --- | --- | --- |
| Elasticity basics | 5 | 1 | 4 |
| Price elasticity of demand | 5 | 2 | 3 |
| Demand types & curves | 12 | 9 | 3 |
| Elasticity & total revenue | 7 | 1 | 6 |
| Determinants of PED | 7 | 4 | 3 |
| Income elasticity (YED) | 10 | 6 | 4 |
| Cross-price elasticity (XED) | 10 | 6 | 4 |
| Price elasticity of supply (PES) | 11 | 8 | 3 |

The practice set fills the slide material that had no questions attached:

- the general elasticity definition and formula
- the midpoint formula, with worked calculation
- the full total-revenue table (elastic, inelastic, unitary, perfectly elastic, perfectly inelastic)
- elasticity at different points on a straight-line demand curve
- horizontal and vertical demand / supply curves
- worked YED, XED, and PES calculations
- the necessity / luxury / inferior ranges of YED
- substitutes, complements, and unrelated goods for XED

Three graph true/false items in the slides depend on labelled points a–e on a figure, and the printed answer key does not line up consistently with the labels. Those exact items are not reproduced; the same graph concepts are covered by clear conceptual practice questions instead. This is noted in the site footer.

## Features

- Dashboard-style layout with a sticky source/topic sidebar, progress, and a clickable question map.
- Filter by **source** (all / slides / practice) and by **topic**; filters combine.
- Multiple-choice options A–D and true/false items, with instant feedback, the correct answer, and an explanation.
- Score, progress, and answers saved in `localStorage` under `micro-elasticity-v1`.
- Results view with score, accuracy, coverage by topic, and a review of every answer.
- Light "graph paper" theme by default, plus a dark theme.
- Keyboard: `A`–`D` or `1`–`4` to answer, `T`/`F` for true/false, arrow keys to move, `Enter` for the next question.
- Responsive down to 390px.

## Design

Different from the Management review site: a light graph-paper workspace, teal/coral palette, Space Grotesk display type with JetBrains Mono labels, sharp offset-shadow panels, a desktop sidebar, and a demand-curve diagram in the header.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Shell, sidebar, header figure |
| `styles.css` | Graph-paper theme, layout, responsive rules |
| `app.js` | Filters, question flow, scoring, review, storage, theme |
| `questions.js` | All 67 questions with sources, answers, explanations |
| `README.md` | This file |

## Run

Open `index.html` directly, or serve the folder:

```bash
python -m http.server 8767
```

## Publishing

This folder is the GitHub Pages copy. Pages publishes the `main` branch root, so any push rebuilds the site. The original `.pptx` files stay in the parent folder and are not part of the web build.
