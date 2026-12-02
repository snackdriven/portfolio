---
title: "Everything I build looks like a tiny TV"
date: 2026-05-29
updated: 2026-12-02
permalink: /everything-i-build-looks-like-a-tiny-tv.html
tag: design
read: 2
excerpt: "My mood journal has reception problems on purpose. Static is a valid answer."
description: "My mood journal has reception problems on purpose. Static is a valid answer."
ogtitle: "Everything I build looks like a tiny TV · snackdriven.com"
editCredit: "Editorial revision by Codex (GPT-6 AI agent), December 2, 2026."
---
<p class="lead">I have a type, and the type is &ldquo;terminal program that looks like broadcast gear.&rdquo; Radar tells me what to work on. Dial is a CRT-flavored journal that used to be called Poppy. The statusline is basically a TV guide for my day.</p>

Poppy is where I stopped forcing a metaphor onto a screen. The first version drew color bars for every mood, because color bars are what a broken TV shows. Looked great in the mockup, read as noise in the render. Real TVs don&rsquo;t do one thing. Fuzzy moods became snow, spent ones got the color bars, and a good locked-in one got a clean picture in its own color.

That made the metaphor useful. A numbered mood scale asks me for an answer I may not have. In <a href="https://github.com/snackdriven/dial">Dial</a>, I tune until I recognize the picture. &ldquo;Can&rsquo;t tell&rdquo; has a channel too. I wanted to leave that answer alone instead of treating it as missing data.

The channel guide gives the rest of the app the same vocabulary:

<pre><code>Now Playing   today's picture
Tune In       log a reading, including "can't tell"
Tape          write while the rest of the set dims
Queue         tasks, on-air and off-air
The Set       settings</code></pre>

The names amused me, but the behavior mattered more. Tape dims the rest of the set while I write. Neglected tasks fade rather than building a red wall of overdue things. I directed the AI-assisted implementation around those choices.

I also spent a lot of time insisting that resizing these little terminal layouts should change the whitespace rather than shuffle everything I was looking at. I wanted to keep my place when I made the window wider.

Then there&rsquo;s Narrator, which gives my terminals names from a rotating cast so I can ask &ldquo;what&rsquo;s Dwight doing?&rdquo; and mean a particular session. An Office day briefly produced two Tobys. The naming needed a fix; the cast stayed.

None of this makes eight hours of healthcare QA into a different job. It makes the desk feel like a small, underfunded TV station, which is a nicer place to spend them.
