---
layout: single
title: "Why a coarser sample can hide an intraday reversal"
date: 2026-12-15 00:02:00 -0500
permalink: /notes/realized-volatility-and-sampling/
description: "Work through two log returns to see why sampled realized volatility can change when the sampling interval changes."
tags: [quantitative-finance]
author_profile: false
share: false
---

Imagine a price path with two consecutive 15-minute log returns, **+1% and −1%**. Computing the square root of the sum of squared returns on that grid gives about **1.41%** for the half hour. This example has no annualization.

Now sample only the start and end of the half hour. The two log returns add to zero, so the single measured return and its realized volatility are both zero. The coarser sample missed the move and reversal within the period. Coarser samples can also produce a larger value when consecutive moves reinforce each other.

Compare both grids on the same fictional price path in the [interactive realized-volatility exercise](https://israeldi.github.io/quantitative-finance-masterclass/). Hold the time window fixed so the exercise isolates the effect of sampling.
