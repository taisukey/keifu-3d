# Contributing to keifu-3d

Thank you for your interest. keifu-3d is a small project maintained
by one person, and it is still private and pre-release — this guide
is here so the ground rules are settled before the doors open.
Small and focused contributions are the most welcome kind.

## Reporting bugs

- Please check the existing Issues first.
- Include what you expected, what actually happened, the steps to
  reproduce it, and your environment (OS, browser). A small sample
  of keifu-format data (`nodes` / `edges` / `day` / `group`) that
  triggers the problem helps a lot.

## Suggesting a feature

Open an Issue and describe the use case first, before writing code.
A short conversation up front saves us both time.

## Sending a pull request

1. Fork the repository and work on a topic branch.
2. Keep the change small: one topic per pull request.
3. Verify before submitting: run `node smoke.mjs` (it builds the
   docs site and checks the viewer page headlessly), or start the
   docs dev server (`cd docs && npm run dev`) and check the views —
   BOM, lineage, time playback, time-axis explode, the bloodline
   lens and the bird's-eye preset. Say in the description what
   you checked.
4. In the description, say what changed and why.

## Project boundaries

- keifu-3d is the experimental viewing layer. The published keifu
  library stays dependency-zero and single-file, and nothing here
  may blur that line.
- three.js is vendored under `libs/` (MIT). Please do not add
  another runtime dependency without discussing it in an Issue
  first.

## AI-assisted contributions

Using AI tools is fine, and there is no need to hide it — please
mention it in the pull request. You are responsible for what you
submit: understand the code, keep it as small as you would write by
hand, and be able to explain it. Large, unexplained, machine-generated
pull requests may be closed without a full review; review time is the
scarcest resource in a one-person project.

## Conduct

Be kind and concrete. Disagreement about code is welcome; personal
attacks are not.

## License

By contributing, you agree that your contributions are licensed
under the MIT License, the same license as the project.
