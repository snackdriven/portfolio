---
title: "The cat is the interface"
date: 2026-12-07
permalink: /the-cat-is-the-interface.html
tag: tooling
read: 3
excerpt: "BonziBuddy left me suspicious of desktop pets. KuroCat wants to tell me when my coding agents are waiting."
description: "BonziBuddy left me suspicious of desktop pets. KuroCat wants to tell me when my coding agents are waiting."
ogtitle: "The cat is the interface · snackdriven.com"
---

<p class="lead">BonziBuddy raised me. Not on purpose. He was a purple gorilla who lived on the family computer in the early 2000s, told jokes, offered to help me search the web, and turned out to be spyware with a smile glued on. He left me with a lasting suspicion of cute things that want to live on my desktop. There might be a guy in that costume, and now he is standing in my house.</p>

So when a desktop cat floated past me this week, my first reaction was fond and immediate suspicion. KuroCat is an open-source typing cat, a descendant of Bongo Cat, which means it comes from a long and honorable line of internet nonsense. It sits on a little keyboard on your screen and slaps the keys in time with your actual typing, clicks along with your mouse, and switches layouts depending on what your hands are doing.

<figure class="post-figure">
  <a href="/assets/blog/kurocat-hero-demo.webp"><img src="/assets/blog/kurocat-hero-demo.webp" width="960" height="360" loading="lazy" alt="KuroCat on the desktop: the cat at its little keyboard, with a second character riding mouse and tail"></a>
  <figcaption>KuroCat on the desktop: the cat at its little keyboard, with a second character riding mouse and tail. <a href="https://github.com/qianyiai/KuroCat">Image from the KuroCat project.</a></figcaption>
</figure>

Then I read further and found out I could have coding agents report their progress through the cat.

KuroCat ships with a local MCP server, on by default, that agents can connect to. Little progress pills stack above the cat while agents work: Coding. Thinking. Waiting. Done. Error. I spend my days directing AI agents and reviewing what they did while I was looking at something else. A cat quietly holding up a sign that says an agent is stuck and waiting on me is a feature I did not know I wanted until a cartoon animal offered it.

<figure class="post-figure">
  <a href="/assets/blog/kurocat-ai-companion-demo-en.webp"><img src="/assets/blog/kurocat-ai-companion-demo-en.webp" width="960" height="480" loading="lazy" alt="Agent progress pills stacked above the cat: coding, thinking, waiting, done"></a>
  <figcaption>Agent progress pills stacked above the cat: coding, thinking, waiting, done. <a href="https://github.com/qianyiai/KuroCat">Image from the KuroCat project.</a></figcaption>
</figure>

You can also hand it a photo of your actual pet and have an AI client sculpt a matching cat and swap it in live. There is a skins plaza, and a fishing minigame where every 500 keystrokes earns you a cast. I have questions about the fishing economy and I am choosing to let them go unanswered.

A few things brought the BonziBuddy training back:

- The [repository](https://github.com/qianyiai/KuroCat) was created in November 2026. I found it a little over two weeks later.
- There is already a lookalike site, kurocat\[.\]net, that the maintainers warn may hand out malicious installers. The official site is [kurocat.org](https://kurocat.org), and the maintainers have posted a [security warning](https://github.com/qianyiai/KuroCat/blob/main/.github/SECURITY.md). The cute cat has a suspected-malware stunt double before it has a Wikipedia page.
- The MCP server listens on your own machine and is enabled out of the box. &ldquo;On by default&rdquo; is a choice someone made for me, and I notice choices like that now. I would want to look at what it exposes before treating a cat-shaped server as harmless.
- The [updater](https://github.com/qianyiai/KuroCat/blob/main/src-tauri/src/updater.rs) checks for new releases in the background and announces when one is available. Its download code checks a SHA-256 checksum when the release provides one. I would still be trusting whoever builds and publishes each update.

<figure class="post-figure">
  <a href="/assets/blog/kurocat-features-3d-showcase-en.webp"><img src="/assets/blog/kurocat-features-3d-showcase-en.webp" width="1280" height="450" loading="lazy" alt="The 3D showcase: layouts, headsets, and the password privacy guard"></a>
  <figcaption>The 3D showcase: layouts, headsets, and the password privacy guard. <a href="https://github.com/qianyiai/KuroCat">Image from the KuroCat project.</a></figcaption>
</figure>

And then the feature that disarmed me completely: when you type into a password field, the cat covers its eyes. The project calls it an OS-level password privacy guard. The [source code](https://github.com/qianyiai/KuroCat/blob/main/src-tauri/src/input_hook.rs) has a guard that suppresses key details before they reach the app&rsquo;s frontend when password mode is active, sending a content-free typing signal instead. So there is behavior behind the gesture. Also, a tiny cat is being polite about my password. I am embarrassingly susceptible to this.

I would still want to know which password fields it recognizes and what happens when it misses one. Watching the eyes close would tell me the animation triggered. Checking what happened to the input would take more work, and I have not done that testing.

I have not installed it yet. If I do, it comes from the [GitHub releases page](https://github.com/qianyiai/KuroCat/releases) and nowhere else. I will probably start with a dummy password field, partly to see what the guard does and partly because I want to watch the cat cover its eyes. BonziBuddy left me suspicious. Apparently he left enough room for another desktop pet.
