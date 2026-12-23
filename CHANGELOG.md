# Changelog

All notable changes to this project will be documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and numbered releases follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Security

- Update Eleventy, its RSS plugin, `domutils` and `ws`, and override JSDOM's vulnerable `parse5` ranges with the patched 8.1.1 release. Raise the minimum Node version to 22.15 for the RSS plugin.

- Update the transitive Jest dependency `cross-spawn` to 7.1.2 to address Windows command and argument injection advisories GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh and GHSA-w3gc-668g-rf8f.

- Update the transitive commitlint dependency `es-toolkit` to 1.54.0 to address GHSA-mc5p-3gj7-h877.

### Changed

- Add corrected shop artwork, reader previews, a short letter excerpt and warm paper details to the haunted-shop essay, with more of its characters in the copy.

- Replace the puppet-theatre illustration's old rabbit-eared mote with the current diminutive dust-bunny design.

- Center the Amanda homepage preview around its title and horses, and link it to Kayla's complete three-page PDF capture.

- Crop the Horse essay's Amanda homepage preview around its title and guestbook links, retaining a full-size capture and explicit archive link.

- Tighten the Horse essay's repeated feed critique, folding the trailer-drop passage into the personal-newspaper paragraph and shortening the AOL comparison.

- Remove assistant publication and editorial credits from blog articles.

- Lightly edit the horse essay's visitor-counter paragraph and closing passages, framing nostalgia as personal recollection and reducing repeated door imagery.

- Curate the log to sixteen listed posts: unlist six overlapping entries, publish the preserved horse essay, and revise the keyboard follow-up, tiny-TV essay and movie-bracket introduction. Preserve existing unlisted permalinks and add a selected-reading route.
- Stage three unpublished editorial drafts about Playwright setup, release judgment and checking a synthetic scheduling evaluator outside the site build.

- Lead the portfolio with hands-on QA and a Playwright infrastructure example, and align the social preview with the new focus.

- Update the one-page resume to foreground hands-on testing, Playwright test infrastructure, and CI troubleshooting.

- Drop the "Permission is not proof" link to the now-hidden "Polite until unprompted".
- Hide "Dear diary, allegedly" and "Polite until unprompted" from the log listing ("Dictated, not read" carries the full story); trim "The tale of two Tobys" and drop its section headers; rework "Polite until unprompted" into first person with a single closing line and matching excerpt and description; dry out one paragraph of "Keeping the haunted shop stocked".

- Tighten the resume's staging-investigation and release-readiness bullets for scanning, describe the investigation's five product decisions as open for owners to resolve, and expand the personal-builds line to cover acceptance checks, implementation direction and verification alongside the AI attribution.

- Align all six portfolio case studies with QA judgment, verified outcomes and explicit AI implementation attribution; surface documented release-status use and pinned synthetic observer evidence.
- Refresh portfolio share cards with the current public name and healthcare QA framing, including dedicated release-readiness and agent-evaluation previews.

- Publish the reviewed QA and AI-workflow resume with specific test-layer wording, role-grouped experience and linked evaluation projects; align the portfolio headline, availability and title progression.

- Preserve underlines on inline portfolio evidence links in the v2.3 branding.

- Preview the v2.3 Snackdriven identity across the log, portfolio, and standard case studies with local fonts and approved candy assets; retain Felt Presence's presentation.

- Clarify AI-assisted QA workflow ownership, add reviewed shared test-setup changes, and tighten case-study scope and attribution.

- Lead the portfolio with QA investigation and validation, with tool building as a supporting strength.

- Apply the approved portfolio layout and humanized copy, restore the original letter flicker and console Easter egg, and align product previews and body typography.

- Recompose the portfolio overview around a clear introduction, professional work, personal builds, concise experience, and a contact close; retain the shared palette and case-study routes.

- Refresh the single-page resume with sustained release ownership, concise project summaries, and the preferred public name Kayla Young.

- Shorten portfolio summaries and case-study prose while retaining evidence, attribution, and material limits.

