# Visual tests

A picture of every Storybook story, and of each option of its controls, compared with a saved picture.
They catch a colour, size or spacing that changed without anyone meaning it to.

## Commands

Run from `packages/react-components`.

| Command | What it does |
| --- | --- |
| `yarn test:visual` | Builds Storybook and compares every picture with the saved one |
| `yarn test:visual:update` | Builds Storybook and saves the current pictures as the new baseline |
| `yarn test:stories` | Builds Storybook and renders every story and option, failing on a crash. Takes no pictures |
| `yarn test:visual:report` | Opens the report of the last run, with the before, after and difference of each failure |

Add `VISUAL_MODE=dark` in front of a command to run it in dark mode. Each mode has its own pictures.
Add `VISUAL_ALL=1` to also picture the controls that only change size or position.

The first time, install the browser: `npx playwright install chromium`.

## How it works

`stories.visual.ts` reads the story list from the built Storybook. For each story it takes:

- one picture with the default props;
- one picture per option of each control that can change a colour (each colour, each variant,
  each on/off switch such as disabled or loading), plus every colour and variant together;
- for the default, and for each colour and variant, one picture with the mouse over the first
  interactive element and one with keyboard focus on it;
- one picture with the popup open, if the story has one (a dialog, drawer, menu, list of options,
  tooltip or toast). The test clicks the element that opens it, and if nothing opens, moves the mouse over it.

Controls that only change size or position, such as `size` and `placement`, are left at their default.
The list is `layoutControls` in the test. New stories and new options are picked up without changing the test.

To keep the pictures the same from run to run, animations are off, the date is fixed, and images
loaded from other sites are replaced by a placeholder.

The font comes from `visual/fonts`, not from Google Fonts. Google does not always answer with the
same font files, and the letters are then drawn slightly heavier, which shows up as differences in
every picture of a story. The files are DM Sans under the Open Font Licence (`visual/fonts/OFL.txt`).
The test needs no network access.

## The pictures

They are saved in `visual/__screenshots__/<mode>/<story id>/` and are in git, one set for light and one for dark.

They were taken on macOS with the Chromium that Playwright 1.55.0 installs. Text is drawn a little
differently on each operating system, so on Linux or Windows the same code gives pictures that do not
match. Run the comparison on macOS, and keep the Playwright version in `package.json` fixed: a new
version brings a new browser, which can shift pictures as well.

To check a change:

1. Make the change.
2. Run `yarn test:visual`, and `VISUAL_MODE=dark yarn test:visual` for dark mode. Every difference is
   listed, and `yarn test:visual:report` shows them.
3. If the differences are the ones you meant, save them as the new baseline with
   `yarn test:visual:update` (and again with `VISUAL_MODE=dark`), and commit the changed pictures with
   the change.

## When a story cannot be pictured

Add its id and the reason to `skipped` in `stories.visual.ts`.
