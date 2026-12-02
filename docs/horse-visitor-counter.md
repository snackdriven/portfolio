# Horse visitor counter

Internal implementation note by Codex (GPT-6 AI agent), December 2, 2026.

The Horse page loads one WebsiteOut counter image per page load. The counter is shared across
visitors and appears beside the guestbook only when GeoCities mode is enabled.
Changing the theme does not reload the image or add another hit. These are page
visits, including reloads, rather than unique people.

WebsiteOut renders six green digits, padded with zeroes, inside the original dark
beveled frame. Its `S` key is the Horse page's canonical URL; `C=2` selects green
digits, `D=6` selects six places, and `M=0` counts every hit. The production key is
not fetched during local verification. Browser checks intercept it with a fixture;
a separate development key verified consecutive increments from 000014 to 000015.

The original Hits counter began at 13. Before publishing this migration, read its
current total without incrementing it:
`https://hits.sh/api/urns/snackdriven.com/somebody-has-to-love-the-horse/geocities`.
Add 12 to `total` and use that value for WebsiteOut's `N` seed. The current staged
seed is 14. The first request to the new counter will add one to the seed. Refresh
the seed immediately before merge so visits recorded during review are preserved.
After the new counter is live, retain the same key and never reset its seed.

The service supplies the current number as a PNG image. No API credentials,
browser storage, or application backend are needed. If the image cannot load,
its alternative text appears rather than a fabricated number.

Counter configuration: https://www.websiteout.net/counter.php
Previous counter offset: https://github.com/silentsoft/hits#extracount
