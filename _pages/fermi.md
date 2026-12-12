---
layout: single
title: "Fermi Problems and a Worked Estimation Example"
description: "Learn how to solve a Fermi problem using assumptions, units, and a realistic range. Try a worked campus coffee estimate and find classroom problem sets."
permalink: /fermi/
comments: false
author_profile: false
toc: true
sidebar:
    nav: "docs"
---

A Fermi problem asks for a rough estimate when you cannot count the answer directly. Break the question into quantities you can estimate, keep track of their units, and check how much the answer changes when your assumptions change.

## Worked Fermi problem

**How many drinks might a campus coffee stand sell on a weekday?**

Suppose this fictional stand is open for 8 hours, about 3 people pass it each minute, and about 1 in 8 of those passes results in a purchase of one drink.

- **Passes per day** = 3 passes per minute × 60 minutes per hour × 8 hours per day = 1,440.
- **Drinks per day** = 1,440 passes per day × 1 drink per 8 passes = **180 drinks per day**.

Try a range for the purchase rate. If 1 in 15 passes leads to a purchase, the same traffic gives 96 drinks. If 1 in 5 does, it gives 288. A reasonable summary under these assumptions is **about 100 to 300 drinks per weekday**. This is an illustrative range with traffic and operating hours held fixed.

As a cross-check, a stand that finishes 1 drink every 2 minutes for 8 hours can serve up to 240 drinks at that rate. Reaching the upper end of the demand estimate would take faster service, more staff, or a longer day. To improve the estimate, count traffic and purchases for several intervals, including a busy period and a quiet one.

## Try your own estimate

How many pages does a small campus print room produce in a week? Estimate the number of printers, daily jobs per printer, pages per job, and days open. Keep the units in your calculation, and test what happens if your most uncertain input doubles.

<details>
  <summary>Check one worked print-room estimate</summary>
  <p>Suppose the room has 2 printers, each handles 25 jobs per day, the average job is 6 pages, and the room opens 5 days a week.</p>
  <p>Multiplying 2 printers × 25 jobs per printer per day × 6 pages per job × 5 days per week gives <strong>1,500 pages per week</strong>.</p>
  <p>If each printer handles 50 jobs per day with the other assumptions held fixed, the estimate doubles to <strong>3,000 pages per week</strong>. To replace a guess with evidence, count the jobs on a few busy and quiet days.</p>
</details>

## More Fermi problems and classroom resources

- [Fermi problem on Wikipedia](https://en.wikipedia.org/wiki/Fermi_problem) explains the estimation approach.
- [Fermi Questions in Everyday Life](https://sites.lsa.umich.edu/wcmtc/wp-content/uploads/sites/1040/2022/10/Fermi-Questions-RCMC-Three-Levels.pdf) offers prompts for three grade bands. The Wayne County Math Teachers Circle hosts the handout from Riverbend Community Math Center.
- [Riverbend Community Math Center lesson plan](https://riverbendmath.org/modules/Fermi_Questions/Lesson_Plan/) gives teachers a class activity for making and revising estimates.
- [University of Maryland Fermi problems](https://www.physics.umd.edu/perg/fermi/fermi.htm) collects estimation questions from everyday life and physics.

For more practice with assumptions and numerical models, try the [Quant Lab finance notebooks with worked code](/practice/quant-lab-python-notebooks/).
