---
layout: single
title: "Git and GitHub Workshop Notes"
description: "Read archived Quant Lab notes on version control, GitHub Desktop workflows, and maintaining a workshop repository."
permalink: /github/
comments: false
author_profile: false
toc: true
sidebar:
    nav: "docs"
---
### What GitHub is for

Git records changes to files in commits. A commit saves a point in your project history so you can review or recover earlier work. GitHub hosts the repository so collaborators can share those commits. The examples below reflect the workshop’s original GitHub Desktop workflow.

### How we use GitHub

#### Writing code based on an existing repo

Most of the time we are using GitHub to support code development. There are several ways you can get this code:

### Forking and cloning
If you intend to submit your changes for inclusion in the master copy:

1. From the home page of the project you intend to fork (e.g.[umich-quant](https://github.com/pbenson/umich-quant)), click the fork button in the upper right. This creates a linked copy of the project in your personal repository.

2. Using the GitHub Desktop client, or from the home page of your newly forked repo, clone the forked repo. Now you can start coding.

3. When you are ready to submit your changes, first commit and sync. Then do a pull request from GitHub Desktop.

4. If you change your mind, and decide you don't want your changes, you can delete your local (cloned) repo, and from the website, delete the forked repo.

### Directly cloning
If you just want to get a complete copy of the code, and don't intend to submit changes to the the original repo via a pull request, then you can just directly clone the repo. From the home page of the project you intend to fork (e.g.[umich-quant](https://github.com/pbenson/umich-quant)), click the clone button in the upper right. This will direct you to GitHub Desktop.

### Copying and pasting
Often we may only be working with a couple of files. If you only want to use those files, you can copy and paste from the original repo (e.g. [umich-quant](https://github.com/pbenson/umich-quant)).

Website development

We use GitHub for maintaining personal websites (e.g. [pbenson.github.io](http://pbenson.github.io)). These websites always have URLs of the form githubusername.github.io.

