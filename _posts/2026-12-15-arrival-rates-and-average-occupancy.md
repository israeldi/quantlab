---
layout: single
title: "Estimate average occupancy from an arrival rate"
date: 2026-12-15 00:01:00 -0500
permalink: /notes/arrival-rates-and-average-occupancy/
description: "Use a short Fermi problem to estimate average occupancy and see how it differs from the capacity needed at busy times."
fermi_lesson: true
author_profile: false
share: false
---

A fictional workshop receives about 18 visitors an hour. Each visitor stays about 40 minutes. How many people are in the workshop at an average moment during a steady arrival period?

Convert the visit to hours before multiplying. At 18 visitors an hour and two-thirds of an hour per visit, average occupancy is about **12 visitors**. If the visits last 50 minutes at the same arrival rate, it rises to **15**.

That estimate describes the average over a period with roughly steady arrivals. If a class arrives all at once, measure the busy interval separately before choosing a room size. Try the same method using bikes instead of visitors in the [interactive library bike-parking exercise](https://israeldi.github.io/quantlab/fermi/bike-parking/).

[Follow new Fermi worked examples in your feed reader]({{ '/fermi/feed.xml' | relative_url }}).
