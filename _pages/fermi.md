---
layout: single
title: "What Is a Fermi Problem? A Worked Example"
description: "A Fermi problem estimates an answer from a few assumptions. Work through a coffee stand example and use the calculator to compare demand with serving capacity."
permalink: /fermi/
fermi_lesson: true
fermi_title: "Estimate demand at a campus coffee stand"
fermi_published: "2026-12-15T04:56:30Z"
fermi_updated: "2026-12-15T08:20:26Z"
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

<section class="fermi-estimator" id="change-the-assumptions" aria-labelledby="fermi-estimator-heading">
  <style>
    .fermi-estimator {
      --fermi-ink: #183334;
      --fermi-muted: #425b5b;
      --fermi-border: #b8cbc4;
      --fermi-accent: #266955;
      --fermi-capacity: #335777;
      background: #f4f8f4;
      color: var(--fermi-ink);
      border: 1px solid var(--fermi-border);
      border-radius: 1rem;
      padding: clamp(1rem, 4vw, 2rem);
      margin: 1.5rem 0;
      box-sizing: border-box;
    }
    .fermi-estimator *, .fermi-estimator *::before, .fermi-estimator *::after { box-sizing: inherit; }
    .fermi-estimator h2 { margin: 0 0 .35rem; line-height: 1.2; }
    .fermi-estimator p { margin: .4rem 0 .9rem; }
    .fermi-estimator .fermi-form { margin: 0; }
    .fermi-estimator .fermi-assumptions {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: .75rem 1rem;
      margin: 0 0 .9rem;
    }
    .fermi-estimator label { display: grid; gap: .3rem; font-weight: 650; min-width: 0; }
    .fermi-estimator input {
      font: inherit;
      color: var(--fermi-ink);
      border: 1px solid #6a877c;
      border-radius: .45rem;
      background: #fff;
      padding: .5rem .65rem;
      width: 100%;
      min-width: 0;
      min-height: 44px;
    }
    .fermi-estimator input[aria-invalid="true"] { border-color: #962f35; }
    .fermi-estimator .fermi-presets { display: flex; flex-wrap: wrap; gap: .45rem; margin: 0 0 .9rem; }
    .fermi-estimator button {
      padding: .35rem .75rem;
      min-height: 44px;
      border: 1px solid #6a877c;
      border-radius: .55rem;
      background: #fff;
      color: var(--fermi-ink);
      font: inherit;
      cursor: pointer;
    }
    .fermi-estimator button:hover { background: #e6f0e9; }
    .fermi-estimator :is(button,input):focus-visible { outline: 3px solid #185a76; outline-offset: 3px; }
    .fermi-estimator .fermi-results { display: grid; gap: .7rem; margin: 0; }
    .fermi-estimator .fermi-metric { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: .25rem 1rem; }
    .fermi-estimator dt { font-weight: 650; }
    .fermi-estimator dd { margin: 0; font-variant-numeric: tabular-nums; }
    .fermi-estimator .fermi-bar { grid-column: 1 / -1; height: .55rem; border-radius: 1rem; background: #dce9e1; overflow: hidden; }
    .fermi-estimator .fermi-bar span { display: block; height: 100%; border-radius: inherit; background: var(--fermi-accent); }
    .fermi-estimator .fermi-bar .fermi-capacity { background: var(--fermi-capacity); }
    .fermi-estimator .fermi-note { color: var(--fermi-muted); }
    .fermi-estimator .fermi-status { margin: .8rem 0 .35rem; font-weight: 650; }
    .fermi-estimator .fermi-formula { margin-bottom: 0; color: var(--fermi-muted); font-size: .9em; }
    @media (max-width: 430px) { .fermi-estimator .fermi-assumptions { grid-template-columns: minmax(0, 1fr); } }
  </style>
  <h2 id="fermi-estimator-heading">Change the coffee stand assumptions</h2>
  <p class="fermi-note">Compare estimated demand with one stand’s serving capacity. All inputs are fictional.</p>
  <form class="fermi-form" autocomplete="off" novalidate>
    <div class="fermi-assumptions">
      <label>Passes per minute <input name="traffic" type="number" min="0" max="1000" step="any" value="3" inputmode="decimal" required></label>
      <label>Hours open <input name="hours" type="number" min="0.1" max="24" step="any" value="8" inputmode="decimal" required></label>
      <label>Passes per purchase <input name="purchase" type="number" min="1" max="1000" step="any" value="8" inputmode="decimal" required></label>
      <label>Minutes per drink <input name="service" type="number" min="0.1" max="120" step="any" value="2" inputmode="decimal" required></label>
    </div>
    <div class="fermi-presets" role="group" aria-label="Purchase rate examples">
      <button type="button" data-fermi-purchase="15">1 in 15 buy</button>
      <button type="button" data-fermi-purchase="5">1 in 5 buy</button>
      <button type="reset">Reset assumptions</button>
    </div>
  </form>
  <dl class="fermi-results">
    <div class="fermi-metric">
      <dt>Demand</dt><dd><output data-fermi-demand>180 drinks/day</output></dd>
      <div class="fermi-bar" aria-hidden="true"><span data-fermi-demand-bar style="width:75%"></span></div>
    </div>
    <div class="fermi-metric">
      <dt>Capacity</dt><dd><output data-fermi-capacity>240 drinks/day</output></dd>
      <div class="fermi-bar" aria-hidden="true"><span class="fermi-capacity" data-fermi-capacity-bar style="width:100%"></span></div>
    </div>
  </dl>
  <p class="fermi-status" role="status" aria-atomic="true">Demand is about 60 drinks/day below capacity.</p>
  <p class="fermi-formula">Demand = passes per minute × minutes open ÷ passes per purchase.<br>Capacity = minutes open ÷ minutes per drink.</p>
  <noscript><p>The sample above uses 3 passes per minute, 8 hours, 1 purchase per 8 passes, and 2 minutes per drink.</p></noscript>
  <script>
    (() => {
      const section = document.currentScript.closest('.fermi-estimator');
      const form = section.querySelector('.fermi-form');
      const fields = [...form.querySelectorAll('input')];
      const [demand, capacity] = ['demand', 'capacity'].map(key => section.querySelector(`[data-fermi-${key}]`));
      const [demandBar, capacityBar] = ['demand', 'capacity'].map(key => section.querySelector(`[data-fermi-${key}-bar]`));
      const status = section.querySelector('.fermi-status');
      const number = new Intl.NumberFormat('en', { maximumFractionDigits: 0 });
      const amount = value => `${number.format(value)} drinks/day`;

      function update() {
        fields.forEach(field => field.setAttribute('aria-invalid', String(!field.validity.valid || !Number.isFinite(field.valueAsNumber))));
        const invalid = fields.find(field => field.getAttribute('aria-invalid') === 'true');
        if (invalid) {
          demand.textContent = capacity.textContent = '—';
          demandBar.style.width = capacityBar.style.width = '0%';
          status.textContent = `${invalid.labels[0].textContent.trim()} needs a value from ${invalid.min} to ${invalid.max}.`;
          return;
        }
        const [traffic, hours, purchase, service] = fields.map(field => field.valueAsNumber);
        const minutes = hours * 60;
        const estimatedDemand = traffic * minutes / purchase;
        const estimatedCapacity = minutes / service;
        const scale = Math.max(estimatedDemand, estimatedCapacity);
        const gap = Math.round(estimatedDemand - estimatedCapacity);
        demand.textContent = amount(estimatedDemand);
        capacity.textContent = amount(estimatedCapacity);
        demandBar.style.width = `${100 * estimatedDemand / scale}%`;
        capacityBar.style.width = `${100 * estimatedCapacity / scale}%`;
        status.textContent = gap === 0
          ? 'Demand and capacity are about the same.'
          : `Demand is about ${amount(Math.abs(gap))} ${gap > 0 ? 'above' : 'below'} capacity.`;
      }

      form.addEventListener('submit', event => event.preventDefault());
      form.addEventListener('input', update);
      form.addEventListener('reset', event => {
        event.preventDefault();
        fields.forEach(field => { field.value = field.defaultValue; });
        update();
      });
      for (const button of form.querySelectorAll('[data-fermi-purchase]')) {
        button.addEventListener('click', () => {
          form.elements.namedItem('purchase').value = button.dataset.fermiPurchase;
          update();
        });
      }
      update();
    })();
  </script>
</section>

## Try your own estimate

How many pages does a small campus print room produce in a week? Estimate the number of printers, daily jobs per printer, pages per job, and days open. Keep the units in your calculation, and test what happens if your most uncertain input doubles.

<details>
  <summary>Check one worked print-room estimate</summary>
  <p>Suppose the room has 2 printers, each handles 25 jobs per day, the average job is 6 pages, and the room opens 5 days a week.</p>
  <p>Multiplying 2 printers × 25 jobs per printer per day × 6 pages per job × 5 days per week gives <strong>1,500 pages per week</strong>.</p>
  <p>If each printer handles 50 jobs per day with the other assumptions held fixed, the estimate doubles to <strong>3,000 pages per week</strong>. To replace a guess with evidence, count the jobs on a few busy and quiet days.</p>
</details>

[Try the library bike-parking estimate]({{ '/fermi/bike-parking/' | relative_url }}) to see how an arrival rate and visit length determine the average number of spaces in use.

[Follow new Fermi worked examples in your feed reader]({{ '/fermi/feed.xml' | relative_url }}).

## More Fermi problems and classroom resources

- [Fermi problem on Wikipedia](https://en.wikipedia.org/wiki/Fermi_problem) explains the estimation approach.
- [Fermi Questions in Everyday Life](https://sites.lsa.umich.edu/wcmtc/wp-content/uploads/sites/1040/2022/10/Fermi-Questions-RCMC-Three-Levels.pdf) offers prompts for three grade bands. The Wayne County Math Teachers Circle hosts the handout from Riverbend Community Math Center.
- [Riverbend Community Math Center lesson plan](https://riverbendmath.org/modules/Fermi_Questions/Lesson_Plan/) gives teachers a class activity for making and revising estimates.
- [University of Maryland Fermi problems](https://www.physics.umd.edu/perg/fermi/fermi.htm) collects estimation questions from everyday life and physics.

For more practice with assumptions and numerical models, try the [Quant Lab finance notebooks with worked code](/practice/quant-lab-python-notebooks/).

To test another modeling choice, try the [free Python exercise on price sampling](https://israeldi.github.io/quantitative-finance-masterclass/#run-the-example-in-python). It keeps the fictional price path fixed and shows how sampling at different intervals changes the measured volatility.
