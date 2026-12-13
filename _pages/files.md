---
layout: single
title: "Quant Lab Workshop Files"
description: "Find original Quant Lab handouts, finance reference papers, and a runnable Python simulation of uniform order statistics."
permalink: /files/
comments: false
author_profile: false
toc: false
sidebar:
    nav: "docs"
---
The [FactSet and Bloomberg workshop guide]({{ '/factset-bloomberg-workshop/' | relative_url }}) links to the introductory handout and the Fall 2017 Tozzi Trading Lab schedule.

The [Winter 2005 RiskMetrics Journal guide]({{ '/riskmetrics-journal-winter-2005/' | relative_url }}) links to the four articles in the original issue by page and includes a worked credit basket example.

Browse the [Quant Lab workshop files](https://github.com/israeldi/quantlab/tree/7673cf5088bfa730114e344b3752b3b01150bcc7/files), including handouts, slides, and examples. The [notebook archive]({{ "/notebooks/" | relative_url }}) collects the original Python exercises.

## Uniform order statistics in Python

The [original order statistics worksheet (PDF)](https://israeldi.github.io/FridayWorkshop/Workshop_OrderStatistics_Problems.pdf) contains handwritten notes on sorted uniform samples and the probability integral transform. The [Python simulation]({{ '/files/Risk%20Management%20Primer/exercises/order%20statistics/order_statistics_concise.py' | relative_url }}) draws nine independent uniform values, sorts them, and averages the third-smallest value over 10,000 trials.

Download the simulation and run `python3 order_statistics_concise.py`. It uses only the Python standard library. The result varies around 0.30, the theoretical mean for the third-smallest of nine draws. For a sample of size `n`, the expected value of the `k`th smallest draw is `k / (n + 1)`. [Duke order statistics lecture notes](https://www2.stat.duke.edu/courses/Spring12/sta104.1/Lectures/Lec15.pdf#page=3) give the beta distribution behind that calculation.
