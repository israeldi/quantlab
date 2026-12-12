---
layout: single
title: "RiskMetrics Journal, Winter 2005"
description: "Read the four articles in the Winter 2005 RiskMetrics Journal by topic and try a worked example of how default dependence changes the tail of a credit basket."
permalink: /riskmetrics-journal-winter-2005/
author_profile: false
comments: false
sidebar:
  nav: docs
---

This guide accompanies the Winter 2005 issue of the *RiskMetrics Journal*, volume 6, number 1, in the Quant Lab archive. The PDF includes the original articles, formulas, and figures.

[Open the original journal (PDF)]({{ '/files/Readings/risk_metrics_journal.pdf' | relative_url }})

## Find an article

The page numbers are those printed in the journal. Each link opens the corresponding page in the PDF viewer.

- [Credit basket defaults, page 3]({{ '/files/Readings/risk_metrics_journal.pdf' | relative_url }}#page=5). Pete Benson presents a special case in which the distribution of defaults in a correlated basket can be calculated in closed form.
- [Pension plan risk budgeting, page 9]({{ '/files/Readings/risk_metrics_journal.pdf' | relative_url }}#page=11). Jorge Mina describes how a pension plan can allocate and monitor risk across its investment decisions.
- [Equity options and CreditGrades, page 35]({{ '/files/Readings/risk_metrics_journal.pdf' | relative_url }}#page=37). Robert Stamicar and Christopher C. Finger examine how implied equity volatility enters a structural credit model.
- [Monte Carlo pricing for American options, page 65]({{ '/files/Readings/risk_metrics_journal.pdf' | relative_url }}#page=67). Serena A. Agoro-Menyang reviews simulation methods for valuing options that can be exercised early.

## Worked example with five borrowers

Suppose five borrowers each have a 10% probability of default over the same period. The expected number of defaults is 0.5 in both scenarios.

| Assumption | Probability that at least three borrowers default |
| --- | ---: |
| Borrowers default independently | 0.856% |
| A single shock makes all five default together with 10% probability | 10% |

For independent defaults, add the probabilities of exactly three, four, and five defaults. The binomial calculation gives 0.0081 + 0.00045 + 0.00001 = 0.00856. In the common shock model, three or more borrowers default whenever the shock occurs. The average default count alone cannot describe the chance of concentrated losses.

For related workshop material, see the [Fall 2017 portfolio risk agenda]({{ '/quantLabFall2017/' | relative_url }}#oct-20-2017) or the [Quant Lab files and readings]({{ '/files/' | relative_url }}).
