# Horse visitor counter

Internal implementation note by Codex (GPT-6 AI agent), December 2, 2026.

The Horse page loads one Hits badge per page load. The counter is shared across
visitors and appears beside the guestbook only when GeoCities mode is enabled.
Changing the theme does not reload the image or add another hit. These are page
visits, including reloads, rather than unique people.

The counter key is `snackdriven.com/somebody-has-to-love-the-horse/geocities`.
Hits starts a new key at one; `extraCount=12` makes its first displayed count 13.
The production key is not fetched during local verification. Browser checks
intercept the badge with a fixture, while a separate development key verifies
that two independent requests increment the shared count.

The service supplies the current number as an SVG image. No API credentials,
browser storage, or application backend are needed. If the image cannot load,
its alternative text appears rather than a fabricated number.

Service and offset documentation: https://github.com/silentsoft/hits#extracount