- Add a dated release-readiness case study with engineering and delivery handoffs, and surface sustained professional ownership in the portfolio.
- Distinguish retired Google Docs publishing jobs from the separate markdown and Confluence release-reporting paths, and document dated tracker-maintenance decisions.
- Add dated AL80 maintenance and measured Felt reader-fit examples, plus a public Now Screaming regression reference.

- Surface role intent and the documented engineering handoff, and connect the log and portfolio with selected QA writing.
- Extend the QA workflow's dated examples through later API/UI runs and October harness review while preserving coverage limits.
- Extend the Sharper neon palette, restrained glow, selective monospace, and sentence casing to the portfolio and shared case-study navigation.
- Standardize blog titles, social titles, introduction, and navigation labels to sentence case while preserving proper names and acronyms.
- Apply the approved Sharper neon blog theme with deeper purple surfaces, lighter heading glow, original title capitalization, and more selective monospace type.
- Give the blog a featured latest entry, quieter archive rows, and centered article layouts with metadata beside the title, while retaining the existing palette and post wording.
- Refine the portfolio into a visual project grid with existing product previews, shorter summaries, and a dedicated platform-investigation readout.
- Put selected work ahead of the full introduction and give the professional platform investigation a project entry.
- Use a consistent Personal QA Workflow project name and remove repeated evidence counts.
- PR titles are validated against Conventional Commits before commitlint runs, preserving the custom `post` type.

### Fixed

- Complete the 928-ticket category breakdown, correct the nine-tool count, and clarify November 2025 in the latest preview.
- Make the resume file type visible in navigation and remove the hover effect from noninteractive employer names.
- Render social-title separators as actual middle dots instead of escaped entity text.
- Wrap long inline code on mobile, stop the blog cursor under reduced motion, use a readable light print treatment, and label the Atom subscription link correctly.
- Stack case-study evidence records on narrow screens so their labels stay readable, and keep the platform case legible in print.
- Give all portfolio pages the existing terminal favicon.
- Include all four case studies in the next-project journey and restore the shared profile/blog routes on the Felt Presence case page.
- Map PDF 2.0 Strong tags to legacy Span roles in the PDF 1.4 resume so project and skills labels remain available to tagged-text readers.

### Added

- Add Amanda's twelve-track MIDI jukebox to the Horse tribute, with a small green popup, user-started playback, stop and volume controls, local MIDI downloads and a link to her original music menu.

- Add a period StumbleUpon toolbar screenshot and Kayla's capture of Amanda's Horsey Page to the Horse essay.

- Publish "The cat is the interface," an essay about KuroCat, agent progress and password privacy, with project images and source links.

- Add "In defense of enjoying things", a personal film essay with verified interview links and captioned local images.

- Add an optional GeoCities horse-shrine mode to the Horse essay, toggled by the essay's own GeoCities mention, with pixel horses, a text-free blinking-star GIF tiled at 3:4, reduced-motion stills, a shared page-visit counter starting at 13, an animated guest beside the guestbook and a magic-wand hover cursor on the toggle.
- Restore the Horse visitor counter's zero-padded green digits and original dark beveled frame while retaining a real shared count.
- Replace the GeoCities header's vector horses with Kayla's supplied animated horse GIF, with a still frame for reduced motion.

- Publish "Permission is not proof", a short post on keeping what an agent was allowed to do separate from what actually changed.

- Paging Dr. Placebo case study on checking scheduling-agent claims against saved state, with synthetic-data and harness-only limits.

- Blog post on salvaging the 928-ticket `ATLAS` QA profile, retiring gamified testing coaches, and batch-distilling the 3,408-pin memory vault.
- Blog post on wiring twenty-two years of scattered journals into `friends-locked` as a single read-only archive surface.
- Blog post following up on `dear diary, allegedly` with the `daycatcher` revamp and grounded narrative writer.
- Blog post on pattern recognition across eighty-eight repositories and keeping fifteen small planners separate.
- Public information, privacy, and terms pages for the personal-use Kit Google connector, plus Google site ownership verification.
- Interactive czg commit prompts, commitlint message validation, SemVer release preparation and CI checks for commit titles and curated release notes.

This log starts with adoption of these conventions. Earlier history has not
been reconstructed or assigned release numbers.

[Unreleased]: https://github.com/snackdriven/portfolio/commits/main/
