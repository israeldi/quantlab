---
layout: single
title: "GitHub Pages Website Tutorial"
description: "Start a personal GitHub Pages site with the Quant Lab Web Kit template, then customize its About page and navigation."
permalink: /web_kit/
comments: false
author_profile: false
toc: true
sidebar:
    nav: "docs"
---
Use the Quant Lab Web Kit starter to build a personal website with GitHub Pages. The screenshots show the original workshop.

### 1. Download These Files

- [Browse the Web Kit starter files](https://github.com/israeldi/Web_Kit) or [create a repository from the Web Kit template](https://github.com/israeldi/Web_Kit/generate). GitHub asks you to sign in to create the repository.

### 2. Create your GitHub Page

- For a personal site at `https://<username>.github.io`, use `<username>.github.io` as the repository name, with your GitHub username in lowercase. Use a public repository if you are on GitHub Free.
- In the repository, open **Settings → Pages** and select **Deploy from a branch**. Choose the branch with your starter files and the `/ (root)` folder. The starter includes the theme files. [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch).

### 3. Add Repo to Github Desktop (Recommended)
- [Download Github Desktop](https://desktop.github.com)
- Add your newly created github repository to Github Desktop

<figure>
  <img src="{{ '/assets/images/GitDesktop.gif' | relative_url }}" alt="adding repo to GitHub Desktop">
</figure>

### 4. Edit the `_config.yml` file
The main fields to change here are:

- ***minimal_mistakes_skin*** : This will change the color of your homepage. You have many theme options such as: "default", "air", "aqua", "contrast", "dark", "dirt", "neon", "mint", "plum", "sunrise"
- title, name, description, url, repository
- ***Site Author Section***
  - name, avatar, bio, location.
**Note:** to change your "avatar" (profile picture), this is located in the assets folder.

<figure>
  <img src="{{ '/assets/images/changeProfilePic.gif' | relative_url }}" alt="Change Profile Picture">
</figure>

### 5. Edit Your About Page
Edit `_pages/about.md` to introduce yourself and link to your projects. The page uses Markdown.

<figure>
  <img src="{{ '/assets/images/editPage.gif' | relative_url }}" alt="Change Profile Picture">
</figure>

### 6. Edit Your Site's Navigation Bar
- Edit `_data/navigation.yml` to change the labels and destinations in your menu.

### 7. Commit your changes
- Commit and push your changes to the branch selected in Pages. Open **Settings → Pages** to find the published site.
- Before you share it, use the [first-publish checklist](https://github.com/israeldi/Web_Kit/blob/master/.github/first-publish-checklist.md) to verify the public URL, replace the sample profile, and check the navigation.

### 8. Sample Websites
Check out these website profiles using this theme!

- [Michael Rose](https://mmistakes.github.io/minimal-mistakes/about/#) (Theme Author)
- [Israel Diego](https://israeldi.github.io) - My Webpage
- [Li Zeng](https://zenglix.github.io/About/)
- [Rafael Benevides](http://rafabene.com/about/)

### Additional

For More information and additional tips and tricks, go to [author's website](https://mmistakes.github.io/minimal-mistakes/docs/configuration/#).

