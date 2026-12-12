---
layout: single
title: "2019 Quant Lab Summer Bootcamp"
description: "Follow the original summer bootcamp agenda for option pricing, stochastic simulation, market risk, coding exercises, and interview practice."
permalink: /bootcamp2019/
comments: false
author_profile: false
toc: true
sidebar:
    nav: "docs"
---

<style type="text/css">
    ol { list-style-type: upper-alpha; }
</style>

This archive preserves the 2019 agenda. The software and account notes reflect that workshop. For the exercises and worked code, start with the [finance notebooks]({{ '/notebooks/' | relative_url }}). For current campus software access, see [U-M’s Virtual Sites guide](https://its.umich.edu/computing/computers-software/virtual-sites/getting-started).

[2019 bootcamp agenda (archived HTML edition)]({{ '/_pages/bootcamp2019.html' | relative_url }})

## Bootcamp agenda

### Day 1 (1.5 hours) Technology Bootcamp:
Here are my highly-recommended Desktop Applications for students.

#### Cloud Storages:
Cloud Storages give you the ability to access and sync your files from anywhere. This is extremely convenient if you experience problems with youor own device. 
1. Download [Google Drive](https://www.google.com/drive/download/) (Drive File Stream)
  - Unlimited Memory
  - Access to google drive account even after graduation
  - Saves Memory on yoour Laptop/Desktop
  - Access from anywhere
  - File version history
2. Download [OneDrive](https://onedrive.live.com/about/en-US/download/) (Ok option, but not recommended in the long-run).
  - Only up to 1 terabyte of Memory
  - Not as good as Google Drive
  - Pairs well with Microsoft Office
3. Others: Dropbox, Box
5. Github

### Virtual Sites
Eligible U-M users can run campus software in a browser. Follow the [U-M Virtual Sites setup guide](https://its.umich.edu/computing/computers-software/virtual-sites/getting-started) to select an application or open a Windows desktop.

#### Office 365:
Download [Office 365](https://www.microsoft.com/en-us/education/products/office)
- Comes free as a umich student and still have access after graduation
- Access to all Microsoft Office 2016 apps such as Word, Excel, Powerpoint, etc...
- Can download Office on up to 5 devices

#### Other Useful apps:
- [Overleaf](https://www.overleaf.com?r=5047403b&rm=d&rs=b) for LaTex documents
- Download [UM-VPN](https://its.umich.edu/enterprise/wifi-networks/vpn/getting-started)
- Download [LastPass](https://lastpass.com/misc_download2.php) Password Manager
- GoodNotes or Notability
- Adobe Acrobat Pro DC (PDF reader)

#### Statistical Software:
1. Download [Rstudio](https://www.rstudio.com/products/rstudio/download/)
  - Open source
  - Constantly managed
  - No need for UM credentials
2. Download [Matlab](https://www.mathworks.com/academia/tah-portal/university-of-michigan-820543.html)
  - Full access while you are a student
3. Download [Stata](https://www.stata.com/order/new/edu/gradplans/student-pricing/)
  - Get student pricing for Stata, 6 months for $48
4. Download [SAS](https://www.sas.com/en_us/software/university-edition/download-software.html)
  - SAS University Edition
  
#### iPad Apps
- GoodNotes or Notability
- LastPass
- Google Drive
- All the Microsoft Office Apps
- Handshake
- Canvas App

#### Handshake
Great for finding Job Opportunities exclusive to U of M students. 
- Create [Handshake](https://joinhandshake.com) account
  
#### Build Website
Visit [Website Tutorial](../web_kit/) from Quant Lab. 

#### Interview Questions

### Day 2 (6 hours)
1. Option Pricing Discrete time [[Lecture](../files/Bootcamp/Monday bootcamp 2019.pdf)]
2. Binomial Tree Model [[Notebook](https://nbviewer.jupyter.org/github/israeldi/quantlab/blob/master/files/Bootcamp/discrete_finance_empty.ipynb)] [[Solution](https://nbviewer.jupyter.org/github/israeldi/quantlab/blob/master/files/Bootcamp/discrete_finance.ipynb)]


### Day 3 (4 hours)
1. **Interview Questions**
  - Warm-up: individually, solve [interview problem 8.6 (the clock problem)](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf). 
  - Warm-up: In informal teams, work on [interview problem 8.5 (the 7 boxes problem)](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf).
2. [[Matlab Tutorial](../files/Bootcamp/Matlab_tutorial.html)] [[Matlab Notebook](../files/Bootcamp/Matlab_tutorial.mlx)]
3. Python applied to interview questions
    - We will start with a stubbed notebook, [python-interview-empty.ipynb](https://nbviewer.jupyter.org/github/israeldi/quantlab/blob/master/files/Bootcamp/python-interview-empty.ipynb).
    - Solve interview problems [1.1, 3.1, 3.3, 3.5, 3.8, 3.10, 3.11, 3.12, 3.14, 5.2, 5.10](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf)
    - Commit your work via GitHub Desktop, and sync. Add a link to the notebook from your GitHub home page.


### Day 4 (3.5 hours)
1. Option Pricing Continuous Time Black Scholes [[Lecture](../files/Bootcamp/Wednesday Bootcamp 2019.pdf)]
2. Python with stochastic processes brownian motion [[Notebook](https://nbviewer.jupyter.org/github/israeldi/quantlab/blob/master/files/Bootcamp/continuous_finance_empty.ipynb)] [[Worked notebook](https://github.com/israeldi/quantlab/blob/7673cf5088bfa730114e344b3752b3b01150bcc7/files/Bootcamp/continuous_finance.ipynb)]
3. Discuss the [Princeton Quant Trading Conference](http://princetonquanttrading.org) in Chicago on November 2nd.
4. Introduction to modeling market risk.


### Day 5 (4.5 hours)
1. Company Reviews
2. Vetting companies, and reviewing a Handshake/job fair company
3. Rstudio
  - In order to enable LaTex in `.pdf` files:
  - Download [[MikTex (Windows Users)](https://miktex.org/download)]
  - Download [[MacTex (Mac Users)](http://www.tug.org/mactex/mactex-download.html)]
  - Sample [Homeowrk](../files/Bootcamp/Stats500_Hw2.pdf) from Stats500. 
  - Create `Rmarkdown` file in Rstudio. [[stats500.Rmd](../files/Bootcamp/stats500.Rmd)]
4. **Interview Questions**
  - Warm-up: individually, solve [interview problem 1.9](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf).
  - Warm-up: In informal teams, work on [interview problem 8.15](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf) (the dark and rainy night, looking for a road).
5. Create `python-hackerrank-notebook.ipynb` in your Quant-python repo, and solve the balanced brackets problem. Push your changes to your GitHub repo.
6. Continuing to modeling market risk.
  - Create a portfolio of 100 shares of AMZN stock, and compute 5%-quantile VaR.
  - For the portfolio of 100 shares of AMZN stock, compute 5%-quantile Expected Shortfall (aka Average VaR or Conditional VaR).
  - Begin simulation of 3 stocks (AMZN, GOOG, and AAPL).


### Day 6 (3 hours)
1. Apply to at least one company of your choice on Handshake
2. VaR [[Notebook](https://nbviewer.jupyter.org/github/israeldi/quantlab/blob/master/files/Bootcamp/Measuring%20Market%20Risk%20in%20Python.ipynb)]
3. **Interview Questions**
  - Warm-up: individually, solve [interview problem 3.4](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf). Compare your answer with others.
  - Warm-up: In informal teams, work on [interview problem 8.12 (37 racehorses)](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf).
  - Warm-up: [individually, solve interview problem 1.7](../files/quantTechnicalQuestions/quantTechnicalQuestions.pdf). Compare your answer with others.
4. Complete 3-stock simulation.
5. Class discussion: Russell 3000 covariance matrix.
6. Back to modeling market risk.

**Part 1**
  - Simulation of 3 stocks (AMZN, GOOG, and AAPL) available for download from GitHub.
  - Create a CSV or tab-delimited file similar to your Amazon file, but add  columns for the closing prices of Google and Apple.
  - In Python, create a PriceSeries class.
  - In Python, figure out how to read the prices from your file, and create PriceSeries objects for each of the three stocks.
  - Modify your PriceSeries class so that it also caches the log returns.
  - Class discussion: How Monte Carlo (simulation of returns) is done using the RiskMetrics model.
  - Begin building simulation of the 3 stocks in Python.

**Part 2**
  - Python: Add log returns to price series.
  - Discussion: Multi-factor simulation, and EWMA.
  - Python: Create Scenario class that contains weights for returns.
  - Python: Create Position class with Price Series, and # shares.
  - Python: Create Portfolo class with positions.
  - Python: Generate 100,000 Scenarios, and simulate PnL on portfolio.