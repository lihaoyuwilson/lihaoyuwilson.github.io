---
title: "Relative Centroid Margin (RCM)"
excerpt: "Predicting which correct predictions a model update will break, before the update is trained."
status: "Course project, 2026"
date: 2026-12-10
order: 2
art: rcm
card_title: "Predicting what a model update will break"
card: "Relative Centroid Margin ranks the tests most likely to fail after a classifier learns new classes, before the update is trained."
---

**Keywords:** Regression Testing, Class-Incremental Learning, Embeddings, Software Security

## The problem
When a classifier learns new classes, some inputs it used to get right become wrong. These *negative flips* usually show up only after retraining. We asked whether the original, frozen model can already tell us which tests are at risk.

## The idea
For each test, RCM compares two similarities in the original model's embedding space: how close the test is to the nearest incoming class, and how close it is to its own class. A test pulled more strongly toward a new class is ranked as higher risk and checked first.

## What we found
The main study classifies software vulnerability descriptions (CVE) into weakness types (CWE), starting from 25 classes and adding 22.

![Share of negative flips found as more tests are run, for each ranking method]({{ '/images/rcm-discovery-curves.png' | relative_url }})

* **Small test budgets:** checking only the top 5% of tests, RCM finds 43.2% of the flips, against 36.0% for softmax margin and 3.4% for a random order (means over three update seeds).
* **Larger budgets:** softmax margin orders the full list better (AUROC 0.931 against 0.859). Alternating between the two rankings keeps most of the early gain and gives the best overall order (AUROC 0.936).
* **Limits:** the advantage depends on how the model is updated, and the sweeps over update settings use one seed.

## My part
This was a five-person course project. I worked on the RCM method, data preparation, training of the original and updated models, scoring, and the ranking analysis. The repository lists [every contributor's work](https://github.com/lihaoyuwilson/rcm-regression-testing#contributors-and-the-role-of-ai-assistance), including where an AI assistant helped integrate the code.

[View Code on GitHub](https://github.com/lihaoyuwilson/rcm-regression-testing){: .btn}
