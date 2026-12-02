---
title: "I spent a week staring at bands"
date: 2026-07-03
updated: 2026-12-02
permalink: /the-keyboard-screen-was-the-easy-part.html
tag: building
read: 3
excerpt: "Every image block was acknowledged. My keyboard kept showing last week's picture."
description: "Every image block was acknowledged. My keyboard kept showing last week's picture."
ogtitle: "I spent a week staring at bands · snackdriven.com"
editCredit: "Editorial revision by Codex (GPT-6 AI agent), December 2, 2026."
---
<p class="lead">The keyboard acknowledged all 549 blocks of the new picture, then kept showing last week&rsquo;s. I had album art, a track title and a progress bar ready for its tiny screen. The transfer log thought we were finished.</p>

<a href="/i-reverse-engineered-the-screen-on-an-impulse-keyboard.html">The first round</a> got me a 12-hour clock and a spinning pink skull. After that I wanted whatever was playing on Spotify. Claude handled the implementation; I kept putting it on the actual keyboard and reporting what happened. The browser controls became <a href="https://snackdriven.github.io/al80-studio/">AL80 Studio</a>. Getting a fresh picture to stay on the device took longer.

First came the stripes. Photos had red and blue horizontal bands, and Claude found documentation for a related keyboard that stored pixels in columns. It changed the order. The photo came out sideways. That was a useful result, if an ugly one: the borrowed explanation did not fit this screen.

The transfer needed to wait for the keyboard&rsquo;s acknowledgment before sending the next block. Extra delays between those blocks made it worse in my tests. Waiting for the reply gave it the pacing it needed. The stripes cleared, but the old picture stayed.

This was a separate problem. All 549 blocks could be acknowledged while the display remained unchanged. Pressing the keyboard&rsquo;s physical picture-view shortcut brought up a picture, so the screen and view selection worked. It was still the old one. Another pass at the pixel math was answering the wrong question.

The debug log eventually pinned down two changes. The setup sequence needed time to settle: 300 milliseconds after the announce packet and 30 after setup, before sending the image blocks. Those pauses belonged around setup. They were different from the extra gaps between data blocks that had made the banding worse. The earlier browser path had supplied enough spacing; the native path sent the setup packets back to back.

Then there was the command at the end, added to show the picture. It advanced to the next stored picture instead. The fresh card would appear for half a second and get switched away again. We removed that command. I confirmed the new frame stayed on the keyboard.

The panel is 96 by 160. I had called it 112 by 137 in the first post; both work out to about thirty thousand bytes at sixteen-bit color, which helped the wrong dimensions survive longer than they deserved. A transfer size can be right while the picture is wrong. This project was generous with examples.

<figure class="post-figure">
  <img src="/assets/blog/al80-nowplaying-preview.png" width="288" height="480" loading="lazy" alt="Rendered now-playing card with Daft Punk's Get Lucky artwork, track title and progress.">
  <figcaption>The renderer&rsquo;s saved now-playing preview, not a photograph of the keyboard. The physical display needed its own check.</figcaption>
</figure>

There were other detours that week, including a custom-firmware experiment that could not drive the screen. They can keep their own notes. For this fix, the useful record is much shorter: wait in the right places, let each block get its reply, and stop switching away from the result.

The <a href="/portfolio/projects/al80-studio.html">case study</a> separates the browser preview, protocol checks and on-device confirmation. The <a href="https://github.com/snackdriven/al80-studio/blob/main/host/nowplaying-display-debug.md">debug log</a> keeps the discarded theories too.

I spent a week staring at bands so I could stare at bands.
