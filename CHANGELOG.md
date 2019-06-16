### [Versions](https://material-ui.com/versions/)

## 4.1.1
###### *June 13, 2019*

Big thanks to the 10 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 Fix react-hot-loader regression ([ref]).
- 🐛 Fix TypeScript icons regression ([ref]) a contributor.
- 🐛 Fix withWidth regression ([ref]).
- 💄 Add Slider range support ([ref]).
- And many more 📚 improvements.

### `@material-ui/core@v4.1.1`

- [ButtonBase] Fix riple not stoping on mouse up ([ref]) a contributor
- [useMediaQuery] Defensive logic against matchMedia not available ([ref]) a contributor
- [Typography] Fix variantMapping rejecting partial type ([ref]) a contributor

### `@material-ui/styles@v4.1.1`

- [styles] Fix react-hot-loader regression ([ref]) a contributor

### `@material-ui/icons@v4.2.0`

- [icons] Fix generated index.d.ts ([ref]) a contributor
- [icons] Update and clean the icons ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.16`

- [Slider] Support range ([ref]) a contributor

### `@material-ui/system@v4.2.0`

- [system] Add overflow, textOverflow, whiteSpace properties ([ref]) a contributor
- [system] Add remaining flexbox properties ([ref]) a contributor

### Docs

- [docs] Add 700 font weight support ([ref]) a contributor
- [docs] Change http to https part 2 ([ref]) a contributor
- [docs] Fix build on windows ([ref]) a contributor
- [docs] Fix small typos in v3->v4 migration guide ([ref]) a contributor
- [docs] Improve the CssBaseline description ([ref]) a contributor
- [docs] Lowercase text to demo text-transform ([ref]) a contributor
- [docs] Pseudo-class: the style rules that require an increase of specificity ([ref]) a contributor
- [docs] Remove `CSS to MUI webpack Loader` ([ref]) a contributor
- [docs] import Omit Type from a contributorui/types ([ref]) a contributor

### Core

- [core] Add TypeScript types for styled ([ref]) a contributor
- [core] Fix withStyles not including props ([ref]) a contributor
- [core] Fix yarn docs:api removing <br> tags on windows ([ref]) a contributor
- [core] Remove bootstrap v4-alpha ([ref]) a contributor

## 4.1.0
###### *June 10, 2019*

A big thanks to the 26 contributors who made this release possible!

Here are some highlights ✨:

- 💄 A new ButtonGroup component ([ref]) a contributor
- 💄 New system props (flex, fontStyle, letterSpacing, lineHeight) ([ref], [ref]) a contributor, a contributor
- 📚 Fix the documentation notification spam ([ref])
- 💄 A new fontWeightBold typography theme value ([ref]) a contributor
- 🚀 Reduce TypeScript compile time when using the icons ([ref]) a contributor
- And many more 🐛 bug fixes 📚 improvements.

### `@material-ui/core@v4.1.0`

- [ButtonGroup] New component ([ref]) a contributor
- [TextField] Improve dense height to better match the specification ([ref]) a contributor
- [Popper] Add popperRef prop ([ref]) a contributor
- [theme] Add fontWeightBold to theme.typography ([ref]) a contributor
- [LinearProgress] Fix direction issue in RTL ([ref]) a contributor
- [Dialog] Fix double scroll issue ([ref]) a contributor
- [Popper] Fix anchorEl prop types ([ref]) a contributor
- [Snackbar] Fix wrong event call ([ref]) a contributor
- [SwipeableDrawer] Convert to function component ([ref]) a contributor
- [Tab] Improve the textColor description ([ref]) a contributor
- [withWidth] Migrate to hooks ([ref]) a contributor

### `@material-ui/system@v4.1.0`

- [system] Add flex to FlexboxProps type definitions ([ref]) a contributor
- [system] Add fontStyle, letterSpacing, lineHeight props ([ref]) a contributor
- [system] Fix breakpoints typescript types ([ref]) a contributor

### `@material-ui/styles@v4.1.0`

- [styles] Allow CSS properties to be functions ([ref]) a contributor
- [styles] Fix styled type definition not including properties ([ref]) a contributor
- [styles] Upgrade jss ([ref]) a contributor

### `@material-ui/icons@v4.1.0`

- [icons] Simplify generated index.d.ts to reduce TS compile time ([ref]) a contributor

### Docs

- [blog] May 2019 Update ([ref]) a contributor
- [docs] Minor typo correction ([ref]) a contributor
- [docs] Add AdaptingHook TypeScript demo ([ref]) a contributor
- [docs] Add global override demos ([ref]) a contributor
- [docs] Add redirect for typography migration ([ref]) a contributor
- [docs] Add system example for prop + theme key ([ref]) a contributor
- [docs] Batch of small fixes ([ref]) a contributor
- [docs] Bump material-table and a contributorui/pickers versions ([ref]) a contributor
- [docs] Change http to https ([ref]) a contributor
- [docs] Fix bundle doc typos ([ref]) a contributor
- [docs] Fix chip array removal ([ref]) a contributor
- [docs] Fix grammar in migration doc ([ref]) a contributor
- [docs] Fix some warnings/regressions ([ref]) a contributor
- [docs] Fix spelling and usage of MuiCssBaseline ([ref]) a contributor
- [docs] Fix typo in the Gatsby example ([ref]) a contributor
- [docs] Make demos linkable ([ref]) a contributor
- [docs] Migrate Popover demo to Hooks ([ref]) a contributor
- [docs] Migrate batch of demos to hooks/typescript ([ref]) a contributor
- [docs] Move the themes to themes.material-ui.com ([ref]) a contributor
- [docs] Remove duplicate font icons instruction ([ref]) a contributor
- [docs] Remove extraneous link to migration helper ([ref]) a contributor
- [docs] Remove unsupported textDense styles ([ref]) a contributor
- [docs] Revert unreleased changes to the useMediaQuery API ([ref]) a contributor
- [docs] Update translations ([ref]) a contributor
- [docs] Upgrade notistack and migrate the demo to hooks ([ref]) a contributor
- [docs] Use immediate export in MenuAppBar.js ([ref]) a contributor
- [docs] Use immediate export when there is no HOC part 2 ([ref]) a contributor

### Core

- [core] Fix incorrect typings for hexToRgb ([ref]) a contributor
- [core] Fix type definition for theme.spacing ([ref]) a contributor
- [core] Remove direct type dependency to jss/csstype ([ref]) a contributor
- [core] Remove export of describeConformance ([ref]) a contributor
- [core] Use only up to second level path imports ([ref]) a contributor
- [test] Bump karma-webpack ([ref]) a contributor

## 4.0.2
###### *June 3, 2019*

A big thanks to the 30 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 A second stability release after the release of v4.0.0.
- 💄 Add a new size="small" prop to the Chip component ([ref]) a contributor
- 🐛 Fix three IE 11 issues ([ref], [ref], [ref]) a contributor, a contributor, a contributor
- And many more 📚 improvements.

### `@material-ui/core@v4.0.2`

- [Box] Fix prop-types and TypeScript warnings ([ref]) a contributor
- [Breadcrumbs] Add theme props and override TypeScript definitions ([ref]) a contributor
- [Chip] Add size prop for small option ([ref]) a contributor
- [Container] Document the classes API ([ref]) a contributor
- [Dialog] Improve scroll=body CSS logic ([ref]) a contributor
- [Link] Better support of component="button" ([ref]) a contributor
- [Popover] Convert to function component ([ref]) a contributor
- [Portal] Synchronously call onRendered ([ref]) a contributor
- [Radio] Fix dot misalignment in IE11 ([ref]) a contributor
- [theme] Return default value for spacing when no args provided ([ref]) a contributor
- [TrapFocus] Fix error restoring focus when activeElement is null ([ref]) a contributor
- [core] Export useMediaQuery & useScrollTrigger in index.js ([ref]) a contributor
- [core] Migrate extend ButtonBaseProps typings ([ref]) a contributor

### `@material-ui/styles@v4.0.2`

- [styles] Remove warning when component with no displayName is provided ([ref]) a contributor
- [styles] Fix createStyles for TypeScript v3.5 ([ref]) a contributor

### `@material-ui/system@v4.0.2`

- [system] Fix typing for flexDirection prop ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.15`

- [lab] Consume correct core utils in lab ([ref]) a contributor

### `@material-ui/codemod@v4.0.2`

- [codemod] Improve theme codemod to handle destructured theme.spacing ([ref]) a contributor

### Docs

- [docs] Add React + Material-UI + Firebase as an example project ([ref]) a contributor
- [docs] Batch of fixes ([ref]) a contributor
- [docs] Fix a typo within pricing page layout example ([ref]) a contributor
- [docs] Fix broken JSS links ([ref]) a contributor
- [docs] Fix most lighthouse a11y issues in input demos ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Fix wrong variable name (styles => useStyles) ([ref]) a contributor
- [docs] Icon TypeScript demos ([ref]) a contributor
- [docs] Improve dark mode ([ref]) a contributor
- [docs] Improve interactive performance ([ref]) a contributor
- [docs] Improve lighthouse a11y score in demos ([ref]) a contributor
- [docs] Mention Virtuoso as a possible virtualization integration ([ref]) a contributor
- [docs] Migrate Grid demos to hooks ([ref]) a contributor
- [docs] Migrate Hidden demos to hooks ([ref]) a contributor
- [docs] SignIn -> SignUp typo ([ref]) a contributor
- [docs] Update FUNDING.yml with Tidelift string ([ref]) a contributor
- [docs] Update the translations ([ref]) a contributor
- [docs] v4 Migration doc slight clean up ([ref]) a contributor
- [example] Fix ssr example to work on Windows ([ref]) a contributor
- [example] Fix theme palette value ([ref]) a contributor
- [docs] Fix syntax error in v3 migration guide ([ref]) a contributor
- [docs] Use immediate export when there is no HOC ([ref]) a contributor

### Core

- [core] Add dependency react>=16.3.0 requested by @emotion/core and react-js ([ref]) a contributor
- [core] Fix IE 11 crashes related to Object.assign ([ref]) a contributor
- [core] Minor fixes ([ref]) a contributor
- [core] Remove export of internal test-utils ([ref]) a contributor
- [core] Update babel-plugin-optimize-clsx ([ref]) a contributor
- [core] Upgrade rollup and related plugins ([ref]) a contributor
- [ci] Move static tests into separate job ([ref]) a contributor
- [core] Upgrade dependencies with esm support ([ref]) a contributor

## 4.0.1
###### *May 27, 2019*

A big thanks to the 23 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 A stability release after the release of v4.0.0.
- 🤖 A new codemod to migrate the theme.spacing.unit API ([ref]) a contributor
- 🐛 Fix IE 11 crash ([ref]) a contributor
- 📚 Clean up the documentation after the next -> master migration

### `@material-ui/core@v4.0.1`

- [Buttons] Consolidate ripple props type declarations ([ref]) a contributor
- [IconButton] Add disable ripple props ([ref]) a contributor
- [ListItemText] Update classes type definitions ([ref]) a contributor
- [Tabs] Hide scrollbar on MacOS ([ref]) a contributor
- [Tooltip] Fix alignment issues ([ref]) a contributor
- [styles] Add MuiLink to ComponentsPropsList ([ref]) a contributor

### `@material-ui/icons@v4.0.1`

- [icons] Fix the TypeScript definition of createSvgIcon ([ref]) a contributor

### `@material-ui/codemod@v4.0.1`

- [codemod] Create spacing api codemod ([ref]) a contributor

### `@material-ui/styles@v4.0.1`

- [styles] Fix Symbol() usage in IE11 ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.14`

- [lab] Add missing clsx calls ([ref]) a contributor

### Docs

- [docs] Add SECURITY.md ([ref]) a contributor
- [docs] Add Transitions header in the dialogs page ([ref]) a contributor
- [docs] Add extendedFab migration ([ref]) a contributor
- [docs] Add missing Breadcrumbs CSS API ([ref]) a contributor
- [docs] Correctly fix the Google Ad issue a contributor
- [docs] Fix Boolan -> Boolean ([ref]) a contributor
- [docs] Fix Link import ([ref]) a contributor
- [docs] Fix deploy command a contributor
- [docs] Fix empty v4 blog post link ([ref]) a contributor
- [docs] Fix typo in styles advanced guide ([ref]) a contributor
- [docs] Follow the documentation, my bad a contributor
- [docs] Global at rule is called font-face ([ref]) a contributor
- [docs] Hide the Ad fallback to Google ([ref]) a contributor
- [docs] Improve SEO structure a contributor
- [docs] Improve lighthouse performance score ([ref]) a contributor
- [docs] Let's take our time, we don't need to rush v5 ([ref]) a contributor
- [docs] Minor fixes ([ref]) a contributor
- [docs] Minor improvements to codesandbox demos and examples ([ref]) a contributor
- [docs] Move links to the master branch ([ref]) a contributor
- [docs] Redirect next.material-ui.com to material-ui.com ([ref]) a contributor
- [docs] Update Installation.md for v4.0.0 ([ref]) a contributor
- [docs] Update the translations ([ref]) a contributor
- [docs] Update the v4 blog post ([ref]) a contributor
- [docs] Update translations ([ref]) a contributor
- [docs] Use makeStyles from core in layout examples ([ref]) a contributor
- [docs] Fix typo in README ([ref]) a contributor
- [example] Update gatsby-plugin-material-ui dependency ([ref]) a contributor

### Core

- [core] Add cross-env to docs:size-why ([ref]) a contributor
- [core] Change the top package name so we get the number of dependents packages a contributor
- [core] Fix not appearing in github used/dependents ([ref]) a contributor
- [core] Prepare focus visible polyfill in ref phase ([ref]) a contributor
- [core] Remove babel-node for server/shared modules ([ref]) a contributor
- [core] Remove dependency on workspace ([ref]) a contributor
- Create FUNDING.yml a contributor
- [test] Remove FontAwesome from screenshot tests ([ref]) a contributor

## 4.0.0
###### *May 23, 2019*

[Material-UI v4 is out 🎉](https://medium.com/material-ui/material-ui-v4-is-out-4b7587d1e701)

Some statistics with v4 compared to the release of v1 one year ago:

- From 300k downloads/month to 2M downloads/month on npm
- From 90k users/month to 350k users/month on the documentation

### `@material-ui/lab@v4.0.0-alpha.13`

- [ToggleButtonGroup] Added missing size prop to type declarations ([ref]) a contributor

### `@material-ui/system@v4.0.0`

- [system] Add missing TypeScript types for flexbox and shadows ([ref]) a contributor

### Docs

- [docs] Add remaining TypeScript component demos ([ref]) a contributor
- [docs] Fix Nav components subsections to be open by default ([ref]) a contributor
- [docs] Fix some gramma in testing doc ([ref]) a contributor
- [docs] Fix some grammar in right to left guide ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Material-UI v4 is out ([ref]) a contributor
- [docs] Reference the article with it's full name in icon doc ([ref]) a contributor
- [docs] Revert the marked change ([ref]) a contributor

### Core

- [core] Change cssutils responsiveProperty unit type ([ref]) a contributor

## 4.0.0-rc.0
###### *May 20, 2019*

A big thanks to the 17 contributors who made this release possible!

We have done the very last breaking changes (nothing significant).
The release of v4 is imminent, stay tuned!

### `@material-ui/core@v4.0.0-rc.0`

### Breaking changes

- [ClickAwayListener] Fix scrollbar interaction ([ref]) a contributor

  ```diff
  -<ClickAwayListener />
  +<ClickAwayListener mouseEvent="onMouseUp" />
  ```

  We recommend the default value since `mouseup` will be triggered by clicks
  on scrollbars.

- [Tabs] Hide scrollbar buttons when possible ([ref]) a contributor

  ```diff
  -<Tabs />
  +<Tabs scrollButtons="desktop" />
  ```

- [Tabs] Remove deprecated fullWidth and scrollable props ([ref]) a contributor

  ```diff
  -<Tabs fullWidth scrollable />
  +<Tabs variant="scrollable" />
  ```

### Changes

- [ButtonBase] Convert to function component ([ref]) a contributor
- [CssBaseline] Fix wrong default font weight ([ref]) a contributor
- [InputBase] Convert to function component ([ref]) a contributor
- [Popups] Allow Element as anchor el ([ref]) a contributor
- [Portal] Fix disablePortal not working ([ref]) a contributor
- [Radio] Animate the check state change ([ref]) a contributor
- [Tabs] Remove deprecated fullWidth and scrollable props ([ref]) a contributor
- [Tabs] Update rendering of auto-scrollable buttons ([ref]) a contributor
- [Tabs] Update onChange docs to match types ([ref]) a contributor
- [ToggleButtonGroup] Add size prop ([ref]) a contributor

### `@material-ui/icons@v4.0.0-rc.0`

- [icons] Forward ref ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.12`

- [SpeedDial] Convert to function component ([ref]) a contributor

### Docs

- [docs] Add showcase criteria ([ref]) a contributor
- [docs] Document if a component is StrictMode compatible ([ref]) a contributor
- [docs] Fix "enebles" typo on Palette page ([ref]) a contributor
- [docs] Fix a typo ([ref]) a contributor
- [docs] Fix Algolia top level duplication ([ref]) a contributor
- [docs] Fix typo and formatting in app-bar demo ([ref]) a contributor
- [docs] Overhaul bundle size guide ([ref]) a contributor
- [docs] Persist the side nav scroll ([ref]) a contributor
- [docs] Port blog to next ([ref]) a contributor
- [docs] Simplify /related-projects ([ref]) a contributor
- [docs] Use pickers from material-ui namespace ([ref]) a contributor
- [docs] Warn about ButtonBase#disableRipple and a11y ([ref]) a contributor
- [docs] Add ClickAwayListener breaking change ([ref]) a contributor
- [docs] Core a11y improvements ([ref]) a contributor
- [docs] Fix some apostrophe in TypeScript doc ([ref]) a contributor

### Core

- [test] Colocate shadow root test for focus visible with implementation ([ref]) a contributor
- [test] Extend StrictMode tests ([ref]) a contributor
- [core] Add missing fontStyle type to TypographyStyle ([ref]) a contributor

## 4.0.0-beta.2
###### *May 13, 2019*

A big thanks to the 13 contributors who made this release possible!

This is a stability release preparing v4.

### `@material-ui/core@v4.0.0-beta.2`

- [Box] Add export to barrel (index.js) ([ref]) a contributor
- [ButtonBase] Extend error message for invalid `component` prop ([ref]) a contributor
- [Select] Add to docs that options must be direct descendants ([ref]) a contributor
- [SwipeableDrawer] Remove internal accesses in the tests ([ref]) a contributor
- [Tabs] scrollButtons have an empty button error in compliance tools ([ref]) a contributor
- [useScrollTrigger] Enhance trigger, improve tests ([ref]) a contributor

### `@material-ui/styles@v4.0.0-beta.2`

- [styles] Fix warning false positive ([ref]) a contributor
- [styles] Keep MuiThemeProvider for backward compatibility ([ref]) a contributor

### `@material-ui/system@v4.0.0-beta.2`

- [system] Fix css function rejecting certain prop types ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.11`

- [SpeedDial] Fix classname override logic ([ref]) a contributor

### Docs

- [docs] Add custom default props handler ([ref]) a contributor
- [docs] Add next page link ([ref]) a contributor
- [docs] Add QuintoAndar in the showcase ([ref]) a contributor
- [docs] Fix dead David DM badges in README ([ref]) a contributor
- [docs] Fix few grammar issues ([ref]) a contributor
- [docs] Fix plural spelling ([ref]) a contributor
- [docs] Fix some dev-only warnings ([ref]) a contributor
- [docs] Fix the adapting makeStyles based on props example syntax ([ref]) a contributor
- [docs] Improve installation instructions for running the docs locally ([ref]) a contributor
- [docs] Improve v3 migration guide ([ref]) a contributor
- [docs] Link edit page button to github editor ([ref]) a contributor
- [docs] Miscellaneous polish ([ref]) a contributor
- [docs] Reorganize the structure ([ref]) a contributor
- [docs] Update the translations ([ref]) a contributor

### Core

- [core] Drop partial chrome 41 support ([ref]) a contributor
- [core] Optimize clsx usage ([ref]) a contributor
- [core] Remove react-event-listener from function components ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor

## 4.0.0-beta.1
###### *May 5, 2019*

A big thanks to the 19 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 Many bug fixes based on people migrating from v3 to v4.
- 💄 Responsive font sizes ([ref]) a contributor.
- 💄 AppBar scroll behavior ([ref]) a contributor.
- ♿️ Better Button and Tooltip keyboard behavior ([ref], [ref]) a contributor.
- And many more 🔍 TypeScript fixes and 📚 documentation improvements.

### `@material-ui/core@v4.0.0-beta.1`

### Bug fixes / Breaking changes

- [ListItem][ExpansionPanel] Follow the style convention ([ref]) a contributor
  Fix a CSS override issue.
- [Tooltip] Display only on keyboard focus ([ref]) a contributor
  Fix an accessibility issue.

### Changes

- [AppBar] Hide and Elevate on Scroll ([ref]) a contributor
- [Box] Add to core index TypeScript definitions ([ref]) a contributor
- [ButtonBase] Use fork of focus-visible polyfill ([ref]) a contributor
- [Menu] Add 'variant' prop TypeScript declaration ([ref]) a contributor
- [MenuList] Ignore disableListWrap for text focus navigation ([ref]) a contributor
- [Portal] Migrate to React hooks ([ref]) a contributor
- [TableCell] Fix TypeScript declaration of the 'padding' prop ([ref]) a contributor
- [TableCell] Update TypeScript definitions ([ref]) a contributor
- [TablePagination] Use OverridableComponent in TypeScript declarations ([ref]) a contributor
- [Tabs] Fix aria-label issue on the demos ([ref]) a contributor
- [theme] Responsive font sizes ([ref]) a contributor
- [Transition] Fix false-positive ref warning ([ref]) a contributor
- [Badge] Handle undefined badgeContent rendering empty bubble ([ref]) a contributor

### `@material-ui/styles@v4.0.0-beta.1`

- [styles] Create a new JSS instance with injectFirst ([ref]) a contributor
- [core] Set default theme type for makeStyles ([ref]) a contributor
- [core] Set default theme type for useTheme ([ref]) a contributor

### `@material-ui/types@v4.0.0-beta.2`

- [types] Add a contributorui/types package ([ref]) a contributor

### `@material-ui/system@v4.0.0-beta.1`

- [system] Test types ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.10`

- [Slider] Save focus after click ([ref]) a contributor

### Docs

- [example] Fix TypeScript compilation error ([ref]) a contributor
- [docs] Add DelayingApperance TypeScript demo ([ref]) a contributor
- [docs] Convert react-autosuggest demo to TypeScript ([ref]) a contributor
- [docs] Document v4 theme.spacing.unit deprecation ([ref]) a contributor
- [docs] Extract inherited component from test ([ref]) a contributor
- [docs] Fix Draggable Dialog interactions with the content ([ref]) a contributor
- [docs] Fix outdated links & demos ([ref]) a contributor
- [docs] Fix typechecking ([ref]) a contributor
- [docs] Fix typography demo in dark mode ([ref]) a contributor
- [docs] Improve v3 migration guide ([ref]) a contributor
- [docs] Migrate more demos to hooks ([ref]) a contributor
- [docs] Remove NoSsr where possible ([ref]) a contributor
- [docs] Simplify wording for customization demo descriptions ([ref]) a contributor
- [docs] Update Changelog ([ref]) a contributor
- [docs] Updated v3 Migration guide ([ref]) a contributor

### Core

- [core] Add additional warnings when attaching ref to function elements ([ref]) a contributor
- [core] Add ref prop to transition components ([ref]) a contributor
- [core] Better handle theme.overrides pseudo-classes ([ref]) a contributor
- [core] Fix createStyles not being defined ([ref]) a contributor

## 4.0.0-beta.0
###### *Apr 28, 2019*

A big thanks to the 21 contributors who made this release possible!

Here are some highlights ✨:

- ♿️ Significantly improve the keyboard behavior of the menu ([ref], [ref]) a contributor.
- 💅 Generate global class names ([ref]) a contributor.
- 📦 Add example integration with Preact ([ref]).
- 🔥 Continue the TypeScript and hook demos migration a contributor, a contributor, a contributor, a contributor, a contributor, a contributor.
- 🎀 4 more core components migrated from Classes to Hooks a contributor.
- 📦 Reduce the cost of using the Modal by -74% standalone ([ref]).
- And many more 🐛 bug fixes and 💄 improvements.

The library has entered the beta phase of v4.
We are grateful to all the contributors that have helped us so far.
We will focus or effort on the stability of the library for the next two weeks.
We don't plan more breaking changes, at the exception of changes that are required to fix bugs or that have minor impacts.
We hope we can release v4 on May 15th, one year after v1.

Please try the beta out! You can find an [upgrade guide](https://material-ui.com/guides/migration-v3/) to ease the transition.
You will learn more about v4 in the final release blog post and our plans for the future.

### `@material-ui/core@v4.0.0-beta.0`

#### Breaking changes

- [styles] Generate global class names ([ref]) a contributor
  Remove the dangerouslyUseGlobalCSS options (makes it the default behavior).
- [Modal] -74% bundle size reduction when used standalone ([ref]) a contributor
  Remove the classes customization API for the Modal component.
- [core] Remove RootRef usage ([ref]) a contributor
  The Modal and Dialog child needs to be able to hold a ref.

  ```diff
  class Component extends React.Component {
    render() {
      return <div />
    }
  }
  -const MyComponent = props => <div {...props} />
  +const MyComponent = React.forwardRef((props, ref) => <div ref={ref} {...props} />);
  <Modal><Component /></Modal>
  <Modal><MyComponent /></Modal>
  <Modal><div /></Modal>
  ```

- [ClickAwayListener] Hide react-event-listener ([ref]) a contributor
- [Slide] Convert to function component ([ref]) a contributor
  The child needs to be able to hold a ref.

  ```diff
  class Component extends React.Component {
    render() {
      return <div />
    }
  }
  -const MyComponent = props => <div {...props} />
  +const MyComponent = React.forwardRef((props, ref) => <div ref={ref} {...props} />);
  <Slide><Component /></Slide>
  <Slide><MyComponent /></Slide>
  <Slide><div /></Slide>
  ```

#### Changes

- [TextField] Update labelWidth for outline variant if required is updated ([ref]) a contributor
- [Breadcrumbs] Fix types and enable component generic props ([ref]) a contributor
- [TextField] Pass rowsMin prop to underlying abstractions ([ref]) a contributor
- [SelectInput] Convert to function component ([ref]) a contributor
- [Link] Improve TypeScript integration with react-router ([ref]) a contributor
- [ButtonBase] Remove dead style ([ref]) a contributor
- [Menu] Improve performance and add support for variants ([ref]) a contributor
- [MenuList] Add text keyboard focus navigation ([ref]) a contributor
- [Modal] -74% bundle size reduction ([ref]) a contributor
- [Paper] Fix color inheritance issue using nested themes ([ref]) a contributor
- [Popper] Convert to function component ([ref]) a contributor
- [Radio][Checkbox] Revert breaking changes ([ref]) a contributor
- [Select] Display 0 as a valid value, fix a propType warning ([ref]) a contributor
- [Slider] Add Customized Slider Demo ([ref]) a contributor
- [Snackbar] Convert to function component ([ref]) a contributor
- [Textarea] Fix cursor jump ([ref]) a contributor
- [Textarea] Remove rowsMin prop ([ref]) a contributor

### `@material-ui/styles@v4.0.0-beta.0`

- [styles] Add type test for withStyles + ref ([ref]) a contributor
- [styles] Warn if a contributorui/styles is duplicated ([ref]) a contributor
- [styles] Generate global class names ([ref]) a contributor

### Docs

- [docs] Add Button + react-router TypeScript demo ([ref]) a contributor
- [docs] Add CustomizedSwitches TypeScript demo ([ref]) a contributor
- [docs] Add Interactive List TypeScript demos ([ref]) a contributor
- [docs] Add Nested List and Switch List Secondary TypeScript demos ([ref]) a contributor
- [docs] Add ref vs dom node prop explanation ([ref]) a contributor
- [docs] Add Selected List Item to TypeScript demos ([ref]) a contributor
- [docs] Add SkipNav ([ref]) a contributor
- [docs] Add some Selection-Controls TypeScript demos ([ref]) a contributor
- [docs] Add switches typescript demo ([ref]) a contributor
- [docs] Add TypeScript demo for hook+props based styling ([ref]) a contributor
- [docs] Document Tooltip breaking changes ([ref]) a contributor
- [docs] Fix modal demo jumping on cursor move ([ref]) a contributor
- [docs] Improve CSS Grid documentation ([ref]) a contributor
- [docs] Improved demo transpiling ([ref]) a contributor
- [docs] material-table demo: persist the changes ([ref]) a contributor
- [docs] Migrate Divider demos to hooks ([ref]) a contributor
- [docs] Migrate Drawer demos to hooks ([ref]) a contributor
- [docs] Migrate List demos to hooks ([ref]) a contributor
- [docs] Migrate Paper demos to hooks ([ref]) a contributor
- [docs] Migrate picker demos to hooks ([ref]) a contributor
- [docs] Migrate Table demos to hooks ([ref]) a contributor
- [docs] Migrate TextField demos to hooks ([ref]) a contributor
- [docs] Remove unused imports and declarations ([ref]) a contributor
- [docs] Separate out selection controls to own pages ([ref]) a contributor
- [docs] Small grammar fix for Menu ([ref]) a contributor
- [docs] Transfer List TypeScript Demo ([ref]) a contributor
- [example] Add preact-next example ([ref]) a contributor
- [example] Fix gatsby-next ([ref]) a contributor

### Core

- [core] Fix the CI fail ([ref]) a contributor
- [ci] Fail when demos are only available in TS ([ref]) a contributor
- [core] Fix useLayoutEffect warnings on the server ([ref]) a contributor
- [core] Minor nitpicks ([ref]) a contributor
- [core] Use terser for minification in umd bundle ([ref]) a contributor
- [test] Conform components forward ref to root component ([ref]) a contributor
- [test] Fix a flaky test ([ref]) a contributor
- [test] Keep track of the bundle size of TrapFocus ([ref]) a contributor

## 4.0.0-alpha.8
###### *Apr 17, 2019*

A big thanks to the 27 contributors who made this release possible!

Here are some highlights ✨:

- 🔥 Many new TypeScript & hook demos a contributor, a contributor, a contributor, a contributor, a contributor and a contributor
- 🎀 5 more core components migrated from Classes to Hooks a contributor, a contributor.
- 📐 Update the List to better match the Material Design specification.
- 🎁 Add new TransferList component a contributor.
- And many more 🐛 bug fixes and 💄 improvements.

We hope the next release can be 4.0.0-beta.0.
Here are the last breaking changes we want to introduce:

- Remove the `dangerouslyUseGlobalCSS` option (make it the default behavior) ([ref])
- Require the Slide and Modal child element to be able to hold a ref ([ref], [ref])
- Hide the EventListener dependency of ClickAwayListener ([ref])

We have done a lot of changes in the alpha phase.
The beta phase will be used to stabilize the library, we might have introduced bugs.
We will encourage people to try the beta out. We hope the migration will be smooth [with the upgrade guide](https://material-ui.com/guides/migration-v3/).

We hope 2-3 weeks of beta will be enough. We plan on releasing v4 stable in May.

### `@material-ui/core@v4.0.0-alpha.8`

#### Breaking change

- [Paper] Reduce the default elevation ([ref]) a contributor
  Change the default Paper elevation to match the Card and the Expansion Panel:

  ```diff
  -<Paper />
  +<Paper elevation={2} />
  ```

- [List] Update to match the specification ([ref]) a contributor
  Rework the list components to match the specification:

  - The usage of the `ListItemAvatar` component is required when using an avatar
  - The usage of the `ListItemIcon` component is required when using a left checkbox
  - The `edge` property should be set on the icon buttons.

- [actions] Rename disableActionSpacing to disableSpacing ([ref]) a contributor

  - [CardActions] Rename the `disableActionSpacing` prop `disableSpacing`.
  - [CardActions] Remove the `disableActionSpacing` CSS class.
  - [CardActions] Rename the `action` CSS class `spacing`.
  - [DialogActions] Rename the `disableActionSpacing` prop `disableSpacing`.
  - [DialogActions] Rename the `action` CSS class `spacing`.
  - [ExpansionPanelActions] Rename the `action` CSS class `spacing`.

- [Tooltip] Convert to function component ([ref]) a contributor
  The child of the `Tooltip` needs to be able to hold a ref

  ```diff
  class Component extends React.Component {
    render() {
      return <div />
    }
  }
  -const MyComponent = props => <div {...props} />
  +const MyComponent = React.forwardRef((props, ref) => <div ref={ref} {...props} />);
  <Tooltip><Component /></Tooltip>
  <Tooltip><MyComponent /></Tooltip>
  <Tooltip><div /></Tooltip>
  ```

#### Changes

- [ScrollbarSize] Convert to function component ([ref]) a contributor
- [InputBase] Fix placeholder bug in Edge ([ref]) a contributor
- [TransferList] Add new component ([ref]) a contributor
- [withMobileDialog] Improve types ([ref]) a contributor
- [Collapse] Convert to function component ([ref]) a contributor
- [DialogContent] Add divider prop type for TypeScript ([ref]) a contributor
- [Tab] Remove outdated classes from the definitions ([ref]) a contributor
- [Tooltip] Suppress disabled button warning when controlled ([ref]) a contributor
- [typescript] Generic props for FormControl, FormLabel, List ([ref])
- [Select] Fix incorrect event.target type in onChange ([ref]) a contributor
- [Popper] Fix to defer setting of exited state to Transition component ([ref]) a contributor
- [Modal] Fix to defer setting of exited state to Transition component ([ref]) a contributor
- [InputBase] Fix onFilled/onEmpty being called during render ([ref]) a contributor
- [Tooltip] Convert to function component ([ref]) a contributor
- [Ripple] Convert to function component ([ref]) a contributor
- [Textarea] Refactor the implementation ([ref]) a contributor
- [Modal] Add reason parameter to onClose function signature ([ref]) a contributor
- [Box] Test props to attributes forwarding ([ref]) a contributor
- [Container] Add component prop for TypeScript ([ref]) a contributor
- [Popper] Fix popperOptions prop ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.8`

- Fix dependency duplication issue a contributor
- [styles] Improve typings for makeStyles ([ref]) a contributor

### `@material-ui/system@v4.0.0-alpha.8`

- [system] Add types ([ref]) a contributor

### `@material-ui/docs@v4.0.0-alpha.8`

- [NProgressBar] Add types ([ref]) a contributor

### Docs

- [docs] Fix layout glitch when changing sort-by in showcases ([ref]) a contributor
- [docs] Add Checkbox TypeScript demo ([ref]) a contributor
- [docs] Add CheckboxLabel TypeScript demo ([ref]) a contributor
- [docs] Adding Most Stepper TypeScript Demos ([ref]) a contributor
- [docs] Add CustomInputBase TypeScript demo ([ref]) a contributor
- [docs] Add most Drawer TypeScript demos ([ref]) a contributor
- [docs] Slight grammar changes to color.md ([ref]) a contributor
- [docs] Document sharing makeStyles between components ([ref]) a contributor
- [docs] Improve the a contributorui/styles documentation ([ref]) a contributor
- [docs] Add CheckboxesGroup TypeScript demo ([ref]) a contributor
- [docs] Delete legacy lab/layout ([ref]) a contributor
- [docs] Proof the Styles section ([ref]) a contributor
- [docs] Enable react profiling in production ([ref]) a contributor
- [docs] Improve table demos ([ref]) a contributor
- [docs] Add ClippedDrawer TypeScript demo ([ref]) a contributor
- [docs] Add most Dialog TypeScript demos ([ref]) a contributor
- [docs] Who's using Material-UI? ([ref]) a contributor
- [examples] Fix HTML end tag ([ref]) a contributor
- [docs] Update version filter ([ref]) a contributor
- [docs] Removed styled-components in gatsby-next dependencies ([ref]) a contributor
- [docs] Improve ServerStyleSheets documentation ([ref]) a contributor
- [docs] Add Select TypeScript demos ([ref]) a contributor
- [docs] Fix placeholder position in react-select demo ([ref]) a contributor
- [docs] Add some List TypeScript demos ([ref]) a contributor
- [docs] Disable the table of content on a few pages ([ref]) a contributor
- [docs] Document ref forwarding (requirements) ([ref]) a contributor
- [example] Add Reason example ([ref]) a contributor
- [docs] Migrate docs' breadcrumbs page to hooks ([ref]) a contributor
- [docs] Provide a definition to root element and component ([ref]) a contributor
- [docs] update FAQ doc ([ref]) a contributor
- [docs] Expand demo by default instead of duplicating the code ([ref]) a contributor
- [docs] Promote material-table ([ref]) a contributor
- [docs] Improve the customization demos ([ref]) a contributor
- [docs] Use tsx syntax highlighting ([ref]) a contributor

### Core

- [core] Allow docs:dev access over local network ([ref]) a contributor
- [core] Type ref for components ([ref]) a contributor
- [core] Dedupe lockfile ([ref]) a contributor
- [core] Ref cleanup ([ref]) a contributor
- [test] Add undesired withStyles + generic props component behavior ([ref]) a contributor
- [Transition] Update transition tests ([ref]) a contributor
- [core] Switch from buttonRef to ref usage ([ref]) a contributor
- [core] Synchronise value and checked prop typing ([ref]) a contributor
- [test] Use skip instead of testComponentPropWith: false ([ref]) a contributor
- [core] Reduce calls to actions props ([ref]) a contributor
- [test] Use actual React.memo ([ref]) a contributor
- [core] Add `strict` option to createMount ([ref]) a contributor
- [core] Use implicit children spread ([ref]) a contributor
- [core] Reduce calls to actions prop ([ref]) a contributor
- [core] Upgrade react-transition-group ([ref]) a contributor
- [test] Add missing styles tests ([ref]) a contributor
- [test] Add hoc + overrideable component workaround ([ref]) a contributor
- [utils] Fix lazy and memo components issuing forward ref warnings ([ref]) a contributor

## 4.0.0-alpha.7
###### *Apr 8, 2019*

A big thanks to the 24 contributors who made this release possible!

Here are some highlights ✨:

- 🔥 Many new TypeScript & hook demos a contributor, a contributor, a contributor, a contributor, a contributor and a contributor
- 🎀 6 more core components migrated from Classes to Hooks a contributor.
- 📐 Update the selection controls and Snackbar to better match the Material Design specification.
- And many more 🐛 bug fixes and 💄 improvements.

### `@material-ui/core@v4.0.0-alpha.7`

#### Breaking changes

- [Switch][Radio][Checkbox] Improve specification compliance ([ref]) a contributor

  Refactore the implementation to make it easier to override the styles.
  Rename the class names to match the specification wording:

  ```diff
  -icon
  -bar
  +thumb
  +track
  ```

- [Snackbar] Match the new specification ([ref]) a contributor

  - Change the dimensions
  - Change the default transition to from `Slide` to `Grow`.

- [TextField] Fix height inconsistency ([ref]) a contributor

  Remove the `inputType` class from `InputBase`.

#### Changes

- [Box] Add remaining props to type declaration ([ref]) a contributor
- [theme] Prepare the deprecation of theme.mixins.gutters ([ref]) a contributor
- [Switch] Add demo for labels on both sides ([ref]) a contributor
- [Zoom] Convert to function component ([ref]) a contributor
- [Tab] Remove internal indicator prop types ([ref]) a contributor
- [Grid] Add root class ([ref]) a contributor
- [Grow] Convert to function component ([ref]) a contributor
- [CardMedia] Move object-fit to the core ([ref]) a contributor
- [core] Forward ref in Collapse, Popper and SwipeableDrawer ([ref]) a contributor
- [Popover] Fix the warning when anchorReference="anchorPosition" ([ref]) a contributor
- [styles] Fix getLuminance for hsl ([ref]) a contributor
- [Select] Trigger the open callbacks even when uncontrolled ([ref]) a contributor
- [Popover] Add warning when non-ref-holding component is used in Paper ([ref]) a contributor
- [TablePaginationActions] Convert to function component ([ref]) a contributor
- [TextField] Add links to Input and Select ([ref]) a contributor
- [CardMedia] Allow generic component in TypeScript ([ref]) a contributor
- [Button] Improve types with regard to react-router ([ref]) a contributor
- [NoSsr] Convert to function component ([ref]) a contributor
- [ClickAwayListener] Remove findDOMNode usage ([ref]) a contributor
- [FormControl] Convert to function component ([ref]) a contributor
- [SwitchBase] Convert to function component ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.7`

- [styles] Fix types of ServerStyleSheets.collect ([ref]) a contributor
- [styles] Add injectFirst to StylesOptions interface ([ref]) a contributor
- [styles] Memoize theme to prevent re-rendering ([ref]) a contributor

### Docs

- [docs] SimplePortal example using Hooks ([ref]) a contributor
- [example] Simplify ssr examples ([ref]) a contributor
- [docs] Add Grid List TypeScript demos ([ref]) a contributor
- [docs] Polish Snackbar demos ([ref]) a contributor
- [docs] More Table TypeScript demos ([ref]) a contributor
- [docs] Add most Progress TypeScript demos ([ref]) a contributor
- [docs] Flatten /layout/layout ([ref]) a contributor
- [docs] Migrate docs' App Bar page to hooks ([ref]) a contributor
- [docs] Migrate docs' Tooltips page to hooks ([ref]) a contributor
- [docs] Use Date type instead of any for MUI pickers demo ([ref]) a contributor
- [docs] Add virtualized List example ([ref]) a contributor
- [docs] Update Style Library Interoperability + Container forwardRef ([ref]) a contributor
- [docs] Run the TypeScript demos ([ref]) a contributor
- [docs] Add Breadcrumbs TypeScript demos ([ref]) a contributor
- [docs] Fix anchor link ([ref]) a contributor
- [docs] Convert customized select component to use hooks ([ref]) a contributor
- [docs] Add ExpansionPanels TypeScript Demo ([ref]) a contributor
- [docs] Add ref forwarding to API docs ([ref]) a contributor
- [docs] Add ImgMediaCard TypeScript demo ([ref]) a contributor
- [docs] Link 'React Material-UI Cookbook' ([ref]) a contributor
- [docs] Fix the docs in dev mode for IE 11 ([ref]) a contributor
- [docs] New translations ([ref]) a contributor
- [examples] Update all the examples + page layout examples ([ref]) a contributor
- [docs] Tidy up moved / deleted translations and update the Crowdin config ([ref]) a contributor

### Core

- [test] Forward ref behavior ([ref]) a contributor
- [core] Use explicit html entity ([ref]) a contributor
- [test] Decouple root class from root component ([ref]) a contributor
- [core] Polish `type` type of button related components ([ref]) a contributor
- [DialogContentText] Test conformance ([ref]) a contributor

## 4.0.0-alpha.6
###### *Mar 30, 2019*

A big thanks to the 20 contributors who made this release possible!

Here are some highlights ✨:

- 🔥 Many new TypeScript & hook demos a contributor, a contributor, a contributor.
- 🎀 5 more core components migrated from Classes to Hooks a contributor.
- ⚛️ A simpler server-side rendering API ([ref]).
- 💅 Better typography defaults ([ref]) a contributor
- And many more 🐛 bug fixes and 💄 improvements.

### `@material-ui/core@v4.0.0-alpha.6`

#### Breaking changes

- [Typography] Better defaults ([ref]) a contributor

  - Change the default variant from `body2` to `body1`.
    A font size of 16px is a better default than 14px.
    Bootstrap, material.io or even our documentation use 16px as a default font size.
    14px like Ant Design is understandable as Chinese users have a different alphabet.
    We document 12px as the default font size for Japanese.
  - Remove the default color from the typography variants.
    The color should inherit most of the time. It's the default behavior of the web.
  - Rename `color="default"` to `color="initial"` following the logic of [ref].
    The usage of *default* should be avoided, it lakes semantic.

- [Container] Move to the core ([ref]) a contributor

#### Changes

- [Box] Use the default theme ([ref]) a contributor
- [SwipeableDrawer] Ignore open swipe if it didn't start on the swipe area ([ref]) a contributor
- [Divider] Enable component generic props ([ref]) a contributor
- [ListItem] Add type test for button prop ([ref]) a contributor
- [Button] Fix typing for type-attribute ([ref]) a contributor
- [RadioGroup] Remove cloneElement, use the context ([ref]) a contributor
- [Popover] Add warning to Popover if anchorRef is not visible ([ref]) a contributor
- [MobileStepper] Support variant "text" ([ref]) a contributor
- [Tabs] Update so that tabs keep equal widths ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.6`

- [styles] Fix IE 11 issue ([ref]) a contributor
- [styles] Use the hook directly in styled() ([ref]) a contributor
- [styles] Add a new injectFirst prop ([ref]) a contributor
- [styles] Go back to index counter ([ref]) a contributor
- [styles] Server-side rendering API ([ref]) a contributor
- [styled] Correct doc and typings for styled with theme ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.6`

- [Slider] Fix onChange not being fired on single touch ([ref]) a contributor

### Docs

- [docs] Add keyframes in the v3 -> v4 upgrade guide ([ref]) a contributor
- [docs] Migrate one demo to the hooks ([ref]) a contributor
- [docs] Add TypeScript demos for Dividers ([ref]) a contributor
- [docs] Add Chip TypeScript demo for Chip array ([ref]) a contributor
- [docs] Add MQTT Explorer to showcases ([ref]) a contributor
- [docs] Fix CustomizedTabs demo ([ref]) a contributor
- [docs] Add a new site to showcase (learnseeker) ([ref]) a contributor
- [docs] Add Tabs TypeScript demo ([ref]) a contributor
- [docs] Migrate docs' badge page to hooks ([ref]) a contributor
- [docs] Migrate docs' buttons page to hooks ([ref]) a contributor
- [docs] Add Pickers TypeScript demos ([ref]) a contributor
- [docs] Migrate Avatar demo page to the hooks ([ref]) a contributor
- [docs] Add Snackbars TypeScript Demos ([ref]) a contributor
- [docs] Add Tooltip TypeScript demos ([ref]) a contributor

### Core

- [ToggleButtonGroup] Convert to function component ([ref]) a contributor
- [ToggleButton] Convert to function component ([ref]) a contributor
- [Fade] Convert to function component ([ref]) a contributor
- [performance] Add live pages ([ref]) a contributor
- [ExpansionPanelSummary] Convert to function component ([ref]) a contributor
- [test] Add conformance suite ([ref]) a contributor
- [Menu] Convert to function component ([ref]) a contributor
- [test] Update enzyme ([ref]) a contributor
- [core] Batch of fixes ([ref]) a contributor

## 3.9.3
###### *Mar 28, 2019*

Big thanks to the 11 contributors who made this release possible!

This release fixes an important regression with TypeScript: [ref]

### `@material-ui/core@v3.9.3`

- [Select] Open select when focused with enter ([ref]) a contributor
- [Tooltip] Fix children focus detection ([ref]) a contributor
- [SwipeableDrawer] Ignore open swipe if it didn't start on the swipe area ([ref]) a contributor
- [Button] Narrow type for `type` prop ([ref]) a contributor

### Docs

- [docs] Fix hooks codesandbox broken ([ref]) a contributor
- [docs] Fix typo in simple breadcrumbs example ([ref]) a contributor
- [blog] Material-UI Developer Survey 2019 ([ref]) a contributor
- [docs] Change Gitter to Spectrum ([ref]) a contributor
- [docs] Update link to http://cssinjs.org/jss-api/ ([ref]) a contributor
- [docs] Add Algolia metadata ([ref]) a contributor
- [docs] Improve overrides.md wording ([ref]) a contributor
- [docs] Grammar fix ([ref]) a contributor

### Core

N/A

## 4.0.0-alpha.5
###### *Mar 23, 2019*

A big thanks to the 23 contributors who made this release possible!

Here are some highlights ✨:

- 📝 A new ROADMAP ([ref]).
- 📝 Many new TypeScript demos a contributor, a contributor, a contributor, a contributor, a contributor.
- And many more 🐛 bug fixes and 💄 improvements.

### `@material-ui/core@v4.0.0-alpha.5`

#### Breaking changes

- [TextField] Prevent fullwidth textfield expanding the screen ([ref]) a contributor

  Change the default box sizing model of the `InputBase`. It uses the following CSS now:
  ```css
  box-sizing: border-box;
  ```
  It solves issues with the `fullWidth` prop.
- [Modal] Ignore event.defaultPrevented ([ref]) a contributor

  The new logic closes the Modal even if `event.preventDefault()` is called on the key down escape event.
  `event.preventDefault()` is meant to stop default behaviors like clicking a checkbox to check it, hitting a button to submit a form, and hitting left arrow to move the cursor in a text input etc.
  Only special HTML elements have these default behaviors.
  People should use `event.stopPropagation()` if they don't want to trigger a `onClose` event on the modal.

#### Changes

- [Popover] Correct warning for tall component ([ref]) a contributor
- [List] Memoize context value ([ref]) a contributor
- [Typography] Add a custom, self-hosted font demo ([ref]) a contributor
- [RadioGroup] Warn for uncontrolled <-> controlled switch ([ref]) a contributor
- [Slide] Attach ref to child instead of Transition ([ref]) a contributor
- [Grid] Fix zeroMinWidth proptype warning ([ref]) a contributor
- [TextField] Reduce the specificity ([ref]) a contributor
- [MenuList] Convert to a function component ([ref]) a contributor
- [Popper] Add ClickAwayListener documentation ([ref]) a contributor
- [RadioGroup] Convert to a function component ([ref]) a contributor
- [Tab] Enable generic props ([ref]) a contributor
- [Tooltip] Make enterTouchDelay match the specification ([ref]) a contributor
- [Chip] Support pressing delete to delete a chip ([ref]) a contributor
- [Box] Improve TypeScript definitions ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.5`

- [test] Remove test-only class wrappers for higher-order components ([ref]) a contributor

### Docs

- [docs] Remove flow examples as outdated ([ref]) a contributor
- [docs] Enable German ([ref]) a contributor
- [docs] Add react-basket to related projects ([ref]) a contributor
- [docs] Update the ROADMAP ([ref]) a contributor
- [docs] Take advantage of the default theme ([ref]) a contributor
- [docs] Improve the styles interpolation documentation ([ref]) a contributor
- [docs] Add Avatar TypeScript demos ([ref]) a contributor
- [docs] Add PaperSheet TypeScript demo ([ref]) a contributor
- [docs] Remove all the .hooks.js files ([ref]) a contributor
- [docs] Add Badge TypeScript demo ([ref]) a contributor
- [docs] Grammar fix in FAQ ([ref]) a contributor
- [docs] Document how to nest style selectors ([ref]) a contributor
- [docs] BottomNavigation TypeScript docs ([ref]) a contributor
- [docs] Add some Card TypeScript demos ([ref]) a contributor
- [docs] Add Badge TypeScript demo for Maximum Value ([ref]) a contributor
- [docs] Add TypeScript demos for Simple and Spanning Table ([ref]) a contributor
- [docs] Add note to docs README regarding translations ([ref]) a contributor
- [docs] Content's max width changed for large displays ([ref]) a contributor

### Core

- [core] Refactor a subset of components from classes to functions ([ref]) a contributor
- [benchmark] Use deterministic version tags ([ref]) a contributor
- [test] Remove test-only class wrappers for higher-order components ([ref]) a contributor

## 4.0.0-alpha.4
###### *Mar 17, 2019*

A big thanks to the 17 contributors who made this release possible!

Here are some highlights ✨:

- Improve the TypeScript definitions of a contributorui/styles a contributor.
- Prepare the migration of more TypeScript demos ([ref]) a contributor.
- Complete the i18n support for the documentation ([ref]) a contributor.
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v4.0.0-alpha.4`

#### Breaking changess

- [ButtonBase] Require host or ref forwarding components ([ref]) a contributor
- [SvgIcon] Rename nativeColor -> htmlColor ([ref]) a contributor

  React solved the same problem with the `for` HTML attribute, they have decided to call the prop  `htmlFor`. This change follows the same reasoning.

  ```diff
  -<AddIcon nativeColor={secondary.contrastText} />
  +<AddIcon htmlColor={secondary.contrastText} />
  ```

- [Divider] Remove the deprecated inset prop ([ref]) a contributor

  ```diff
  -<Divider inset />
  +<Divider variant="inset" />
  ```

- [Box] Remove the unstable prefix & import the right version ([ref]) a contributor

  ```diff
  -import { unstable_Box as Box } from '@material-ui/core/Box';
  +import Box from '@material-ui/core/Box';
  ```

#### Changes

- [Grid] Adding missing 'spacing-xs-*' to TypeScript definition ([ref]) a contributor
- [Tabs] Fix an infinite loop ([ref]) a contributor
- [NoSsr] Add missing defer prop to TypeScript definition ([ref]) a contributor
- [core] Remove dom-helpers dependency ([ref]) a contributor
- [TextField] Add typing for theme wide props override ([ref]) a contributor
- [Autocomplete] Add a downshift variant demo ([ref]) a contributor
- [Popover][Popper] Warn when `anchorEl` is invalid ([ref]) a contributor
- [LinearProgress] Improve customization capability ([ref]) a contributor
- [Popover] Fix PaperProps classname concat ([ref]) a contributor
- [MenuItem] Add buttonRef (and other button props) type ([ref]) a contributor
- [TouchRipple] Remove findDOMNode usage ([ref]) a contributor
- [ExpansionPanelSummary] Simplify overrides ([ref]) a contributor
- [Popper] Use refs instead of findDOMNode ([ref]) a contributor
- [Tab] Fix alignment when using multiple children ([ref]) a contributor
- [TextField] Convert to function component ([ref]) a contributor
- [Table] Fix demo parse rowsPerPage value as an integer ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.4`

- [styles] Change material-ui/styles folder structure ([ref]) a contributor
- [styles] Add WithThemeCreator typing ([ref]) a contributor
- [styles] Add types for defaultTheme option in makeStyles ([ref]) a contributor
- [styles] Make CSSProperties public ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.4`

- [Slider] Fix possible touchstart leak ([ref]) a contributor

### Docs

- [docs] Prepare full TypeScript demos ([ref]) a contributor
- [docs] Improve documentation for new component + ref behavior ([ref]) a contributor
- [docs] Add perf section to ExpansionPanel ([ref]) a contributor
- [docs] Simplify the /examples ([ref]) a contributor
- [docs] Add ssr-next example ([ref]) a contributor
- [docs] Add missing breaking changes from [ref] ([ref]) a contributor
- [docs] Minor fixes to system demos ([ref]) a contributor shwooding
- Complete the i18n support for the documentation] Enable the i18n search ([ref]) a contributor
- [docs] Fix babel generator extra line ([ref]) a contributor
- [docs] Remove unnecessary findDOMNode usage ([ref]) a contributor

### Core

- [core] Only import from top or 2nd level ([ref]) a contributor
- [test] Leaner eslint config ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor
- [core] Stop using @types/jss ([ref]) a contributor
- [core] Babel plugin unwrap createStyles now handle material-ui/styles package ([ref]) a contributor
- [test] Fix unwrapCreateStyles tests for windows ([ref]) a contributor

## 4.0.0-alpha.3
###### *Mar 10, 2019*

A big thanks to the 14 contributors who made this release possible!

Here are some highlights ✨:

- ⚛️ Increase the usage of `React.forwardRef()` ([ref], [ref], [ref], [ref]) a contributor.
- 💅 Remove the old styles modules ([ref]) a contributor.
- 📝 Migrate many demos to use the hooks API ([ref]) a contributor.
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v4.0.0-alpha.3`

#### Breaking changes

- [useMediaQuery] Remove unstable prefix ([ref])

  ```diff
  -import { unstable_useMediaQuery as useMediaQuery } from '@material-ui/core/useMediaQuery';
  +import useMediaQuery from '@material-ui/core/useMediaQuery';
  ```
- [DialogActions] `action` CSS class is applied to root element if `disableActionSpacing={false}` instead of children ([ref])
- [DialogContentText] Use typography variant `body1` instead of `subtitle1` ([ref])

- [MenuItem] Remove fixed height ([ref]) a contributor
  Remove the fixed height of the MenuItem.
  The padding and line-height are used by the browser to compute the height.

#### Changes

- [Tabs] Forward refs ([ref]) a contributor
- [TextField] New filled variant override example ([ref]) a contributor
- [FilledInput] Simplify border overrides ([ref]) a contributor
- [CssBaseline] Apply body2 styling to the body element ([ref]) a contributor
- [IconButton] Add a size prop ([ref]) a contributor
- [Popover] Forward refs ([ref]) a contributor
- [Modal] Forward refs ([ref]) a contributor
- [createSpacing] Narrow return type ([ref]) a contributor
- [Chip] Correct Chip TypeScript Definition Class Keys ([ref]) a contributor
- [MenuList] Remove focus method and test dependencies on instance methods ([ref]) a contributor
- [Dialog] Forward refs ([ref]) a contributor
- [IconButton] Implement a new edge prop ([ref]) a contributor
- [Dialog] Add a dividers boolean prop ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.3`

#### Breaking changes

- [styles] Remove the old styles modules ([ref]) a contributor
  Isolation of the styling solution of the core components in a dedicated package.
  - Remove the `MuiThemeProvider` component:

    ```diff
    -import { MuiThemeProvider } from '@material-ui/core/styles';
    +import { ThemeProvider } from '@material-ui/styles';
    ```

  - Remove the `@material-ui/styles/install` module.
    ```diff
    -import { install } from '@material-ui/styles';
    -install();
    ```

#### Changes

- [styles] Improve ref forwarding ([ref]) a contributor
- [styles] Use hoist-non-react-statics ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.3`

- [SpeedDial] Change actions background color ([ref]) a contributor
- [SpeedDialAction] Pass onTouchEnd event onto called onClick handler ([ref]) a contributor

### Docs

- [docs] Fix Drawer demos accessibility ([ref]) a contributor
- [docs] Add "Portals" to the styled components documentation ([ref]) a contributor
- [docs] Specify PaletteIntention syntax ([ref]) a contributor
- [docs] Add button demos in ts ([ref]) a contributor
- [docs] Document the migration from v3 to v4 ([ref]) a contributor
- [docs] before() is Mocha; beforeEach() is Jest ([ref]) a contributor
- [docs] Fix IE 11 build ([ref]) a contributor
- [docs] Kill as many non hook demos as possible ([ref]) a contributor
- [docs] Prepare Google & Algolia i18n search + v3/v4 search ([ref]) a contributor
- [docs] Speed-up pull requests build ([ref]) a contributor

### Core

- [test] Ignore the image load issue ([ref]) a contributor
- [icons] Fix builder failing on Windows ([ref]) a contributor
- [ci] Don't use -browser images ([ref]) a contributor
- [test] Increase the Codecov threshold ([ref]) a contributor
- [test] Disable the user sandbox security feature ([ref]) a contributor
- [core] Use hoist-non-react-statics ([ref]) a contributor

## 4.0.0-alpha.2
###### *Mar 3, 2019*

A big thanks to the 23 contributors who made this release possible!

Here are some highlights ✨:

- Keep working on accessibility ([ref], [ref], [ref]) a contributor, a contributor.
- Add the Table dense support ([ref]) a contributor.
- Change the bundle size tracking strategy (copy React) ([ref]) a contributor.
- Introduce a new Container component & new full layout demos ([ref]) a contributor.
- Start removing the need for findDOMNode() ([ref]) a contributor.
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v4.0.0-alpha.2`

#### Breaking changes

- [Tabs] Simplify override ([ref]) a contributor

  We have removed the `labelContainer`, `label` and `labelWrapped` class keys.
  We have removed 2 intermediary DOM elements.
  You should be able to move the custom styles to the root class key.
  ![capture d ecran 2019-02-23 a 15 46 48](https://user-images.githubusercontent.com/3165635/53287870-53a35500-3782-11e9-9431-2d1a14a41be0.png)

- [Table] Add dense support ([ref]) a contributor

  - We have removed the deprecated numeric property.
  ```diff
  -<TableCell numeric>{row.calories}</TableCell>
  +<TableCell align="right">{row.calories}</TableCell>
  ```
  - We have removed the fixed height property on the table row.
  The cell height is computed by the browser using the padding and line-height.
  - The `dense` mode was promoted to a different property:
  ```diff
  -<TableCell padding="dense" />
  +<TableCell size="small" />
  ```

- Every component except `Dialog`, `MenuList`, `Modal`, `Popover` and `Tabs` forward
  their `innerRef` ([ref]).

  This is implemented by using `React.forwardRef`. This affects the internal component
  tree and display name and therefore might break shallow or snapshot tests.
  `innerRef` will no longer return a ref to the instance
  (or nothing if the inner component is a function component) but a ref to its root component.
  The corresponding API docs list the root component.

#### Changes

- [core] Improve a11y for Collapse, ExpansionPanel and Grow ([ref]) a contributor
- [Transitions] Increase minimal version of react-transition-group to 2.5.3 ([ref]) a contributor
- [ExpansionPanelSummary] Update docs ([ref]) a contributor
- [ExpansionPanel] Add TransitionComponent prop ([ref]) a contributor
- [Link] Color property is defined with a wrong type ([ref]) a contributor
- [Tooltip] Improve legibility ([ref]) a contributor
- [Tabs] Fix variant missing in Tabs.d.ts ([ref]) a contributor
- [Autocomplete] Improve demo ([ref]) a contributor
- [Dialog] Support for print ([ref]) a contributor
- [TableSortLabel] Increase size and show on hover ([ref]) a contributor
- [Modal] Fix autoFocus support ([ref]) a contributor
- [InputLabel] display: block as default ([ref]) a contributor
- [InputBase] Add missing TypeScript class keys ([ref]) a contributor
- [ListItem] Fix listItem focus ([ref]) a contributor
- [ExpansionPanel] Improve a11y ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.2`

- [styles] Fix the theme update support ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.2`

- [Slider] Pass current value to onDragStart/onDragEnd callback ([ref]) a contributor
- [Slider] Fix thumb creating scroll overflow ([ref]) a contributor
- [Layout] New Container component ([ref]) a contributor
- [Container] Fix two exceptions ([ref]) a contributor

### `@material-ui/utils@v4.0.0-alpha.2`

- [utils] Drop componentPropType in favor of PropTypes.elementType ([ref]) a contributor

## Docs

- [MobileStepper] Remove unused classname in example ([ref]) a contributor
- [docs] Update the Team ([ref]) a contributor
- [docs] Solve Firefox middle click issue ([ref]) a contributor
- [docs] Update ScrollDialog Demo for 4k ([ref]) a contributor
- [docs] Fix broken hash link in css-in-js ([ref]) a contributor
- [docs] Improve demo source discoverability ([ref]) a contributor
- [docs] Improve Grid limitations description ([ref]) a contributor
- [docs] Fix minor issues with demo action tooltips ([ref]) a contributor
- [docs] Upgrade react-docgen ([ref]) a contributor
- [docs] Update bundle size strategy ([ref]) a contributor
- [docs] Minor next adjustments ([ref]) a contributor
- [docs] A grammar modification suggestion ([ref]) a contributor
- [docs] Link the mui-tables project in the documentation ([ref]) a contributor
- [docs] Generate unique hash ([ref]) a contributor
- [docs] Add simple list typescript demo ([ref]) a contributor
- [docs] Fix wrong source code URLs ([ref]) a contributor

## Core

- [core] Fix webstorm autocompletion ([ref]) a contributor
- [ci] Use dangerJS to report bundle size changes ([ref]) a contributor
- [ci] Various size snapshot enhancements ([ref]) a contributor
- [core] Solve Babel dependency issue ([ref]) a contributor
- [core] Add eslint-plugin-react-hooks ([ref]) a contributor
- [test] Fix size snapshot including peer dependencies ([ref]) a contributor
- [ci] Speedup and cleanup ([ref]) a contributor
- [test] Fix how menu items are found in MenuList integration tests ([ref]) a contributor
- [core] Add tslint deprecation rule ([ref]) a contributor
- [typescript] Add regression test for popular hoc interop ([ref]) a contributor
- [core] Fix .yarnrc syntax ([ref]) a contributor
- [core] forward innerRef for certain components ([ref]) a contributor
- [core] Use official prop-type cache invalidation ([ref]) a contributor

## 4.0.0-alpha.1
###### *Feb 20, 2019*

A big thanks to the 16 contributors who made this release possible!

Here are some highlights ✨:

- Important accessibility fixes ([ref], [ref]) a contributor, a contributor
- Improve the Gastby integration (we will continue working on it to get something awesome) ([ref])
- Remove the deprecated Typography variants ([ref]) a contributor
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v4.0.0-alpha.1`

#### Breaking changes

- [Typography] Remove deprecated Typography variants ([ref]) a contributor

  - Remove the deprecated typography variants. You can upgrade by performing the following replacements:
    - display4 => h1
    - display3 => h2
    - display2 => h3
    - display1 => h4
    - headline => h5
    - title => h6
    - subheading => subtitle1
    - body2 => body1
    - body1 (default) => body2 (default)
  - Remove the opinionated `display: block` default typograpghy style.
  You can use the new `display?: 'initial' | 'inline' | 'block';` property.
  - Rename the `headlineMapping` property to better align with its purpose.
  ```diff
  -<MuiTypography headlineMapping={headlineMapping}>
  +<MuiTypography variantMapping={variantMapping}>
  ```

- [InputLabel] Remove FormLabelClasses in favor of asterisk class ([ref]) a contributor

You should be able to override all the styles of the FormLabel component using the css API of the InputLabel component. We do no longer need the `FormLabelClasses` property.
```diff
<InputLabel
- FormLabelClasses={{ asterisk: 'bar' }}
+ classes={{ asterisk: 'bar' }}
>
  Foo
</InputLabel>
```

- [TablePagination] Only raise a warning when the page is out of range ([ref]) a contributor

The `TablePagination` component does no longer try to fix invalid (`page`, `count`, `rowsPerPage`) property combinations. It raises a warning instead.

### Changes

- [typescript] Fix theme.spacing to accept up to 4 arguments ([ref]) a contributor
- [Transition] Fix hidden children appearing in a11y tree ([ref]) a contributor
- [TablePagination] Fix style issue with rpp select ([ref]) a contributor
- [Modal] Improve the focus logic ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.1`

#### Breaking changes

- [styles] Change the withTheme API ([ref]) a contributor

Remove the first option argument of `withTheme()`. The first argument was a placeholder for a potential future option. We have never found a need for it. It's time to remove this argument. It matches the emotion and styled-components API.
```diff
-const DeepChild = withTheme()(DeepChildRaw);
+const DeepChild = withTheme(DeepChildRaw);
```

#### Changes

- [styles] Type ThemeProvider and getThemeProps generic ([ref]) a contributor
- [styles] 100% test coverage ([ref]) a contributor
- [styles] Follow react docs for firstRender flag ([ref]) a contributor
- [styles] Add react-hot-loader support ([ref]) a contributor
- [styles] Warn if missing ThemeProvider ([ref]) a contributor

### `@material-ui/icons@v4.0.0-alpha.1`

- [icons] Remove es folder ([ref]) a contributor

### Docs

- [docs] yarn command to add a contributorui/icons ([ref]) a contributor
- [docs] Update CHANGELOG.md ([ref]) a contributor
- [examples] Add lib to tsconfig ([ref]) a contributor
- [docs] Enable es, fr, pt & ru ([ref]) a contributor
- [docs] Add ts demos for menus, fixes ClickAwayListener onClickAway type ([ref]) a contributor
- [docs] Update the styling of the TOC ([ref]) a contributor
- [docs] Update breakpoints.md for clarity ([ref]) a contributor
- [docs] Fix Horizontal Non-linear Stepper demo ([ref]) a contributor
- [docs] Update the branch for Crowdin ([ref]) a contributor
- [docs] Fix hooks codesandbox broken ([ref]) a contributor
- [docs] Fix css anchor link ([ref]) a contributor
- [examples] Improve the Gastby integration ([ref]) a contributor
- [docs] Add examples of global class names ([ref]) a contributor
- [docs] Change Gitter to Spectrum ([ref]) a contributor
- [docs] Add sections about translation contributions ([ref]) a contributor
- [docs] Localize the table of contents ([ref]) a contributor

### Core

- [core] Convert remaining classNames usage ([ref]) a contributor
- [core] Fix Prettier on next branch ([ref]) a contributor
- [core] Fix some peer dependency warnings ([ref]) a contributor

## 4.0.0-alpha.0
###### *Feb 12, 2019*

This is our first unstable release toward Material-UI v4.0.0. We try to release a major every 6-12 months.
This gives us the opportunity to remove deprecated APIs, upgrade our peer dependencies and more importantly, keep up with the direction the community is taking.

- You can find the documentation following this URL: https://material-ui.com/.
- You can track our progress following this URL: https://github.com/mui-org/material-ui/milestone/25.

A big thanks to the 28 contributors who made this release possible!

Here are some highlights ✨:

- Increase React peer dependency to v16.8.0 ([ref]) a contributor
- Improve the spacing API ([ref]) a contributor
- Improve ES modules tree shake-ability ([ref]) a contributor
- Remove recompose dependency ([ref])
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v4.0.0-alpha.0`

#### Breaking changes

- [core] Increase React peer dependency to v16.8.0 ([ref]) a contributor

  The upgrade path to React 16.8.0 should be pretty easy for our users.
  Introducing this breaking change in v4 enables the following:
  - We can remove the recompose dependency and use the new `React.memo()` API.
  - Before or after v4 is out, we can gradually migrate the core components to use the Hook API.

- [Grid] Use a unitless spacing API ([ref]) a contributor

In order to support arbitrary spacing values and to remove the need to mentally count by 8, we are changing the spacing API:
```diff
  /**
   * Defines the space between the type `item` component.
   * It can only be used on a type `container` component.
   */
-  spacing: PropTypes.oneOf([0, 8, 16, 24, 32, 40]),
+  spacing: PropTypes.oneOf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
```
Going forward, you can use the theme to implement a custom Grid spacing transformation function: https://material-ui.com/system/spacing/#transformation.

- [theme] Make theme.palette.augmentColor() pure ([ref]) a contributor

The `theme.palette.augmentColor()` method no longer performs a side effect on its input color.
In order to use it correctly, you have to use the output of this function.

```diff
-const background = { main: color };
-theme.palette.augmentColor(background);
+const background = theme.palette.augmentColor({ main: color });

console.log({ background });
```

- [core] Change UMD output name to 'MaterialUI' ([ref]) a contributor

  This change eases the use of Material-UI with a CDN:
  ```diff
  const {
    Button,
    TextField,
  -} = window['material-ui'];
  +} = MaterialUI;
  ```

  It's consistent with the other projects:
  - material-ui => MaterialUI
  - react-dom => ReactDOM
  - prop-types => PropTypes

- [Button] Remove deprecated props and styles ([ref]) a contributor

Remove the deprecated button flat, raised and fab variants:

```diff
-<Button variant="raised" />
+<Button variant="contained" />
```

```diff
-<Button variant="flat" />
+<Button variant="text" />
```

```diff
-import Button from '@material-ui/core/Button';
-<Button variant="fab" />
+import Fab from '@material-ui/core/Fab';
+<Fab />
```

- [core] Drop official node 6 support ([ref]) a contributor

### Deprecation

- `theme.spacing.unit` usage is deprecated, you can use the new API ([ref]) a contributor:

```diff
    [theme.breakpoints.up('sm')]: {
-     paddingTop: theme.spacing.unit * 12,
+     paddingTop: theme.spacing(12),
    },
```

*Tip: you can provide more than one argument: `theme.spacing(1, 2) // = '8px 16px'`*

#### Changes

- [ListItem] Improve phrasing of error message ([ref]) a contributor
- [styles] Replace classnames with clsx ([ref]) a contributor
- [Modal] Make children property required ([ref]) a contributor
- [Select] Open select when focused with enter ([ref]) a contributor
- [Popper] Add hook API demo ([ref]) a contributor
- [Breadcrumbs] Fix wrong aria label property ([ref]) a contributor
- [Tooltip] Fix children focus detection ([ref]) a contributor
- [MenuItem] Improve note about using ellipsis ([ref]) a contributor
- [Tabs] Fix scrollbar appearing briefly on scroller ([ref]) a contributor
- [Chip] Fix role prop when not clickable ([ref]) a contributor
- [Box] Add typings ([ref]) a contributor
- [Dialog] Fix inconsistencies with scroll="body" ([ref]) a contributor
- [TextField] Allow overriding default TextField props from the theme ([ref]) a contributor
- [Drawer] Add 'root' to class declaration ([ref]) a contributor
- [theme] Improve the state warning ([ref]) a contributor
- [InputBase] Provide input adornments with FormControlContext ([ref]) a contributor

### `@material-ui/styles@v4.0.0-alpha.0`

- [core] Increase React peer dependency to v16.8.0 ([ref]) a contributor

### `@material-ui/system@v4.0.0-alpha.0`

- [core] Increase React peer dependency to v16.8.0 ([ref]) a contributor

### `@material-ui/icons@v4.0.0-alpha.0`

- [core] Increase React peer dependency to v16.8.0 ([ref]) a contributor

### `@material-ui/docs@v4.0.0-alpha.0`

- [core] Increase React peer dependency to v16.8.0 ([ref]) a contributor

### `@material-ui/lab@v4.0.0-alpha.0`

#### Breaking changes

- [Breadcrumbs] Move to the core ([ref]) a contributor
```diff
-import Breadcrumbs from '@material-ui/lab/Breadcrumbs';
+import Breadcrumbs from '@material-ui/core/Breadcrumbs';
```
- [ToggleButton] Update styles for Material v2 ([ref]) a contributor

⚠️ The height has changed - it might break your layout.

#### Changes

- [core] Increase React peer dependency to v16.8.0 ([ref]) a contributor
- [Slider] Fix a11y issues with the handle ([ref]) a contributor

### Docs

- [docs] Improve overrides.md wording ([ref]) a contributor
- [docs] Remove unneeded input from select docs ([ref]) a contributor
- [docs] Fix broken font-awesome icons in documentation ([ref]) a contributor
- [docs] Reword certain phrases to improve i10n ([ref]) a contributor
- [docs] Fix IE11 crash on demo pages ([ref]) a contributor
- [docs] Add french translation ([ref]) a contributor
- [docs] Standardise compose util usage ([ref]) a contributor
- [docs] Additional tweaks to English l10n strings ([ref]) a contributor
- [examples] Improve the v3/v4 distinction ([ref]) a contributor
- [docs] Change interpolation library ([ref]) a contributor
- [docs] Fix showcase ([ref]) a contributor
- [docs] New translations ([ref]) a contributor
- [examples] Fix download link in example README ([ref]) a contributor
- [docs] Revise the wrapping components guide wording ([ref]) a contributor
- [README] Fix the underscored space on hover, rearrange thanks ([ref]) a contributor
- [docs] Update use-media-query.md ([ref]) a contributor
- [docs] Fix the SW cache between updates ([ref]) a contributor
- [docs] Add analytics to language notifications ([ref]) a contributor
- [docs] Targeted edit button URL ([ref]) a contributor
- [docs] Remove recompose/compose ([ref]) a contributor
- [docs] Generalize non-markdown I18n ([ref]) a contributor
- [docs] Fix the css-in-js styled section to match currying implementation ([ref]) a contributor

### Core

- [core] Use frozen-lockfile by default ([ref]) a contributor
- [utils] Add support for forwardRef components in getDisplayName ([ref]) a contributor
- [test] Back to 100% test coverage ([ref], [ref]) a contributor
- [core] Upgrade the dev dependencies ([ref], [ref]) a contributor
- [core] Prepare next versions ([ref]) a contributor
- [typescript] Enable generic props for certain components ([ref]) a contributor
- [core] Remove recompose ([ref]) a contributor
- [typescript] Add type test for style lib interopability ([ref]) a contributor
- [core] Upgrade to Next.js 8 ([ref])
- [core] Improve tree-shakeability ([ref]) a contributor
- [core] Use common copy-files script ([ref]) a contributor
- [core] Enable innerRef on ListItem and MenuItem ([ref]) a contributor
- [core] Remove typings for `/es` build ([ref]) a contributor
- [core] Enable innerRef on Backdrop, List, MenuList and Paper ([ref]) a contributor

## 3.9.2
###### *Feb 03, 2019*

Big thanks to the 16 contributors who made this release possible!

Here are some highlights ✨:

- ⚛️ Add a new Breadcrumb component to the lab ([ref]) a contributor
https://material-ui.com/lab/breadcrumbs
- 📝 AppBar and Textfield demos in TypeScript ([ref]) a contributor
- 📝 Prepare support for 5 new documentation languages
https://translate.material-ui.com/project/material-ui-docs
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.9.2`

- [Portal] Fix onRendered being called before child componentDidUpdate ([ref]) a contributor
- [Select] Id should not be set from name if missing ([ref]) a contributor
- [ListItem] Add alignItems prop to ListItem.d.ts ([ref]) a contributor
- [useMediaQuery] Fix typings for options object ([ref]) @johannwagner`
- [NativeSelect] Fix option background for dark theme ([ref]) a contributor
- [Button] Add color inherit to outlined variant of button component ([ref]) a contributor
- [ListItem] Improve ListItemSecondaryAction DX ([ref]) a contributor
- [ExpansionPanel] Fix userAgent check ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.10`

- [styles] Export StyleRules as public type [ref] a contributor

### `@material-ui/lab@v3.0.0-alpha.30`

- [Slider] Added valueReducer prop ([ref]) a contributor
- [lab] Add a Breadcrumb component ([ref]) a contributor

### Docs

- [docs] Add CloudHealth to showcase, reorder based on latest pageviews ([ref]) a contributor
- [docs] New translations ([ref]) a contributor
- [docs] New Crowdin translations ([ref]) a contributor
- [docs] Fix i18n logic ([ref]) a contributor
- [docs] Translate the key wordings ([ref]) a contributor
- [docs] Add sorting to Showcase ([ref]) a contributor
- [docs] Link ignore target blank (807bab8) a contributor
- [docs] Reset Table page number ([ref]) a contributor
- [docs] Explain bootstrap issue for nextjs-hooks ([ref]) a contributor
- [docs] Improve wrapping docs ([ref]) a contributor
- [docs] AppBar and Textfield demos in TypeScript ([ref]) a contributor
- [docs] Minor Hook Demo fixes ([ref]) a contributor
- [docs] Enable the i18n help messages ([ref]) a contributor
- [docs] Fix SW cache invalidation (242bff9) a contributor

### Core

- [README] Add all the products sponsoring open source ([ref]) a contributor
- [core] Disable CircleCI on l10n ([ref]) a contributor
- [test] Fix CDN test ([ref]) a contributor
- [core] Fix innerRef being considered injected with certain HOCs ([ref]) a contributor
- [test] Update test/README.md section ([ref]) a contributor

## 3.9.1
###### *Jan 26, 2019*

Big thanks to the 30 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 Fix many Dialog issues ([ref], [ref], [ref]) a contributor, a contributor
- 📝 Promote material-ui-pickers ([ref])
- 🚀 Remove the keycode dependency ([ref])
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.9.1`

- [Tooltip] Add example using node ([ref]) a contributor
- [Badge] Make badgeContent optional in ts too ([ref]) a contributor
- [CircularProgress] Fix animation jumps on indeterminate variant ([ref]) a contributor
- [Textarea] Fix line height visibility issue on SSR ([ref]) a contributor
- [Link] Fix type declaration for props ([ref]) a contributor
- [useMediaQuery] Synchronize typescript definition with js one ([ref]) a contributor
- [MenuList] Add `home` and `end` key support ([ref]) a contributor
- [InputAdornment] Automatically inherit the variant ([ref]) a contributor
- [Dialog] Add missing PaperComponent property in the definition ([ref]) a contributor
- [Dialog] Check target has not changed before closing ([ref]) a contributor
- [TextField] Fix to expose helperText for accessibility ([ref]) a contributor
- [Modal] Hide the manager property ([ref]) a contributor
- [GridListTileBar] Add missing titleWrap key ([ref]) a contributor
- [Pickers] Promote material-ui-pickers ([ref]) a contributor
- [Select] Add customization demo ([ref]) a contributor
- [ExpansionPanel] Fix square support ([ref]) a contributor
- [Dialog] Fix scrollbar ([ref]) a contributor
- [LinearProgress] Remove dead bar2Determinate CSS class ([ref]) a contributor
- [Select] Help automated UI testing ([ref]) a contributor
- [MobileStepper] Fix typo CSS API ([ref]) a contributor
- [Link] Add ts test and distinguish from react-router link test ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.9`

- [styles] Better warning message ([ref]) a contributor
- [styles] Document the right react-jss version for legacy style modules ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.29`

- [Slider] Support multitouch for dragging multiple sliders ([ref]) a contributor

### `@material-ui/system@v3.0.0-alpha.2`

- [system] Add fractions support ([ref]) a contributor
- [system] Better zindex documentation ([ref]) a contributor

### Docs

- [docs] Update supported components page ([ref]) a contributor
- [docs] Fix componentPropType display ([ref]) a contributor
- [docs] Fix fade transition visual bug on codesandbox ([ref]) a contributor
- [docs] Handle missing errors more gracefully ([ref]) a contributor
- [docs] Fix grammar in related-projects.md ([ref]) a contributor
- [docs] Add Portuguese translation notification ([ref]) a contributor
- [docs] New Crowdin translations ([ref]) a contributor
- [docs] Minor fix of selection control labels doc ([ref]) a contributor
- [docs] Correct Bethesda.net title in app list ([ref]) a contributor
- [docs] Change ponyfill to polyfill in use-media-query.md ([ref]) a contributor
- [docs] Fix typos on the links for the JSS docs ([ref]) a contributor
- [docs] Improve the performance ([ref]) a contributor
- [docs] Notification by locale ([ref]) a contributor
- [docs] Add component prop and React Router usage to TypeScript guide ([ref]) a contributor
- [docs] Tiny fixes ([ref]) a contributor
- [docs] Better server-side rendering example ([ref]) a contributor
- [docs] Add Misheneye to the showcase ([ref]) a contributor

### Core

- [core] Upgrade the dependencies ([ref]) a contributor
- [core] Remove keycode() ([ref]) a contributor
- [core] Update the dev dependencies ([ref]) a contributor

## 3.9.0
###### *Jan 14, 2019*

Big thanks to the 17 contributors who made this release possible!

Here are some highlights ✨:

- 💄 Add a new Link component ([ref]) a contributor
- 💄 Important update of the Badge component ([ref]) a contributor
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.9.0`

- [ButtonBase] Reduce keyup timeout interval to 500ms ([ref]) a contributor
- [InputAdornment] Add disablePointerEvents prop ([ref]) a contributor
- [Chip] Fix wrong font color for default variant with secondary color ([ref]) a contributor
- [IconButton] Warn when providing onClick to a child of a button ([ref]) a contributor
- [Link] Refinement ([ref]) a contributor
- [Modal] Change keydown handling to use synthetic event ([ref]) a contributor
- [Badge] Give Badge dynamic width and other improvements ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.8`

- [styles] Add test case for class extension with classes prop ([ref]) a contributor
- [styles] Document the CSS prefixing strategy on the server ([ref]) a contributor
- [styles] Add missing dependency hoist-non-react-statics ([ref]) a contributor

### Docs

- [docs] Fix select multiple prop description ([ref]) a contributor
- [docs] Reduce by /50 the website traffic ([ref]) a contributor
- [docs] Handle the exactProp usage in the API generation ([ref]) a contributor
- [docs] Fix minor wording/typo issues ([ref]) a contributor
- [docs] Add gadr.io in the showcase ([ref]) a contributor
- [docs] Fix deprecated Typography variants warning in demos ([ref]) a contributor
- [docs] Add 5 sites to Showcase, simplify image paths ([ref]) a contributor
- [docs] Add polyfill suggestion to ButtonBase ([ref]) a contributor
- [docs] Add a new site to showcase ([ref]) a contributor
- [docs] Update Tooltip info on prop spread ([ref]) a contributor
- [docs] Fix typo in click-anyway-listener-zh.md ([ref]) a contributor
- [docs] Update example projects with Material Sense ([ref]) a contributor
- [docs] Icon name consistency ([ref]) a contributor
- [docs] Add notes about next branch ([ref]) a contributor
- [docs] Add Yakaz to homepage, backers & readme ([ref]) a contributor

### Core

- [core] Remove unnecessary plugins in .eslintrc ([ref]) a contributor
- [core] Fix the CDN release ([ref]) a contributor
- [core] Remove unnecessary rules in .eslintrc ([ref]) a contributor

## 3.8.3
###### *Jan 9, 2019*

Big thanks to the 5 contributors who made this release possible!

We are making a quick release to fix an important TypeScript regression.

### `@material-ui/core@v3.8.3`

- [InputBase] Fix the `InputBaseComponentProps` type ([ref]) a contributor
- [Link] Add a Link component ([ref]) a contributor
- [core] Fix jss v10 types being used ([ref]) a contributor

### Docs

- [themes] Fix typo on Onepirate Forgot Password page ([ref]) a contributor
- [docs] Fix codesandbox examples with React Hooks ([ref]) a contributor

## 3.8.2
###### *Jan 7, 2019*

Big thanks to the 20 contributors who made this release possible!

Here are some highlights ✨:

- 📝 Add 36 new sites in the showcase ([ref]) a contributor.
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.8.2`

- [TableCell] Add align to the TypeScript definition ([ref]) a contributor
- [withWidth] Add TypeScript definitions for options ([ref]) a contributor
- [Button] Fix vertical alignment of text ([ref]) a contributor
- [Tabs] Update scrollable property description ([ref]) a contributor
- [Tabs] Add standard variant ([ref]) a contributor
- [RadioGroup] Support defaultValue in uncontrolled mode ([ref]) a contributor
- [core] Relax @babel/runtime version to ^7.2.0 ([ref]) a contributor
- [MenuList] Wrap focus by default, add disableListWrap ([ref]) a contributor

### `@material-ui/icons@v3.0.2`

- [core] Relax @babel/runtime version to ^7.2.0 ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.28`

- [core] Relax @babel/runtime version to ^7.2.0 ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.7`

- [styles] Add a note about the backward compatibility ([ref]) a contributor
- [styles] Change dangerouslyUseGlobalCSS to only affect static style sheets ([ref]) a contributor
- [styles] Upgrade JSS to 10.0.0-alpha.7 ([ref]) a contributor
- [core] Relax @babel/runtime version to ^7.2.0 ([ref]) a contributor

### `@material-ui/system@v3.0.0-alpha.1`

- [core] Relax @babel/runtime version to ^7.2.0 ([ref]) a contributor

### `@material-ui/utils@v3.0.0-alpha.3`

- [core] Relax @babel/runtime version to ^7.2.0 ([ref]) a contributor

### `@material-ui/docs@v3.0.0-alpha.9`

- [core] Relax @babel/runtime version to ^7.2.0 ([ref]) a contributor

### Docs

- [docs] Fix demo iframe styling in Firefox ([ref]) a contributor
- [docs] CSS to MUI loader documentation updated ([ref]) a contributor
- [docs] Fix spelling mistake in Premium themes footer ([ref]) a contributor
- [docs] Update showcase with 36 new sites ([ref]) a contributor
- [docs] Update URL for a contributorui/system ([ref]) a contributor
- [docs] Add complementary form building project ([ref]) a contributor
- [docs] Update broken link to cssinjs.org in css-in-js ([ref]) a contributor
- [docs] Tweeper theme ([ref]) a contributor
- [docs] Add Code Typing Tutor to Showcase ([ref]) a contributor
- [docs] Improve the system variant demo ([ref]) a contributor
- [docs] Add PhotoUtils to Showcase ([ref]) a contributor
- [docs] Add GovX to Showcase, move Onepixel ([ref]) a contributor
- [docs] Simplify the color documentation page ([ref]) a contributor
- [docs] Correct API typos ([ref]) a contributor
- [docs] Add Tidelift security link to README ([ref]) a contributor
- [docs] Showcase, reorder based on SimilarWeb Global Rank ([ref]) a contributor

### Core

- [core] Fix multiline deprecatedPropType ([ref]) a contributor
- [core] Remove opinionated will-change usage ([ref]) a contributor
- [core] Update benchmark ([ref]) a contributor
- [test] Use yarn frozen lockfile ([ref]) a contributor

## 3.8.1
###### *Dec 30, 2018*

### `@material-ui/core@v3.8.1`

- Fix utils.chainPropTypes issue

### `@material-ui/styles@v3.0.0-alpha.6`

- Fix utils.chainPropTypes issue

### `@material-ui/lab@v3.0.0-alpha.27`

- Fix utils.chainPropTypes issue

### `@material-ui/utils@v3.0.0-alpha.2`

- Fix utils.chainPropTypes issue

## 3.8.0
###### *Dec 30, 2018*

Big thanks to the 15 contributors who made this release possible!

Here are some highlights ✨:

- System package 💎 & Box component 🛠️
- Demos 100% powered by React hooks ⚛️ ([ref]) a contributor
- Massive speed-up of the SSR performance 🚀
- A new Instagram demo theme 💅 https://material-ui.com/premium-themes/instapaper/
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.8.0`

#### Deprecations

- [Tabs] Add variant prop and deprecate fullWidth and scrollable props ([ref])

The Tabs `fullWidth` and `scrollable` properties can't be used at the same time. The API change prevents any awkward usage.

```diff
-<Tabs fullWidth>
+<Tabs variant="fullWidth">
```

#### Changes

- [Fab] Add styles to make size property work with extended property ([ref]) a contributor
- [CardHeader] Change action element to have a fixed right margin ([ref]) a contributor
- [SvgIcon] Add createSvgIcon type definition ([ref]) a contributor
- [ExpansionPanel] Add customized demo ([ref]) a contributor
- [Button] Fix vertical text alignment by reducing padding ([ref]) a contributor
- [Card] Update the action spacing to better match the spec ([ref]) a contributor
- [LinearProgress] Change height from 5 to 4 pixels ([ref]) a contributor
- [Modal] Add cross references from Modal docs to other components ([ref]) a contributor
- [Tabs] Fix infinite loop in the scroll button logic ([ref]) a contributor
- [styles] Fix component animations ([ref]) a contributor

### `@material-ui/system@v3.0.0-alpha.0`

- a contributorui/system ([ref]) a contributor
- [system] Fix responsivePropType typo ([ref]) a contributor
- [styles] Add defaultTheme option for makeStyles ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.5`

- [styles] Upgrade JSS to v10-alpha ([ref]) a contributor
- [styles] Hash the classnames ([ref]) a contributor
- [styles] Fix typescript throwing in makeStyles with no props required ([ref]) a contributor

### Docs

- [examples] Add nextjs-hooks-with-typescript ([ref]) a contributor
- [docs] Theme usage with styled-components ([ref]) a contributor
- [docs] Update the emotion documentation ([ref]) a contributor
- [docs] Duplicate all the demos with the React Hooks API ([ref]) a contributor
- [docs] Set react-jss version in nextjs example ([ref]) a contributor
- [docs] Fix fullWidth deprecation warnings ([ref]) a contributor
- [docs] Add note on archived components ([ref]) a contributor
- [docs] Add Instagram theme ([ref]) a contributor
- [docs] Removed focus outline on modal demo ([ref]) a contributor
- [styles] Document withStyles defaultTheme option ([ref]) a contributor
- [docs] Update the CodeFund embed script ([ref]) a contributor

### Core

- [core] Fix running docs:api on Windows and other minor spelling mistakes ([ref]) a contributor
- [core] Sanitize the benchmark ([ref]) a contributor

## 3.7.1
###### *Dec 22, 2018*

Big thanks to the 15 contributors who made this release possible!

Here are some highlights ✨:

- ⚛️ Introduce a new useMediaQuery hook ([ref]) a contributor
https://material-ui.com/layout/use-media-query
- ⛄️ Support uncontrolled RadioGroup mode ([ref]) a contributor
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.7.1`

- [Slide] Remove direction from being passed on to children ([ref]) a contributor
- [Dialog] Allow use of custom className under PaperProps ([ref]) a contributor
- [Input] Check custom input inputRef implementation ([ref]) a contributor
- [BottomNavigation] Add component prop ([ref]) a contributor
- [TextField] Add Solo Field demo ([ref]) a contributor
- [RadioGroup] Support uncontrolled mode ([ref]) a contributor
- [TextField] Reword solo textfield documentation ([ref]) a contributor
- [layout] Add new useMediaQuery hook ([ref]) a contributor
- [Tab] Remove font size change logic ([ref]) a contributor
- [Autocomplete] Update react-select demo to have isClearable set to true ([ref]) a contributor

### Docs

- [docs] Fix Typo in BottomNavigationAction label ([ref]) a contributor
- [docs] Update album page-layout preview image album.png ([ref]) a contributor
- [docs] Add a next.js demo with hooks ([ref]) a contributor
- [docs] Fix select multiple prop description (91a95d38218459282b381a23653b722493392190) a contributor
- [docs] Add AospExtended Download center to showcase ([ref]) a contributor
- [docs] Fix i18n page transition ([ref]) a contributor
- [docs] Fix material-ui-pickers codesandbox demo ([ref]) a contributor
- [docs] Fix a typo, the word "the" was repeated in Layout Grid ([ref]) a contributor
- [docs] Improve demos loading ([ref]) a contributor
- [docs] Improve the service-worker logic ([ref]) a contributor

### Core

- [CDN] Fix the UMD build ([ref]) a contributor
- [ci] Exit with non-zero if argos cli failed ([ref]) a contributor
- [core] Upgrade JSS to latest minor version ([ref]) a contributor

## 3.7.0
###### *Dec 17, 2018*

Big thanks to the 11 contributors who made this release possible!

Here are some highlights ✨:

- 💅 Update some components to better match the Material specification ([ref], [ref]) a contributor a contributor.
- 📅 Add a material-ui-pickers live demo ([ref]) a contributor.
- ⚛️ A first step toward converting all the demos to React Hooks ([ref]) a contributor.
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.7.0`

#### Deprecations

We are allowing more align variants (left, center, right, inherit, justify).
Following our [API guideline](https://material-ui.com/guides/api/), we are using an enum over a boolean.
Keep in mind that monetary or generally number fields **should be right aligned** as that allows
you to add them up quickly in your head without having to worry about decimals.

```diff
-<TableCell numeric>
+<TableCell align="right">
```

- [TableCell] Add align property ([ref]) a contributor

#### Changes

- [Card][List] Change sub-components to have fixed gutters ([ref]) a contributor
- [Button] Fix padding for Text Button variant to adhere to spec ([ref]) a contributor
- [ButtonBase] Add stop ripple on context menu event ([ref]) a contributor
- [Menu] Add reason value and update documentation for on close reason ([ref]) a contributor
- [Dialog] Add a `PaperComponent ` property & draggable demo ([ref]) a contributor
- [Tabs] Correct typo in error message ([ref]) a contributor
- [Tooltip] Fix hover display issue ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.26`

- [ToggleButton] Change the classes structure to match the core components convention ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.4`

- [styles] Remove hoisting of static properties in HOCs ([ref]) a contributor

### `@material-ui/utils@v3.0.0-alpha.1`

- [utils] Add component propType ([ref]) a contributor

### Docs

- [docs] Fix search suggestions on dark mode ([ref]) a contributor
- [docs] Add accessibility section to selection-controls with demo ([ref]) a contributor
- [docs] Add support for multiple demo variants e.g JS or Hooks ([ref]) a contributor
- [docs] Remove the withRoot HOC ([ref]) a contributor
- [docs] Add material-ui-pickers in pickers page ([ref]) a contributor
- [docs] Continue [ref] and port back some fix from a contributor ([ref]) a contributor
- [docs] Notify that we will do core/MuiThemeProvider -> styles/ThemeProvider ([ref]) a contributor
- [docs] Improve the state override story ([ref]) a contributor

### Core

- [core] 100% remove the prop types ([ref]) a contributor
- [core] Prefix the errors with Material-UI ([ref]) a contributor

## 3.6.2
###### *Dec 9, 2018*

Big thanks to the 20 contributors who made this release possible!

Here are some highlights ✨:

- 🎨 Add a new Onepirate theme demo ([ref]) a contributor
You can preview it following [this link](https://material-ui.com/premium-themes/paperbase/).
- 📝 Add virtualized table demo ([ref]) a contributor
- 🚀 Avoid unnecessary Table re-rendering ([ref]) a contributor
- And many more 🐛 bug fixes and documentation improvements.

### `@material-ui/core@v3.6.2`

- [Tooltip] Supress warning if button is disabled and title is empty ([ref]) a contributor
- [Dialog] Warn if className in PaperProps is set ([ref]) a contributor
- [TextField] Fix textfield label position when empty ([ref]) a contributor
- [Popper] Save 7 KB gzipped (for people only using it) ([ref]) a contributor
- [Modal] Handle modal mount interruption ([ref]) a contributor
- [Select] Make value prop required in TypeScript ([ref]) a contributor
- [Popover] Fix onEntering event propagation ([ref]) a contributor
- [Input] Make CSS override a bit simpler ([ref]) a contributor
- [LinearProgress] Add determinate and indeterminate classes to root element ([ref]) a contributor
- [Select] Support native multiple value ([ref]) a contributor
- [BottomNavigation] Improve action padding ([ref]) a contributor
- [Dialog] Add dialog with close button to demos ([ref]) a contributor
- [Tabs] Reduce the bundle size ([ref]) a contributor
- [Dialog] Add missing TypeScript style rule ([ref]) a contributor
- [Table] Avoid unnecessary re-rendering ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.25`

- [ToggleButtonGroup] Consider nullish instead of falsy value as no selected value ([ref]) a contributor
- [Slider] Update SliderClassKey types ([ref]) a contributor
- [SpeedDialAction] Add TooltipClasses prop ([ref]) a contributor
- [ToggleButton] Change ToggleButtonGroup non-exclusive default value to an empty array ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.3`

- [styles] Infer optional props argument for makeStyles in TypeScript ([ref]) a contributor

### Docs

- [docs] Add a contributor to the team page ([ref]) a contributor
- [docs] Add a new onepirate theme ([ref]) a contributor
- [docs] Link tags HTML vs JSX ([ref]) a contributor
- [docs] Missing text in docs ([ref]) a contributor
- [docs] Add virtualized table demo ([ref]) a contributor
- [docs] Add OpenCollective gold sponsors manually ([ref]) a contributor
- [docs] Add example of globally disabling animations ([ref]) a contributor
- [docs] Fix KeyboardIcon import name ([ref]) a contributor
- [docs] Force common hoist-non-react-statics version ([ref]) a contributor
- [docs] Improve the theme nesting documentation ([ref]) a contributor
- [docs] Add more details regarding installation of material-ui/styles ([ref]) a contributor
- [docs] Fix broken link anchor ([ref]) a contributor

### Core

- [typescript] Add test case for List type limitations ([ref]) a contributor
- [core] Remove unused lint directives ([ref]) a contributor
- [test] Fix running tests on Windows ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

## 3.6.1
###### *Dec 1, 2018*

Big thanks to the 15 contributors who made this release possible!

There are no fundamental changes in this version.
It's a stability release after v3.6.0. It contains tons of bug fixes 🐛.

### `@material-ui/core@v3.6.1`

- [Dialog] Add xl maxWidth and demo component ([ref]) a contributor
- [Dialog] Add missing TypeScript style rule (ddfa8e0215bfe895efcb8da69f1ea3cc3b1370ff) a contributor
- [ClickAwayListener] Ignore touchend after touchmove ([ref]) a contributor
- [Tooltip] Hide native title when disableHoverListener is true ([ref]) a contributor
- [withTheme] Fix typography warning ([ref]) a contributor
- [Fab] Add Fab type declaration to index and theme ([ref]) a contributor
- [InputBase] Remove dead disableUnderline property ([ref]) a contributor
- [FilledInput] Fix disableUnderline property ([ref]) a contributor
- [SwitchBase] Fix error not being thrown when controlled state is changed ([ref]) a contributor
- [TextField] Better support select object value ([ref]) a contributor
- [TablePagination] Support native selection ([ref]) a contributor
- [Modal] Fix concurrency regression ([ref]) a contributor
- [LinearProgress] Remove dead code ([ref]) a contributor
- [typescript] Add test case for FormControl type limitations ([ref]) a contributor
- [Popover] Handle resize close concurrency issue ([ref]) a contributor
- [Avatar] Remove truthiness check on childrenProp ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.2`

- [styles] Add options definitions for makeStyles ([ref]) a contributor
- [styles] Loosen props consistency check in styled ([ref]) a contributor

### Docs

- [docs] Add support for changing react version in codesandbox demos ([ref]) a contributor
- [CHANGELOG] Add deprecation notice for Divider ([ref]) a contributor
- [docs] Add notistack demo to the snackbar page ([ref]) a contributor
- [docs] Remove Grid List dead code ([ref]) a contributor
- [docs] Reduce the no-results rate on Algolia ([ref]) a contributor
- [docs] Fix concurrency with Frame demos ([ref]) a contributor

### Core

- [test] Correct the link to the example test ([ref]) a contributor
- [styles] Fix tslint false negative with outdated local builds ([ref]) a contributor

## 3.6.0
###### *Nov 26, 2018*

Big thanks to the 28 contributors who made this release possible!

The last release was two weeks ago.
Last weekend, we have missed the release train 🚃.
As a consequence, this is a dense release.

Here are some highlights ✨:

- 🎨 Add a new Firebase theme demo ([ref]) a contributor.
You can preview it following [this link](https://material-ui.com/premium-themes/paperbase/).
- ⚛️ Introduce a new Fab component ([ref]) a contributor.
- ⛏ Fix more StrictMode warnings ([ref]) a contributor.
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.6.0`

#### Deprecations

- [Fab] Extract from Button as new component ([ref]) a contributor

The floating action button doesn't share many styles with the default button component.
We are extracting the variant into its own component.
This way, we better isolate the concerns.
We will remove the FAB styles from the button in v4, making the `Button` component more lightweight, a win for people overriding our styles.

```diff
-import Button from '@material-ui/core/Button';
+import Fab from '@material-ui/core/Fab';

-<Button variant="fab" color="primary">
+<Fab color="primary">
  <AddIcon />
-</Button>
+</Fab>
```

- [Divider] Add support for middle divider by introducing a `variant` prop ([ref]) a contributor

We are introducing a new variant to the divider component: middle. Following our API guideline, we can no longer use a boolean property, it needs to be an enum, hence the introduction of the variant property.

```diff
import Divider from '@material-ui/core/Divider';

-<Divider inset />
+<Divider variant="inset" />
```

#### Changes

- [FormControlLabel] Fix documentation warnings ([ref]) a contributor
- [ExpansionPanelSummary] Fix event forwarding ([ref]) a contributor
- [Button] Move deprecated variants to the end of the list ([ref]) a contributor
- [FormControl] Use stable context API ([ref]) a contributor
- [TablePagination] Improve TypeScript definition ([ref]) a contributor
- [SwipeableDrawer] Add `SwipeAreaProps` property ([ref]) a contributor
- [ListItem] Add three-line support ([ref]) a contributor
- [Grid] Fix the IE 11 issue in the demo (7d2070fb388295d38806ecc49717006f34393e74) a contributor
- [Zoom] Correct transition delay value of the example ([ref]) a contributor
- [Tabs] Improve the warning message ([ref]) a contributor
- [Grow] Condense the demo ([ref]) a contributor
- [Tooltip] Fix the property forwarding priority ([ref]) a contributor
- [Modal] Fix the close jump on Windows ([ref]) a contributor
- [Select] Support object value ([ref]) a contributor
- [Menu] Fix wrong condition ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.24`

- [Slider] Fix sticky slider when mousing off the window then back in ([ref]) a contributor
- [Slider] Fix visual hover state on disabled slider ([ref]) a contributor
- [Slider] Add missing thumb TypeScript definition ([ref]) a contributor

### `@material-ui/styles@v3.0.0-alpha.1`

- [styles] Add TypeScript declarations ([ref]) a contributor

### `@material-ui/docs@v3.0.0-alpha.8`

- Fix the a contributorui/utils require error.

### Docs

- [docs] Add redirect rule for moved page layout examples ([ref]) a contributor
- [docs] Add the selfeducation.app showcase ([ref]) a contributor
- [docs] Warn about the Dynamic CSS alpha state ([ref]) a contributor
- [docs] Learn Material-UI ([ref]) a contributor
- [docs] Add a Firebase example in the premium-theme section ([ref]) a contributor
- [docs] Increase clarity around the usage of font icons ([ref]) a contributor
- [docs] Add swimmy.io to showcase page ([ref]) a contributor
- [docs] Correct typo in comment of snackbar, children ([ref]) a contributor
- [docs] Improve Grid limitation description ([ref]) a contributor
- [docs] Fix theme menu link ([ref]) a contributor
- [docs] Change &quote; to &apos; ([ref]) a contributor
- [docs] Restructure the demo based on usage analytics ([ref]) a contributor
- [docs] Fix typo in URL ([ref]) a contributor

### Core

- [core] Update dev dependencies ([ref]) a contributor
- [test] Fix codecov failing on merge commits ([ref]) a contributor
- [core] Make prettier run programmatically ([ref]) a contributor
- [test] Run unit/integration test on Chrome 41 ([ref]) a contributor
- [core] Move unit test commands to their package ([ref]) a contributor

## 3.5.1
###### *Nov 13, 2018*

Big thanks to the 13 contributors who made this release possible!

Here are some highlights ✨:

- Introduce a new `@material-ui/styles` package 💅 ([ref]).

The Material-UI's styling solution has pretty much stayed the same [for the last 12 months](https://github.com/oliviertassinari/a-journey-toward-better-style).
Some interesting CSS-in-JS libraries like styled-components, emotion or linaria have emerged.
This new package is a significant step forward. Some of the key features:

  - Supports 4 different APIs: hooks, styled-components, higher-order components and render props.
  - Allow accessing the component's props from within the style object.
  - Replace the usage of the old React APIs with the new ones.
  - 15.0 KB gzipped.

Here is an example: https://codesandbox.io/s/vjzn5z4k77.

```jsx
import Button from '@material-ui/core/Button';
import React from 'react';
import { makeStyles } from '@material-ui/styles';

// Like https://github.com/brunobertolini/styled-by
const styledBy = (property, mapping) => props => mapping[props[property]];

const useStyles = makeStyles({
  root: {
    background: styledBy('color', {
      red: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
      blue: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
    }),
    border: 0,
    borderRadius: 3,
    boxShadow: styledBy('color', {
      red: '0 3px 5px 2px rgba(255, 105, 135, .3)',
      blue: '0 3px 5px 2px rgba(33, 203, 243, .3)',
    }),
    color: 'white',
    height: 48,
    padding: '0 30px',
  },
});

function MyButton(props) {
  const { color, ...other } = props;
  const classes = useStyles(props);
  return <Button className={classes.root} {...other} />;
}

function AdaptingHook() {
  return (
    <div>
      <MyButton color="red">Red</MyButton>
      <br />
      <br />
      <MyButton color="blue">Blue</MyButton>
    </div>
  );
}

export default AdaptingHook;
```

*Powered by [JSS](https://github.com/cssinjs/jss).*

- Remove some usages of the old React's APIs ([ref], [ref], [ref]) a contributor.
- Add a language menu in the documentation and persist states between repeated visits ([ref], [ref]) a contributor
- And many more 🐛 bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.5.1`

- [OutlinedInput] Remove Firefox workaround ([ref]) a contributor
- [TextField] Fix style focus issue on mobile ([ref]) a contributor
- [InputBase] Remove legacy lifecycle methods ([ref]) a contributor
- [Chip] Alignment fix ([ref]) a contributor
- [Badge] Add invisible property ([ref]) a contributor
- [Table] Use stable context API ([ref]) a contributor
- [TablePagination] Allow more rows per pages ([ref]) a contributor
- [LinearProgress] Fix TypeScript definition ([ref]) a contributor
- Add missing brcast dependency a contributor

### `@material-ui/styles@v3.0.0-alpha.0`

- a contributorui/styles ([ref]) a contributor

### Docs

- [docs] Advanced filter added to the documentation ([ref]) a contributor
- [docs] Save one component in the demo ([ref]) a contributor
- [docs] Make the lab > core dependency more explicit ([ref]) a contributor
- [docs] Remove redundant text ([ref]) a contributor
- [docs] Add language menu ([ref]) a contributor
- [docs] Misc fixes ([ref]) a contributor
- [docs] Add cookie for persistant colors ([ref]) a contributor

### Core

- [test] Improve tests related to lists ([ref]) a contributor
- [core] Remove recompose/wrapDisplayName usage ([ref]) a contributor
- [core] Fix the CDN release ([ref]) a contributor
- [core] Pass import filename through normalizePath function ([ref]) a contributor

## 3.5.0
###### *Nov 12, 2018*

*Corrupted, to not use.*

## 3.4.0
###### *Nov 5, 2018*

Big thanks to the 16 contributors who made this release possible!

Here are some highlights ✨:

- ⚛️ Fix some React 16.6.0 warnings in StrictMode ([ref], [ref]) a contributor.
- 💅 Improve the customization of the outlined input ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### `@material-ui/core@v3.4.0`

- [Autocomplete] Fix react-select input overflow ([ref]) a contributor
- [Drawer] Add a root style rule for consistency ([ref]) a contributor
- [Menu] Fix position regression ([ref]) a contributor
- [Menu] Add a visual regression test ([ref]) a contributor
- [Select] Fix focused text colour ([ref]) a contributor
- [Tabs] Fix misaligned tab ([ref]) a contributor
- [OutlinedInput] Improve customization ([ref]) a contributor
- [CircularProgress] Introduce disableShrink property ([ref]) a contributor
- [Select] Improve the value comparison function ([ref]) a contributor
- [InputLabel] Fix InputLabelClassKey ([ref]) a contributor
- [createMixins] Use theme spacing unit in gutters ([ref]) a contributor
- [ButtonBase] Update focusVisible ponyfill for shadowRoots ([ref]) a contributor
- [Table] Add rowspan and colspan examples ([ref]) a contributor
- [FormControlLabel] Add top and bottom `labelPlacement` property variants ([ref]) a contributor
- [List] Use stable context API ([ref]) a contributor
- [SvgIcon] Add shapeRendering property description ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.23`

- [Slider] Fix hover state not being registered ([ref]) a contributor
- [SpeedDial] Add default value to tooltipOpen property ([ref]) a contributor

### Docs

- [examples] Fix Next.js warning "no title in _document.js" ([ref]) a contributor
- [docs] Update misspelled "Interactive" in Tooltip Demo ([ref]) a contributor
- [docs] Fix the scroll functionality of the mini drawer demo ([ref]) a contributor
- [examples] Update create-react-app examples ([ref]) a contributor
- [docs] Add Google Analytics events ([ref]) a contributor
- [docs] Use stable context API ([ref]) a contributor
- [docs] Update CONTRIBUTING.md ([ref]) a contributor
- [docs] Fix material-ui-popup-state IE 11 issue ([ref]) a contributor
- [docs] Add Typography example for MenuItem ([ref]) a contributor
- [docs] Reword flexbox limitation ([ref]) a contributor

### Core

- [core] Ponyfill global ([ref]) a contributor
- [core] Upgrade dev dependencies ([ref]) a contributor

## 3.3.2
###### *Oct 27, 2018*

Big thanks to the 17 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 Fix some important issues with the Modal ([ref], [ref]) a contributor.
- 🐛 Fix a Dialog scroll issue ([ref]) a contributor.
- 📝 Full IE 11 support ([ref], [ref]) a contributor.
- And many more bug fixes and documentation improvements.

### `@material-ui/core@v3.3.2`

- [Stepper] Fix visual issue on IE 11 ([ref]) a contributor
- [Modal] Reuse the same reference ([ref]) a contributor
- [MenuItem] Add disableGutters property ([ref]) a contributor
- [FormControl] Issue 13246 revert ([ref]) a contributor
- [theme] Correct augmentColor TypeScript definition ([ref]) a contributor
- [Table] Change divider color in dark theme ([ref]) a contributor
- [TablePagination] Better color inheritance ([ref]) a contributor
- [Modal] Fix aria and focus logic ([ref]) a contributor
- [Tooltip] Allow to interact with the tooltip ([ref]) a contributor
- [Dialog] Fix unable to drag scrollbar when scroll="body" ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.22`

- [Slider] Improve performance of slider ([ref]) a contributor

### Docs

- [docs] Fix some issue with i18n ([ref]) a contributor
- [docs] Add polyfill for IE 11 ([ref]) a contributor
- [docs] Correct title attribute for Paella recipe card ([ref]) a contributor
- [docs] CONTRIBUTING is not read by default ([ref]) a contributor
- [docs] Add missing </span> for prop-type ([ref]) a contributor
- [docs] aria-owns accepts 'string | undefined' but we feed it 'null' ([ref]) a contributor
- [docs] Let user know where <Icon /> coming from ([ref]) a contributor
- [docs] Update Workbox to v3.6.3 ([ref]) a contributor
- [docs] Better i18n capability ([ref]) a contributor

### Core

- [core] Update overrides type declarations ([ref]) a contributor
- [core] Misc of improvements ([ref]) a contributor

## 3.3.1
###### *Oct 24, 2018*

Big thanks to the 8 contributors who made this release possible!

This is a quick patch after an important regression with the Modal component.

### `@material-ui/core@v3.3.1`

- [Modal] Fix modalRef is null ([ref]) a contributor
- [Modal] Add a failling test case ([ref]) a contributor
- [Button] Fix styles classes isolation ([ref]) a contributor
- [Chip] Control clickable property ([ref]) a contributor

### Docs

- [docs] Add material-ui-popup-state examples ([ref]) a contributor
- [docs] Recommend yarn link to test local distribution ([ref]) a contributor
- [docs] Move the favicon to the root ([ref]) a contributor

## 3.3.0
###### *Oct 21, 2018*

Big thanks to the 26 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 Fix some important issues with the Modal ([ref], [ref]) a contributor.
- 📝 First translations of the documentation in Chinese ([ref]) a contributor.
- 📦 Make the Drawer demos usable outside of the box ([ref]).
- And many more bug fixes and documentation improvements.

### `@material-ui/core@v3.3.0`

- [FormHelperText] Error styles should override disabled styles ([ref]) a contributor
- [InputBase] Add 'renderPrefix' and 'onFilled' signatures ([ref]) a contributor
- [Drawer] Fix right chevron in persistent demo ([ref]) a contributor
- [Tabs] Center text within tabs ([ref]) a contributor
- [ModalManager] Fix aria-hidden of modal current node ([ref]) a contributor
- [Modal] Restore the focus as fast as possible ([ref]) a contributor
- [Select] Add a multiple placeholder demo ([ref]) a contributor
- [ListItem] Document how you can render a link ([ref]) a contributor
- [Select] Fix NativeSelect's height in FF and Edge ([ref]) a contributor
- [FormControl] Added zIndex of 0 to root style ([ref]) a contributor
- [withStyle] Improve the dangerouslyUseGlobalCSS option ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.21`

- [Slider] Fix Jest unmount issue ([ref]) a contributor

### `@material-ui/docs@v3.0.0-alpha.7`

- [withStyle] Improve the dangerouslyUseGlobalCSS option ([ref]) a contributor

### Docs

- [docs] Adds documentation for Circular Progress component ([ref]) a contributor
- [docs] Remove usage of non-existent `listItem` jss class ([ref], [ref]) a contributor
- [examples] Extend the .gitignore files ([ref]) a contributor
- [docs] Remove/annotate deprecated button variants ([ref]) a contributor
- [docs] Update RTL guide to be more clear ([ref]) a contributor
- [docs] Add checklist to PR template ([ref]) a contributor
- [docs] Fix markdown formatting ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Fixes typos & formatting in GridListTile and GridListTileBar documentation ([ref]) a contributor
- [docs] Reverse show password logic ([ref]) a contributor
- [docs] Some improvements ([ref]) a contributor
- [docs] Clarify on how to use the local distribution in the CONTRIBUTING file ([ref]) a contributor
- [docs] Refactor CheckboxesGroup to support IE11 ([ref]) a contributor
- [docs] Set the infrastructure for a full page demo ([ref]) a contributor
- [docs] Fix typos & formatting in filled-input ([ref]) a contributor
- [docs] Remove usage of non-existent `margin` jss class ([ref]) a contributor
- [docs] Fix ad display ([ref]) a contributor
- [docs] New Crowdin translations ([ref]) a contributor

### Core

- [core] Fix defaultFontFamily misspelled in createTypography ([ref]) a contributor
- [core] Misc of improvements ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor
- [core] Disable the jss vendor plugin server-side ([ref]) a contributor
- [core] Work toward preventing Googlebot regressions ([ref]) a contributor

## 3.2.2
###### *Oct 16, 2018*

Big thanks to the 3 contributors who made this release possible!
This is a quick patch after important regressions.

### `@material-ui/core@v3.2.2`

- [ButtonBase] Fix process is not defined ([ref]) a contributor

### Core

- [core] Fix deprecated variant ([ref]) a contributor
- [core] Add a real life benchmark ([ref]) a contributor
- [core] Only use debounce client-side ([ref]) a contributor

## 3.2.1
###### *Oct 14, 2018*

Big thanks to the 19 contributors who made this release possible!

Here are some highlights ✨:

- 🐛 A simpler Typography upgrade story
- 🚀 Work on the performance server-side (x10) ([ref], [ref])
- And many more bug fixes and 📝 documentation improvements.

### `@material-ui/core@v3.2.1`

- [DialogContentText] Fix typography deprecation warning with useNextVariants ([ref]) a contributor
- [SnackbarContent] Fix invalid dom ([ref]) a contributor
- [Autocomplete] Fix the Portal Downshift demo ([ref]) a contributor
- [SwitchBase] Fix type declarations ([ref]) a contributor
- [Switch] Fix stacking context ([ref]) a contributor
- [Radio][Switch] Accept number & bool as value ([ref]) a contributor
- [Collapse] Show overflow content once entered ([ref]) a contributor
- [Stepper] Forward state properties to StepConnector ([ref]) a contributor
- [Typography] Add missing classkey for overline variant ([ref]) a contributor
- [Stepper] Prevent overriding Step's props ([ref]) a contributor
- [Stepper] We were too greedy, revert ([ref]) a contributor
- [withWidth] Document the render prop ([ref]) a contributor
- [TextField] Fix/core/input label/declarations and refactor ([ref]) a contributor
- [CardActionArea] Fix overflow issue ([ref]) a contributor
- [Typography] Improve the upgrade story ([ref]) a contributor
- [Snackbar] Remove non supported property `anchorOrigin.vertical=enter` ([ref]) a contributor
- [Tabs] Fix IE 11 styling ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.20`

- [SpeedDialAction] Fix className prop being ignored ([ref]) a contributor
- [SpeedDial] Add missing class keys ([ref]) a contributor

### Docs

- [docs] Use typography v2 in examples ([ref]) a contributor
- [docs] Add formik-material-ui ([ref]) a contributor
- [examples] Fix codesandbox throwing Invalid comparator ([ref]) a contributor
- [docs] Keep working on the SEO issues ([ref]) a contributor
- [docs] Fix select outlined example ([ref]) a contributor
- [Grid] Refactor prop order for clarity ([ref]) a contributor
- [docs] Fix typo in Dialog ([ref]) a contributor
- [Tabs] Remove the href form simple tab example ([ref]) a contributor
- [docs] Add demo for a bottom app bar ([ref]) a contributor
- [docs] Fix a typo in the content that Table normally takes ([ref]) a contributor
- [docs] Change `filled-input` link text to `FilledInput` ([ref]) a contributor
- [docs] Add Onepixel to the showcase ([ref]) a contributor
- [docs] Fix API generation for i18n ([ref]) a contributor
- [docs] Keep SEO juice for the other pages ([ref]) a contributor

### Core

- [test] Add visual regression test for SpeedDIal ([ref]) a contributor
- [test] Tidelift - skip checking nomnom & os-locale ([ref]) a contributor
- [core] Benchmark Material-UI ([ref]) a contributor
- [core] Introduce JSS caching ([ref]) a contributor

## 3.2.0
###### *Oct 8, 2018*

Big thanks to the 18 contributors who made this release possible!

Here are some highlights ✨:

- 💅 Update the Typography implementation to better follow the specification ([ref]) a contributor.
- 📝 Enable [translating the documentation into Chinese](https://translate.material-ui.com) a contributor.
- 📝 Fix many SEO issues of the docs.
- And many more bug fixes 🐛 and documentation improvements.

### `@material-ui/core@v3.2.0`

#### Deprecations

- [Typography] Add typography v2 variants ([ref]) a contributor

This is a backward compatible change.
You can opt-in the usage of the new Material Design typography specification.
To learn more about the upgrade path, follow https://material-ui.com/style/typography/#migration-to-typography-v2.

- [Button] Deprecate flat and raised variant naming ([ref]) a contributor

This change updates the variant wording to match the one used in the Material Design specification.

```diff
-<Button variant="flat" />
+<Button variant="text" />
```

```diff
-<Button variant="raised" />
+<Button variant="contained" />
```

#### Changes

- [TextField] Ensure labelWidth is set ([ref]) a contributor
- [styles] Remove react-jss dependency ([ref]) a contributor
- [TextField] Fix ClassKey inference for outlined and filled variants ([ref]) a contributor
- [Select] Document the filled and outlined variants ([ref]) a contributor
- [Typography] Support incomplete headlineMapping property ([ref]) a contributor
- [Stepper] Expose connector index to <StepConnector /> ([ref]) a contributor
- [ListItemIcon] Add wrapper `<div>` element to children ([ref]) a contributor
- [TextField] Fix of Uncaught TypeError: r.inputRef.focus is not a function ([ref]) a contributor
- [InputAdornment] Add missing "variant" prop to types ([ref]) a contributor
- [Textarea] Merge style with calculated height ([ref]) a contributor
- [Typography] Small improvements ([ref]) a contributor
- [Typography] Run the e2e tests with the next variant ([ref]) a contributor
- [Tooltip] Forward the properties to the child element ([ref]) a contributor
- [Tooltip] Prevent onOpen, onClose to pass through ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.19`

- [SpeedDial] Improve hover intent between Dial and Actions ([ref]) a contributor
- [Slider] Fix thumb outline not matching spec ([ref]) a contributor
- [SpeedDial] Fix navigation between SpeedDialActions ([ref]) a contributor
- [Slider] Lowest value for vertical should be at the bottom ([ref]) a contributor

### Docs

- [docs] Fix more SEO issues ([ref]) a contributor
- [docs] Fix even more 301 redirections ([ref]) a contributor
- [docs] Use typography v1 in examples ([ref]) a contributor
- [docs] Add SFR Presse to the Showcase ([ref]) a contributor
- [docs] Mark Text fields variants as supported ([ref]) a contributor
- [docs] Add internationalization ([ref]) a contributor
- [docs] Remove language code for default language for CrowdIn ([ref]) a contributor
- [docs] Update SwipeableTextMobileStepper in demos with AutoPlay ([ref]) a contributor
- [docs] Fix broken link ([ref]) a contributor
- [docs] Use the InputBase component for the AppBar demo ([ref]) a contributor
- [docs] Adds DropDownMenu to migration guide ([ref]) a contributor
- [docs] Warn about the number of inputs allowed in a FormControl ([ref]) a contributor
- [docs] Repurpose page edit button as Chinese l10n call-to-action ([ref]) a contributor
- [docs] Fix a IE11 rendering issue ([ref]) a contributor
- [docs] Link the related projects where it's relevant ([ref]) a contributor
- [docs] Fix 404 edit button of the versions page ([ref]) a contributor
- [docs] Add a translation badge to readme, and update URLs ([ref]) a contributor

### Core

- [core] Add integrity hashes to yarn.lock ([ref]) a contributor
- [test] Fail if coverage can't be push ([ref]) a contributor
- [core] Remove eslint-spellcheck ([ref]) a contributor
- [test] Add jsonlint to CI ([ref]) a contributor

## 3.1.2
###### *Sep 30, 2018*

Big thanks to the 16 contributors who made this release possible!
It contains many bug fixes 🐛 and documentation improvements 📝.

### `@material-ui/core@v3.1.2`

- [FormControlLabel] Reverse margins values when labelPlacement="start" ([ref]) a contributor
- [InputBase] Fix cursor on disabled state ([ref]) a contributor
- [InputLabel] Add `variant` property to InputLabel type definition ([ref]) a contributor
- [StepLabel] Introduce StepIconComponent property ([ref]) a contributor
- [StepConnector] Customize connector based on internal states ([ref]) a contributor
- [OutlinedInput] `notched` should be boolean type ([ref]) a contributor
- [TextField] Add "pointerEvents: none" to outline and filled variants ([ref]) a contributor
- [TextField] Fix the recent regressions ([ref]) a contributor
- [Portal] container should allow being 'null' type ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.18`

#### Breaking change

- [Slider] Replace reversed with rtl support on horizontal sliders ([ref])

### `@material-ui/docs@v3.0.0-alpha.6`

- [docs] Defer NProgressBar rendering to the client (e5d757dc8fec9dd6a0951b865dec531528b7f1d0) a contributor

### Docs

- [docs] Fix typo in grid.md ([ref]) a contributor
- [examples] Clean up create-react-app-with-typescript ([ref]) a contributor
- [docs] Small spelling correction ([ref]) a contributor
- [docs] Add closing tag in the Popover snippet ([ref]) a contributor
- [docs] The Grammar Nazi ([ref]) a contributor
- [docs] Improve the Gatsby demo ([ref]) a contributor
- [docs] Fix 3xx and 4xx HTTP statuses ([ref]) a contributor
- [docs] Fix issues spotted by ahrefs.com ([ref]) a contributor

### Core

- [core] Upgrade the @types/jss dependency to 9.5.6 ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor
- [core] Remove redundant class field initializers, save 1% of bundle size ([ref]) a contributor
- [core] Better assertion ([ref]) a contributor

## 3.1.1
###### *Sep 24, 2018*

Big thanks to the 21 contributors who made this release possible!
It contains many bug fixes 🐛 and documentation improvements 📝.

### `@material-ui/core@v3.1.1`

- [TextField] Fix alignment bug in Safari ([ref]) a contributor
- [InputLabel] Fix Chrome's autofill ([ref]) a contributor
- [Tooltip] Fix unwanted tooltip opening ([ref]) a contributor
- [TextField] Fix RTL support of outlined ([ref]) a contributor
- [Button] Make the outlined button border grey when disabled ([ref]) a contributor
- [RootRef] Keep track of the DOM node changes ([ref]) a contributor
- [Grid] Fix rounding errors ([ref]) a contributor
- [Tooltip] Back to 100% test coverage ([ref]) a contributor
- [SwipableDrawer] Don't break when backdrop is null ([ref]) a contributor
- [InputAdornment] Fix flexbox alignment bug for IE ([ref]) a contributor
- [FilledInput] Update the background color to match the spec ([ref]) a contributor
- [ListItem] Fix background color bug on mobile ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.17`

- [Slider] Remove touchend event listener ([ref]) a contributor
- [SpeedDialAction] Add missing TypeScript property ([ref]) a contributor

### Docs

- [docs] Make jss insertion point reference the same as html comment ([ref]) a contributor
- [docs] Small fixes ([ref]) a contributor
- [docs] Add reference to material-ui-theme-editor ([ref]) a contributor
- [docs] Add another case to check when SSR fails ([ref]) a contributor
- [docs] Correct misspelling (dasboard => dashboard) ([ref]) a contributor
- [docs] Use core package for (peer-)dependency badges ([ref]) a contributor
- [docs] Display the backers avatars correctly (3057f970a385fc0cf43e6c978c373b847d0d341e) a contributor
- [docs] Update themes.md ([ref]) a contributor
- [docs] Fix documentation error in <Input /> ([ref]) a contributor
- [docs] Minor style update of the tabs demos ([ref]) a contributor
- [docs] Glamorous is deprecated for emotion ([ref]) a contributor
- [docs] Add Emotion to style interoperability guide ([ref]) a contributor
- [docs] Fix IconButton Snackbar demos ([ref]) a contributor
- [docs] Show how to combine OutlinedInput and FilledInput ([ref]) a contributor
- [docs] Fix Typo in PaymentForm.js ([ref]) a contributor
- [docs] Fix Typo in page-layout-examples ([ref]) a contributor

### Core

- [typescript] Improve definitions with strictNullChecks disabled ([ref]) a contributor
- [typescript] Remove unused isMuiComponent definition ([ref]) a contributor
- [core] Add setRef helper ([ref]) a contributor
- [core] Fix umd bundle ([ref]) a contributor
- [core] Use .browserlistrc as single point of thruth for target env §[ref]) a contributor
- [typescript] Add missing `MuiFilledInput` to 'Overrides' ([ref]) a contributor

## 3.1.0
###### *Sep 16, 2018*

Big thanks to the 24 contributors who made this release possible!

Here are some highlights ✨:

- 💅 Add outlined and filled text field variants ([ref]) a contributor.
- ♿️ Document how to make the icons accessible ([ref]).
- 🐛 Fix a class name generation regression ([ref]).
- And many more bug fixes 🐛 and documentation improvements 📝.

### `@material-ui/core@v3.1.0`

- [Checkbox] Add indeterminateIcon type definition ([ref]) a contributor
- [Popover] Change to offsetWidth and offsetHeight ([ref]) a contributor
- [styles] Use the same class name generator ([ref]) a contributor
- [styles] Revert packageId as default option ([ref]) a contributor
- [withStyles] Fix JSS issues in IE11 in development ([ref]) a contributor
- [autocomplete] Fix incorrect input font in react-select autocomplete demo ([ref]) a contributor
- [withWidth] Prevent Rerendering ([ref]) a contributor
- [SvgIcon] Improve accessibility ([ref]) a contributor
- [CircularProgress] Update missing type definitions ([ref]) a contributor
- [styles] Remove the packageId ([ref]) a contributor
- [Typography] Add inherit and screen reader only ([ref]) a contributor
- [Select] Test if child passed to onChange handler ([ref]) a contributor
- [TableSortLabel] Remove sort icon when not active ([ref]) a contributor
- [icons] Add `fontSize` small and large ([ref]) a contributor
- [Chip] Add an icon property ([ref]) a contributor
- [TextField] Add outlined and filled variants ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.16`

- [Slider] Don't pass component props down to root div ([ref]) a contributor
- [Slider] Faster transitions ([ref]) a contributor
- [SpeedDial] Fix ARIA & fix duplicate id in docs example ([ref]) a contributor
- [SpeedDial] Remove redundant aria-labelledby ([ref]) a contributor
- [SpeedDial] Fix not opening on first tap in mobile ([ref]) a contributor
- [Slider] Feature Custom Icon ([ref]) a contributor

### Docs

- [docs] Fix the gatsby example ([ref]) a contributor
- [docs] Fix Typo in Pricing.js ([ref]) a contributor
- [docs] Fix Typo in Checkout.js ([ref]) a contributor
- [docs] Fix typo in popover.md ([ref]) a contributor
- [docs] Add documentation for css-to-mui-loader ([ref]) a contributor
- [docs] Fix ToggleButtons example typography variant ([ref]) a contributor
- [docs] Fix very minor typo (Docs - page layout examples) ([ref]) a contributor
- [SvgIcon] Fix minor typo in docs ([ref]) a contributor
- [docs] Fix typo in blog page layout README ([ref]) a contributor
- [docs] Update comparison.md ([ref]) a contributor
- [docs] Split test ad networks ([ref]) a contributor
- [docs] Customize LinearProgress color ([ref]) a contributor

### Core

- [typescript] Update createGenerateClassName.d.ts ([ref]) a contributor
- [github] Make issue templates version agnostic ([ref]) a contributor
- [typescript] Fix with* injectors ignoring defaultProps ([ref]) a contributor
- [core] Set required yarn version ([ref]) a contributor
- [core] Upgrade dev dependencies ([ref]) a contributor

## 3.0.3
###### *Sep 9, 2018*

Big thanks to the 13 contributors who made this release possible!

### `@material-ui/core@v3.0.3`

- [typescript] Fix ModalClasses prop type on popover ([ref]) a contributor
- [AppBar] Add position="relative" ([ref]) a contributor
- [Checkbox] Revert input indeterminate support ([ref]) a contributor
- [Checkbox] Indeterminate CSS & DOM helpers ([ref]) a contributor
- [Chip] Add verticalAlign: 'middle' ([ref]) a contributor
- [autocomplete] Fix delete chip not working on mobile ([ref]) a contributor
- [styles] Support multiple withStyles instances ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.15`

- [SpeedDialAction] Update tooltipPlacement propTypes ([ref]) a contributor
- [ToggleButtons] normalize onChange api ([ref]) a contributor

### Docs

- [docs] Remove function call from onChange handler ([ref]) a contributor
- [docs] Unescapes character in markdown ([ref]) a contributor
- [docs] Enable service worker by default as the latest CRA ([ref]) a contributor
- [docs] New DataTable component ([ref]) a contributor
- [docs] Add AppBar demos with exapandable & primary search fields ([ref]) a contributor
- [docs] Simpler AppBar search demos ([ref]) a contributor
- [docs] Document the shrink status input limitation ([ref]) a contributor

### Core

- [test] Use yarn offline mirror ([ref]) a contributor
- [core] Small changes investigating issues ([ref]) a contributor

## 3.0.2
###### *Sep 3, 2018*

Big thanks to the 16 contributors who made this release possible!

Here are some highlights ✨:

- A documented release strategy ([ref]).
- And many more bug fixes 🐛 and documentation improvements 📝.

### `@material-ui/core@v3.0.2`

- [Tab] Ability change font size of tab ([ref]) a contributor
- [typescript] Set default for withStyles' Options generic ([ref]) a contributor
- [Dialog] Remove dialog margin when fullScreen=true and scroll=body ([ref]) a contributor
- [Table] Improved sorting in table for demo EnhancedTable ([ref]) a contributor
- [Snackbar] Add `ClickAwayListenerProps` property ([ref]) a contributor
- [IconButton] Fix border radius cutting of badges on IE11 ([ref]) a contributor
- [Select] Pass child to onChange handler ([ref]) a contributor
- [Input] Fix Input passing inputRef to intrinsic elements ([ref]) a contributor
- [withStyles] Better theme.props support ([ref]) a contributor
- [SwipeableDrawer] Add hysteresis and velocity property ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.14`

#### Breaking changes

- [ToggleButton] Fix ToggleButtonGroup exports ([ref]) a contributor

```diff
-import { ToggleButtonGroup } from '@material-ui/lab/ToggleButton';
+import ToggleButtonGroup from '@material-ui/lab/ToggleButtonGroup';
```

#### Component Fixes / Enhancements

- [SpeedDialAction] Update tooltipPlacement propTypes ([ref]) a contributor
- [Slider] Add missing packages ([ref]) a contributor
- [SpeedDial] Allow tooltip to always be displayed ([ref]) a contributor

### Docs

- [docs] Fix typo in Overrides chapter ([ref]) a contributor
- [docs] Improve the Downshift demo ([ref]) a contributor
- [examples] Fix typing of `withRoot` to accept props ([ref]) a contributor
- [docs] Fix class name in overrides example ([ref]) a contributor
- [examples] Fix withRoot accepting any props ([ref]) a contributor
- [typescript] Illustrate issue with ambiguous css class names ([ref]) a contributor
- [docs] Fix Typo in Page Layout Examples ([ref]) a contributor
- [docs] Explain how to pass props down to overridden components ([ref]) a contributor
- [docs] Generate import examples in API docs ([ref]) a contributor
- [docs] More transparency around the release strategy ([ref]) a contributor

### Core

N/A

## 3.0.1
###### *Aug 28, 2018*

Big thanks to the 10 contributors who made this release possible!

We are making a quick release after v3.0.0 to patch an incorrect peer dependency.
It's also a good opportunity to upgrade to the stable release of Babel 7.

### `@material-ui/core@v3.0.1`

- [Checkbox] Improve indeterminate status ([ref]) a contributor
- [StepLabel] Fix custom icon spacing ([ref]) a contributor
- [Chip] Add outlined variant ([ref]) a contributor
- [Stepper] Add a new test case ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

### `@material-ui/icons@v3.0.1`

- [core] Fix for incorrect peer dependency version warning ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

### `@material-ui/lab@v3.0.0-alpha.13`

- [core] Fix for incorrect peer dependency version warning ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

### Docs

- [docs] Typo ([ref]) a contributor
- [docs] Update notification link for release 3.0.0 ([ref]) a contributor
- [docs] Warn about using withRoot HOC more than one time per page ([ref]) a contributor

### Core

- [core] Fix for incorrect peer dependency version warning ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

## 3.0.0
###### *Aug 27, 2018*

Big thanks to the 27 contributors who made this release possible!

We are upgrading the major version of `@material-ui/core` to match the version of `@material-ui/icons`.
The next major release is planned for [Q1, 2019](https://github.com/mui-org/material-ui/milestone/25).

### Breaking change

- [icons] Save 22 Megabytes from the package ([ref])

Cut the package size by half.
It should make the npm installation twice as fast.
It's not OK to have some installation timeout.
We have removed the `/es` folder.

```diff
-import AccessAlarm from '@material-ui/icons/es/AccessAlarm';
+import AccessAlarm from '@material-ui/icons/AccessAlarm';
```

- [core] Drop Firefox 45 support ([ref])

Firefox 52 is the last version supported by Windows XP.
The market share of Firefox 45 is 0.03%.
We use the same strategy for Chrome.

#### Component Fixes / Enhancements

- [Input] Improve type checking for inputProps ([ref]) a contributor
- [ClickAwayListener] Prevent rerendering ([ref]) a contributor
- [Chip] Add missing ChipClassKey values ([ref]) a contributor
- [Dialog] Add 'lg' support to maxWidth ([ref]) a contributor
- [TableSortLabel] Support custom icon component ([ref]) a contributor
- [SvgIcon] Add Icon suffix to SVG icons ([ref]) a contributor
- [Collapse] Fix document for style wrapperInner ([ref]) a contributor
- [Input] Extract helpers to their own module ([ref]) a contributor
- [Chip] Add onKeyUp handler for correct behavior ([ref]) a contributor
- [CardActionArea] Add CardActionArea component ([ref]) a contributor
- [ListItem] Move the selected prop from MenuItem to ListItem ([ref]) a contributor

#### Docs

- [examples] Update ts example to be closer to the official docs ([ref]) a contributor
- [docs] Fix a display issue on IE11 ([ref]) a contributor
- [docs] Warn about checking for version mismatch ([ref]) a contributor
- [docs] Consistent content height in Albumn layout example ([ref]) a contributor
- [example] Support Gatsby v2 ([ref]) a contributor
- [docs] xlarge = extra-large ([ref]) a contributor
- [docs] Add "Insights" by justaskusers.com to the list of showcases ([ref]) a contributor
- [docs] Use public api of jss instead of private vars ([ref]) a contributor
- [docs] Improve Autocomplete filtering suggestions ([ref]) a contributor
- [docs] Fix IE 11 support ([ref]) a contributor
- [docs] Fix typos ([ref]) a contributor
- [docs] Use the event.target.checked API systematically ([ref]) a contributor
- [docs] Correct `by and enum` typo in api.md ([ref]) a contributor
- [docs] Autocomplete react-select dropdown overlay ([ref]) a contributor
- [docs] Fix typo in usage.md ([ref]) a contributor

#### Core

- [core] Better Windows support for the API generation ([ref]) a contributor
- [TypeScript] Update SnackbarContent type def to accept action prop as array ([ref]) a contributor
- [test] Fix the missing libxcursor1 binary ([ref]) a contributor
- [core] Fix recompose version ([ref]) a contributor
- [typescript] Fix AnyComponent for functional components ([ref]) a contributor
- [core] Let's see if the CI catch the issue ([ref]) a contributor
- [typescript] Use interfaces for typography types ([ref]) a contributor
- [ci] Consider only files changed on the built branch ([ref]) a contributor
- [test] Lint typescript definitions ([ref]) a contributor
- [core] Upgrade dev dependencies ([ref]) a contributor

#### Lab

- [Slider] Fix memory leaks ([ref]) a contributor
- [Slider] Fix transitions ([ref]) a contributor

## 1.5.1
###### *Aug 19, 2018*

Big thanks to the 22 contributors who made this release possible!

Here are some highlights ✨:

- Upgrade Babel to `v7.0.0-rc.1` ([ref]).
- Document the meta viewport ([ref]).
- And many more bug fixes 🐛 and documentation improvements 📝.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Tab] Fix fullWidth CSS ([ref]) a contributor
- [TextField] Fix disabled prop only affecting the Input component ([ref]) a contributor
- [Table] Sync typings ([ref]) a contributor
- [Table] Remove padding from getting spread to native element ([ref]) a contributor
- [Select] Accept boolean ([ref]) a contributor
- [Avatar] Prepare Preact support ([ref]) a contributor
- [Drawer] Change height from 100vh to 100% ([ref]) a contributor
- [TextField] Accept boolean ([ref]) a contributor
- [withWidth] Remove broken innerRef ([ref]) a contributor
- [CardMedia] Add an example with the component property ([ref]) a contributor
- [ListSubheader] Add a disableGutters property ([ref]) a contributor
- [Dialog] Simplify the DialogContentText implementation ([ref]) a contributor
- [Popover] Fix wrong getContentAnchorEl definition ([ref]) a contributor

#### Docs

- [docs] Tweak dashboard example nav list heading ([ref]) a contributor
- [docs] Fix a typo in the Modal page ([ref]) a contributor
- [docs] Don't load the ad on mobile ([ref]) a contributor
- [docs] Fix typo (suot to suit) ([ref]) a contributor
- [docs] Fix typo in the icons section ([ref]) a contributor
- [docs] Document breakpoint argument for withMobileDialog ([ref]) a contributor
- [docs] Increase SEO potential ([ref]) a contributor
- [docs] "codestyle" comment typo fix ([ref]) a contributor
- [docs] Document the meta viewport ([ref]) a contributor
- [docs] Throttle the active toc instead of debouncing ([ref]) a contributor
- [docs] Add material-ui-next-pickers ([ref]) a contributor
- [docs] Fix the broken Table sorting logic ([ref]) a contributor
- [docs] Link a new Menu demo ([ref]) a contributor
- [docs] Improve typescript issue assistance ([ref]) a contributor
- [docs] Add notistack in the related projects ([ref]) a contributor

#### Core

- [typescript] Style typing improvements ([ref]) a contributor
- [core] Should run the tests when needed ([ref]) a contributor
- [core] Add MuiTableBody to theme overrides ([ref]) a contributor
- [test] Disable CircleCI cache ([ref]) a contributor
- [test] Introduce prettier into CI pipeline ([ref]) a contributor
- [test] Fix prettier ci task with multiple changed files ([ref]) a contributor
- [core] Upgrade to babel@rc.1 ([ref]) a contributor

#### Lab

- [SpeedDial] Fix invalid prop direction supplied ([ref]) a contributor
- [SpeedDial] Remove dead code from test ([ref]) a contributor
- [Slider] Fix failing handler test ([ref]) a contributor

## 1.5.0
###### *Aug 12, 2018*

Big thanks to the 23 contributors who made this release possible!
This is a dense release!

Here are some highlights ✨:

- Introduce a "page layout examples" section in the documentation. Don't miss it! ([ref]) a contributor.
- Add a Table Of Contents for each page of the documentation ([ref]).
- Improve the TypeScript autocomplete for CSS properties ([ref]) a contributor.
- And many more bug fixes 🐛 and documentation improvements 📝.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Select] Accept boolean ([ref]) a contributor
- [icons] Resize svg icons ([ref]) a contributor
- [Collapse] Add all class keys to the types ([ref]) a contributor
- [Table] Padding feature ([ref]) a contributor
- [icons] Remove clip-path from all icons ([ref]) a contributor
- [Input] Use the color from the theme ([ref]) a contributor
- [NoSrr] Add a defer property ([ref]) a contributor
- [icons] Remove unused clipPath definitions from icons ([ref]) a contributor
- [Popover] Allow to pass repeated props to modal ([ref]) a contributor
- [SelectInput] Add "name" to event.target for onBlur callback ([ref]) a contributor
- [Button] Make the outlined variant better leverage the color ([ref]) a contributor
- [Tooltip] Hide the tooltip as soon as an exit event triggers ([ref]) a contributor

#### Docs

- [docs] Fix react-select multiselection wrapping ([ref]) a contributor
- [docs] Add some Render Props demos ([ref]) a contributor
- [docs] Add example layouts ([ref]) a contributor
- [core] Fix some errors when porting demos to TypeScript ([ref]) a contributor
- [docs] Standardise the wording between icon docs and readme ([ref]) a contributor
- [docs] Improve the withTheme example ([ref]) a contributor
- [docs] Rename layouts to page-layout-examples + minor fixes ([ref]) a contributor
- [docs] Ensure `inputRef` is wired up to react-number-format's input ([ref]) a contributor
- [docs] Expand on the JSS and class name generator docs ([ref]) a contributor
- [docs] Better autocomplete docs ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Better descriptive Table demos ([ref]) a contributor
- [README] New iteration on the backers ([ref]) a contributor
- [docs] Font vs SVG. Which approach to use? ([ref]) a contributor
- [docs] Add a Table Of Contents ([ref]) a contributor
- [docs] Fix link to twitter account ([ref]) a contributor
- [docs] Try CodeFund over Carbon ([ref]) a contributor

#### Core

- [typescript] Synced with PR [ref] ([ref]) a contributor
- [core] Add hoverOpacity to TypeAction interface ([ref]) a contributor
- [core] Save some bytes in the super() logic ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor
- [typescript] improve autocomplete for css properties in createStyles ([ref]) a contributor

#### Lab

- [SpeedDialAction] Allow a tooltip placement prop ([ref]) a contributor
- [lab] Depend on @babel/runtime ([ref]) a contributor

## 1.4.3
###### *Aug 4, 2018*

Big thanks to the 15 contributors who made this release possible!
This release focuses on bug fixes 🐛.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Tooltip] Add default css max-width and customization demo ([ref]) a contributor
- [Step] Add completed class to the root ([ref]) a contributor
- [Drawer] Add touchAction: 'none' on the Overlay to disable scrolling ([ref]) a contributor
- [Chip] Remove reference to checked prop in the docs ([ref]) a contributor
- [styles] Improve the dangerouslyUseGlobalCSS story ([ref]) a contributor
- [Tooltip] Fix autoFocus issue ([ref]) a contributor
- [FormLabel] [FormHelperText] classes keys ([ref]) a contributor
- [Chip] Add color prop to chip component ([ref]) a contributor
- [Tooltip] Fix hover issues ([ref]) a contributor
- [palette] Better defensive logic ([ref]) a contributor
- [MobileStepper] Add a LinearProgressProps property ([ref]) a contributor
- [Textarea] Add back defensive branch logic ([ref]) a contributor

#### Docs

- [docs] Add markdown code to Interactive Grid ([ref]) a contributor
- [docs] Document how to use the Select with a label and a placeholder ([ref]) a contributor
- [docs] Improve the Table sorting logic ([ref]) a contributor
- [docs] Fix contast => contrast typo ([ref]) a contributor
- [docs] Fix two typos in Lists.md ([ref]) a contributor
- [docs] Fix ChipPlayground generated code ([ref]) a contributor
- [docs] Add Tomahawk boilerplate to the related projects ([ref]) a contributor

#### Core

- [core] Upgrade the dependencies ([ref]) a contributor

#### Lab

- [ToggleButton] Fix TypeScript definition ([ref]) a contributor

## 1.4.2
###### *Jul 29, 2018*

Big thanks to the 22 contributors who made this release possible!
I hope we will soon beat our previous record: 30 contributors in a single week.

Here are some highlights ✨:

- Upgrade the react-select demo to v2 ([ref]) a contributor.
- Document a new "No SSR" component ([ref]) a contributor.
- Add a label placement property for FormControlLabel ([ref]) a contributor.
- And many more bug fixes 🐛 and documentation improvements 📝.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Tabs] Reduce the bundle size ([ref]) a contributor
- [Menu] Add null as acceptable value of anchorEl ([ref]) a contributor
- [Popper] Increase the minimal required version of popper.js ([ref]) a contributor
- [TablePagination] Add missing selectIcon ClassKey definition ([ref]) a contributor
- [Tooltip] Add some docs for disabled elements ([ref]) a contributor
- [Tabs] Prevent unwanted auto-move in scrolling tabs ([ref]) a contributor
- [Button] Fix icon positioning on Safari iOS ([ref]) a contributor
- [Modal] Add onRendered to ModalProps ([ref]) a contributor
- [Card] Align icons with ListItem ([ref]) a contributor
- [TextField] Improve onChange type definition ([ref]) a contributor
- [DialogContentText] Inherit TypographyProps in type definition ([ref]) a contributor
- [FormControlLabel] Add labelPlacement prop ([ref]) a contributor
- [FormControlLabel] Correct the style description ([ref]) a contributor
- [Typography] Add color=textPrimary option ([ref]) a contributor
- [Tooltip] Remove an undocumented API ([ref]) a contributor
- [RootRef] Apply the same logic as React Ref ([ref]) a contributor
- [Grid] Document the nested capability ([ref]) a contributor
- [SwipeableDrawer] Fix SSR issue on iOS ([ref]) a contributor
- [Snackbar] Fix anchorOrigin types ([ref]) a contributor
- [LinearProgress] Fix wrong style rule usage ([ref]) a contributor
- [Popper] Fix modifiers appearing as attribute of div ([ref]) a contributor

#### Docs

- [docs] Fix typo ([ref]) a contributor
- [docs] Add typekev.com to showcase page ([ref]) a contributor
- [docs] Fix escape "|" char ([ref]) a contributor
- [docs] Fix logo in the README ([ref]) a contributor
- [docs] Add an example with Popper and react-autosuggest ([ref]) a contributor
- [docs] Add Complementary Project - create-mui-theme ([ref]) a contributor
- [docs] Add a note on the name option and dangerouslyUseGlobalCSS ([ref]) a contributor
- [docs] Improve ListItem and BottomNavigationAction docs ([ref]) a contributor
- [docs] Add placeholder for search bar ([ref]) a contributor
- [docs] Upgrade react-select ([ref]) a contributor
- [docs] Use data to improve the ranking ([ref]) a contributor
- [docs] Document NoSsr ([ref]) a contributor
- [docs] Improve the docs to have matches ([ref]) a contributor

#### Core

- [core] Upgrade dev dependencies ([ref]) a contributor

#### Lab

- [Slider] Increase color specification conformance ([ref]) a contributor
- [SpeedDial] Prevent opening when hovering closed actions ([ref]) a contributor
- [Slider] Remove visual zero state from thumb ([ref]) a contributor

## 1.4.1
###### *Jul 22, 2018*

Big thanks to the 15 contributors who made this release possible!

Here are some highlights ✨:

- The CSS API is now fully documented ([ref]) a contributor.

| Name | Description |
|:-----|:------------|
| <span class="prop-name">root</span> | Styles applied to the root element.
| <span class="prop-name">label</span> | Styles applied to the span element that wraps the children.
| … | …

- After many iterations, we are happy to announce `@material-ui/icons` v2.0.0 💃.
With this version, you can take advantage of all the icons recently released by Google:
https://material.io/tools/icons/. There are more than 5,000 icons.
([ref], [ref], [ref], [ref], [ref])

- The 1.4.0 release of Material-UI has introduced a new implementation of the Tooltip and Popper component.
This release fixes a lot of issues following the rewrite ([ref], [ref], [ref], [ref], [ref]).
Thank you for reporting all these problems 🐛. Hopefully, it's very stable now.

- Creative Tim has just completed [their second Material-UI theme](https://www.creative-tim.com/product/material-kit-pro-react?partner=104080) 💅.
It's an important milestone for the themability of Material-UI.
We are going to keep working on adding more themes to the list.

### Breaking change

a contributorui/icons@2.0.0 allows React users to take advantage of the icons revamp the Material Design Team has been recently released. Some icons have been removed, ~150 new icons have been added, and some icons have been renamed. There are also currently some issues with the size of certain icons. Please refer to [ref] for further details.

#### Component Fixes / Enhancements

- [Tab] Fix maxWidth issue with fullWidth mode ([ref]) a contributor
- [Popper] Update TypeScript definitions ([ref]) a contributor
- [CardHeader] Add typography/props controls like in ListItemText ([ref]) a contributor
- [Tooltip] Fix some new issues ([ref]) a contributor
- [icons] New iteration ([ref]) a contributor
- [icons] Remove fill attribute from some icons ([ref]) a contributor
- [Popper] Fix the transition in the demos ([ref]) a contributor
- [Modal] Ignore if the event prevent default is called ([ref]) a contributor
- [Grid] Add "space-evenly" value for justify prop ([ref]) a contributor
- [Grow] Fix scroll on entered ([ref]) a contributor
- [Popper] Fix update logic ([ref]) a contributor
- [Badge] Increase readability ([ref]) a contributor
- [styles] Increase the class name lenght limit before raising ([ref]) a contributor
- [icons] Fix SVG path precision issue ([ref]) a contributor
- [Popper] Typing and documentation ([ref]) a contributor
- [Select] Simpler onChange event.target logic ([ref]) a contributor
- [input] Forward required, readOnly and autoFocus ([ref]) a contributor
- [HOC] Add `innerRef` to withWidth and withTheme ([ref]) a contributor
- [Textarea] Simplification of the code ([ref]) a contributor
- [Tabs] Small changes investigating [ref] ([ref]) a contributor

#### Docs

- [docs] Add Toggle Selection Control to 'Migration From v0.x' Document ([ref]) a contributor
- [docs] Add Menu Item to 'Migration From v0.x' Document ([ref]) a contributor
- [docs] New ISSUE_TEMPLATE ([ref]) a contributor
- [docs] Add Font Icon to 'Migration From v0.x' Document ([ref]) a contributor
- [docs] copyedit: typo in testing.md ([ref]) a contributor
- [docs] Document the CSS API ([ref]) a contributor
- [docs] An iteration on the SSR Troubleshooting section ([ref]) a contributor

#### Core

- [core] Upgrade dev dependencies ([ref]) a contributor
- [core] Add missing unwrap export to test-utils type definition ([ref]) a contributor
- [test] Conditional tests ([ref]) a contributor
- [core] Fix babel plugin name ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor
- [core] Rename node to ref ([ref]) a contributor

#### Lab

- [Slider] Fix typescript typings ([ref]) a contributor
- [SpeedDial] Fix SpeedDialAction dark theme ([ref]) a contributor
- [lab] Build and export fixes ([ref]) a contributor

## 1.4.0
###### *Jul 14, 2018*

Big thanks to the 21 contributors who made this release possible.
Here are some highlights ✨:

- Rework the Tooltip implementation ([ref])

The component is -1kB gzipped smaller and much faster.
You can render 100 of them on a page with no issue.
It's also introducing a new component: Popper, an abstraction on top of [Popper.js](https://github.com/FezVrasta/popper.js).

- Add color selector ([ref]) a contributor

People can now dynamically change the theme of the whole documentation.

- Add a new toggle buttons component ([ref]) a contributor
- And many more bug fixes and documentation improvements.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Icons] Misc fixes and optimizations ([ref]) a contributor
- [Tooltip] Rework the implementation ([ref]) a contributor
- [Snackbar] Fix SnackbarOrigin TypeScript definition ([ref]) a contributor
- [Dialog] Fix action width issue ([ref]) a contributor
- [theme] Use `isPlainObject` to avoid dropping prototypes ([ref]) a contributor
- [Popper] Add a modifiers property ([ref]) a contributor
- [Button] Fix IE11 support of CSS 'width:initial' ([ref]) a contributor
- [FormControlLabel] Add a failing test case and fix it ([ref]) a contributor
- [Toolbar] Add dense variant ([ref]) a contributor
- [Typography] Fix display2 cuts off the bottom of a 'g' ([ref]) a contributor

#### Docs

- [docs] Fix typo ([ref]) a contributor
- [docs] Fix wrong icon names ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Fix Typo ([ref]) a contributor
- [docs] Add known issues/limitations for progress animations ([ref]) a contributor
- [docs] Correct the normalize-function ([ref]) a contributor
- [docs] Add react-media-material-ui in the related projects ([ref]) a contributor
- [docs] Fix SSR example to support production mode ([ref])
- [docs] Fix Theme nesting demo in codesandbox ([ref]) a contributor
- [docs] Use the de-structured "children" variable ([ref]) a contributor
- [docs] Add Tidelift banner ([ref]) a contributor
- [docs] Fix some broken links ([ref]) a contributor
- [docs] Preconnect to load the fonts ([ref]) a contributor
- [docs] Improve grid demo descriptions ([ref]) a contributor
- [docs] Add color selector ([ref]) a contributor
- [docs] Add Tentu in the showcase ([ref]) a contributor
- [docs] Add Subheader to v0.x migration guide ([ref]) a contributor
- [docs] Add a comment that React 16.3.0 is a peer dependency ([ref]) a contributor
- [Table] Document the CSS API ([ref]) a contributor

#### Core

- [core] Upgrade the dev dependencies ([ref]) a contributor
- [core] Improve the prop-types of shape ([ref]) a contributor
- [core] Upgrade dev dependencies ([ref]) a contributor
- [core] Error typo fix ([ref]) a contributor
- [test] Fix Argos-CI flakyness ([ref]) a contributor

#### Lab

- [ToggleButtons] Add toggle buttons ([ref]) a contributor
- [Slider] Make interaction easier, fix thumb overflow ([ref]) a contributor
- [SpeedDial] Inline the Add icon ([ref]) a contributor

## 1.3.1
###### *Jul 2, 2018*

Big thanks to the 13 contributors who made this release possible.

Here are some highlights ✨:

- Document the scroll property of the Dialog ([ref]).
- Add a demo with Font Awesome ([ref]).
- And many more bug fixes and documentation improvements.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Select] Fix some W3C issues ([ref]) a contributor
- [Icon] Add a fontSize prop which accepts default and inherit ([ref]) a contributor
- [Menu] Add prop to disable auto focus ([ref]) a contributor
- [SvgIcon] Add component property ([ref]) a contributor
- [GridList] Clean the rendering logic ([ref]) a contributor
- [Snackbar] Add check for autoHideDuration if equals 0 ([ref]) a contributor
- [Menu] Fix scrolling issue ([ref]) a contributor
- [Stepper] Merge StepPositionIcon in StepIcon ([ref]) a contributor
- [Input] Add read only demo ([ref]) a contributor
- [ExpansionPanelSummary] Add IconButtonProps property ([ref]) a contributor
- [Dialog] Document the scroll property ([ref]) a contributor

#### Docs

- [docs] Use _app.js instead of wrapping every page by withRoot() ([ref]) a contributor
- [docs] Link RootRef in the FAQ ([ref]) a contributor
- [docs] Add Core UI ([ref]) a contributor
- [docs] Switch autosuggest highlighting ([ref]) a contributor
- [docs] Small spelling fix ([ref]) a contributor
- [docs] Add a demo with Font Awesome ([ref]) a contributor

#### Core

- [typescript] [createMuiTheme] Fix typings & deepmerge shape ([ref]) a contributor
- [core] Warn about Children.map & Fragment ([ref]) a contributor
- [core] Remove usage of theme.spacing.unit ([ref]) a contributor

#### Lab

N/A


## 1.3.0
###### *Jun 26, 2018*

Big thanks to the 10 contributors who made this release possible.

Here are some highlights ✨:

- 🔥 Add extended Floating Action Button variant ([ref]) a contributor.
- 🔥 Add scroll body handling for the dialog ([ref]).
- 📝 Work on SEO for the components ([ref]).

### Breaking change

N/A

#### Component Fixes / Enhancements

- [FormControl] Correct minor typo in text ([ref]) a contributor
- [Grid] Add `auto` to TypeScript definitions ([ref]) a contributor
- [styles] Safer prefix logic ([ref]) a contributor
- [Button] Add extended FAB variant ([ref]) a contributor
- [styles] Warn when the first argument is wrong ([ref]) a contributor
- [ClickAwayListener] Handle null child ([ref]) a contributor
- [theme] Add border-radius to the theme ([ref]) a contributor
- [Dialog] Add a scroll property ([ref]) a contributor

#### Docs

- [Showcase] Add posters galore (react-admin) ([ref]) a contributor
- [docs] Update ts example ([ref]) a contributor
- [docs] Add Outline docs ([ref]) a contributor
- [docs] Do SEO for the components ([ref]) a contributor
- [docs] Better API wording ([ref]) a contributor
- [docs] In TypeScript doc, add missing `createStyles` to import ([ref]) a contributor

#### Core

- [typescript] Fix Typings for disableTouchRipple and allVariants ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor
- [core] Upgrade eslint ([ref]) a contributor
- [core] Upgrade preval ([ref]) a contributor
- [core] Use Chrome Headless for the tests over PhantomJS ([ref]) a contributor

#### Lab

N/A

## 1.2.3
###### *Jun 20, 2018*

Big thanks to the 6 contributors who made this release possible.

This release fixes some important regressions.
We are making it outside of the normal schedule.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [ButtonBase] Fix exception ([ref]) a contributor
- [NoSSR] Add a fallback property ([ref]) a contributor
- [Dialog] Add max-height back ([ref]) a contributor
- [Tooltip] Revert update react-popper ([ref]) a contributor
- [Select] Fix classes merge issue ([ref]) a contributor

#### Docs

- [docs] Document jss-nested rule reference feature ([ref]) a contributor
- [docs] Correct markdown example from svg icon ([ref]) a contributor
- [docs] TS decorating reword ([ref]) a contributor

#### Core

N/A

#### Lab

- [Slider] Add TypeScript definitions ([ref]) a contributor

## 1.2.2
###### *Jun 18, 2018*

Big thanks to the 16 contributors who made this release possible.

Here are some highlights ✨:

- 📝 Document the dynamic override alternatives ([ref]) a contributor
- 📝 Document the ClickAwayListener component ([ref]).
- And many more bug fixes 🐛 and documentation improvements 📝.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [ClickAwayListener] Add a demo ([ref]) a contributor
- [Grid] Add support a auto value ([ref]) a contributor
- [StepButton] Fix IE 11 flexbox ([ref]) a contributor
- [styles] Re-add default parameter of string for WithStyles ([ref]) a contributor
- [SwipeableDrawer] Allow custom style ([ref]) a contributor
- [ButtonBase] Corrected the type definitions for the TouchRipple classes ([ref]) a contributor
- [RootRef] Updated main index.js to include RootRef export ([ref]) a contributor
- [typography] Add a `allVariants` key in the theme ([ref]) a contributor
- [ButtonBase] Add a disableTouchRipple property ([ref]) a contributor
- [Tabs] Fix calculating tab indicator position ([ref]) a contributor
- [Tabs] Fix IE11 support ([ref]) a contributor
- [withWidth] Reading initialWidth from the theme ([ref]) a contributor
- [Tabs] Add support for a `component` property ([ref]) a contributor
- [ListItemText] Detect and avoid re-wrapping Typography ([ref]) a contributor
- [ListItemText] Add primaryTypographyProps and secondaryTypographyProps ([ref]) a contributor
- [Tooltip] Update react-popper ([ref]) a contributor
- [TableCell] Fix property name ([ref]) a contributor
- [Modal] Fix removeEventListener ([ref]) a contributor
- [CircularProgress] Fix wobble ([ref]) a contributor
- [CircularProgress] End of line shape: use butt ([ref]) a contributor
- [Select] Fix reflow in render ([ref]) a contributor

#### Docs

- [docs] Add structured data ([ref]) a contributor
- [docs] Add a link to a CSS-in-JS egghead.io course (98168a2c749d8da2376d6a997145e3622df71bff) a contributor
- [Table] Derive sorted rows from state at render time in demo ([ref]) a contributor
- [docs] Document the dynamic override alternatives ([ref]) a contributor
- [docs] Add a Select required example ([ref]) a contributor
- [docs] Better class names conflict FAQ ([ref]) a contributor
- [docs] Add a link toward dx-react-chart-material-ui ([ref]) a contributor
- [docs] Fix the Gatsby example (d7fe8c79dc097105fd1c6035b76a4d30666e9080) a contributor
- [docs] Update npm downloads badge to point to a contributorui/core ([ref]) a contributor
- [examples] Add Server Rendering implementation ([ref]) a contributor
- [docs] Update react-swipeable-views to fix a warning ([ref]) a contributor

#### Core

- [core] Misc ([ref]) a contributor
- [core] Better `component` prop types ([ref]) a contributor
- [core] Remove some unneeded code ([ref]) a contributor
- [core] Fix the UMD release ([ref]) a contributor
- [core] Document the non supported children properties ([ref]) a contributor

#### Labs

N/A

## 1.2.1
###### *Jun 10, 2018*

Big thanks to the 15 contributors who made this release possible.

Here are some highlights ✨:

- A lot of bug fixes 🐛!
- Add full `React.createRef` support ⚛️ ([ref]) a contributor.
- Document the `withWidth()` helper

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Select] Add a placeholder demo ([ref]) a contributor
- [RootRef] Update RootRef.d.ts ([ref]) a contributor
- [ButtonBase] Document the `type` property ([ref]) a contributor
- [Popover] Fix default value ([ref]) a contributor
- [withWidth] Second iteration on the component ([ref]) a contributor
- [transition] Fix IE11 issue in dev mode ([ref]) a contributor
- [Tabs] Better flex layout ([ref]) a contributor
- [core] Add React.createRef support ([ref]) a contributor
- [Grid] Improve the dev warnings ([ref]) a contributor
- [CircularProgress] Fix centering ([ref]) a contributor
- [TextField] Bind the focus/blur explicitly ([ref]) a contributor
- [RadioGroup] Fix onChange chaining ([ref]) a contributor

#### Docs

- [docs] Property !== attribute ([ref]) a contributor
- [docs] Add Trafikito.com to showcase ([ref]) a contributor
- [docs] Update meetingku image ([ref]) a contributor
- [docs] Improve docs:dev init by ~2 s and HMR by ~200 ms ([ref]) a contributor
- [docs] Change app bar to button on the getting started ([ref]) a contributor
- [docs] Add React Most Wanted to related projects ([ref]) a contributor
- [docs] Error in example in Migration From v0.x Guide ([ref]) a contributor
- [docs] Simple Grammar Fix ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Better troubleshooting action for the hydration mismatch ([ref]) a contributor

#### Core

- [core] Remove parser specification to fix JSON issue ([ref]) a contributor
- [core] Throw if react >= 16.3.0 requirement isn't matched ([ref]) a contributor
- [core] Better warnings for class names duplicates ([ref]) a contributor
- [core] Remove dead code ([ref]) a contributor

#### Labs

- [Slider] Fix for IE11 ([ref]) a contributor
- [Slider] Value can still be updated while disabled ([ref]) a contributor

## 1.2.0
###### *Jun 3, 2018*

Big thanks to the 23 contributors who made this release possible.

Here are some highlights ✨:

- Start upgrading the button component to match the new Material specification ([ref]) a contributor.
- Fix some regressions ([ref], [ref]).
- And many more bug fixes and documentation improvements.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Snackbar] Add customization example ([ref]) a contributor
- [Menu] Fix a regression on Edge ([ref]) a contributor
- [TextField] Replace underline content text with nbsp ([ref]) a contributor
- [TextField] Fix grammar for docs ([ref]) a contributor
- [ListItem] Fix typings for ListItem ([ref]) a contributor
- [Button] Add text and contained variants ([ref]) a contributor
- [Chip] Add `clickable` property ([ref]) a contributor
- [Popover] Add timeout prop to TransitionComponent ([ref]) a contributor
- [styles] Better class name conflict warning ([ref]) a contributor
- [Grid] Better support for theme.props ([ref]) a contributor
- [ListItemText] Fix primary={0} display ([ref]) a contributor
- [SwipeableDrawer] Fix a regression introduced in React 16.4.0 ([ref]) a contributor
- [RootRef] Allow using React.createRef api with RootRef component ([ref]) a contributor

#### Docs

- [docs] Better API spread section ([ref]) a contributor
- [docs] Update Wertarbyte components link ([ref]) a contributor
- [docs] Add a changelog page ([ref]) a contributor
- [docs] Keep the current version into account ([ref]) a contributor
- [ROADMAP] Update the roadmap ([ref]) a contributor
- [example] Fix missing brackets typescript ([ref]) a contributor
- [docs] Update overrides.md ([ref]) a contributor
- [docs] Styled API Example (5 lines) ([ref]) a contributor
- [docs] Mention view port size in SVGIcon documentation ([ref]) a contributor
- [docs] Update README for codemod ([ref]) a contributor
- [docs] Update link to flow-typed definitions ([ref]) a contributor
- [docs] Minor grammitcal error ([ref]) a contributor

#### Core

- [typescript] Depend directly on CSSType ([ref]) a contributor
- [core] Upgrade dependencies ([ref]) a contributor
- [typescript] createStyles and improved WithStyles helpers ([ref]) a contributor
- [core] Add cross-env back ([ref]) a contributor
- [typescript] Fix keyof for typescript@2.9 ([ref]) a contributor
- [core] Some fixes looking into issues ([ref]) a contributor
- [core] Upgrade dependencies ([ref]) a contributor

#### Labs

- [SpeedDial] Fix classes prop description ([ref]) a contributor
- [Slider] Misc fixes towards standard MUI patterns ([ref]) a contributor
- [Slider] Fire the right event on mouseDown ([ref]) a contributor
- [SpeedDial] Add type definitions to lab, so SpeedDial can be use with TypeScript project ([ref]) a contributor

## 1.1.0
###### *May 26, 2018*

Big thanks to the 30 contributors who made this release possible.

Here are some highlights ✨:

- A smaller bundle, saved 5 kB gzipped ([ref], [ref], [ref], [ref]) a contributor
- A new Slider component in the lab ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [ListSubheader] Fix demo import path ([ref]) a contributor
- [Backdrop] Fix export paths ([ref]) a contributor
- [ListItem] Take the focusVisibleClassName property into account ([ref]) a contributor
- [Grid] Allow shrink in items so text will wrap by default ([ref]) a contributor
- [StepLabel] Allow StepIcon customization ([ref]) a contributor
- [StepConnector] Exposes the component ([ref]) a contributor
- [Tabs] Fix TabIndicatorProps merge ([ref]) a contributor
- [ButtonBase] Fix React propTypes buttonRef warning ([ref]) a contributor
- [ListItemText] Shouldn't be a heading by default ([ref]) a contributor
- [GridListTileBar] Add missing title and subtitle keys ([ref]) a contributor
- [TableCell] Fix padding for last TableCell if checkbox ([ref]) a contributor
- [Button][ButtonBase] Take advantage of defaultProps for component prop ([ref]) a contributor
- [StepConnector] Add to default export from a contributorui/core ([ref]) a contributor
- [ButtonBase] Improve enter & space handling ([ref]) a contributor

#### Docs

- [examples] Fix imports for Dialog ([ref]) a contributor
- [docs] Add v0 subdirectory redirects ([ref]) a contributor
- [docs] Remove trailing slash on progress-indicators link ([ref]) a contributor
- [docs] Add HSTS header ([ref]) a contributor
- [docs] Add missing word to documentation ([ref]) a contributor
- [docs] Specify correct corner to locate directional toggle ([ref]) a contributor
- [examples] Fix create-react-app-with-jss theme object ([ref]) a contributor
- [docs] Add Snippets Chrome extension to showcase ([ref]) a contributor
- [docs] Fix hyphen for iOS ([ref]) a contributor
- [docs] Prevent content-type: application/octet-stream ([ref]) a contributor
- [docs] Add Customized Switches section ([ref]) a contributor
- [docs] Remove Firebase config file & deploy script ([ref]) a contributor
- [docs] Pull versions from github API ([ref]) a contributor
- [docs] Removed references to Grid's hidden property ([ref]) a contributor
- [docs] Remove background grid from Typography variants demo ([ref]) a contributor
- [docs] Finish incomplete list-item-text.md documentation ([ref]) a contributor
- [docs] Add outlined buttons to ButtonSizes demo ([ref]) a contributor
- [docs] Add a Troubleshooting section for SSR ([ref]) a contributor
- [docs] Fix a little typo in typescript docs ([ref]) a contributor
- [docs] Add react-admin to related projects ([ref]) a contributor
- [docs] Update the showcase ([ref]) a contributor

#### Core

- [typescript] Make TypographyStyle assignable to CSSProperties, misc other typing fixes ([ref]) a contributor
- [core] Cut the head of the snake 🐍 ([ref]) a contributor
- [core] Add esm bundle to start tracking treeshakability ([ref]) a contributor
- [core] More aggressive transpilation ([ref]) a contributor
- [core] Enable loose mode for staged featues ([ref]) a contributor
- [core] Simplify the babel docs config ([ref]) a contributor
- [core] Remove lodash 💃 ([ref]) a contributor
- [core] Internalize ScrollbarSize ([ref]) a contributor
- [typescript] Add sample with return types ([ref]) a contributor

#### Labs

- [SpeedDial] Clean up SpeedDialIcon transition ([ref]) a contributor
- [Slider] Port component ([ref]) a contributor

## 1.0.0
###### *May 17, 2018*

Our first stable v1 release! 🎉

It has taken us two years to do it, but Material-UI v1 has finally arrived!
We are so excited about this release, as it's setting a new course for the project. Thank you to *everyone*, especially to [the team](https://material-ui.com/discover-more/team/), and to everyone who's contributed code, issue triage, and support. **Thank you**.

Some statistics with v1 while it was in alpha and beta:
- 304 contributors
- 2390 commits
- From 0 downloads/month to 300k downloads/month
- From 0 users/month to 90k users/month

## 1.0.0-rc.1
###### *May 15, 2018*

Big thanks to the 10 contributors who made this release possible.

Here are some highlights ✨:

- Thanks for trying out v1.0.0-rc.0! This release focus on fixing the reported bugs 🐛.
- Great focus on the performance ([ref], [ref], [ref]) a contributor, a contributor
We will have more time to work on that topic post v1.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [codemod] Revert the codemod inception on the tests ([ref]) a contributor
- [typescript] Fix DialogContent export ([ref]) a contributor
- [Dialog] Fix content export ([ref]) a contributor
- [icons] Remove deadcode ([ref]) a contributor
- [NativeSelect] New component ([ref]) a contributor
- [Popover] Fix max height issue in some mobile browsers ([ref]) a contributor

#### Docs

- [docs] Update notifications for v1.0.0-rc.0 ([ref]) a contributor
- [Snackbar] Fix transition directions demo ([ref]) a contributor
- [docs] Remove react@15 message ([ref]) a contributor
- [docs] Better netlify cache control ([ref]) a contributor

#### Core

- [core] Do not include polyfills in the ES modules build ([ref]) a contributor
- [core] Workaround a Babel regression ([ref]) a contributor
- [core] Fix size-limit for the new Next path ([ref]) a contributor
- [core] Require node >=8.0.0 to work on the project ([ref]) a contributor
- [core] Bundle UMD with rollup ([ref]) a contributor

## 0.20.1
###### *May 13, 2018*

Big thanks to the 14 contributors who made this release possible.

#### Component Fixes / Enhancements

- [Tabs] Add support for inline style override for parent container of InkBar ([ref]) a contributor
- Popover does not listen to events unless it is open at the moment ([ref]) a contributor
- [EnhancedButton] Fix onClick event being fired twice on "Enter Key" press ([ref]) a contributor
- [Slider] Fix handle case where ref is null ([ref]) a contributor
- [RaisedButton] Conditionally apply overlay backgroundColor ([ref]) a contributor
- [Snackbar] Static properties for reason string constants ([ref]) a contributor
- [TextField] Fix caret position issue ([ref]) a contributor
- Add sideEffects: false for webpack 4 ([ref]) a contributor

#### Docs

- [docs] Adding smpl to showcase ([ref]) a contributor
- [docs] Remove HEAD in versions list ([ref]) a contributor
- Add Governance Document ([ref]) a contributor
- [docs] Add v1 recommendation to home page ([ref]) a contributor
- [docs] Remove BrainBOK from showcase ([ref]) a contributor

## 1.0.0-rc.0
###### *May 13, 2018*

Big thanks to the 11 contributors who made this release possible.

Here are some highlights ✨:

- Introduce the last planned breaking changes before stable v1

### Breaking change

- [core] Move material-ui to a contributorui/core ([ref]) a contributor

```diff
-import { withStyles } from 'material-ui/styles';
+import { withStyles } from '@material-ui/core/styles';
```

- [core] Flatten the import path ([ref]) a contributor

#### Motivation

1. It's a simple pattern to learn. People won't need to go back and forth with the documentation to learn the import paths 💭.
2. People bundle size will decrease 🚀.
3. In an ideal world, we would import everything from the root module and tree sharking would be taken care of for us. This change doesn't matter in this world ☮️.
```jsx
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TablePagination,
  TableRow,
} from 'material-ui';
```

#### The diff

```diff
-import CircularProgress from '@material-ui/core/Progress/CircularProgress';
+import CircularProgress from '@material-ui/core/CircularProgress';
```

```diff
-import { ListItem } from '@material-ui/core/List';
+import ListItem from '@material-ui/core/ListItem';
```

#### Upgrade path

We provide a codemod to automate the migration: https://github.com/mui-org/material-ui/tree/master/packages/material-ui-codemod#import-path. I have used it to upgrade all the demos in the documentation :).

- [core] Require React 16.3.0 or greater ([ref], [ref]) a contributor
- [Grid] Remove the hidden property ([ref]) a contributor

Split the responsabilities between the different components. Help with tree-shaking.

```diff
-        <Grid item xs hidden={{ xlUp: true }}>
-          <Paper>xlUp</Paper>
-        </Grid>
+        <Hidden xlUp>
+          <Grid item xs>
+            <Paper>xlUp</Paper>
+          </Grid>
+        </Hidden>
```

- [TextField] change underline approach to prevent browser zoom issue ([ref]) a contributor

The text underline color customization change:
```diff
   underline: {
     '&:after': {
-      backgroundColor: purple[500],
+      borderBottomColor: purple[500],
     },
   },
```

#### Component Fixes / Enhancements

- [CircularProgress] Add transition for static variant ([ref]) a contributor
- [createTypography] Add primary text color to 'button' typography variant ([ref]) a contributor
- [styles] Fix typings for FontStyle ([ref]) a contributor
- [Grid] Add 32px gutter to grid spacing ([ref]) a contributor
- [Button] Add outlined variant ([ref]) a contributor

#### Docs

- [docs] v0 redirect ([ref]) a contributor
- [docs] Add a new premium-theme ([ref]) a contributor
- [docs] Prepare the v1 release ([ref]) a contributor
- [docs] Add HIJUP.com to the showcase site ([ref]) a contributor
- [docs] Update material.io URLs ([ref]) a contributor
- [docs] Make the button examples consistent ([ref]) a contributor
- [docs] Eradicate 'Useful to' ([ref]) a contributor
- [docs] Move v1-beta to master ([ref]) a contributor
- [docs] Install with yarn ([ref]) a contributor

#### Core

- [typescript] Add CreateMuiTheme props TypeScript definition ([ref]) a contributor
- [typescript] Fix color type in augmentColor function ([ref]) a contributor
- Make WithStylesOptions extend the options argument of createStyleSheet ([ref]) a contributor
- [core] Update the dev dependencies ([ref]) a contributor

## 1.0.0-beta.47
###### *May 9, 2018*

Big thanks to the 4 contributors who made this release possible.

Here are some highlights ✨:

- Fix an important regression (Babel upgrade)

### Breaking change

- [typescript] Fix withStyles edge cases ([ref]) a contributor

If you are using TypeScript, 2.8 or later is required.

#### Component Fixes / Enhancements

- [withStyles] Support createRef() ([ref]) a contributor
- [InputLabel] Remove the width style property ([ref]) a contributor

#### Docs

N/A

#### Core

- [core] Add @babel/runtime as a dependency ([ref]) a contributor

## 1.0.0-beta.46
###### *May 8, 2018*

Big thanks to the 7 contributors who made this release possible.

Here are some highlights ✨:

- Fix an important regression (npm dependency)

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Table] Add table-footer-group CSS ([ref]) a contributor
- [ButtonBase] Add a focusVisible action ([ref]) a contributor
- [ButtonBase] Better performance ([ref]) a contributor
- [Tabs] Add a TabIndicatorProps property ([ref]) a contributor

#### Docs

- [docs] Improve the table examples' accessibility ([ref]) a contributor
- [docs] Add Pilcro to showcase apps ([ref]) a contributor

#### Core

- [typescript] Fix type definitions for Snackbar and CircularProgress ([ref]) a contributor
- [core] Upgrade Babel 6 to Babel 7 ([ref]) a contributor
- [core] npm shouldn't be a dependency ([ref]) a contributor

## 1.0.0-beta.45
###### *May 6, 2018*

Big thanks to the 12 contributors who made this release possible.

Here are some highlights ✨:

- A release date. We will release Material-UI v1 May 17th.
- Improve the performance of withStyles by adding memoization ([ref]) a contributor.
- Standardization of the component injection pattern ([ref]) a contributor
- And many more bug fixes and documentation improvements.

### Breaking change

- [core] Standardize the component injection pattern ([ref]) a contributor

I couldn't find a clean way to support the render props pattern.
Doing such would require to greatly reduce the usage of JSX.
It would really harm source code readability.

Instead, I have been focusing on standardizing our component injection story.
This way, we can go back to the render props after stable v1 is released and see if source code readability worth be sacrificed for the render prop pattern.

```diff
<Tabs
- TabScrollButton={TabScrollButtonWrapped}
+ ScrollButtonComponent={TabScrollButtonWrapped}
```

```diff
<TablePagination
- Actions={TablePaginationActionsWrapped}
+ ActionsComponent={TablePaginationActionsWrapped}
```

```diff
<Dialog
- transition={Transition}
+ TransitionComponent={Transition}
```

```diff
<Menu
- transition={Transition}
+ TransitionComponent={Transition}
```

```diff
<Snackbar
- transition={Transition}
+ TransitionComponent={Transition}
```

```diff
<Popover
- transition={Transition}
+ TransitionComponent={Transition}
```

```diff
<StepContent
- transition={Transition}
+ TransitionComponent={Transition}
```

- [Snackbar] Rename SnackbarContentProps ([ref]) a contributor

This change is for consistency with the other components. No need to repeat the component name in the property.

```diff
       <Snackbar
-        SnackbarContentProps={{ 'aria-describedby': 'notification-message' }}
+        ContentProps={{ 'aria-describedby': 'notification-message' }}
```

- [CircularProgress] Remove min & max props ([ref]) a contributor

Makes the API consistant with LinearProgress

```diff
<CircularProgress
- min={10}
- max={20}
- value={15}
+ value={(15 - 10) / (20 - 10) * 100}
/>
```

- [ButtonBase] Complete the focusVisible rename ([ref]) a contributor

The rename started with [ref]. I should have taken the time to complete it in the first place. This way, we are fully consistent with the spec: https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo :)

```diff
<ButtonBase
- onKeyboardFocus={this.handleVisible}
+ onFocusVisible={this.handleVisible}
```

#### Component Fixes / Enhancements

- [ButtonBase] Update TypeScript to sync with the implementation ([ref]) a contributor
- [styles] Simpler outline reset ([ref]) a contributor
- [Transition] Add a TransitionProps ([ref]) a contributor
- [TablePagination] Allow the MenuItem customization ([ref]) a contributor
- [ListItemIcon] Take advantage of CSS inheritance ([ref]) a contributor
- [StepButton] Allow null to be assigned to icon prop ([ref]) a contributor
- [TextField] Increase shrunk label width to match 100% input width ([ref]) a contributor
- [Select] Add IconComponent property ([ref]) a contributor
- [withStyles] Memoization the classes property ([ref]) a contributor
- [NProgress] Better RTL support and closer to YouTube version ([ref]) a contributor
- [Stepper] Swipeable demo integration ([ref]) a contributor
- [codemod] Prepare the import path breaking change ([ref]) a contributor
- [codemod] Support the private and direct imports ([ref]) a contributor
- [Table] Fix TypeScript classes support ([ref]) a contributor

#### Docs

- [docs] Fix typo in comparison.md ([ref]) a contributor
- [docs] Fix dark theme display ([ref]) a contributor
- [example] Revert wrong change ([ref]) a contributor
- [docs] Improve server-rendering, replace render by hydrate ([ref]) a contributor
- [docs] Update notification ([ref]) a contributor
- [docs] Clarify the difference with enzyme ([ref]) a contributor
- [docs] Add a note on the override of internal states ([ref]) a contributor
- [docs] Misc fixes ([ref]) a contributor
- [docs] Document the theme.props feature ([ref]) a contributor
- [docs] Speedup a bit the homepage ([ref]) a contributor

#### Core

- [test] Fix the CI ([ref]) a contributor
- [core] Update dependencies ([ref]) a contributor

## 1.0.0-beta.44
###### *Apr 29, 2018*

Big thanks to the 17 contributors who made this release possible.

### Breaking change

- [CardMedia] Escape background image url ([ref]) a contributor

As long as you are providing a valid URL to `<CardMedia image />`, it should be working. However, previously `"` escaped URL will no longer work.

#### Component Fixes / Enhancements

- [SwipeableDrawer] Prevent interaction with the drawer content if not opened ([ref]) a contributor
- [Icon] Prevent shrinking when inside a flex container ([ref]) a contributor
- [Grid] Fix TypeScript definitions of class keys ([ref]) a contributor
- [Portal] Revert "Global option to disable the portal" ([ref]) a contributor
- [ButtonBase] Simpler global focus visible style override ([ref]) a contributor
- [Modal] Prevent IE11 from crashing on modal close ([ref]) a contributor
- [Input] Fix infinite rendering loop ([ref]) a contributor
- [lab] Fix the tests ([ref]) a contributor
- [Snackbar] Add a consecutive demo ([ref]) a contributor
- [Tabs] Better Ant Design demo ([ref]) a contributor
- [Popover] Improve the demos ([ref]) a contributor

#### Docs

- [docs] Add npm-registry-browser into showcase ([ref]) a contributor
- [docs] Fix the flow example ([ref]) a contributor
- [docs] Add showcase for Local Insights ([ref]) a contributor
- [docs] Add iOS momentum scrolling ([ref]) a contributor
- [docs] Add a CSS modules example ([ref]) a contributor
- [docs] Fix typo in themes.md ([ref]) a contributor
- [docs] Make sure next@6 is working ([ref]) a contributor
- [docs] Correct spelling error in FormDialog.js example ([ref]) a contributor

#### Core

- [core] Reduce the size of the npm package ([ref]) a contributor
- [typescript] allow pseudos on any theme mixins ([ref]) a contributor
- [core] Upgrade dev dependencies ([ref]) a contributor
- [styles] Fix constraint on withStyles P parameter to allow StyledComponentProps ([ref]) a contributor

## 1.0.0-beta.43
###### *Apr 22, 2018*

Big thanks to the 8 contributors who made this release possible.

Here are some highlights ✨:

- A better keyboard focused customization story ([ref]) a contributor
- Various TypeScript fixes

### Breaking change

- [ButtonBase] Better keyboard focused story ([ref]) a contributor
  - Rename the `keyboardFocused` feature `focusVisible` in order to follow the CSS specification wording:
  https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo
  - Give up on the `classes` property to host the focus visible feature. The fact that the classes don't cascade was making it hard to use. Instead, we rely on a `focusVisibleClassName` property. This is allowing any component along the rendering chain to use the feature. For instance, a Switch component: Switch > SwitchBase > IconButton > ButtonBase.

  ```diff
  <ButtonBase
  - classes={{
  -   keyboardFocused: 'my-class-name',
  - }}
  + focusVisibleClassName="my-class-name"
  />
  ```

#### Component Fixes / Enhancements

- [typescript] Constrain props type param appropriately in withStyles, withTheme, withWidth HOCs ([ref]) a contributor
- [typescript] make Select's onChange prop optional ([ref]) a contributor
- [Table] Remove overflow ([ref]) a contributor
- [TablePagination] Allow the override of the action buttons ([ref]) a contributor
- [Popover] Add option to disable Menu auto positioning ([ref]) a contributor
- [Input] Allow div props on InputAdornment in TypeScript ([ref]) a contributor
- [Dialog] Fix iOS momentum scroll ([ref]) a contributor
- [Portal] Global option to disable the portal ([ref]) a contributor
- [ExpansionPanel] Fix display on IE11 and Edge ([ref]) a contributor
- [CardActions] Fix CSS override ([ref]) a contributor

#### Docs

- [docs] Fix broken link ([ref]) a contributor
- [CONTRIBUTING] Update the docs ([ref]) a contributor

#### Core

- [core] Better distinction between the private and public components ([ref]) a contributor
- [core] Upgrade dev dependencies ([ref]) a contributor

## 1.0.0-beta.42
###### *Apr 16, 2018*

Big thanks to the 15 contributors who made this release possible.

Here are some highlights ✨:

- A better CSS override story ([ref]) a contributor
- Strongly typed React.CSSProperties TypeScript definitions ([ref]) a contributor
- And many more bug fixes and documentation improvements.

### Breaking change

- [styles] Change the CSS specificity ([ref]) a contributor

This breaking change is important. It might be the most painful to recover from before stable v1 (May 17th 2018).
We have changed the CSS specificity rule to solve [ref] at scale.

It's inspired by the Bootstrap approach to writing CSS. It follows two rules:
1. A variant has **one level of specificity**.
For instance, the `color` and `variant` properties are considered a variant.
The lower the style specificity is, the simpler you can override it.
2. We increase the specificity for a variant modifier.
We already **have to do** it for the pseudo-classes (`:hover`, `:focus`, etc.).
It allows much more control at the cost of more boilerplate.
Hopefully, it's more intuitive.

Example:
```diff
const styles = {
-  checked: {
-    color: green[500],
+  root: {
+    color: green[600],
+    '&$checked': {
+      color: green[500],
+    },
   },
+  checked: {},
};

<Checkbox
  classes={{
+   root: classes.root,
    checked: classes.checked,
  }}
/>
```

#### Component Fixes / Enhancements

- [lab] No side effect (7c379fa7ba4ed2a3eb8abc841a9a4376014b6145) a contributor
- [Card] Hide overflow to maintain round corners with CardMedia ([ref]) a contributor
- [ButtonBase] More robust button keyboard accessibility ([ref]) a contributor
- [Tooltip] Remove title from chldrenProps ([ref]) a contributor
- [theme] Expose augmentColor for colors outside the palette ([ref]) a contributor
- [Select] Update onChange props definition to match with SelectInput ([ref]) a contributor
- [lab] Bump version for a contributorui/icons dependency ([ref]) a contributor
- [Drawer] Improve the "Mini variant drawer" demo ([ref]) a contributor
- [Step] Remove private modules from the export ([ref]) a contributor
- [Grid] Update propTypes to accept false ([ref]) a contributor
- [Chip] only transition the CSS properties we need ([ref]) a contributor
- [CssBaseline] Add key to theme overrides type definition ([ref]) a contributor
- [Tabs] Add a customization demo ([ref]) a contributor
- [theme] Use a single theme variable for the hover effects of Button, IconButton and ListItem ([ref]) a contributor
- [Dialog] Fix BackdropProps propagation ([ref]) a contributor
- [ButtonBase] Fix wrong touchMove wiring ([ref]) a contributor
- [SwipeableDrawer] Simplify isSwiping logic ([ref]) a contributor
- [SwipeableDrawer] Add a blocking div to the edge of the screen ([ref]) a contributor

#### Docs

- [docs] Fix typo ([ref]) a contributor
- [docs] Better private/public API description ([ref]) a contributor
- [Collapse] Fix typo in comment ([ref]) a contributor

#### Core

- [core] Add fallback to ownerWindow ([ref]) a contributor
- [typescript] Remove unnecessary Partial<> for `style` prop ([ref]) a contributor
- [core] Export all the style modules ([ref]) a contributor
- [typescript] Upgrade types, use string index fallback for CSSProperties to allow nested pseudos ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor
- [core] Move to the packages structure ([ref]) a contributor

## 1.0.0-beta.41
###### *Apr 7, 2018*

Big thanks to the 14 contributors who made this release possible.

Here are some highlights ✨:

- An icon package ready for v1 stable ([ref], [ref], [ref]).
- An important focus on the documentation.
- And many more bug fixes and documentation improvements.

### Breaking change

- Move the icon package from `material-ui-icons` to `@material-ui/icons` ([ref]) a contributor

```diff
-import FormatTextdirectionRToL from 'material-ui-icons/FormatTextdirectionRToL';
+import FormatTextdirectionRToL from '@material-ui/icons/FormatTextdirectionRToL';
```

#### Component Fixes / Enhancements

- [icons] Reduce code duplication ([ref]) a contributor
- [icons] Check if `global` is defined before trying to use it ([ref]) a contributor
- [Table] Fix EnhancedTable example to not scroll TablePagination ([ref]) a contributor
- [Zoom] Export Zoom in the TypeScript definitions ([ref]) a contributor
- [IconButton] Add hover effect to IconButton ([ref]) a contributor
- [TextField] Add an icon example ([ref]) a contributor
- [SwipeableDrawer] Disable swiping on iOS by default ([ref]) a contributor
- [SwipeableDrawer] Fix crash when swiping during an update ([ref]) a contributor
- [ListItemText] Fix invalid ListItemText 'children' proptype ([ref]) a contributor
- [BottomNavigationAction] Use default childIndex value only if value undefined ([ref]) a contributor
- [styles] Add a warning to prevent a memory leak ([ref]) a contributor
- [Select] Fix width update ([ref]) a contributor

#### Docs

- [docs] Add hideHeader option to Demo component ([ref]) a contributor
- [docs] Document the /es folder ([ref]) a contributor
- [docs] More transparent exportPathMap method ([ref]) a contributor
- [docs] Dodge issue with hoist-non-react-statics ([ref]) a contributor
- [docs] Add missing apostrophe ([ref]) a contributor
- [docs] Improve the search experience ([ref]) a contributor
- [docs] Improve the layout for premium themes ([ref]) a contributor
- [docs] Fix example in TypeScript docs ([ref]) a contributor
- [docs] Atomic state update in the Stepper demo ([ref]) a contributor
- [docs] Add versions page ([ref]) a contributor
- [docs] Fix npm urls ([ref]) a contributor
- [docs] Add "Do I have to use JSS?" to FAQ ([ref]) a contributor

#### Core

- [typescript] Upgrade React and JSS typings, which both make use of csstype now ([ref]) a contributor

## 1.0.0-beta.40
###### *Apr 1, 2018*

Big thanks to the 4 contributors who made this release possible.

Here are some highlights ✨:

- React 16.3.0 support ([ref]).
- Many bug fixes on the Tooltip component ([ref]) a contributor.
- A much better navigation experience on the docs ([ref]).

### Breaking change

- [Tooltip] Portal the component to the body ([ref]) a contributor

We take advantage of the latest features of React 16.x.
React is allowing us to return an array of elements in the render method.
We have removed the useless root `div` element.
Nothing has changed for people using React 15.x.

#### Component Fixes / Enhancements

- [FormControlLabel] Enable disabled label CSS modifications ([ref]) a contributor
- [Select] Throw when the non native select is not controlled ([ref]) a contributor
- [Drawer] Back to 100% test coverage ([ref]) a contributor
- [core] Work on React 16.3.0 support ([ref]) a contributor

#### Docs

- [docs] typo: reponse => response ([ref]) a contributor
- [docs] Remove dead code ([ref]) a contributor
- [docs] Much better navigation experience ([ref]) a contributor
- [examples] Demonstrate how to use the icons CDN ([ref]) a contributor

#### Core

- [core] Remove the addEventListener module ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor
- [core] Rename .spec.js to .test.js ([ref]) a contributor

## 1.0.0-beta.39
###### *Mar 28, 2018*

Big thanks to the 25 contributors who made this release possible.

Here are some highlights ✨:

- Add a [swipeable drawer](https://material-ui.com/demos/drawers/#swipeable-temporary-drawer) component ([ref]) a contributor.
- Add a [StackBlitz](https://stackblitz.com/) edit link ([ref]).
- Add a new npm package: [a contributorui/docs](https://www.npmjs.com/package/@material-ui/docs) ([ref]).
- And many more bug fixes and documentation improvements.

### Breaking change

- [Grid] Change the default spacing value: 0 ([ref]) a contributor

The negative margin implementation solution currently used comes with [serious limitations](https://material-ui.com/components/grid/#negative-margin).
Material-UI is the only library with a non-zero default spacing between the items.
Having zero spacing by default will ease the usage of the component.

```diff
-<Grid />
+<Grid spacing={16} />
```

- [Tooltip] Rename disableTriggerX ([ref]) a contributor

For consistency with the [removeEventListener Web API](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener) and the Snackbar `disableWindowBlurListener` property.

```diff
<Tooltip
- disableTriggerFocus
- disableTriggerHover
- disableTriggerTouch
+ disableFocusListener
+ disableHoverListener
+ disableTouchListener
/>
```

- [InputLabel] Rename FormControlClasses property ([ref]) a contributor

I have made a mistake in [[ref]]([ref]). The property isn't applied on a `FormControl` but on a `FormLabel` component.

```diff
-<InputLabel FormControlClasses={classes} />
+<InputLabel FormLabelClasses={classes} />
```

#### Component Fixes / Enhancements

- [Switch] Add missing TypeScript class keys ([ref]) a contributor
- [ClickAwayListener] Add mouseEvent and touchEvent property ([ref]) a contributor
- [Switch] Add default color ([ref]) a contributor
- [StepButton] Support vertical stepper ([ref]) a contributor
- [TextField] Update defaultValue prop types ([ref]) a contributor
- [Input] Rename isDirty to isEmpty ([ref]) a contributor
- [Select] Perfom the layout computation as soon as possible ([ref]) a contributor
- [Stepper] Add error prop to StepIcon and StepLabel ([ref]) a contributor
- [Grid] Add zeroMinWidth to TypeScript definition ([ref]) a contributor
- [Select] Fix data-value value ([ref]) a contributor-
- [Tooltip] Update error message ([ref]) a contributor
- [TextField] Apply onFocus and onBlur on the input ([ref]) a contributor
- [TextField] Remove dead code ([ref]) a contributor
- [Checkbox] Add checkedPrimary and checkedSecondary to TypeScript definition ([ref]) a contributor
- [️MuiThemeProvider] TypeScript disableStylesGeneration ([ref]) a contributor
- [Input] Relax inputProps and inputComponent Types ([ref]) a contributor
- [Tabs] Warn on invalid combination ([ref]) a contributor
- [Select] Better document event.target.value ([ref]) a contributor
- [Drawer] Add Swipeable feature ([ref]) a contributor
- [Select] Add support for autoFocus ([ref]) a contributor
- [Icon] Fix typing by taking out fontSize property ([ref]) a contributor

#### Docs

- [docs] Add new npm package: a contributorui/docs ([ref]) a contributor
- [docs] Use buttonRef instead of ref in anchor playground example ([ref]) a contributor
- [docs] Fix "Edit this page" button ([ref]) a contributor
- [docs] Add search shortcut ([ref]) a contributor
- [docs] Make navigation look more like the material guidelines ([ref]) a contributor
- [docs] Clarify discrepancies from default theme ([ref]) a contributor
- [examples] Update next.js PWA color ([ref]) a contributor
- [docs] Add StackBlitz demo link ([ref]) a contributor
- [docs] Fix typo TextField demo ([ref]) a contributor
- [docs] Better CssBaseline documentation ([ref]) a contributor
- [docs] Remove flow warning ([ref]) a contributor
- [docs] Minor typographical fix ([ref]) a contributor
- [docs] Selection control, customization example ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [examples] Update Flow Example ([ref]) a contributor
- [docs] Material Dashboard Pro React ([ref]) a contributor

#### Core

- [core] Upgrade the dev dependencies ([ref]) a contributor
- [typings] Fix `mixins.gutter` signature (argument is optional) ([ref]) a contributor

## 1.0.0-beta.38
###### *Mar 17, 2018*

Big thanks to the 19 contributors who made this release possible.

This release comes with important theme upgrades. Here are some highlights ✨:

- Introduction of a Premium Themes section ([ref]).
- A `props` theme key to globally inject properties on components ([ref]).
- A theme option to change the font-size ([ref]).
- And many more bug fixes and documentation improvements.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Select] Fix chip alignment ([ref]) a contributor
- [Tabs] Add 'scrollButtons' and 'indicator' to TabsClassKey TypeScript defintion ([ref]) a contributor
- [TablePagination] Add SelectProps property ([ref]) a contributor
- [ListItemSecondaryAction] Vertically center ([ref]) a contributor
- [Select] Add visual tests to prevent future regression ([ref]) a contributor
- [Popover] Update anchorEl type ([ref]) a contributor
- [styles] Better color manipulator warning ([ref]) a contributor
- [Autocomplete] Show how to use the label ([ref]) a contributor
- [ButtonBase] Update class keys ([ref]) a contributor
- [FromHelperText] Add missing component prop definition ([ref]) a contributor
- [theme] Reduce the negative margin ([ref]) a contributor
- [theme] Add a props theme key ([ref]) a contributor
- [DialogActions] Add missing TypeScript property ([ref]) a contributor
- [GridList] Should allow optional children ([ref]) a contributor
- [DialogContentText] Extend the Typography component ([ref]) a contributor
- [theme] Allow changing the font-size ([ref]) a contributor
- [Stepper] Soft ripple background ([ref]) a contributor

#### Docs

- [docs] Add project to showcase ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Updating the TS example to use CssBaseline ([ref]) a contributor
- [docs] Better support of multiline for downshift ([ref]) a contributor
- [docs] Simplify LongMenu demo ([ref]) a contributor
- [docs] Improve the onboarding ([ref]) a contributor
- [docs] Fix usage of CssBaseline/Reboot in the CDN example ([ref]) a contributor
- [docs] Fix reference to CssBaseline component ([ref]) a contributor
- [themes] Introduce a themes website ⚡️  ([ref]) a contributor
- [docs] Fix reference to FAQ ([ref]) a contributor
- [docs] Fix reference to Popover demo ([ref]) a contributor
- [docs] Fix reference to Modal demo ([ref]) a contributor
- [docs] Add Rung to showcase ([ref]) a contributor
- [docs] Add Bit as a sponsor ❤️ ([ref]) a contributor
- [docs] Third iteration on the homepage ([ref]) a contributor
- [docs] Add Team SC into showcase ([ref]) a contributor
- [docs] Handle optional params ([ref]) a contributor
- [docs] Customized tables ([ref]) a contributor

#### Core

- [typescript] Remove xxxClassName props from type declarations ([ref]) a contributor
- [typescript] Add inline style prop to transition ([ref]) a contributor

## 1.0.0-beta.37
###### *Mar 11, 2018*

Big thanks to the 13 contributors who made this release possible.

Here are some highlights ✨:

- An important fix of the focus/blur logic of the Select ([ref]) a contributor.
- A multiple selection downshift example ([ref]) a contributor.
- A new parcel example ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

- [classes] Move the XXXClassName to the classes property ([ref]) a contributor

These properties were introduced before `classes`.
Exposing a single pattern makes things more predictable and easier to work with.

```diff
-<Tabs buttonClassName="foo" indicatorClassName="bar" />
+<Tabs classes={{ scrollButtons: 'foo', indicator: 'bar' }} />
```

```diff
-<TextField labelClassName="foo" helperTextClassName="bar" />
+<TextField InputLabelProps={{ className: 'foo' }} FormHelperTextProps={{ className: 'bar' }} />
```

- [CssBaseline] Rename from Reboot ([ref]}

The new wording should clarify the purpose of the component.
For instance, it's not about adding JavaScript polyfills.

```diff
-<Reboot />
+<CssBaseline />
```

#### Component Fixes / Enhancements

- [Select] Fix wrong onBlur onFocus logic ([ref]) a contributor
- [ExpansionPanel] Fix controlled behavior ([ref]) a contributor
- [Autocomplete] Add multiple downshift example ([ref]) a contributor
- [Autocomplete] selectedItem can be null ([ref]) a contributor
- [core] Improve IE11 support ([ref]) a contributor
- [TextField] Better inputComponent demo ([ref]) a contributor
- [typescript] Add a test case for ListItemIcon ([ref]) a contributor
- [ListItemText] Make the children an alias of the primary property ([ref]) a contributor
- [Button] Fix Button variant prop description ([ref]) a contributor
- [Table] Fix table pagination example empty row height ([ref]) a contributor
- [Icon] Fix a bug in Chrome 64.0 ([ref]) a contributor
- [List] use theme for margin in ListItemText ([ref]) a contributor
- [StepIcon] enable CSS modifications of active step ([ref]) a contributor
- [Tooltip] Add enterTouchDelay and leaveTouchDelay props ([ref]) a contributor

#### Docs

- [docs] Simplify the CDN example (6e4cc723689961582ede16db421cbdf24ac7c4b9) a contributor
- [docs] Add showcase to readme - componofy ([ref]) a contributor
- [docs] Add Cryptoverview to the showcase ([ref]) a contributor
- [docs] Add menu Collapse example ([ref]) a contributor
- [docs] Add PersonalBlog Gatsby starter to Showcase ([ref]) a contributor
- [docs] Add parcel example ([ref]) a contributor
- [docs] Fix typo in contributing readme ([ref]) a contributor
- [docs] Fix next.js example to enable styled-jsx with material-ui ([ref]) a contributor
- [docs] Add the latest backers ([ref]) a contributor
- [docs] Add Planalyze to Showcase ([ref]) a contributor
- [docs] Improve the htmlFontSize documentation ([ref]) a contributor

#### Core

- [core] Fix type definitions ([ref]) a contributor
- [core] Better overrides merge support ([ref]) a contributor

## 1.0.0-beta.36
###### *Mar 5, 2018*

Big thanks to the 14 contributors who made this release possible.

Here are some highlights ✨:

- We have started the effort toward supporting the async API of react@16.3.0 ([ref], [ref]) a contributor.
- Document how to use Material-UI with a CDN ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

- [SvgIcon] Allow changing the width with the font-size ([ref]) a contributor

Remove the `fontSize` property. The `SvgIcon` behavior is closer to the `Icon` behavior.
```diff
-<Icon fontSize />
-<SvgIcon fontSize />
+<Icon />
+<SvgIcon />
```
Now, you can use the `font-size` style property to changr the size of the icon.

- [classes] Normalize the classes names ([ref]) a contributor

This is an effort in order to harmonize the classes API.
The best way to recover from this breaking change is to check the warnings in the console and to check the added documentation around the design rules around this API.

#### Component Fixes / Enhancements

- [Table] Default display style for all table components ([ref]) a contributor
- [Collapse] Fix description ([ref]) a contributor
- [ButtonBase] Add a TouchRippleProps property ([ref]) a contributor
- [Select] Ensure label is shrinked when using startAdornment ([ref]) a contributor
- [Card][List] Implement responsive gutters ([ref]) a contributor
- [icon] Add "side-effects": false to material-ui-icons ([ref]) a contributor
- [IconButton] Fix theme.spacing.unit size dependency ([ref]) a contributor
- [ListItem] Avoid li > li issue ([ref]) a contributor
- [ListItem] Fix ContainerProps.className propagation ([ref]) a contributor
- [Textarea] Prepare React 16.3.0 ([ref]) a contributor
- [icon] Add build:es for material-ui-icons ([ref]) a contributor
- [ButtonBase] Fix the ripple on Edge ([ref]) a contributor
- [Autocomplete] Update the demos so people can stack the components ([ref]) a contributor
- [Button] Add override support for sizeLarge and sizeSmall ([ref]) a contributor
- [Modal] Use prototype functions in ModalManager ([ref]) a contributor

#### Docs

- [docs] Fix Roadmap docs formatting ([ref]) a contributor
- [docs] EnhancedTable Demo ([ref]) a contributor
- [docs] Add new Showcase project ([ref]) a contributor
- [Select] Document when the value is required ([ref]) a contributor
- [Select] Document the renderValue signature ([ref]) a contributor
- [docs] Add a CDN example ([ref]) a contributor
- [docs] Fix SSR rendering in Gatsby example ([ref]) a contributor

#### Core

- [core] Prepare the async API ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor
- [core] Upgrade the dev dependencies ([ref]) a contributor

## 1.0.0-beta.35
###### *Feb 24, 2018*

Big thanks to the 20 contributors who made this release possible.

Here are some highlights ✨:

- A new lab npm package ([ref]) a contributor.
- A breaking changes ROADMAP before v1 ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [Stepper] Add style override types ([ref]) a contributor
- [Input] Reset the line-height ([ref]) a contributor
- [Select] Revert [ref] ([ref]) a contributor
- [lab] Create lab package, add SpeedDial ([ref]) a contributor
- [Button] Update Button mini description ([ref]) a contributor
- [SpeedDial] Fix onClick target element ([ref]) a contributor
- [IconButton] Fix class key types ([ref]) a contributor
- [Chip] Ignore events generated by descendants ([ref]) a contributor
- [CardHeader] Add missing "action" classes key definition ([ref]) a contributor
- [Dialog] Consistent description ([ref]) a contributor
- [Select] Fix the vertical-align ([ref]) a contributor
- [Snackbar] Disable pausing of auto hide when window loses focus ([ref]) a contributor
- [Select] Add `SelectDisplayProps` prop ([ref]) a contributor
- [SelectInput] Add tabIndex prop ([ref]) a contributor
- [Select] Make 'type' prop able to be overwritten ([ref]) a contributor
- [Select] Set type undefined rather than null ([ref]) a contributor
- [ButtonBase] Fix accessibility ([ref]) a contributor
- [SwitchBase] Fix defaultChecked issue ([ref]) a contributor
- [SwitchBase] Prevent defaultChecked regression ([ref]) a contributor

#### Docs

- [Transitions] Document transition style prop handling ([ref]) a contributor
- [Drawer] Add clipped navigation drawer demo ([ref]) a contributor
- [docs] Fix demo links for new util components ([ref]) a contributor
- [docs] Add react-final-form to Related Projects ([ref]) a contributor
- [docs] rename theme-default to default-theme ([ref]) a contributor
- [docs] Fix modal page link ([ref]) a contributor
- [docs] Plan the breaking changes before v1 ([ref]) a contributor
- [docs] Fix IE 11 and W3C warnings ([ref]) a contributor
- [docs] Sort the pages by path and ignore dashes ([ref]) a contributor
- [docs] Autocomplete migration ([ref]) a contributor
- [docs] Add AudioNodes to the showcase ([ref]) a contributor
- [docs] Breaking changes feedback notification ([ref]) a contributor
- [docs] Improve readability ([ref]) a contributor
- [docs] Add material-ui-autosuggest to related projects ([ref]) a contributor
- [docs] Update transitions.md ([ref]) a contributor
- [docs] Fix minor typo in breaking-changes notification ([ref]) a contributor
- [docs] Description of how component will render ([ref]) a contributor
- [docs] Add CSSGrid comparison example ([ref]) a contributor

#### Core

- [core] Upgrade some dependency to start looking into React 16.3 ([ref]) a contributor
- [core] Remove direct references to window/document objects ([ref]) a contributor
- [core] Use tabIndex as number ([ref]) a contributor

## 1.0.0-beta.34
###### *Feb 17, 2018*

Big thanks to the 21 contributors who made this release possible.

Here are some highlights ✨:

- Checkbox, Radio, Switch update to follow the spec and be consistent with the Input ([ref], [ref]) a contributor, a contributor.
- The documentation works offline ([ref]) a contributor.
- Better styled-components documentation ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

- [Checkbox, Radio, Switch] Fix id in internal input ([ref]) a contributor

For consistency between the `Input` and the `Checkbox`, `Switch`, `Radio` the following small breaking changes have been done:

The usage of the `inputProps` property is no longer needed to apply an id to the input. The `id` is applied to the input instead of the root.
```diff
-<Checkbox inputProps={{ id: 'id' }} />
+<Checkbox id="id" />
```
The `inputType` property was renamed `type`.
```diff
-<Checkbox inputType="text" />
+<Checkbox type="text" />
```

- [Checkbox, Radio, Switch] Change default color, add color prop ([ref]) a contributor

The Material Design specification says that selection controls elements should [use the application's secondary color](https://material.io/guidelines/components/selection-controls.html).
```diff
-<Checkbox />
-<Switch />
-<Radio />
+<Checkbox color="primary" />
+<Switch color="primary" />
+<Radio color="primary" />
```

#### Component Fixes / Enhancements

- [Input] Fix infinite loop ([ref]) a contributor
- [CircularProgress] Add static variant ([ref]) a contributor
- [Transition] Add the missing teardown logic ([ref]) a contributor
- [Avatar] Use theme.spacing.unit ([ref]) a contributor
- [InputLabel] Add inheritance docs ([ref]) a contributor
- [Input][ExpansionPane] Remove the use of legacy easing-curve ([ref]) a contributor
- [TableCell] Add "scope" attribute for th ([ref]) a contributor
- [styles] Fix typo ([ref]) a contributor
- [Button] Add fullWidth to ButtonClassKey ([ref]) a contributor
- [TextField] Fix wrong SSR height of the textarea ([ref]) a contributor
- [ClickAwayListener] Fix interaction with SVGElement ([ref]) a contributor
- [Icon] Add fontSize to typings ([ref]) a contributor
- [Slide] Work with SVG too ([ref]) a contributor

#### Docs

- [docs] Update links on showcase.md ([ref]) a contributor
- [docs] Remove dead code in Drawers ([ref]) a contributor
- [docs] Add utils section, document transitions ([ref]) a contributor
- [docs] Fix small issues ([ref]) a contributor
- [docs] Add transform-origin and timeout to Grow demo [ref] a contributor
- [docs] Add modole.io to showcase ([ref]) a contributor
- [docs] Better API generator ([ref]) a contributor
- [docs] Use non-breaking space ([ref]) a contributor
- [example] TypeScript instructions (a81e5f9e54fdcc4648ffe6bdc08eaa596fb0a9bc) a contributor
- [docs] Fix the migration guide doc page ([ref]) a contributor
- [docs] Update example in README.md ([ref]) a contributor
- [docs] Fix typo in button component demo ([ref]) a contributor
- [docs] styled components non-root components ([ref]) a contributor
- [Selection Control] Symmetry between the demos ([ref]) a contributor
- [docs] Remove StepConnector from Steppers demo ([ref]) a contributor
- [docs] Add precaching Service Worker to exported docs builds ([ref]) a contributor
- [docs] Add missing rel=noopener ([ref]) a contributor
- [docs] Add the average response time ([ref]) a contributor
- [docs] Update TextFields.js ([ref]) a contributor
- [docs] Add toggling with react-popper ([ref]) a contributor
- [docs] Add the latest backers ♥ ([ref]) a contributor
- [docs] Expose the theme as a global object ([ref]) a contributor
- [docs] Add an example with Google Web Fonts ([ref]) a contributor

#### Core

- [core] Fix the es distribution ([ref]) a contributor
- [typescript] Add missing exports in index.d.ts ([ref]) a contributor
- [core] Upgrade react-popper ([ref]) a contributor

## 1.0.0-beta.33
###### *Feb 10, 2018*

Big thanks to the 16 contributors who made this release possible.

Here are some highlights ✨:

- A documentation section on the `component` property ([ref]) a contributor.
- A Snackbar / FAB animation integration example ([ref]) a contributor.
- The Select open state can be controlled ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

N/A

#### Component Fixes / Enhancements

- [typescript] Use Partial props in TypeScript definitions ([ref]) a contributor
- [GridList] Allow null children in GridListTile ([ref]) a contributor
- [Grid] Small performance improvement ([ref]) a contributor
- [TextField] Correct typo in TypeScript export declaration ([ref]) a contributor
- [Switch] Increase the box shadow when checked ([ref]) a contributor
- [Stepper] Mobile Stepper variant determinate ([ref]) a contributor
- [MenuItem] Better :hover and .selected logic ([ref]) a contributor
- [LinearProgress] Property definition grammar fix ([ref]) a contributor
- [MuiThemeProvider] Forward the options when nested ([ref]) a contributor
- [Select] Simpler controlled open property ([ref]) a contributor
- [typescript] Use types from react-transition-group/Transition ([ref]) a contributor
- [typescript] Export WithTheme from index ([ref]) a contributor
- [Stepper] Increase StepButton space for click ([ref]) a contributor
- [ButtonBase] Use parent Window of ButtonBase when listening for keyboard events ([ref]) a contributor
- [StepLabel] Give more flexibility to the style of span surrounding label ([ref]) a contributor
- [ButtonBase] Save one line of code ([ref]) a contributor

#### Docs

- [examples] Rename type to variant ([ref]) a contributor
- [docs] Using "component" prop to customize rendering ([ref]) a contributor
- [docs] Fix the restore focus logic of the Popover demo ([ref]) a contributor
- [docs] Fix react-select chip on mobile ([ref]) a contributor
- [docs] Add Snackbar / FAB animation integration example ([ref]) a contributor
- [docs] Add LocalMonero to showcase ([ref]) a contributor
- [docs] Fix typo `Selet` to `Select` ([ref]) a contributor
- [docs] Change negative to positive ([ref]) a contributor
- [docs] Add project to showcase ([ref]) a contributor

#### Core

- [core] Upgrade Next.js ([ref]) a contributor
- [test] Remove the mockPortal workaround ([ref]) a contributor

## 1.0.0-beta.32
###### *Feb 4, 2018*

Big thanks to the 12 contributors who made this release possible.

Here are some highlights ✨:

- Rename the `type` property to `variant` ([ref], [ref], [ref], [ref]) a contributor.
- Simplify the implementation of the transitions ([ref], [ref]) a contributor.
- Add support for `position="sticky"` with the AppBar ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

- [API] Complete type to variant migration ([ref]) a contributor

These breaking changes aim at providing a systematic solution to the boolean vs enum naming problem.

We have documented our approach to solving the problem in [ref]. Basically, we enforce the following rule:
- We use a *boolean* when the degrees of freedom required is **2**.
- We use an *enum* when the degrees of freedom required is **> 2**.

This is what motivated the button breaking change. Unfortunately `type` has its own meaning in the HTML specification. You can use it on the following elements: `<button>, <input>, <command>, <embed>, <object>, <script>, <source>, <style>, <menu>`.
We are using a more generic name to **avoid the confusion**: `variant`.

Umbrella pull request for: [ref], [ref], [ref].

```diff
<Button
- raised
+ variant="raised"

<Button
- fab
+ variant="fab"

<Typography
- type="title"
+ variant="title"

<MobileStepper
- type="dots"
+ variant="dots"

<Drawer
- type="persistent"
+ variant="persistent"

<LinearProgress
- mode="determinate"
+ variant="determinate"

<CircularProgress
- mode="determinate"
+ variant="determinate"
```

- [transition] Standardize the components ([ref])

```diff
           <Zoom
             in={in}
-            enterDelay={transitionDuration.exit}
+            style={{
+              transitionDelay: in ? transitionDuration.exit : 0,
+            }}
```

#### Component Fixes / Enhancements

- [AppBar] Remove one dead CSS property ([ref]) a contributor
- [AppBar] Add support for `position="sticky"` ([ref]) a contributor
- [CircularProgress] Improve animation & update example ([ref]) a contributor
- [API] Rename type prop to variant ([ref]) a contributor
- [Button] Move bool props to variant ([ref]) a contributor
- [Progress] Rename mode prop to variant ([ref]) a contributor
- [Drawer] Add PaperProps property ([ref]) a contributor
- [TextField] Small refinement ([ref]) a contributor
- [Stepper] Add StepIcon to Stepper exports ([ref]) a contributor
- [ButtonBase] Fix keyDown handled ([ref]) a contributor
- [Fade] Simplify implementation ([ref]) a contributor
- [typescript] Add missing ExpansionPanel style overrides ([ref]) a contributor
- [Dialog] PaperProps TypeScript definition ([ref]) a contributor
- [InputAdornment] Remove hack ([ref]) a contributor
- [Hidden] css implementation handle custom className ([ref]) a contributor

#### Docs

- [docs] Minor CSP edit ([ref]) a contributor
- [docs] Avoid anchor id conflict in Progress ([ref]) a contributor
- [docs] Remove last flow annotations ([ref]) a contributor
- [docs] Alternative APIs theme ([ref]) a contributor
- [docs] Add How do I use react-router? in FAQ ([ref]) a contributor
- [examples] Update README for CRA with JSS ([ref]) a contributor
- [docs] Add more examples for the Badge ([ref]) a contributor
- [docs] Rename IntegrationAutosuggest to IntegrationDownshift ([ref]) a contributor
- [docs] Better color prop description ([ref]) a contributor
- [docs] Fix duplicated id issue ([ref]) a contributor
- [docs] Document approach for progress indicator delay ([ref]) a contributor
- [docs] Simplify delayed progress indicator example ([ref]) a contributor
- [docs] Improve the performance of the homepage ([ref]) a contributor
- [docs] Allow Demo to specify only required deps ([ref]) a contributor
- [docs] Add mui-downshift ([ref]) a contributor
- [docs] Demo codesandbox deps ([ref]) a contributor

#### Core

- [core] Add the license in the release ([ref]) a contributor
- [test] Fix AppBar test assert messages ([ref]) a contributor

## 1.0.0-beta.31
###### *Jan 21, 2018*

Big thanks to the 14 contributors who made this release possible.

Here are some highlights ✨:

- Further simplification & standardization with the palette ([ref]) a contributor.
- A Content Security Policy Guide ([ref]) a contributor.
- Document the withStyles alternative APIs ([ref]) a contributor.
- A react-select integration example ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

Fun facts:
- Our first alpha release was 1 year ago: *Jan 28, 2017* 🎂!
- We have done 53 pre-releases of the v1.x, one every week for a year 🛥.

### Breaking change

- [Icon] Remove icon ligature "magic" support ([ref]) a contributor

We have removed the "magic" `<Icon>` wrapping logic. It should be done explicitly now.
It's making our components less biased around the svg icon vs font icon choice.

```diff
+import Icon from 'material-ui/Icon';

-      <IconButton>comment</IconButton>
+      <IconButton>
+        <Icon>comment</Icon>
+      </IconButton>
```

- [theme] Further simplification & standardization ([ref]) a contributor

  - Most component specific `theme.palette.background` colors have been removed. The affected components use `theme.palette.grey` instead. Shift the values of `theme.palette.grey` if you wish to lighten or darken these as a whole; this will maintain the contrast relationship between them. (Paper remains in the theme, as it is used across multiple components.)
  - `theme.palette.common.fullBlack` and `fullWhite` have been removed. Components that used these values now use `theme.palette.common.black` and `white` instead.
  - `theme.palette.common.transparent`  has been removed. Components that used this value now use `'transparent'` directly.
  - Chip has been corrected to use `theme.palette.grey`. If you customize the values of `grey`, the appearance of Chip in your app may change.

- [core] Remove the rootRef properties as unneeded ([ref])

```diff
-import ReactDOM from 'react-dom';

<IconButton
- rootRef={node => {
-   this.button = ReactDOM.findDOMNode(node);
+ buttonRef={node => {
+   this.button = node;
  }}
>
```

- [Button] Add size property ([ref]) a contributor

```diff
-<Button dense>
+<Button size="small">
```

- [palette] Remove the palette.types from the theme ([ref]) a contributor

In order to keep the palette simple to understand. I have removed the `types` from the palette object.
The motivation is the following. The theme & palette should only store
the information needed to display one UI context.
Having the `types` object in the palette encourage people to rely on it.
No, we want people to do it the other way around.

For instance, instead of doing:
```jsx
const theme = createMuiTheme({
  palette: {
    type: 'dark',
    types: {
      dark: {
        background: {
          default: '#000',
        },
      },
      light: {
        background: {
          default: '#fff',
        },
      },
    },
  },
});
```

We would rather see people doing:
```jsx
const types = {
  dark: {
    background: {
      default: '#000',
    },
  },
  light: {
    background: {
      default: '#fff',
    },
  },
};

const theme = createMuiTheme({
  palette: {
    type: 'dark',
    ...types.dark,
  },
});
```

#### Component Fixes / Enhancements

- [Input] Make sure our previous or updated context is available ([ref]) a contributor
- [Dialog] Add PaperProps property ([ref]) a contributor
- [FormControl] Fix w3c issue ([ref]) a contributor
- [typescript] Add divider to palette type defs ([ref]) a contributor
- [Badge] Add error as a palette option ([ref]) a contributor
- [Tab] Add textColor inherit default props to Tab ([ref]) a contributor
- [Menu] Fix dark selected color ([ref]) a contributor
- [SnackbarContent] Change backgroundColor approach ([ref]) a contributor
- [Backdrop] Allow setting of onTouchMove ([ref]) a contributor
- [Popover] Should default to use anchorEl's parent body ([ref]) a contributor
- [Popover] Respect anchorEl's parent window when calculating position ([ref]) a contributor
- [TableCell] Add sortDirection TypeScript definition ([ref]) a contributor
- [palette] Fix error color defaults ([ref]) a contributor
- [ButtonBase] Avoid race condition with react-router ([ref]) a contributor
- [Modal] Remove dead logic ([ref]) a contributor
- [List] Fix w3c issues ([ref]) a contributor
- [jss] Fix the last w3c issue I'm aware of ([ref]) a contributor
- [LinearProgress] Add ARIA role & fix bugs ([ref]) a contributor
- [ButtonBase] Add buttonRef property ([ref]) a contributor

#### Docs

- [docs] Edit css injection order docs for create-react-app users ([ref]) a contributor
- [docs] withStyles alternative APIs ([ref]) a contributor
- [docs] Switch the Lightbulb UI ([ref]) a contributor
- [docs] Use Simple over Basic ([ref]) a contributor
- [docs] boolean vs enum API ([ref]) a contributor
- [docs] Improve the typeface-roboto npm instructions ([ref]) a contributor
- [docs] Add zero click example of Wrapping components ([ref]) a contributor
- [docs] Reach the AA contrast ratio level ([ref]) a contributor
- [docs] Misc fixes ([ref]) a contributor
- [examples] Add missing typescript dependency ([ref]) a contributor
- [docs] Add Content Security Policy Guide ([ref]) a contributor
- [docs] Add react-select example ([ref]) a contributor

#### Core

- [core] Two small fixes looking at [ref] ([ref]) a contributor
- [core] Use the official react-docgen package ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

## 1.0.0-beta.30
###### *Jan 21, 2018*

Big thanks to the 12 contributors who made this release possible.

Here are some highlights ✨:

- A revamp of the palette usage. We want it to be as simple as possible ([ref], [ref], [ref]).
We are pretty happy with the outcome. +80% of the story has been completed.
- A better [w3c compliance](https://validator.w3.org), we will keep working on it in for the next release a contributor.
- An improved breakpoints documentation section ([ref]).
- A new notification system for the documentation ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

- [palette] Keep simplifying the solution ([ref]) a contributor
  - Remove the contrast color from our API. This color variation hasn't proven itseft to be useful enough.
  ```diff
  -<Button color="contrast" />
  +<Button />
  ```
  Instead, you can use the `color="inherit"` property or use the `theme.palette.XXX.contrastText` value.
  - Rename `accent` to `secondary`. We have removed the accent indirection to be closer to the object people are providing to customize the palette.
  ```diff
  -<Button color="accent" />
  +<Button color="secondary" />
  ```
  ```diff
  <Tabs
  - indicatorColor="accent"
  - textColor="accent"
  + indicatorColor="secondary"
  + textColor="secondary"
  >
  ```
  - Rename old `secondary` to `textSecondary`. `secondary` and `textSecondary` are two valid color value.
  ```diff
  -<Typography color="secondary" />
  +<Typography color="textSecondary" />
  ```
- [palette] Standardize the secondary color ([ref]) a contributor

The secondary color now behaves the same way than the other colors (primary, error). We always use the `main` tone by default instead of the `light` tone.
It's unclear if this change is making the implementation follow the specification more closely. The direct win is **simplicity and predictability**.

- [palette] Normalize the usage of the palette ([ref]) a contributor
  - Remove `theme.palette.input` object.
  - Remove `theme.palette.text.icon` color.
  - Remove `theme.palette.background.contentFrame`, it was only used in the documentation.
  - Move `theme.palette.text.divider` to `theme.palette.divider`, it's not a text color.
  - Remove `theme.palette.text.lightDivider`, there is no reference to is in the specification, better keep things simple.

#### Component Fixes / Enhancements

- [Button] Fix secondary contrastText color ([ref]) a contributor
- [FormTextHelper] Add component prop ([ref]) a contributor
- [core] Fix some w3c validation errors ([ref]) a contributor
- [TableCell] Fix TypeScript definition ([ref]) a contributor
- [Divider] Add component property ([ref]) a contributor
- [FormControl] Fix alternating focus change bug ([ref]) a contributor
- [CircularProgress] Fix animation on Edge 16 and below ([ref]) a contributor
- [ListItemText] Update Typings for primary and secondary text class keys ([ref]) a contributor
- [palette] ShadeBackground interface updated ([ref]) a contributor
- [TableCell] Fix TypeScript definition ([ref]) a contributor
- [Select] Fix a small vertical alignement issue ([ref]) a contributor
- [IconButton] Better follow the spec ([ref]) a contributor
- [Select] Add inputProps property ([ref]) a contributor
- [typescript] Palette typing fixes and error augmentation ([ref]) a contributor
- [Grid] minWidth for type item ([ref]) a contributor

#### Docs

- [docs] Add a section about how to test changes locally ([ref]) a contributor
- [docs] Style Library Interoperability v2 ([ref]) a contributor
- [docs] Fix markdown list ([ref]) a contributor
- [docs] Remove one DOM element in the Card actions ([ref]) a contributor
- [docs] Improve the documentation on the breakpoints ([ref]) a contributor
- [docs] Apply Matt's requested changes ([ref]) a contributor
- [docs] Using TypeScript & withStyles for class component w/union props ([ref]) a contributor
- [docs] Add notifications ([ref]) a contributor

#### Core

N/A

## 1.0.0-beta.29
###### *Jan 16, 2018*

Big thanks to the 9 contributors who made this release possible.

We are making a release earlier than expected. The release schedule norm has been so far: one every weekend. `1.0.0-beta.28` has introduced important pain points we want to address quickly:
- The 1.0.0-beta.28 palette change was made non-breaking ([ref]) a contributor
- The JSS issues have been fixed
- The TypeScript definitions have been updated

### Breaking change

N/A

#### Component Fixes / Enhancements

- [TextField] Add fullWidth propagation to Input ([ref]) a contributor
- [Chip] Add component property ([ref]) a contributor
- [palette] Update the TypeScript definitions ([ref]) a contributor

#### Docs

- [examples] Update for revised theme approach ([ref]) a contributor
- [examples] Update Gatsby example to work ([ref]) a contributor
- [docs] Additional corrections to palette code sample ([ref]) a contributor
- [docs] Update showcase.md ([ref]) a contributor

#### Core

- [core] Fix w3c validation errors ([ref]) a contributor
- [core] Make palette change non-breaking ([ref]) a contributor
- [core] Fix some w3c issues ([ref]) a contributor
- [core] Upgrade jss to 9.5.0 ([ref]) a contributor
- [core] Fix some w3c validation errors ([ref]) a contributor
- [typescript] Remove JSS stub module declaration ([ref]) a contributor
- [typescript] Move @types/react-transition-group from devDependencies to dependencies ([ref]) a contributor
- [typescript] Remove generic object and function types ([ref]) a contributor
- [core] Go back to jss-vendor-prefixer@7 ([ref]) a contributor

## 1.0.0-beta.28
###### *Jan 14, 2018*

Big thanks to the 22 contributors who made this release possible.

Here are some highlights ✨:

- A new theme palette system ([ref]) a contributor. It's an important simplification.
- More flexibile and customization friendly table components ([ref]) a contributor.
- A new gold sponsor: [Creative Tim](https://www.creative-tim.com/), thank you!
- And many more bug fixes and documentation improvements.

### Breaking change

- [core] Revise the theme.palette.primary & secondary approach ([ref]) a contributor

It's an important simplification of the palette system. You can now directly use the [“official” Color Tool](https://material.io/color/).
- Instead of using a rich color object of 14 different keys, we rely on an object of 4 different keys: `light`, `main`, `dark` and `contrastText`.
- Providing the full-color object used to be required. Now, we will provide a nice default to the different values using the `main` value.

```diff
import { createMuiTheme } from 'material-ui/styles';
import blue from 'material-ui/colors/blue';
import pink from 'material-ui/colors/pink';

const theme = createMuiTheme({
  palette: {
-   primary: blue,
-   secondary: pink,
+   primary: {
+     light: blue[300],
+     main: blue[500],
+     dark: blue[700],
+   },
+   secondary: {
+     light: pink[300],
+     main: pink[500],
+     dark: pink[700],
+   }
    type: theme.paletteType,
  },
});
```

- [ListItemText] Add extra class to style secondary text ([ref]) a contributor

```diff
<ListItem
  classes={{
-   text: 'my-class',
+   textPrimary: 'my-class',
  }}
/>
```

- [CardHeader] Remove CardContent inheritance ([ref]) a contributor

Rename ListItemText classes for consitancy with the CardHeader component:
```diff
-- `textPrimary`
-- `textSecondary`
+- `primary`
+- `secondary`
```

- [TableCell] Add type property ([ref]) a contributor

`TableHead`, `TableBody` and `TableFooter` no longer offer a CSS API, which means their `root` classes are no longer available.
To style the root element in these components, a `className` prop can be passed, as all non-API props will be spread to the root element.

#### Component Fixes / Enhancements

- [Tooltip] Zero-length titles string are never displayed ([ref]) a contributor
- [Chip] Replace instrinic CSS 'fit-content' with 'inline-flex' ([ref]) a contributor
- [Slide] Fix an animation regression ([ref]) a contributor
- [Select] Remove the input warning ([ref]) a contributor
- [Tabs] Add action property ([ref]) a contributor
- [StepButton] Fix TypeScript definition ([ref]) a contributor
- [CardContent] Add component property ([ref]) a contributor
- [TablePagination] Add an Actions property ([ref]) a contributor
- [SwitchBase] Enable React input warning ([ref]) a contributor
- [SwitchBase] Remove duplicate typescript definitions inherited ([ref]) a contributor
- [Hidden] Update initialWidth propTypes ([ref]) a contributor
- [Transition] Extend children propTypes ([ref]) a contributor
- [TablePagination] Remove dead code ([ref]) a contributor
- [theme] Polish background scale ([ref]) a contributor
- [ExpansionPanel] Fix typescript definitions of onChange event ([ref]) a contributor
- [GridList] Remove named export ([ref]) a contributor
- [GridList] Export through main index.js ([ref]) a contributor
- [Portal] Document default value ([ref]) a contributor
- [Button] Add fullWidth boolean property ([ref]) a contributor
- [Select] Improve vertical alignment ([ref]) a contributor
- [GridListTile] Fix error when overriding classes ([ref]) a contributor
- [transitions] Improve the style override logic ([ref]) a contributor
- [Select] Add open, onClose and onOpen properties ([ref]) a contributor

#### Docs

- [docs] Add Expand All switch to default theme tree ([ref]) a contributor
- [docs] Remove unneeded dependencies from examples ([ref]) a contributor
- [docs] Clarify the usage of innerRef property of withStyles ([ref]) a contributor
- [docs] Improve color / theme docs ([ref]) a contributor
- [docs] Add How can I access the DOM element? in the FAQ ([ref]) a contributor
- [examples] Add a Gatsby example ([ref]) a contributor
- [docs] Alternatives to CRA ([ref]) a contributor
- [docs] Add missing code from example ([ref]) a contributor
- [docs] Add Global CSS override section ([ref]) a contributor
- [docs] Add example for Select with Checkbox in MenuItems ([ref]) a contributor
- [docs] Add SlidesUp to the Showcase ([ref]) a contributor
- [docs] Track the bundle size ([ref]) a contributor
- [docs] Display the default theme ([ref]) a contributor
- [docs] Add paragraph on withStyles with multiple classes ([ref]) a contributor
- [docs] Add new backers ([ref]) a contributor

#### Core

- [core] Remove contastDefaultColor ([ref]) a contributor
- [core] Revise theme contrastText approach, remove contrastDefaultColor ([ref]) a contributor
- [color] Add a warning when an invalid value is provided ([ref]) a contributor
- [typescript] Add TouchRipple typings ([ref]) a contributor
- [test] Enforce 100% test coverage in Codecov ([ref]) a contributor
- [typescript] Move @types/jss from devDependencies to dependencies ([ref]) a contributor
- [core] Upgrade the dependencies 😢 ([ref])

## 1.0.0-beta.27
###### *Jan 6, 2018*

Big thanks to the 19 contributors who made this release possible.

Here are some highlights ✨:

- A strong focus on the documentation.
- Add a new Zoom component ([ref]) a contributor.
- Better vertical alignment of our components ([ref]) a contributor.
- And many more bug fixes and documentation improvements.

### Breaking change

- [core] Remove some rootRef properties ([ref]) a contributor

Remove the rootRef property from the Grow and List component.
Instead, you can use the `ref` property in combination with `findDOMNode()` or a [RootRef](https://gist.github.com/oliviertassinari/fa1cd34a3fff67553631606109bed124) helper.

- [Popover] New `transition` property ([ref]) a contributor

Remove the `transitionClasses` property of the Popover component. Instead, you can provide a transition component.

- [BottomNavigation] Rename BottomNavigationButton to BottomNavigationAction ([ref]) a contributor

```diff
-import BottomNavigation, { BottomNavigationButton } from 'material-ui/BottomNavigation';
+import BottomNavigation, { BottomNavigationAction } from 'material-ui/BottomNavigation';
```

- [core] Update jss plugins dependencies ([ref]) a contributor

You might be relying on the transitive dependency of Material-UI: `jss-preset-default`.
If you do, you need to declare the dependency in your package.json. Material-UI will no longer install it for you.
Alternatively, you can use our preset to save bundle size.
```diff
-import preset from 'jss-preset-default';
+import { jssPreset } from 'material-ui/styles';
```

#### Component Fixes / Enhancements

- [Menu] Better select, hover, focus logic ([ref]) a contributor
- [CircularProgress] Accept as string size property ([ref]) a contributor
- [Zoom] New transition component ([ref]) a contributor
- [Modal] Add TransitionHandlers to Modal props TypeScript definitions ([ref]) a contributor
- [style] Add vertical-align: middle ([ref]) a contributor
- [Dialog] Allow fullWidth option of false ([ref]) a contributor
- [SvgIcon] Add a nativeColor property ([ref]) a contributor
- [typescript] Make Modal-/SlideProps on Drawer Partial ([ref]) a contributor
- [typescript] Use React.ReactType instead of string | ComponentType ([ref]) a contributor
- [typescript] Style/replace object and function in typedef ([ref]) a contributor
- [typescript] Update zIndex props to latest changes ([ref]) a contributor
- [FormControlLabel] Allow highlighted options to be selectable ([ref]) a contributor

#### Docs

- [flow] Update the documentation and the example ([ref]) a contributor
- [docs] Fix missing sandbox files ([ref]) a contributor
- [Portal] Fix typo ([ref]) a contributor
- [examples] Use Reboot ([ref]) a contributor
- [docs] Add a fallback ad ([ref]) a contributor
- [examples] Keep working on the Next.js example ([ref]) a contributor
- [docs] Hide sandbox button on more demos ([ref]) a contributor
- [docs] Minor Markdown Fix: Update SUPPORT.md ([ref]) a contributor
- [docs] Move 'Default Theme' to it's own section ([ref]) a contributor
- [docs] Reorder Drawer items ([ref]) a contributor
- [docs] Bite the bullet and go for v1-beta ([ref]) a contributor
- [docs] Add project in showcase.md ([ref]) a contributor
- [docs] Fix error in overriding with classes ([ref]) a contributor
- [docs] Tweak Dialog maxWidth prop description ([ref]) a contributor
- [docs] Add a reference to create-react-app-with-flow ([ref]) a contributor
- [docs] Fix link of "How to override the look and feel of the components." ([ref]) a contributor
- [docs] Fix Chip onDelete property ([ref]) a contributor
- [docs] Reduce the api docs table cell padding ([ref]) a contributor
- [docs] Misc docs fixes ([ref]) a contributor
- [docs] Fix two small regressions ([ref]) a contributor
- [docs] Tidy up Tooltips demos ([ref]) a contributor

#### Core

- [core] Fix typo in size:overhead:why script ([ref]) a contributor
- [core] Follow the React HOC convention ([ref]) a contributor
- [github] Add Support Requests bot config file ([ref]) a contributor

## 1.0.0-beta.26
###### *Dec 30, 2017*

Big thanks to the 12 contributors who made this release possible.

Here are some highlights ✨:

- a contributor has made the breakpoint down behavior more intuitive. As of now, it's inclusive ([ref]).
- We have introduced a new component to kickstart an elegant, consistent, and simple baseline to build upon: `Reboot` ([ref]).
- The `Portal` and `Modal` components have been revamped to solve the core issues raised by the community ([ref]). Those components are now documented.
- And many more bug fixes and documentation improvements.

### Breaking change

- [Portal] Second iteration on the component ([ref])

Some properties have been renamed:

```diff
<Dialog
- ignoreBackdropClick
- ignoreEscapeKeyUp
+ disableBackdropClick
+ disableEscapeKeyDown
```

```diff
<Modal
- show
- disableBackdrop
- ignoreBackdropClick
- ignoreEscapeKeyUp
- modalManager
+ open
+ hideBackdrop
+ disableBackdropClick
+ disableEscapeKeyDown
+ manager
```

The zIndex object has been updated to match the usage.

```diff
  const zIndex = {
-  mobileStepper: 900,
-  menu: 1000,
+  mobileStepper: 1000,
   appBar: 1100,
-  drawerOverlay: 1200,
-  navDrawer: 1300,
-  dialogOverlay: 1400,
-  dialog: 1500,
-  layer: 2000,
-  popover: 2100,
-  snackbar: 2900,
-  tooltip: 3000,
+  drawer: 1200,
+  modal: 1300,
+  snackbar: 1400,
+  tooltip: 1500,
  };
```

- [breakpoint] Down properties are now inclusive ([ref]) a contributor
  - `createBreakpoints.down()` is now inclusive of the specified breakpoint
  - `isWidthDown()` is now inclusive of the specified breakpoint by default
  - `<Hidden />` will include the breakpoints associated with its *Down* properties regardless of whether CSS or JS is used.

#### Component Fixes / Enhancements

- [TextField] Add inputProps back ([ref]) a contributor
- [TextField] Accessibility improvements ([ref]) a contributor
- [ListItemText] Fix noWrap primary text ellipsis ([ref]) a contributor
- [Typography] Remove children required constraint ([ref]) a contributor
- [CardHeader] Add component property ([ref]) a contributor
- [Snackbar] Clarify that autoHideDuration calls onClose ([ref]) a contributor
- [Table] Add aria-label's to pagination left/right arrows ([ref]) a contributor
- [Input] More predictible value behavior ([ref]) a contributor
- [styles] Make sure to escape whitespace ([ref]) a contributor
- [Reboot] New component ([ref]) a contributor
- [Snackbar] Allow consecutive messages to display ([ref]) a contributor
- [styles] Reduce the likeliness of conflict ([ref]) a contributor
- [typescript] Make Tabs onChange prop optional ([ref]) a contributor
- [Avatar] Handle non-square images ([ref]) a contributor

#### Docs

- [docs] Fix AppBar and Demo button labels ([ref]) a contributor
- [docs] Fix 414 HTTP issue ([ref]) a contributor
- [docs] Update backers.md ([ref]) a contributor
- [docs] Add a missing codesandbox demo ([ref]) a contributor
- [docs] Interoperability guide: Fix grammar and rework structure ([ref]) a contributor
- [docs] Remove dead code in generateMarkdown ([ref]) a contributor
- [docs] Interop guide: change Global CSS link from API to description ([ref]) a contributor
- [docs] Add mui-datatables ([ref]) a contributor
- [docs] Small tweaks ([ref]) a contributor

#### Core

- [test] Document the ImageMagick / GraphicsMagick dependancy ([ref]) a contributor
- [typescript] re-declare `isMuiElement` and `isMuiComponent` as typeguard ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

## 1.0.0-beta.25
###### *Dec 22, 2017*

Big thanks to the 16 contributors who made this release possible.

Here are some highlights ✨:

- 100% test coverage. Thanks a contributor for the last mile ([ref])!
- The first introduction of Global CSS 😱.
We have introduced a `dangerouslyUseGlobalCSS` option to the class name generator ([ref]).
We discourage people from using this option in production.
However, it can be a quick escape hatch when prototyping.
It's making the class names predictable, for instance:
```diff
-c291
+MuiButton-raised
```
- And many more bug fixes and documentation improvements.

### Breaking change

None, merry christmas 🎄.

#### Component Fixes / Enhancements

- [typescript] Add Typography pxToRem ([ref]) a contributor
- [Select] Typo fix ([ref]) a contributor
- [CardHeader] Add conditional rendering of the subheader ([ref]) a contributor
- [Tooltip] children should be an element ([ref]) a contributor
- [BottomNavigationAction] onClick and onChange handler overwritten ([ref]) a contributor
- [typescript] Add typings to reactHelpers ([ref]) a contributor
- [TablePagination] Make onChangeRowsPerPage optional ([ref]) a contributor
- [Toolbar] Make the children optional ([ref]) a contributor
- [withWidth] Add withTheme option ([ref]) a contributor
- [docs] Add more interoperability examples ([ref]) a contributor
- [TextField] Make TextField's "value" prop type match Input ([ref]) a contributor
- [Popover] Add action property ([ref]) a contributor
- [Modal] Increase test coverage ([ref]) a contributor

#### Docs

- [docs] Second iteration on the ad placement ([ref]) a contributor
- [docs] Remove unused styes object from ChipsArray demo ([ref]) a contributor
- [docs] Hide sandbox button on drawer and grid-list demos ([ref]) a contributor
- [docs] Fix typo `masterial-ui` to `material-ui` ([ref]) a contributor
- [docs] Add two new members ([ref]) a contributor
- [docs] Fix dark theme toggle of website home page content ([ref]) a contributor
- [docs] Improve migration guide ([ref]) a contributor
- [examples] Fix after the latest breaking changes ([ref]) a contributor
- [docs] Fix basic typos in copy text ([ref]) a contributor

#### Core

- [test] Report the potential svg-icon test error ([ref]) a contributor
- [.editorconfig] Add max_line_length ([ref]) a contributor
- [core] Move svg-icons to the internal folder ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor

## 1.0.0-beta.24
###### *Dec 17, 2017*

Big thanks to the 16 contributors who made this release possible.

Here are some highlights ✨:

- We have removed Flow from the core components in ([ref]).
You can learn more about the motivations in the pull request.
This changes two important things:
  - We have reduced the size of the bundle by ~8 kB gzipped.
  - The propTypes runtime checks are back. You might experience new warnings.
- We have introduced 4 breaking changes.
- You can support me on [Patreon](https://www.patreon.com/oliviertassinari) and the community on [OpenCollective](https://opencollective.com/material-ui) ([ref]).
Blog posts are coming.
- And many more bug fixes and documentation improvements.

### Breaking change

- [Hidden] Fix js/css implementation inconsistency ([ref]) a contributor

This change is making the js and css breakpoint utils behaving the same way.
The default parameter of `withWidth.isWidthDown(breakpoint, width, inclusive)` changed:
```diff
-inclusive = true
+inclusive = false
```
You might want to update the usage of the API by increasing the breakpoing used on the Hidden component:
```diff
-<Hidden implementation="js" mdDown>
+<Hidden implementation="js" lgDown>
```
Or by going back to the previous behavior:
```diff
-isWidthDown(breakpoint, width)
+isWidthDown(breakpoint, width, true)
```

- [API] Use onClose over onRequestClose ([ref]) a contributor

Most of our components are stateless by default. It wasn't the case with v0.x. Let's translate this default behavior in the property names of v1.
```diff
-onRequestClose
-onRequestOpen
-onRequestDelete
+onClose
+onOpen
+onDelete
```

- [TextField] Remove inputClassName property ([ref]) a contributor

The existing `InputProps` property can be used to set the className on the input element, making `inputClassName` redundant.  Issue [ref] exposed some conflicting behavior between the two properties and it was decided that removing `inputClassName` would result in a cleaner API.
```diff
-  /**
-   * The CSS class name of the `input` element.
-   */
-  inputClassName: PropTypes.string,
```
The configuration of the wrapped Input component and its input element should be done through `InputProps`.  To specify a className on the input element:
```jsx
<TextField InputProps={{ inputProps: { className: 'foo' } }} />
```

- [Stepper] "Optional" label in StepLabel should be localizable ([ref]) a contributor

There is no logic attached to the `optional` boolean property. So, we can reduce the abstraction cost. The property is provided closer to where it's needed, and people have full control over how it should be displayed. By chance, it matches the specification.
```diff
-<Step optional>
-  <StepLabel>
+<Step>
+  <StepLabel optional={<Typography type="caption">Optional Text</Typography>}>
     Label
   </StepLabel>
 </Step>
```

#### Component Fixes / Enhancements

- [Popover] Fix warning formatting (27bab8022545c0cda8cbc80bf9b6df1566b14226) a contributor
- [Hidden] Add `only` array support in the CSS implementation ([ref]) a contributor
- [TextField] Fix disabled logic handling ([ref]) a contributor
- [Dialog] Improve accessibility ([ref]) a contributor
- [TableFooter] Fix text overlapping pagination drop-down ([ref]) a contributor
- [ButtonBase] Avoid unnecessary rerender ([ref]) a contributor
- [Chip] Fix color contrast against default dark background ([ref]) a contributor
- [Button] Document how to use a third-party routing library ([ref]) a contributor
- [MuiThemeProvider] Add a new warning ([ref]) a contributor
- [TextField] Improve the API documentation ([ref]) a contributor
- [TableCell] Add missing aria-sort ([ref]) a contributor
- [ExpansionPanelSummary] Eliminate extra invocation of onClick ([ref]) a contributor

#### Docs

- [docs] Update sentence which might be misinterpreted ([ref]) a contributor
- [docs] Correct list API default value ([ref]) a contributor
- [docs] Fix doc layout when an ad is present ([ref]) a contributor
- [docs] Update breakpoint info to be in line with code ([ref]) a contributor
- [docs] Fix broken sandbox in docs ([ref]) a contributor
- [docs] Add new showcase ([ref]) a contributor
- [docs] Add see source button ([ref]) a contributor
- [docs] Add a BACKERS.md ([ref]) a contributor
- [docs] Add Governance page ([ref]) a contributor
- [docs] Demo options as JSON ([ref]) a contributor

#### Core

- Add Governance Document ([ref]) a contributor
- [core] Upgrade to flow 61 ([ref]) a contributor
- [core] Remove FlowType from the components implementation ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor
- [core] Fix wrong usage of the API ([ref]) a contributor
- [core] Use the same react pattern everywhere ([ref]) a contributor

## 1.0.0-beta.23
###### *Dec 9, 2017*

Big thanks to the 26 contributors who made this release possible.

Here are some highlights ✨:

- The TypeScript definitions keep getting better thanks to a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor
- We keep investing in improving the documentation.
For instance, you can find a [CodeSandbox](https://codesandbox.io/) edit button on all our demos.

### Breaking change

- [TextField] API disamiguation/consistency ([ref]) a contributor
Some of the convenience properties exposed were confusing and have been removed (`inputProps | InputClassName`).  For advanced configuration any `Input` through `TextField`, use `TextField.InputProps` to pass any property accepted by the `Input`.
- [SvgIcon] Add color property ([ref]) a contributor
By consistency with the other components, the color property is no longer apply to the `<svg>`. Instead, it's used to apply normalized color.

#### Component Fixes / Enhancements

- [Switch] Update missed div to span for valid HTML ([ref]) a contributor
- [Modal] Resolve cordova issues ([ref]) a contributor
- [Drawer] Missing ModalProps typescript ([ref]) a contributor
- [theme] Fix TypographyOptions type ([ref]) a contributor
- [styles] createMuiTheme should accept a deep partial ([ref]) a contributor
- [Table] Add missing component props ([ref]) a contributor
- [typescript] Use correct types for TextFieldProps ([ref]) a contributor
- [typescript] Provide accurate typings for theme overrides ([ref]) a contributor
- [typescript] Add missing direction to theme ([ref]) a contributor
- [typescript] Update onChange types for selection controls ([ref]) a contributor
- [typescript] Allow function to be passed as MuiThemeProvider theme prop ([ref]) a contributor
- [typescript] Extract WithTheme for external use ([ref]) a contributor
- [Input] Fix input shrink issue in Firefox ([ref]) a contributor
- [typescript] Wrong default export in shadows.d.ts and transitions.d.ts ([ref]) a contributor
- [typescript] Add "component" to FormLabelProps ([ref]) a contributor
- [typescript] Rename overloaded type "Icon" in StepButton and StepConnector ([ref]) a contributor
- [typescript] Fix definition mismatching on ColorObject ([ref]) a contributor
- [Tabs] Fix SSR regression ([ref]) a contributor
- [theme] Fix mixins.gutter override ([ref]) a contributor
- [ButtonBase] Remove some code ([ref]) a contributor
- [ExpansionPanel] Prevent call onChange event from the root element ([ref]) a contributor
- [Hidden] Improve the docs ([ref]) a contributor
- [typescript] Add anchorPosition and anchorReference to PopoverProps ([ref]) a contributor
- [Input] Specify target FlowType for SyntheticInputEvents ([ref]) a contributor
- [Collapse] Fix minHeight behavior ([ref]) a contributor
- [Stepper] Add missing style names ([ref]) a contributor
- [Button] Add a mini FAB variant ([ref]) a contributor

#### Docs

- [docs] Replace type with interface, document typescript theme customization ([ref]) a contributor
- [docs] Fix typo in comparison guide ([ref]) a contributor
- [docs] Simplify TypeScript custom theme example ([ref]) a contributor
- [docs] Add project to showcase ([ref]) a contributor
- [Dialog] Fix typo and finish incomplete comment ([ref]) a contributor
- [docs] Better definition of what withStyles is ([ref]) a contributor
- [docs] Save 11% on the images ([ref]) a contributor
- [docs] Add a downshift example ([ref]) a contributor
- [docs] Fix Tabs examples typography & standardise code ([ref]) a contributor
- [docs] Add a Plugins paragraph ([ref]) a contributor
- [docs] Fix code formatting ([ref]) a contributor
- [docs] Add codesandbox edit button ([ref]) a contributor
- [docs] Various documentation improvements ([ref]) a contributor
- [docs] Remove extra spacing ([ref]) a contributor
- [docs] Remove flow from the docs ([ref]) a contributor
- [examples] remove flow from the examples ([ref]) a contributor

#### Core

- [test] Set codecov threshold to avoid spurious build failures ([ref]) a contributor
- [test] Fix parse error in .codecov.yml ([ref]) a contributor
- [typescript] Update `tslint.json` "member-ordering" definition ([ref]) a contributor
- [typescript] withTheme parameter on wrong function ([ref]) a contributor
- [typescript] Fix and standardize remaining ThemeOptions typings ([ref]) a contributor
- [test] Add missing platforms ([ref]) a contributor
- [core] Upgrade dependencies ([ref]) a contributor
- [typescript] Remove DeepPartial ([ref]) a contributor

## 1.0.0-beta.22
###### *Nov 28, 2017*

Big thanks to the 26 contributors who made this release possible.

Here are some highlights ✨:

- Wait, what? A new component is coming, again 🎉.
a contributor has been implementing the `ExpansionPanel` component with the help of the community. Big thanks to him!
- Support TypeScript@2.6 ([ref]) a contributor
- Support Flow@0.57.x ([ref]) a contributor, a contributor
- A new organization: `mui-org` a contributor
- And many more bug fixes and documentation improvements.

### Breaking change

- [Select] Remove InputClasses ([ref]) a contributor
It's a revert. I have made the unwise call of adding the InputClasses property in an unrelated refactorization pull request [ref]. It was not taking the input classes property into account. It was a breaking change and not needed.
- [core] Reduce bundle size by 2kB gzipped ([ref]) a contributor
We have removed some jss plugins from the default bundle:
  - [jss-expand](https://github.com/cssinjs/jss-expand) (1.3 kB)
  - [jss-compose](https://github.com/cssinjs/jss-compose) (426 B)
  - [jss-extend](https://github.com/cssinjs/jss-extend) (702 B)
  - [jss-template](https://github.com/cssinjs/jss-template) (330 B)

It's a revert.
I have made the unwise call of adding the InputClasses property in an unrelated refactorization pull request [ref].
It was not taking the input classes property into account.
It was a breaking change and not needed.

#### Component Fixes / Enhancements

- [Tooltip] Fix typo in API page ([ref]) a contributor
- [Transition] Fix wrong addEndListener logic ([ref]) a contributor
- [TablePagination] export LabelDisplayedRowArgs interface and improve label ([ref]) a contributor
- [Drawer] Hide focus ring ([ref]) a contributor
- [Drawer] Fix classes in typescript definition ([ref]) a contributor
- [CircularProgress] Fix behavior when dir=rtl ([ref]) a contributor
- [StepContent] Fix typings ([ref]) a contributor
- [Dialog] Fix maxWidth=xs ([ref]) a contributor
- [Select] Fix typescript typings ([ref]) a contributor
- [Slide] No default direction ([ref]) a contributor
- [TablePagination] Improve the API docs page ([ref]) a contributor
- [typescript] Strip keys from GridProps which won't get passed to override component ([ref]) a contributor
- [Input] Fix input height on Firefox ([ref]) a contributor
- [Switch] Fixes non-valid HTML when div used inside of label element ([ref]) a contributor
- [FormControlLabel] Fixes non-valid HTML when p used in label element ([ref]) a contributor
- [Avatar] Fix alt align ([ref]) a contributor
- [Drawer] Fix typo a contributor for theme prop ([ref]) a contributor
- [style] Fix between media-query for xl ([ref]) a contributor
- [transitions] Expose the transition components ([ref]) a contributor
- [Card] Add action prop to CardHeader ([ref]) a contributor
- [Select] Add name to the target ([ref]) a contributor
- [TablePagination] Hide the rows per page selector if there are less than two options ([ref]) a contributor
- [ButtonBase] Bookkeep the disable state ([ref]) a contributor
- [TextField] Better select support ([ref]) a contributor
- [TableCell] Use solid version of theme divider ([ref]) a contributor
- [ExpansionPanel] New component ([ref]) a contributor

#### Docs

- [docs] Additional tweaks ([ref]) a contributor
- [docs] Improved documentation for Menu style overrides ([ref]) a contributor
- [docs] Fix display on IE11 ([ref]) a contributor
- [docs] Fix broken link in README.md ([ref]) a contributor
- [docs] Clean up code in IconLabelButton example ([ref]) a contributor
- [docs] Fill enhanced table to always have the same height on all pages ([ref]) a contributor
- [docs] Fix broken link to the API#spread ([ref]) a contributor
- [Guide] Add Interoperability guide ([ref]) a contributor
- [docs] Add a styled-components section ([ref]) a contributor
- [examples] rename organization to mui-org ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor

#### Core

- [test] Fix flaky popper.js test ([ref]) a contributor
- [typescript] Support TypeScript 2.6 and --strictFunctionTypes ([ref]) a contributor
- [typescript] Fix typing of withWidth ([ref]) a contributor
- [typescript] Eliminate the need for type annotations on callback parameters ([ref]) a contributor
- [core] Reduce bundle size by 2kB gzipped ([ref]) a contributor
- [core] Upgrade enzyme ([ref]) a contributor
- Add support for Flow@0.57.x ([ref]) a contributor
- [test] Avoid unspotted API docs changes ([ref]) a contributor
- [core] Increase the size-limit ([ref]) a contributor
- [flow] Continuation of Flow updates 0.57+ ([ref]) a contributor
- [flow] Bump react-flow-types version and fix errors ([ref]) a contributor

## 1.0.0-beta.21
###### *Nov 13, 2017*

Big thanks to the 18 contributors who made this release possible.

Here are some highlights ✨:

- a contributor and a contributor have done an awesome job migrating the Stepper component
to the `v1-beta` branch ([ref]). Thank you!
- a contributor Has been working hard and tightly with us to improve JSS, we have upgraded the dependency to v9 ([ref]).
- And many more bug fixes and documentation improvements.

### Breaking change

- [SwitchBase] Remove legacy properties ([ref]) a contributor

In the following diff `SwitchBase` can be a `Checkbox` a `Radio` or a `Switch`.

```diff
-<SwitchBase disabled disabledClassName={disabledClassName} />;
+<SwitchBase disabled classes={{ disabled: disabledClassName }} />;
```

#### Component Fixes / Enhancements

- [InputLabel] Fix transformOrigin when direction=rtl ([ref]) a contributor
- [BottomNavigation] Allow null bottom navigation items ([ref]) a contributor
- [Button] Include lineHeight in default theme button style ([ref]) a contributor
- [Select] Fix native width display ([ref]) a contributor
- [Modal] Expose the component to the public API ([ref]) a contributor
- [Drawer] Better support different anchor values ([ref]) a contributor
- [IconButton] Add missing TypeScript definition ([ref]) a contributor
- [List] Fix accessibility ([ref]) a contributor
- [ButtonBase] Restore the original keyboardFocusCheckTime value ([ref]) a contributor
- [Popover] Implement ability to pass coordinates as anchor ([ref]) a contributor
- [TextField] Fix undefined blur event ([ref]) a contributor
- [Slide] Support dynamic anchor ([ref]) a contributor
- [Input] Remove grey highlight on iOS ([ref]) a contributor
- [Grid] Add missing wrap-reverse classname ([ref]) a contributor
- [breakpoint] Fix xs value ([ref]) a contributor
- [TablePagination] Fix IE11 colSpan issue ([ref]) a contributor
- [Menu] Fix MenuList integration demo ([ref])
- [Snackbar] Treat null properly and add a test for it ([ref]) a contributor
- [Input] Fix inputProps.ref support ([ref]) a contributor
- [Slide] Refactor lifecycle logics ([ref]) a contributor
- [Stepper] First port of the component ([ref]) a contributor a contributor
- [InputLabel] Add missing FormControlClasses ([ref]) a contributor

#### Docs

- [docs] Fix escape in the API section ([ref]) a contributor
- [examples] Fix flow example (bdf5b6600fd82d2c5b64896994457001dac72104) a contributor
- [examples] Fix missing props for BaseComponent ([ref]) a contributor
- [docs] Add a AppBar/Menu integration example ([ref]) a contributor
- [docs] Add composed withStyles & withTheme HOCs to the FAQ ([ref]) a contributor
- [docs] Add file upload examples with the icon buttons ([ref]) a contributor
- [docs] Fix word ([ref]) a contributor
- [docs] Fix AppSearch horizontal rythm ([ref]) a contributor
- [docs] Fix misc typos, grammar and add minor clarifications ([ref]) a contributor

#### Core

- [typescript] Conform Typography definition with React CSSProperties ([ref]) a contributor
- [Modal] 100% coverage for modalManager.js ([ref]) a contributor
- [core] Upgrade dependencies ([ref]) a contributor
- [core] Upgrade flow-react-proptypes ([ref]) a contributor
- [typescript] Specify props type for overriding components ([ref]) a contributor
- [core] Document the overhead of importing a single component ([ref]) a contributor
- [typescript] Fix screenWidth type and added is WidthDown ([ref]) a contributor
- [core] Upgrade jss ([ref]) a contributor
- [core] Upgrade some dependencies ([ref]) a contributor

## 1.0.0-beta.20
###### *Nov 5, 2017*

Big thanks to the 12 contributors who made this release possible.

Here are some highlights ✨:

- We have been addressing a lot of bug and documentation issues during the last month.
We should soon be able to start porting new components.
- The test coverage increased by 0.5% thanks to a contributor effort ([ref], [ref]).
We are very close to 100%.
- The internal `ClickAwayListener` component was made public ([ref]).

### Breaking change

- [style] Improve the font-size situation ([ref]) a contributor
The `Input` and `FormLabel` component do no longer inherit the font-size. You might have to override them explicitly.
- [Popover] Add a max-height ([ref]) a contributor
```diff
-Menu.classes.root
+Menu.classes.paper
```
- [Dialog] Rename withResponsiveFullScreen ([ref]) a contributor
```diff
-import { withResponsiveFullScreen } from 'material-ui/Dialog';
+import { withMobileDialog } from 'material-ui/Dialog';
```

#### Component Fixes / Enhancements

- [MenuList] Increase test coverage and fix an exception in an edge case ([ref]) a contributor
- [Input] Fix textarea width ([ref]) a contributor
- [SwitchBase] Inherit `disabled` from FormControl ([ref]) a contributor
- [Popover] Improve the warning message ([ref]) a contributor
- [Popover] Add max-width ([ref]) a contributor
- [InputAdornment] Correct typescript export ([ref]) a contributor
- [utils] Make ClickAwayListener public ([ref]) a contributor
- [Slider] Add the logic back ([ref]) a contributor
- [Select] Remove IE11 arrow ([ref]) a contributor
- [Select] Menu Items centered in IE 11 ([ref]) a contributor
- [Select] Fix width on Safari ([ref]) a contributor
- [IconButton] Add buttonRef property ([ref]) a contributor
- [Grid] Document a limitation ([ref]) a contributor
- [Tooltip] New warning message ([ref]) a contributor

#### Docs

- [docs] Split support content of CONTRIBUTING.md into SUPPORT.md ([ref]) a contributor
- [docs] Add demo for buttons with label and icon ([ref]) a contributor
- [docs] Fix broken link ([ref]) a contributor
- [docs] Fork JssProvider to release the docs ([ref]) a contributor
- [docs] Add more information around the MenuList component ([ref]) a contributor
- [docs] Add --save parameter ([ref]) a contributor
- [docs] Add guideline for docs/demo contribution ([ref]) a contributor
- [docs] Use onChange instead of onClick for switch-like examples ([ref]) a contributor
- [docs] Fix flow example ([ref]) a contributor
- [docs] Use next tag for the npm version badge ([ref]) a contributor
- [docs] Add a JssProvider and CSS injection order section ([ref]) a contributor

#### Core

- [core] Upgrade some dependencies ([ref]) a contributor
- [typescript] Add missing base props ([ref]) a contributor
- [typescript] Add missing base props, continued ([ref]) a contributor
- [typescript] Upgrade and resolve @types/react to 16.0.19 ([ref]) a contributor

## 1.0.0-beta.19
###### *Oct 30, 2017*

Big thanks to the 17 contributors who made this release possible.

Here are some highlights ✨:

- We managed to do it! We have upgraded all the dependencies to react@16 🚀 ([ref]).
  We will keep react@15 support for some time in order to help the migration from v0.x to v1.x.
- We have fixed an important bug of `withStyles()` with react-hot-loader.
  Thanks a lot a contributor for the support ([ref]).
- We have introduced 3 soft breaking changes ([ref], [ref], [ref]).
- And many more bug fixes and documentation improvements.

### Breaking change

- [transition] Improve interoperability with react-transition-group ([ref]) a contributor
```diff
         <Grow
-          transitionDuration={{
+          timeout={{
             enter: enterDuration,
             exit: leaveDuration,
           }}
         />
```

- [transition] Allow more accurate PropTypes ([ref]) a contributor
```diff
-    <Dialog transition={<Slide direction="left" />} />;
+    const Transition = props => <Slide direction="left" {...props} />
+    <Dialog transition={Transition} />;

-    <Snackbar transition={<Slide direction="left" />} />;
+    const Transition = props => <Slide direction="left" {...props} />
+    <Snackbar transition={Transition} />;
```

- [RTL] Make Right-to-left optional ([ref]) a contributor
`jss-rtl` needs to be installed and added to jss by the users.  We do no longer do it by default.

#### Component Fixes / Enhancements

- [Popover] Add a marginThreshold property ([ref]) a contributor
- [Tabs] Fix consecutive updates ([ref]) a contributor
- [TextField] Support adornment full width ([ref]) a contributor
- [TextField] Fix dirty state update ([ref]) a contributor
- [breakpoints] Increase step to 5, fix media query matching on Safari ([ref]) a contributor
- [Input] Fix disabled state ([ref]) a contributor
- [Input] Fix inputProps overwriting className ([ref]) a contributor
- [Input] Ignore underline pointer events ([ref]) a contributor
- [Input] Made the labels for adorned elements not shrink on end adornment ([ref]) a contributor
- [Popover] Warn when the height of the Popover is too tall ([ref]) a contributor
- [Tooltip] Fix resize issue ([ref]) a contributor
- [CircularProgress] Add "inherit" color option ([ref]) a contributor
- [Select] Fix array mutability flow annotation ([ref]) a contributor
- [Dialog] Fix IE11 overflow bug ([ref]) a contributor
- [Menu] Add a PopoverClasses property ([ref]) a contributor
- [CircularProgress] Add thickness property to .t.ds file ([ref]) a contributor
- [Slider] Shouldn't be visible when in=false ([ref]) a contributor
- [Collapse] Fix height computation ([ref]) a contributor
- [withStyles] Better handle react-hot-loader ([ref]) a contributor

#### Docs

- [docs] Fix wrong SSR path location ([ref]) a contributor
- [docs] Fix some issues I have noticed ([ref]) a contributor
- [docs] Fix typos in input adornments example ([ref]) a contributor
- [docs] Better onboarding experience ([ref]) a contributor
- [docs] Show disabled MenuItem ([ref]) a contributor
- [docs] Fix Typos ([ref]) a contributor
- [docs] Update Popover component readme ([ref]) a contributor
- [docs] Move the font link of CRA for codesandbox (f068f50187b2cc520d3af1276578d9ed951811b7) a contributor
- [docs] Show how to change the color of the TextField ([ref]) a contributor
- [docs] Simpler IconMenu example ([ref]) a contributor
- [docs] Temporary fix for SSR issue with Portal ([ref]) a contributor

#### Core

- [flow] Add config lint ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor
- [core] Fix missing typings in /es folder ([ref]) a contributor
- [core] Upgrade to react@16 ([ref]) a contributor
- [core] Upgrade size-limit ([ref]) a contributor
- [Table] Increase test coverage ([ref]) a contributor
- [test] Increase test coverage ([ref]) a contributor

## 1.0.0-beta.18
###### *Oct 24, 2017*

Big thanks to the 14 contributors who made this release possible.

Here are some highlights ✨:

- New InputAdornment component ([ref]).
- New [Frequently asked questions](https://github.com/mui-org/material-ui/blob/4df547d56448cedf70977d6e2463b38eaf64d1c7/docs/src/pages/getting-started/frequently-asked-questions.md) documentation section
- We have saved 1 KB gzip by removing our internal react-transition-group fork ([ref]).
- We have made one step further in order to upgrade all our development dependencies to react@16 ([ref]).

### Breaking change

- [Popover] Fix incorrect className API and add mouseover demo ([ref]) a contributor

I have noticed one inconsistency with the `className` property.
The value should have been applied on the root of the component.
We enforce this behavior now.

#### Component Fixes / Enhancements

- [createTypography] Add htmlFontSize option ([ref]) a contributor
- [Modal] Improve scroll handling ([ref]) a contributor
- [RadioGroup] Better keyboard focus logic ([ref]) a contributor
- [ButtonBase] Fix missing keyboard ripple ([ref]) a contributor
- [ButtonBase] Remove Firefox dotted outline [ref]) a contributor
- [Tooltip] Redefine title from base typescript ([ref]) a contributor
- [TypeScript] Fix GridListTitle `rows` property ([ref]) a contributor
- [InputAdornment] New Component ([ref]) a contributor
- [TableRow] Adjust CSS for components other than <tr> ([ref]) a contributor
- [Select] Add missing definition for displayEmpty ([ref]) a contributor
- [Select] Fix autoWidth regression ([ref]) a contributor
- [ListItem] Disable hover effect on touch devices ([ref]) a contributor
- [styles] Add performance optimization option ([ref]) a contributor
- [theme] Support overriding the shadows key ([ref]) a contributor

#### Docs

- [docs] Correct some typos in name 'TypographyTheme' ([ref]) a contributor
- [docs] Better warning description ([ref]) a contributor
- [docs] Fix the docs support on windows ([ref]) a contributor
- [docs] Correct a typo (occurence -> occurrence) ([ref]) a contributor
- [docs] Add more information on the migration path ([ref]) a contributor
- [docs] Responsive team page ([ref]) a contributor
- [docs] Better display for print ([ref]) a contributor
- [docs] Interoperability with react-jss ([ref]) a contributor
- [docs] Add CII Best Practices ([ref]) a contributor
- [docs] FAQ disable ripple ([ref]) a contributor
- [docs] Add FAQ inline-style vs withStyles() ([ref]) a contributor
- [docs] Add promising pickers lib ([ref]) a contributor

#### Core

- [core] Output ES code in /es ([ref]) a contributor
- [core] Remove erroneous exports from styles/index.d.ts ([ref]) a contributor
- [typescript] Standard Props ([ref]) a contributor
- [core] Use react-transition-group ([ref]) a contributor
- [core] Keep fixing failing tests for react@16 ([ref]) a contributor
- [core] react-popper allows react 16 ([ref]) a contributor
- [core] Upgdate some dependencies ([ref]) a contributor
- [core] Upgrade some dependencies ([ref]) a contributor
- [core] Upgrade some dependencies ([ref]) a contributor
- [core] Upgrade some dependencies ([ref]) a contributor

## 1.0.0-beta.17
###### *Oct 16, 2017*

Big thanks to the 14 contributors who made this release possible.

This release is mostly about stability.
We have merged many bug fixes PRs and documentation improvement PRs.
We are garbage collecting all the features we have been adding lately.
As this garbage collection stabilize, we will be able to add new features, like a stepper, extension panel or date/time pickers. But we are not here yet.
For instance, we need to upgrade all our dev dependencies to *react@16* first.

### Breaking change

- [Grid] Add alignItems & alignContent properties ([ref]) a contributor

```diff
-        <Grid container xs={6} align="flex-end">
+        <Grid container xs={6} alignItems="flex-end">
           <Grid item>
```

#### Component Fixes / Enhancements

- [ButtonBase] Fix ripple on mobile ([ref]) a contributor
- [icons] Bump recompose version ([ref]) a contributor
- [icons] Change homepage ([ref]) a contributor
- [withWidth] Export the module in index.js ([ref]) a contributor
- [typescript] Fix typings for withTheme ([ref]) a contributor
- [typescript] Change the TextField.label type to the InputLabel.children type ([ref]) a contributor
- [typescript] Fix conflicting types for onChange prop ([ref]) a contributor
- [typescript] Collapse: Redefine children from Transition ([ref]) a contributor
- [typescript] Add "baseline" to GridItemsAlignment type ([ref]) a contributor
- [Badge] Fix vertical alignment inside IconButton ([ref]) a contributor
- [ListItemAvatar] Fix dense font icon display ([ref]) a contributor
- [TableCell] Better handle long text ([ref]) a contributor
- [typing] Chip definition was missing deleteIcon & more ([ref]) a contributor
- [Tabs] Add a TabScrollButton property ([ref]) a contributor
- [CircularProgress] Fix non Chrome rendering ([ref]) a contributor
- [Badge] Add an example with a IconButton ([ref]) a contributor
- [Button] Better render multilines button ([ref]) a contributor
- [Input] Fix hover style on mobile ([ref]) a contributor
- [Slide] Fix resize issue ([ref]) a contributor
- [RadioGroup] Remove the injected styles ([ref]) a contributor
- [Tooltip] Improve typescript definition ([ref]) a contributor
- [MuiThemeProvider] Add more constraints for everybody sanity ([ref]) a contributor

#### Docs

- [docs] Fix typo in icons.md ([ref]) a contributor
- [docs] Add link for autosuggest-highlight installation ([ref]) a contributor
- [docs] Fix typo in item description ([ref]) a contributor
- [docs] Add Venuemob to showcase ([ref]) a contributor
- [docs] TypeScript example project and guide to withStyles ([ref]) a contributor
- [Input] Fix grammar in documentation ([ref]) a contributor
- [docs] Fix markdown formatting ([ref]) a contributor
- [examples] Everything is back to normal with next.js ([ref]) a contributor
- [docs] Improve fullWidth wording ([ref]) a contributor
- [docs] Make code follow the header font ([ref]) a contributor
- [docs] Improve SVG icons wordings ([ref]) a contributor
- [docs] Fix test page ([ref]) a contributor

#### Core

- [core] Fix more warnings with enzyme@3 and react@16 ([ref]) a contributor
- [core] Prepare upgrade toward enzyme v3 ([ref]) a contributor
- [core] Safer CI on circle-ci with yarn ([ref]) a contributor
- [core] Upgrade deepmerge dependency ([ref]) a contributor
- [core] Fix CSP issue (6172bd0af0c7a0ad66626a9c3d9f5aaa34e1a6f7) a contributor
- [core] Add global prettier config ([ref]) a contributor

## 1.0.0-beta.16
###### *Oct 8, 2017*

Big thanks to the 18 contributors who made this release possible.

Here are some highlights ✨:

- Add Right-To-Left support ([ref]) a contributor
- Safe TypeScript checking of the `withStyles()` Higher-order Component ([ref]) a contributor and a contributor

### Breaking change

- [TablePagination] Allow using it anywhere ([ref]) a contributor

```diff
             <TableFooter>
-              <TablePagination
-                count={data.length}
-                rowsPerPage={rowsPerPage}
-                page={page}
-                onChangePage={this.handleChangePage}
-                onChangeRowsPerPage={this.handleChangeRowsPerPage}
-              />
+              <TableRow>
+                <TablePagination
+                  count={data.length}
+                  rowsPerPage={rowsPerPage}
+                  page={page}
+                  onChangePage={this.handleChangePage}
+                  onChangeRowsPerPage={this.handleChangeRowsPerPage}
+                />
+              </TableRow>
             </TableFooter>
```

- [typescript] Fix withStyles typing for class components; remove usage as TS decorator ([ref]) a contributor
  We drop the TypeScript decorator support.

#### Component Fixes / Enhancements

- [Collapse] Fix handleEntered method ([ref]) a contributor
- [ButtonBase] Fix borderRadius for Chrome 63 ([ref]) a contributor
- [Collapse] Implement the ability to set the collapsed height through props ([ref]) a contributor
- [GridList] Add momentum scrolling ([ref]) a contributor
- [Tabs] Add momentum scrolling ([ref]) a contributor
- [SwitchBase] Simplify the implementation ([ref]) a contributor
- [Typography] Add Vertical Rhythm ([ref]) a contributor
- [Input] Fix Textarea regression handling ([ref]) a contributor
- [Snackbar] Fix position regression ([ref]) a contributor
- [IconButton] Take advantage of the CSS inheritance ([ref]) a contributor
- [Select] Add a displayEmpty property ([ref]) a contributor
- [Select] Update description for displayEmpty propepty ([ref]) a contributor
- [style] Add RTL support ([ref]) a contributor
- [TableCell] Fix padding TypeScript definition ([ref]) a contributor
- [TableCell] Wrong label: 'compact' should be 'dense' ([ref]) a contributor
- [Table] Standardize class names ([ref]) a contributor
- [Hidden] Make the children property required ([ref]) a contributor

#### Docs

- [docs] Fix color palette demo ([ref]) a contributor
- [docs] Fix copy and paste error in migration guide ([ref]) a contributor
- [docs] Change the Edit this page link in the API ([ref]) a contributor
- [Example] Pin nextjs example to react 15 ([ref]) a contributor
- [docs] Change tooltip placement for table (baa37dee87c4211b598102d8f54500d4dde28a1e) a contributor
- [docs] Add an app to the v1 showcase ([ref]) a contributor
- [docs] Add a tests section in the Comparison page ([ref]) a contributor
- [docs] Remove leftover code from Tooltip example ([ref]) a contributor
- [Circular] Add interactive integration in the docs ([ref]) a contributor
- [Hidden] Add docs for initialWidth prop ([ref]) a contributor
- [docs] Avoid SEO indexes duplication ([ref]) a contributor

#### Core

- [core] Upgrade to mocha@v4 ([ref]) a contributor
- [core] Upgrade dependencies ([ref]) a contributor
- [core] Upgrade eslint ([ref]) a contributor
- [core] Prepare upgrade enzyme v3 ([ref]) a contributor
- [misc] Fix small issues reported by users ([ref]) a contributor

## 1.0.0-beta.15
###### *Oct 4, 2017*

## material-ui-icons

#### Component Fixes / Enhancements

- [typscript] Adjust icon typings to change introduces in [ref] ([ref]) a contributor

## 1.0.0-beta.13
###### *Oct 1, 2017*

Big thanks to the 18 contributors who made this release possible.

### Breaking change

- [Table] Introduce padding property ([ref]) a contributor

```diff
-  <TableCell checkbox>
+  <TableCell padding="checkbox">
```

- [flow] Fix Higher-order Component typing ([ref]) a contributor

```diff
-  withTheme,
+  withTheme(),
```

- [Transition] Rich transitionDuration property ([ref]) a contributor

```diff
      <Dialog
-       enterTransitionDuration={100}
-       leaveTransitionDuration={100}
+       transitionDuration={100}
      </Dialog>
```

```diff
      <Dialog
-       enterTransitionDuration={100}
-       leaveTransitionDuration={200}
+       transitionDuration={{
+         enter: 100,
+         exit: 200,
+       }}
      </Dialog>
```

#### Component Fixes / Enhancements

- [Tabs] Fix indicator update issue ([ref]) a contributor
- [Tabs] Support empty children ([ref]) a contributor
- [Select] Fix popover width and add autoWidth prop ([ref]) a contributor
- [SelectInput] Fix event forwarding ([ref]) a contributor
- [breakpoints] add back deleted `getWidth` as `width` with a spec ([ref]) a contributor
- [styles] More permissive class name generator warning ([ref]) a contributor
- [Table] Add missing components export ([ref]) a contributor
- [TablePagination] Fix negative pagination numbers ([ref]) a contributor
- [Typography] Add primary option to color property ([ref]) a contributor
- [Typography] Add error option to color property ([ref]) a contributor
- [CardMedia] Add `component` property ([ref]) a contributor
- [Input] Fix wrong CSS property ([ref]) a contributor
- [Input] Better placeholder display logic ([ref]) a contributor
- [icons] Better interoperability with v0.x ([ref]) a contributor
- [icons] Update peer dependency to react 16 ([ref]) a contributor
- [Slider] Fix IE11 issue ([ref]) a contributor
- [Chip] Adds option to provide custom delete icon to Chip ([ref]) a contributor
- [Tooltip] Fix usage with table head ([ref]) a contributor

#### Docs

- [docs] Misspelling on Select demo page ([ref]) a contributor
- [docs] Select API default value for input prop ([ref]) a contributor
- [docs] Add FormDialog Example ([ref]) a contributor
- [docs] Typo in next.config.js ([ref]) a contributor
- [docs] Fix redirections in Supported Components ([ref]) a contributor
- [docs] Improve selection controls section ([ref]) a contributor
- [docs] Fix Drawer and Popover api docs ([ref]) a contributor
- [core] Update issue template with language about providing a reproduction case ([ref]) a contributor
- [flow] add examples/create-react-app-with-flow ([ref]) a contributor
- [docs] Add a Responsive Drawer example ([ref]) a contributor
- [docs] Move docs to https://material-ui-next.com ([ref]) a contributor
- [docs] Take insertionPoint option into account ([ref]) a contributor

#### Core

- [test] Prepare enzyme v3 upgrade ([ref]) a contributor
- [core] Update react-transition-group for react@16 ([ref]) a contributor
- [core] Update recompose to 0.25.1 ([ref]) a contributor
- [core] Update sinon to the latest version 🚀 ([ref]) a contributor
- [core] Upgrade prettier ([ref]) a contributor
- [typescript] Document withStyles overloads ([ref]) a contributor
- [typescript] Make StyledComponent only a type, not a class ([ref]) a contributor
- [typescript] Update `BreakpointsOptions` in `createBreakpoints` ([ref]) a contributor
- [typescript] Correct typings of TextField's onChange ([ref]) a contributor
- [typescript] Add missing toolbar property on Mixins interface ([ref]) a contributor
- [typescript] Correct type definition for Theme creation ([ref]) a contributor
- [typescript] Improve `createShallow` typings ([ref]) a contributor
- [typescript] Re-add tests for `withStyle` use cases ([ref]) a contributor
- [typescript] Remove key prop from Snackbar ([ref]) a contributor
- [typescript] Fix common colors typings ([ref]) a contributor
- [typescript] Per-component class keys ([ref]) a contributor
- [flow] Post-HOC change bug fixes ([ref]) a contributor
- [flow] 0.56.0 ([ref]) a contributor
- [flow] Collapse theme is not an external prop ([ref]) a contributor
- [flow] Fix HOC RequiredProps vs ProvidedProps ([ref]) a contributor
- [core] Update jsdom to v11.3.0 ([ref]) a contributor

## 1.0.0-beta.12
###### *Sep 24, 2017*

Big thanks to the 25 contributors who made this release possible.

Wait, what?! We have been merging 52 pull requests from 25 different people in just 6 days (and closed 60 issues).
This is a new record for the project.
The `v1-beta` version is definitely getting traction.
Thanks for the support!

Here are some highlights ✨:

- Introduction of the first codemods for the `v0.x -> v1.x` migration as well as a documentation page. a contributor ([ref], [ref], [ref])
- The TypeScript definitions made an important step forward with more than 10 PRs merged. a contributor a contributor a contributor and more
- Wondering how Material-UI compares to the other solutions out there?
We have created a documentation page to stress the tradeoffs taken. ([ref])
- `material-ui@next` has just [crossed **react-toolbox**](https://npm-stat.com/charts.html?package=react-scrollbar-size&package=react-toolbox&from=2017-01-24&to=2017-09-24) in terms of downloads on npm.

### Breaking change

- [styles] Refactorisation of the breakpoints ([ref]) a contributor

```diff
const muiTheme = createMuiTheme({
  breakpoints: {
-    breakpointsMap: {
+    values: {
      xs: 360,
      sm: 768,
      md: 992,
      lg: 1200,
      xl: 1440,
    },
  },
});
```

 ```diff
   paperWidthXs: {
-    maxWidth: theme.breakpoints.getWidth('xs'),
+    maxWidth: theme.breakpoints.values.xs,
   },
```

- [typescript] Improve type definition for withStyles ([ref]) a contributor

a contributor did a great job improving the `withStyles` typings, such that less generics are required to be written! Most notably, you no longer have to pass a map of class names to `withStyles`:

```diff
- withStyles<{ root: string; }>(...)
+ withStyles(...)
```

Also, `props` can now be set when applying the HOC:

```diff
- const StyledComponent = withStyles<
-   StyledComponentProps,
-   StyledComponentClassNames
- >(styles)(Component);
+ const StyledComponent = withStyles(styles)<StyledComponentProps>(
+   ({ classes, text }) => (
+     <div className={classes.root}>
+       {text}
+     </div>
+   )
+ );
```

When `withStyles()` is used as a decorator and `strictNullChecks` is enabled, one has to use the `!` operator to access classes from within the class.

#### Component Fixes / Enhancements

- [Tabs] Move updateIndicatorState after render lifecycle ([ref]) a contributor
- [Tabs] Handle sever side rendering ([ref]) a contributor
- [Tooltip] Fix overlaps and prevents clicking on element belows ([ref]) a contributor
- [Tooltip] Fix forced reflows [ref] ([ref]) a contributor
- [Chip] Remove highlight on Android and iOS ([ref])a contributor
- [Snackbar] Add `resumeHideDuration` property ([ref]) a contributor
- [ListSubheader] Use sticky list by default ([ref]) a contributor
- [TextField] Add a select mode ([ref]) a contributor
- [TextField] Add Formatted input section in the docs ([ref])
- [MenuItem] Fix dense mode ([ref]) a contributor
- [Table] Add a TableFooter for pagination ([ref]) a contributor
- [Table] Update flow types for remaining table components ([ref]) a contributor
- [Table] Enhance PropType checks for TableCell ([ref]) a contributor
- [Input] Add underline padding at all times ([ref]) a contributor
- [Drawer] Add border anchor right ([ref])
- [Dialog] Add `fullWidth` property ([ref]) a contributor

#### Docs

- [codemod] Update import paths for colors v1 ([ref]) a contributor
- [codemod] Update import paths for svg-icons v1 ([ref]) a contributor
- [docs] Add a comparison section ([ref]) a contributor
- [docs] Add small migration guide, to be continued ([ref]) a contributor
- [docs] Add some details about TextField vision (0c9936c40a359a3b7d81d44ca63061a0116b9d6d) a contributor
- [docs] Right colors ([ref]) a contributor
- [docs] Minor grammatical fixes ([ref]) a contributor
- [docs] Tooltips are supported ([ref]) a contributor
- [docs] Autosuggest example typo fix ([ref]) a contributor
- [docs] Changing type 'Alignement' to Alignment ([ref]) a contributor
- [CHANGELOG] Add info for withStyles BC ([ref]) a contributor

#### Core

- [flow] Remove class property props to reduce bundle size ([ref]) a contributor
- [flow] Update to flow 55 ([ref]) a contributor
- [types] Better component typing ([ref]) a contributor
- [styles] Add a new defensive warning ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor
- [core] Help Webpack doing dead code elimination ([ref]) a contributor
- [core] Add TypeScript in the CI ([ref]) a contributor
- [typescript] Fix typo in Tooltip ([ref]) a contributor
- [typescript] Fix definitions for BreakpointsOptions ([ref]) a contributor
- [typescript] Fix for Avatar.d.ts not having a style property definition ([ref]) a contributor
- [typescript] Fix missing attribute in FormControl ([ref]) a contributor
- [typescript] Fix Tooltip typings ([ref]) a contributor
- [typescript] Add className to StyledComponentProps ([ref]) a contributor
- [typescript] Allow `Grid` to accept `HTMLAttributes` props ([ref]) a contributor
- [typescript] Add style to StyledComponentProps ([ref]) a contributor
- [typescript] Restore withStyles class decorator ([ref]) a contributor
- [typescript] Enable strictNullChecks ([ref]) a contributor
- [typescript] Allow overriding a subset of classes ([ref]) a contributor
- [typescript] Allow overriding a subset of classes ([ref]) a contributor

## 1.0.0-beta.11
###### *Sep 18, 2017*

Big thanks to the 12 contributors who made this release possible.

### Breaking change

- [Tooltip] Rename label to title property to match the native HTML feature wording ([ref]) a contributor

```diff
-  <Tooltip label="Add">
+  <Tooltip title="Add">
```

#### Component Fixes / Enhancements

- [AppBar] Height shall not shrink ([ref]) a contributor
- [Select] Allow invalid children ([ref]) a contributor
- [typescript] Correct TypeScript types of typography definitions ([ref]) a contributor
- [Drawer] Height should be set to 100% to allow scrolling ([ref]) a contributor
- [ButtonBase] Wrong layout with Safari ([ref]) a contributor
- [typescript] Fix `withResponsiveFullScreen`, `Input` + `Select` ([ref]) a contributor
- [typescript] Correct definition of StyledComponentProps ([ref]) a contributor
- [Tooltip] Add fontFamily to component ([ref]) a contributor
- [Tooltip] Add accessibility support ([ref]) a contributor
- [Menu] Second iteration on focus issue ([ref]) a contributor
- [ListItem] Add some spacing for ListItemSecondaryAction ([ref]) a contributor
- [ButtonBase] Better support of the component property ([ref]) a contributor
- [TableRow] Adjust head row height according to the specs ([ref]) a contributor
- [Tooltip] Fix core issues with the component ([ref]) a contributor
- [typescript] Fix prop name typo ([ref]) a contributor

#### Docs

- [Tooltip] Add a warning when using the title native feature at the same time ([ref]) a contributor
- [Popover] Remove unsupported modal property from the Popover component that doesn't match his purpose. ([ref]) a contributor
- [Form] Extend the description of the component ([ref]) a contributor
- [docs] Some fixes ([ref]) a contributor
- [docs] Fix typo in markdown generation ([ref]) a contributor
- [Toolbar] Fix documentation of children property ([ref]) a contributor
- [Drawer] Improve the Temporary demo ([ref]) a contributor
- [docs] Simplify the carbon integration ([ref]) a contributor
- [docs] Add google analytics ([ref]) a contributor

#### Core

- [Tooltip] Add a visual regression test ([ref]) a contributor

## 1.0.0-beta.10
###### *Sep 14, 2017*

This is an early release as we have been breaking the typescript typings with 1.0.0-beta.9.
Hopefully, we are in a better state now.
Here are some highlights:
- Keeping pushing typing fixes a contributor and a contributor
- A new Tooltip component thanks to a contributor ([ref])
- Our internal styling solution should be faster with ([ref]).
With the last release we fix a memory leak ([ref]), so thanks for reporting those issues!

Big thanks to the 13 contributors who made this release possible.

### Breaking changes

- [MobileStepper] Add nextButton and backButton property ([ref]) a contributor

```diff
+import KeyboardArrowLeft from 'material-ui-icons/KeyboardArrowLeft';
+import KeyboardArrowRight from 'material-ui-icons/KeyboardArrowRight';

     <MobileStepper
-        onBack={this.handleBack}
-        onNext={this.handleNext}
-        disableBack={this.state.activeStep === 0}
-        disableNext={this.state.activeStep === 5}
+        nextButton={
+          <Button dense onClick={this.handleNext} disabled={this.state.activeStep === 5}>
+            Next
+            <KeyboardArrowRight />
+          </Button>
+        }
+        backButton={
+          <Button dense onClick={this.handleBack} disabled={this.state.activeStep === 0}>
+            <KeyboardArrowLeft />
+            Back
+          </Button>
+        }
      />
```

#### Component Fixes / Enhancements

- [Tooltip] New component ([ref]) a contributor
- [typescript] Fix ts tabindex to use number ([ref]) a contributor
- [Drawer] Fix delegation of the className ([ref]) a contributor
- [ButtonBase] Make the `button` and `a` behavior the same ([ref]) a contributor
- [withStyle] Memoize the classes object between renders ([ref]) a contributor
- [typescript] Fix for Popover -> PaperProps typing ([ref]) a contributor
- [typescript] Fix for createPalette TS types ([ref]) a contributor
- [LinearProgress] Fix loop ([ref]) a contributor
- [Card] Add `backgroundPosition: 'center'` to CardMedia ([ref]) a contributor
- [ImgBot] Optimize images ([ref]) a contributor
- [Input] Better handle type=number ([ref]) a contributor
- [typescript] Improve typings for `ButtonBase` ([ref]) a contributor
- [typescript] Make `withStyles` usable as decorator ([ref]) a contributor
- [FormControls] Fix styling for component ([ref]) a contributor
- [Toolbar] Add a toolbar mixins 💄 ([ref]) a contributor
- [Switch] Styling bug fix on long labels ([ref]) a contributor
- [Radio] Accept invalid children ([ref]) a contributor
- [theme] Extend createMuiTheme behavior ([ref]) a contributor

#### Docs

- [docs] Fix popover component name ([ref]) a contributor
- [Snackbar] 6e3 -> 6000; better to be less clever and more clear ([ref]) a contributor
- [docs] Inverse expand icons on the NestedList demo (51f40016e29f5159a87cafae1092eb85416eb0d5) a contributor

#### Core

- [core] Bump some dependencies ([ref]) a contributor

## 1.0.0-beta.9
###### *Sep 10, 2017*

Again, this release is particularly dense! Here are some highlights:
- Many typing fixes (typescript and flow) by a contributor, a contributor and a contributor
- A new Select component thanks to a contributor ([ref])
- A new Pickers documentation page ([ref])

Big thanks to the 13 contributors who made this release possible.

### Breaking changes

N/A

#### Component Fixes / Enhancements

- [Select] First implementation ([ref]) a contributor
- [style] Fix memory leak ([ref]) a contributor
- [RadioGroup] Fix TypeScript definition for value property ([ref]) a contributor
- [Popover] Pass transitionDuration to Grow ([ref]) a contributor
- [typescript] Add `image` to CardMediaProps ([ref]) a contributor
- [typescript] Fix typings of withTheme ([ref]) a contributor
- [typescript] Fix `BottomNavigation`s onChange type ([ref]) a contributor
- [typescript] Allow to pass stylings props via component props ([ref]) a contributor
- [typescript] Update index and format ([ref]) a contributor
- [CardMedia] Allow styling without breaking image ([ref]) a contributor
- [List] Remove overflow ([ref]) a contributor
- [SvgIcon] Fix react@16 issue with `focusable` ([ref]) a contributor
- [Hidden] Change children type to allow many and add children tests ([ref]) a contributor
- [IconButton] Correct CSS precedence ([ref]) a contributor
- [Tabs] Accept null children ([ref]) a contributor
- [Snackbar] Fix click-through issue in IE11 ([ref]) a contributor
- [InputLabel] Add a FormControlClasses property ([ref]) a contributor
- [typings] Switch tabIndex from string type to number | string ([ref]) a contributor
- [Input] Dodge the BFcache issue ([ref]) a contributor

#### Docs

- [Picker] Add page section in the documentation ([ref]) a contributor
- [docs] Update basics.md ([ref]) a contributor
- [docs] 🚑 Fix broken link ([ref]) a contributor
- [examples] Fix typo in extraction path ([ref]) a contributor
- [Drawer] Fix for mini variant drawer can be scrolled horizontally when collapsed ([ref]) a contributor
- [docs] Update react-docgen and fix api docs ([ref]) a contributor
- [docs] Remove defensive checks ([ref]) a contributor
- [examples] Fix create react app explicit dependencies ([ref]) a contributor
- [docs] Add a spread section to the API page ([ref]) a contributor
- [docs] Reduce the bundle size 📦 ([ref]) a contributor
- [docs] Add carbon ([ref]) a contributor
- [docs] Makes the sections bolder ([ref]) a contributor

#### Core

- [core] Flow 0.54.0 updates ([ref]) a contributor
- [typescript] Add example for using withStyle/Theme together ([ref]) a contributor
- [core] Small improvements ([ref]) a contributor

## 1.0.0-beta.8
###### *Sep 2, 2017*

Big thanks to the 8 contributors who made this release possible.

### Breaking changes

N/A

#### Component Fixes / Enhancements

- [typescript] Adjust typings to refactoring in `styles` ([ref]) a contributor
- [Drawer] Add `type` property, remove `docked` property in TypeScript definition ([ref]) a contributor
- [typescript] Make createMuiTheme's ThemeOptions recursively partial ([ref]) a contributor
- [npm] Move "next" to the dev dependencies ([ref]) a contributor

#### Docs

- [docs] Add a NestedList example ([ref]) a contributor
- [SSR] Remove the singleton hack ✨ ([ref])
- [docs] Fix SSR palette creation section ([ref]) a contributor
- [docs] Remove typo on the Paper demo page ([ref]) a contributor
- [docs] Add missing inheritance pragma to MenuItem ([ref]) a contributor
- [example] Fix next.js CSS blink (cd0f883325b2b74515972d58f12868897fc34bf6) a contributor
- [docs] Fix ROADMAP page issues ([ref]) a contributor

#### Core

- [typescript] Add test for Grid ([ref]) a contributor

## 1.0.0-beta.7
###### *Aug 30, 2017*

This release is particularly dense! Here are some highlights:
- We release 4 breaking changes at the same time.
This is a first for the project.
We wanted to release them as soon as possible, while the v1-beta market share is still at 10% of the v0.x version.
Hopefully, the frequency of the breaking changes will slow down.
- a contributor has upgraded the Flow dependency. v0.53 is providing a much better typing integration with React.
- The Drawer component has some new features.
One of them is allowing the documentation to fully take advantage of the server-side rendering.
We expect the documentation to render even faster with this beta.

Big thanks to the 12 contributors who made this release possible.

### Breaking changes

- [theme] Use secondary wording over accent ([ref]) a contributor

```diff
     const theme = createMuiTheme({
-      palette: createPalette({ primary: deepOrange, accent: green }),
+      palette: createPalette({ primary: deepOrange, secondary: green }),
     });
```

```diff
   flatAccent: {
-    color: theme.palette.accent.A200,
+    color: theme.palette.secondary.A200,
```

- [Drawer] New improvements ([ref]) a contributor


```diff
-<Drawer docked />
+<Drawer type="persistent" />
```

- [theme] Simplification of the API ([ref]) a contributor
  - If you are using a direct import of `material-ui/styles/theme`, the path changed:
  ```diff
  -import createMuiTheme from 'material-ui/styles/theme';
  +import createMuiTheme from 'material-ui/styles/createMuiTheme';
  ```

  - We have removed the intermediary functions, now you can provide a nested structure to override the generated theme structure inside the first argument of `createMuiTheme()`. Notice that you can still change the output object before providing it to the `<MuiThemeProvider />`.

  ```diff
   const theme = createMuiTheme({
  -  palette: createPalette({
  +  palette: {
       primary: blue,
       secondary: pink,
     }),
  -  typography: createTypography(palette, {
  +  typography: {
       // System font
       fontFamily:
         '-apple-system,system-ui,BlinkMacSystemFont,' +
         '"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif',
  -  }),
  +  },
  -},
  +});
  ```

- [Input] Better support required field ([ref]) a contributor

Following Bootstrap, we are now forwarding the required property down to the input component. We used to only apply `aria-required`. This move makes us less opinionated and should help with native form handling.

If you want to avoid the default browser required property handling, you can add a `noValidate` property to the parent `form`.

#### Component Fixes / Enhancements

- [TextField] Fix label position with dense margins ([ref]) a contributor
- [FormControlLabel] Allow for node in the label prop ([ref]) a contributor
- [ListItemIcon] Icon should not shrink fixes ([ref]) a contributor
- [withResponsiveFullScreen] missed type import ([ref]) a contributor
- [typescript] Fixes/improvements for withWith/withStyle/BottomNavigationAction ([ref]) a contributor
- [typescript] Update typings to popover changes ([ref]) a contributor
- [Popover] Expose the component ([ref]) a contributor
- [ButtonBase] Better warning message ([ref]) a contributor
- [Menu] Allow invalid children ([ref]) a contributor
- [Menu] Add a new warning ([ref]) a contributor

#### Docs

- [docs] Fix missing props in css-in-js examples ([ref]) a contributor
- [docs] Fix docs build on Windows ([ref]) a contributor
- [docs] remove flow from demos ([ref]) a contributor
- [docs] Use emoji directly instead of :shortcodes: ([ref]) a contributor
- [docs] Show an example with the data- pattern ([ref]) a contributor
- [docs] Small fixes after the next.js refactorization ([ref]) a contributor
- [docs] Fix typo in floating-action button property of Button ([ref]) a contributor
- [docs] Add the title for SEO ([ref]) a contributor
- [docs] Better support IE11 ([ref]) a contributor
- [docs] The style is injected at the bottom of the head ([ref]) a contributor

#### Core

- [typescript] Refactor typings to modules ([ref]) a contributor
- [flow] Upgrade to flow 0.53.1 ([ref]) a contributor
- [core] Misc flow fixes ([ref]) a contributor
- [core] Upgrade prettier ([ref]) a contributor

## 1.0.0-beta.6
###### *Aug 20, 2017*

A big shout-out to a contributor for our first TypeScript coverage.
Another notable change is [the migration of the documentation]([ref]) to [Next.js](https://github.com/zeit/next.js), it's twice as fast as before 🚀.

Big thanks to the 9 contributors who made this release possible.

### Breaking changes

- [RadioGroup] Rename selectedValue to value ([ref]) a contributor

Push [ref] initiative forward (use `value` and `onChange` as controlling properties)

```diff
-<RadioGroup selectedValue="foo">
+<RadioGroup value="foo">
// ...
```

#### Component Fixes / Enhancements

- [Table] Add the possibility of custom element type ([ref]) a contributor
- [Input] remove extraneous props when using custom component ([ref]) a contributor
- [Input] should accommodate number and string values ([ref]) a contributor
- [Slide] Remove Slide offset property from src and docs ([ref]) a contributor
- [typescript] Create typings for material-ui-icons ([ref]) a contributor
- [typescript] Add tests for typings + fixes ([ref]) a contributor
- [typescript] Update typings for beta.4 and beta.5 ([ref]) a contributor
- [typescript] Update <Slide> typings ([ref]) a contributor
- [TextField] Fix placeholder issue ([ref]) a contributor

#### Docs

- [docs] Use Next.js: x2 performance ([ref]) a contributor
- [docs] Add the 'data grid for Material-UI' reference ([ref]) a contributor
- [docs] Renamed the styleSheet argument in withStyles to styles ([ref]) a contributor
- [docs] Advanced table ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Fix run-on sentences ([ref]) a contributor
- [docs] Show inherited components ([ref]) a contributor
- [docs] Add a team page ([ref]) a contributor
- [docs] Add a ROADMAP page ([ref]) a contributor
- [docs] Some last improvement before the release ([ref]) a contributor

#### Core

- [core] Better usage of the CI 🚀 ([ref]) a contributor
- [core] Fix size-limit warning ([ref]) a contributor
- [icons] Automate release process ([ref]) a contributor
- [core] Update some dependencies ([ref]) a contributor

## 1.0.0-beta.5
###### *Aug 15, 2017*

Big thanks to the 11 contributors who made this release possible.

### Breaking changes

- [Tabs][BottomNavigation] Use value over index property ([ref]) a contributor

This is an effort in the prolongation of [ref] where `value`/`onChange` is the idiomatic interface to control a component.
```diff
-<Tabs index={0}>
+<Tabs value={0}>
// ...
```
- [core] Remove createStyleSheet ([ref])([ref]) a contributor

The primary motivation for this change is simplicity, it's also making our interface closer to
`react-jss`.
```diff
-import { withStyles, createStyleSheet } from 'material-ui/styles';
+import { withStyles } from 'material-ui/styles';

-const styleSheet = createStyleSheet('Button', {
+const styles = {
  root: {
    background: 'red',
  },
-});
+};

// ...

-export default withStyles(styleSheet)(AppContent);
+export default withStyles(styles, { name: 'Button' })(Button);
```

#### Component Fixes / Enhancements

- [Modal] Fix with react@next ([ref]) a contributor
- [Card] allow overflow - important for content such as autosuggest ([ref]) a contributor
- [CardHeader] Allow classes in title and subheader ([ref]) a contributor
- [Tabs] Fix full width issue ([ref]) a contributor
- [Button] Disable the hover effect on touch devices ([ref]) a contributor
- [Popover] Refactor popover transition - separation of concerns ([ref]) a contributor
- [ButtonBase] Expose internal component ([ref]) a contributor
- [LinearProgress] Use transform instead width ([ref]) a contributor

#### Docs

- [docs] Update Minimizing Bundle Size Documentation ([ref]) a contributor
- [docs] Fix broken menu on the autocomplete page ([ref]) a contributor
- [examples] Take ownership on the next.js example ([ref]) a contributor
- [docs] Create CODE_OF_CONDUCT.md (1f3e67326d76f5d2053b128d5ca2cdefa0d6d90f) a contributor
- [docs] Update supported-components.md ([ref]) a contributor
- [docs] Fix the installation instructions of the examples ([ref]) a contributor
- [docs] Fix Typo ([ref]) a contributor

#### Core

- [core] Flow type transitions Slide, Fade, Collapse ([ref]) a contributor
- [core] General maintenance ([ref]) a contributor

## 1.0.0-beta.4
###### *Aug 5, 2017*

Big thanks to the 7 contributors who made this release possible.

#### Component Fixes / Enhancements

- [Grid] Add baseline to container's align property ([ref]) a contributor
- [GridList] Migrate to v1 branch ([ref]) a contributor
- [ListItemText] Repurpose text class ([ref]) a contributor
- [Drawer] Fix docker warning ([ref]) a contributor
- [Drawer] Fix Chrome regression ([ref]) a contributor
- [style] Fix HMR issue with react-hot-loader ([ref]) a contributor
- [ButtonBase] Explicit the need for a class component ([ref]) a contributor
- [Modal] Take into account the body margin ([ref]) a contributor
- Fixes in the subway ([ref]) a contributor

#### Docs

- [docs] Fix language issues for clarity ([ref]) a contributor
- [docs] Update docs for <RadioGroup> ([ref]) a contributor
- [docs] Fixed "initial" word in vars and typo ([ref]) a contributor
- [docs] Spell check eslint script ([ref]) a contributor
- [docs] Fix audit issues ([ref]) a contributor
- [docs] Show how to use the insertionPoint ([ref]) a contributor

#### Core

- [flow] Export type Props for composability ([ref]) a contributor
- [typescript] Add TS typings ([ref]) a contributor
- [typescript] Improve the coverage ([ref]) a contributor
- [core] Add isMuiComponent helper ([ref]) a contributor

## 1.0.0-beta.3
###### *Jul 29, 2017*

Big thanks to the 8 contributors who made this release possible.

This release is full of bug fixes and documentation improvements following the major
styling update of the previous release.

#### Component Fixes / Enhancements

- [Drawer] Fix docked not inheriting props ([ref]) a contributor
- [Dialog] Better fullscreen fix (4deee4b5e3465682996d4dce35e5c60fd040502b) a contributor
- [List] Fix padding issue ([ref]) a contributor
- [test] Remove dead code (4e2cf38ae3181cf38a5796179bfb2887c402b4ac) a contributor
- [flow] Fix wrong import (5a88d950bb3e9c7105cfa6b45c796d167827f1d7) a contributor
- [Tabs] Fix Scroll button visibility state when child tab items are modified ([ref]) a contributor
- [TextField] Forward the id to the label & more ([ref]) a contributor
- [ios] Fix some style issue with Safari iOS ([ref]) a contributor

#### Docs

- [docs] Add example with Create React App ([ref]) a contributor
- [docs] Minor tweaks to grammar of CSS in JS page ([ref]) a contributor
- [docs] Server-side fix docs (91a30ee2276d8d06776f6fba831930568974dacc) a contributor
- [docs] Fix 'colors' path in imports ([ref]) a contributor
- [docs] Some fixes after the latest upgrade ([ref]) a contributor
- [docs] Update for supported components ([ref]) a contributor
- [docs] Fix small issues I have noticed ([ref]) a contributor
- [docs] Optional style sheet name ([ref]) a contributor
- [docs] Use flow weak on the demos as we can't expect users to have flow (cd25e63a214c37ed7945e31aa9b08f02baa17351) a contributor

#### Core

- [core] Support react@16.0.0-beta.1 ([ref]) a contributor
- [core] Small fixes of the styling solution ([ref]) a contributor
- [core] Better themingEnabled logic ([ref]) a contributor
- [core] Upgrade dependencies and build for the supported targets ([ref]) a contributor
- [core] Upgrade dependencies ([ref]) a contributor
- [flow] Increase coverage (6f4b2b3b3773ace568de54aaefbca963ab408b40) a contributor

## 1.0.0-beta.2
###### *Jul 23, 2017*

Publish a new version as `v1.0.0-beta.1` was already used.

## 1.0.0-beta.1
###### *Jul 23, 2017*

Big thanks to the 12 contributors who made this release possible.

This is the first beta release.
We are proud to move to the next step after 7 months of dogfooding with the alpha releases.
We have been fixing many bugs and implemented new features.
The styling solution has also been greatly improved:
- Better performance
- Shorter class names in production, e.g. `c1y`
- Better readable class names in development
- No longer required `MuiThemeProvider`
- Simpler `createStyleSheet` API with an optional name
- Theme nesting
- Reliable theme update bypassing pure component logic
- Interoperability with `react-jss`

Please keep in mind that [semver](https://docs.npmjs.com/getting-started/semantic-versioning) won't be respected between pre-releases.
In other words, the API will change if we need to.

### Breaking changes

- [core] Improve styling solution ([ref])

The `styleManager` is gone. The server-side rendering configuration changed, use the `sheetManager` instead. The documentation was updated, you can refer to it if needed.

#### Component Fixes / Enhancements

- [List] Make List & ListItem semantic ([ref]) a contributor
- [Portal] Fix Portal not removing layer correctly on React 16 ([ref]) a contributor
- [Popover] Doesn't reposition with anchorEl ([ref]) a contributor
- [IconButton] Remove z-index ([ref]) a contributor
- [IconButton] Add the missing primary color ([ref]) a contributor
- [Toolbar] Follow the spec more closely ([ref]) a contributor
- [Dialog] Fix Dialog margin ([ref]) a contributor
- [DialogActions] Fix allow have Children with null values ([ref]) a contributor
- [Autocomplete] Show an integration example ([ref]) a contributor
- [TextField] Fix multiline issue ([ref]) a contributor
- [Progress] Add color property ([ref]) a contributor

#### Docs

- [docs] Fix minor typo ([ref]) a contributor
- [docs] Mark items on the supported components page as done ([ref]) a contributor
- [docs] Update help for 'overriding' to specify injection point ([ref]) a contributor
- [docs] Add next.js example ([ref]) a contributor
- [docs] Selection control custom colors ([ref]) a contributor

#### Core

- [core] Ignore the package-lock.json file generated by npm ([ref]) a contributor

## 1.0.0-alpha.22
###### *Jul 18, 2017*

### Breaking changes

- [Switch] New FormControlLabel component ([ref]) a contributor
```diff
<RadioGroup>
-  <LabelRadio label="Male" value="male" />
+  <FormControlLabel value="male" control={<Radio />} label="Male" />
</RadioGroup>
```

This change provides more flexibility.

- [BottomNavigation] Use value over index ([ref]) a contributor
```diff
-  <BottomNavigation index={index} onChange={this.handleChange}>
+  <BottomNavigation value={value} onChange={this.handleChange}>
```

Also plan to do the same for the `Tabs` in order to have a consistant API
where we always use `value`/`onChange` for controlled components.

#### Component Fixes / Enhancements

- [Avatar] Avoid shrink ([ref]) a contributor
- [withWidth] Add a initalWidth property ([ref]) a contributor
- [TextField] vertical spacing to match visual spec ([ref]) a contributor
- [TextField/FormControl] dense implementation ([ref]) a contributor
- [Input/FormHelperText] Dense margin fixes ([ref]) a contributor
- [LinearProgress] Improve perf and clean ([ref]) a contributor
- [TextField] Address autoComplete issue ([ref]) a contributor
- [Menu] maxHeight spec compliance ([ref]) a contributor
- [Menu] Add ripple ([ref]) a contributor
- [Menu] Fix wrong scroll positioning ([ref]) a contributor
- [Modal] Fix concurrency issue ([ref]) a contributor
- [Checkbox] Add indeterminate property ([ref]) a contributor
- [Snackbar] Handle inactive tabs ([ref]) a contributor

#### Docs

- [docs] Color import correction ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] Fix the path of imported colors ([ref]) a contributor
- [docs] Update documentation to reflect component name ([ref]) a contributor
- [docs] Better warning message for missing MuiThemeProvider ([ref]) a contributor
- [docs] Add a contributor everywhere ([ref]) a contributor

#### Core

- [flow] global dom element workaround ([ref]) a contributor
- [core] Add size-limit ([ref])
- [core] Upgrade some dependencies ([ref]) a contributor
- [core] Upgrade dependencies ([ref]) a contributor
- [icons] Upgrade the dependencies ([ref]) a contributor

## 1.0.0-alpha.21
###### *Jul 4, 2017*

### Breaking changes

- [core] Reduce the bundle size ([ref]) a contributor
Change the colors location as you most likely only need 20% of them in your bundle
```diff
-import { blue, fullWhite } from 'material-ui/styles/colors'
+import blue from 'material-ui/colors/blue'
+import common from 'material-ui/colors/common'
+const { fullWhite } = common
```

#### Component Fixes / Enhancements

- [TextField] Fix textarea disabled support ([ref]) a contributor
- [withStyles] Provide context for withStyles classes error ([ref]) a contributor
- [misc] Improve various points ([ref]) a contributor
- [Snackbar] Documentation - key property ([ref]) a contributor
- [Snackbar] Expose transition onExited to allow for consecutive messages with completed transitions ([ref]) a contributor
- [Chip] Fix Firefox issue with the svg icon ([ref]) a contributor
- [ButtonBase] Use color inherit by default ([ref] a contributor
- [Input] Add a fullWidth property ([ref]) a contributor

#### Docs

- [docs] Improve the documentation regarding material.io/icons ([ref]) a contributor
- [docs] Fix MobileStepper API ([ref]) a contributor

#### Core

- [core] Reduce the bundle size ([ref]) a contributor
- [test] Should get coverage ([ref]) a contributor
- [core] Expand use of flow ([ref]) a contributor

## 1.0.0-alpha.20
###### *Jun 25, 2017*

Do you like playing with bleeding-edge tech?
We do, we have extended the support of React to the 16.0.0-alpha.13 release (aka Fiber).

### Breaking changes

- [Paper] Use normalized root over paper className ([ref]) a contributor
- [core] Follow the same convention as React for the umd build ([ref]) a contributor

#### Component Fixes / Enhancements

- [material-ui-icons] v1.0.0-alpha.19 (21b67cec3b200517c9dfdf4d28c0bfc2d1dceeaa) a contributor
- [Input] Fix incorrect type of autoFocus prop ([ref]) a contributor
- [Icons] Modernize icons package ([ref]) a contributor
- [Input] Fix various styling issue [ref] a contributor
- [Tabs] Add a primary color and update the docs ([ref]) a contributor
- [ListItem] Use the .shortest duration ([ref]) a contributor
- [Dialog] Also take fixed element into account ([ref]) a contributor
- [Drawer] Fix first mount transition issue ([ref]) a contributor

#### Docs

- [docs] Fix typo in class name ([ref]) a contributor
- [docs] Add supported server section ([ref]) a contributor
- [docs] Detail the browser support ([ref]) a contributor
- [docs] Upgrade to webpack v3 ([ref]) a contributor
- [docs] More documentation on the typography ([ref]) a contributor

#### Core

- [test] Even faster CI build ([ref]) a contributor
- [styles] Export more functions ([ref]) a contributor
- [react] Support 16.0.0-alpha.13 ([ref]) a contributor
- [core] x2 speed up on the build ([ref]) a contributor
- [babel] Use transform-object-assign over a custom one ([ref]) a contributor
- [core] Some fixes ([ref]) a contributor

## 1.0.0-alpha.19
###### *Jun 19, 2017*

The previous v1.0.0-alpha.18 release is corrupted.

#### Component Fixes / Enhancements

- [Typography] Expose a headlineMapping property ([ref]) a contributor
- [Typography] Add a accent color variation ([ref]) a contributor
- [FormControl] Fix wording ([ref]) a contributor
- [Toolbar] Simplify breakpoint logic ([ref]) a contributor
- [Button] Fix upload button demo ([ref]) a contributor
- [TextField] Forward the placeholder ([ref]) a contributor
- [MobileStepper] Improvements ([ref]) a contributor
- [MobileStepper] Fix the wordings ([ref]) a contributor
- [AppBar] Use a header instead of a div DOM element ([ref]) a contributor

#### Docs

- [docs] Update minimizing-bundle-size.md ([ref]) a contributor
- [docs] Info on how to use the breakpoints attribute in the theme ([ref]) a contributor
- [docs] Add a supported browsers section ([ref]) a contributor
- [docs] We don't require any polyfill ([ref]) a contributor
- [docs] Exposes the 3 Babel plugins available for minimising the bundle size (#) a contributor
- [docs] Fix MATERIAL_UI_PORT not fully supported

#### Core

- [core] Add missing flow import ([ref]) a contributor

## 1.0.0-alpha.18
###### *Jun 19, 2017*

### Breaking changes

- [TextField] Add a marginForm property ([ref]) a contributor
This change makes the extra margin of the component optional.
It's making us following less closely the specification but provides more flexibility out of the box.
- [core] Remove some no longer needed properties ([ref]) a contributor
Use the `classes` property over the removed `xxxClassName`.
- [Button] Implement the dense option over the compact one ([ref]) a contributor

#### Component Fixes / Enhancements

- [SvgIcon] set focusable=false to fix IE tab navigation ([ref]) a contributor
- [Dialog] Remove css width as it is too prescriptive for simple dialogs ([ref]) a contributor
- [BottomNavigation] Fix type error when onChange is not defined ([ref]) a contributor
- [TextField] Better support number value type ([ref]) a contributor
- [ButtonBase] Normalize ripple to disableRipple ([ref]) a contributor

#### Docs

- [docs] Document the Label wrappers ([ref]) a contributor

#### Core

- [MuiThemeProvider] Small eslint fix ([ref]) a contributor
- [core] Simplify the array logic ([ref]) a contributor
- [core] Fix type use of Element ([ref]) a contributor
- [core] Use the beta of circleci ([ref]) a contributor
- [core] Update dependencies ([ref]) a contributor
- [core] Update dependencies, able to remove react-addons-test-utils ([ref]) a contributor
- [core] As usual after using the lib in a real project I find issues ([ref]) a contributor
- [core] Disable linebreak-style rule ([ref]) a contributor
- [test] Four nines ([ref]) a contributor

## 1.0.0-alpha.17
###### *Jun 12, 2017*

Big thanks to the 8 contributors who made this release possible.

### Breaking changes

- [core] Normalize the API ([ref]) a contributor
Reduce degree of freedom of the API with the color property. That's a tradeoff between correctness and verbosity.
People should be able to recover from that breaking change quite easily as react is going to throw warnings. For instance:
```diff
-<Button contrast primary>Login</Button>
+<Button color="contrast">Login</Button>
```

#### Component Fixes / Enhancements

- [Switch] Correctly change the cursor value ([ref]) a contributor
- [FormControl] Cannot read property 'target' of undefined ([ref] a contributor
- [AppBar] Add a position property ([ref]) a contributor
- [Stepper] Mobile version ([ref]) a contributor
- [Snackbar] Implement the component on the next branch ([ref]) a contributor
- [ListItemText] Add disableTypography property ([ref] a contributor
- [Modal] Add a keepMounted property ([ref]) a contributor
- [Button] Fix the behavior when a href is provided ([ref]) a contributor
- [Avatar] Add a imgProps property ([ref]) a contributor
- [FormHelperText] Add a min-height ([ref]) a contributor
- [Button] Add an upload example ([ref]) a contributor

#### Docs

- [docs] Add testing section ([ref]) a contributor
- [docs] Show the vision in the docs ([ref]) a contributor
- [docs] Improve the documentation on the classes property ([ref]) a contributor
- [docs] Improve accessibility in the component examples ([ref]) a contributor
- [docs] Update usage.md "Hello World" :| ([ref]) a contributor
- [docs] Add link to the temporary alpha docs ([ref]) a contributor

#### Core

- [eslint] Loosen no-unused-vars eslint rule ([ref]) a contributor
- [core] Various fixes ([ref]) a contributor

## 1.0.0-alpha.16
###### *Jun 1, 2017*

This release is mainly about bug fixes and improving the documentation.
Shout out to a contributor for the update of the `TextField` in order to better follow the spec ([ref]).

#### Component Fixes / Enhancements

- [TextField] Make it meet guidelines ([ref]) a contributor
- [TextField] Fix Labels flicker in Chrome ([ref]) a contributor
- [TextField] Fix broken isDirty logic ([ref]) a contributor
- [CircularProgress] make it start and finish from top ([ref]) a contributor
- [Switch] Add inputProps property link in the TextField ([ref]) a contributor
- [BaseButton] Better handle the disabled property ([ref]) a contributor
- [FormControl] Fix onFocus and onBlur events override ([ref]) a contributor
- [Tabs] Add `false` as a valid index value ([ref]) a contributor
- [Input] Improve support of the date/time fields ([ref]) a contributor
- [MuiThemeProvider] Add a muiThemeProviderFactory ([ref]) a contributor

#### Docs

- [docs] Add a VISION.md file ([ref]) a contributor
- [docs] Grid docs should refer to Hidden component/demo ([ref]) a contributor
- [docs] Fix grammar/verbiage on customization/themes page ([ref]) a contributor
- [docs] Change text for link ([ref]) a contributor
- [docs] Some grammar/text edits ([ref]) a contributor
- [docs] Suggested text changes ([ref]) a contributor
- [docs] Fix MuiThemeProvider documentation ([ref]) a contributor
- [docs] Fix TableRow persistent background when clicked ([ref]) a contributor
- [docs] Add an example with a decorator ([ref]) a contributor

#### Core

- [npm] Fix react-scrollbar-size issue ([ref]) a contributor
- [transitions] Add test coverage for the transition validation functions ([ref]) a contributor
- [eslint] enable flow's built-in types ([ref]) a contributor
- [test] Upgrade the docker versions ([ref]) a contributor

## 1.0.0-alpha.15
###### *May 23, 2017*

This release introduces an important change in the API and the implementation.
Each exposed component is wrapped with a `withStyles` Higher-order component.
This HOC has different responsibilities, the one you gonna be interested in is
regarding the `classes` property. Now, we consider the CSS as a public API.
You now have two way to customize absolutely all the CSS injected by Material-UI.
Either the instance level with the `classes` property or the class level with the
`overrides` theme property.

To learn more about it, have a look at the documentation.

### Breaking changes

- [core] Various fixes after using it on a real project ([ref]) a contributor
Apply the other properties (undocumented) on the root of the Menu.
- [core] Add a new classes property to all the components [ref] a contributor
If you where using the ref to access the internal of the component or native elements,
you gonna have to change your strategy, either use `innerRef` or `inputRef`.

#### Component Fixes / Enhancements

- [Typography] Add missing style ([ref]) a contributor
- [Dialog] create responsive HOC `withResponsiveFullScreen` ([ref]) a contributor
- [core] Remove usage of 'not-allowed' ([ref]) a contributor
- [Switch] Remove the blue flash of death ([ref]) a contributor
- [TextField] Fix the inputClassName property ([ref]) a contributor

#### Docs

- [docs] Enable flow on much more demos ([ref]) a contributor
- [docs] Better support IE11 ([ref]) a contributor
- [Tabs] Document that the index is required ([ref]) a contributor

#### Core

- [eslint] enforce import plugin rules ([ref]) a contributor
- [core] Change style API ([ref]) a contributor
- [eslint] Fit closer to airbnb ([ref]) a contributor
- [core] Upgrade the dependencies ([ref]) a contributor
- [core] Add prettier ([ref]) a contributor

## 1.0.0-alpha.14
###### *May 14, 2017*

### Breaking changes

- [Hidden] Remove one degree of freedom ([ref]) a contributor
- [Hidden] Logical fixes for up/down ([ref]) a contributor

#### Component Fixes / Enhancements

- [Icon] Add aria-hidden ([ref]) a contributor
- [Paper] Add elevation boundaries ([ref]) a contributor
- [Paper] Add a component property ([ref]) a contributor
- [Transition] Add flow proptypes ([ref]) a contributor
- [npm] Upgrade the recompose dependency ([ref]) a contributor
- [TextField] Add in support for multiline text fields ([ref]) a contributor
- [TextField] Second iteration on multilines ([ref]) a contributor

#### Docs

- [docs] Fix link to material-ui-icons ([ref]) a contributor
- [docs] Add a direct link to GitHub ([ref]) a contributor

#### Core

- [coverage] Remove the flow plugins as they were not needed ([ref]) a contributor
- [ButtonBase] Add test coverage for instance.focus ([ref]) a contributor
- [ButtonBase] Add test coverage for handleFocus ([ref]) a contributor
- [flow] Fix small issues ([ref]) a contributor

## 1.0.0-alpha.13
###### *May 8, 2017*

### Breaking changes

- [lint/flow] validate imports/exports with eslint and flow ([ref]) a contributor
Change some import:
```diff
-import { List, ListItem, ListItemText } from 'material-ui/List';
+import List, { ListItem, ListItemText } from 'material-ui/List';
```

- [Grid] Rename Layout to Grid ([ref]) a contributor
```diff
-import Layout from 'material-ui/Layout';
+import Grid from 'material-ui/Grid';
```

#### Component Fixes / Enhancements

- [Slide] Fix getTranslateValue for left & up cases ([ref]) a contributor
- [Hidden] Responsively hide content (js implementation) ([ref]) a contributor
- [Hidden] Fixes, demos, regression tests, and `only` functionality ([ref]) a contributor
- [Layout] Add a hidden property ([ref]) a contributor
- [Typography] Flow type ([ref]) a contributor

#### Docs

- [palette] Require color shape that matches defaults ([ref]) a contributor
- [docs] Document the Theme section ([ref]) a contributor
- [docs] Add a search bar ([ref]) a contributor
- [docs] Generate a summary of each section ([ref]) a contributor
- [docs] Start addressing documentation issues ([ref]) a contributor
- [docs] Hide the context implementation details ([ref]) a contributor

#### Core

- Expanding use of flow for propType, include flow types in package, add flow-typed ([ref]) a contributor
- [core] Fix flow propTypes generation issue ([ref]) a contributor
- [createShallow] Remove cleanup ([ref]) a contributor

## 1.0.0-alpha.12
###### *Apr 30, 2017*

Big thanks to the 11 contributors who are pushing the `next` branch forward.

### Breaking changes

- [Typography] Rename Text to Typography ([ref]) a contributor
- [Radio] Change checked color to primary ([ref]) a contributor

#### Component Fixes / Enhancements

- [Collapse] Add test coverage for wrapper ref ([ref]) a contributor
- [Collapse] Add test coverage for `handleEntered()` ([ref]) a contributor
- [Collapse] Add test coverage for `handleEntering()` ([ref]) a contributor
- [CardHeader] Subheader doesn't go to a new line if there's no avatar ([ref]) a contributor
- [SwitchBase] Add test coverage for `handleInputChange()` ([ref]) a contributor
- [Input] Reset for Safari (21751b293578f25675d415de766f77bd0178fc9c) a contributor
- [Theme] Reintroduce `muiThemeable` as `withTheme` ([ref]) a contributor
- [Modal] Fixes cannot revert back to original overflow when have multiple modals ([ref]) a contributor
- [style] Reset the font family where needed ([ref]) a contributor
- [consoleErrorMock] Add test coverage ([ref]) a contributor
- [Transition] Add test coverage for `shouldComponentUpdate()` ([ref]) a contributor
- [ModalManager] Add test coverage for removal of non-exiting modal ([ref]) a contributor
- [Tabs] Label text wrapping / font scaling ([ref]) a contributor
- [Tabs] Cancel throttled event callbacks ([ref]) a contributor
- [Tabs] Improve component lifecycle ([ref]) a contributor
- [material-ui-icons] add making index.js ([ref]) a contributor
- [breakpoints] up(‘xs’) should have a min-width of 0px ([ref]) a contributor

#### Docs

- [docs] Fix the example "Usage" to match new Button component ([ref]) a contributor
- [docs] Fix theme toggling ([ref]) a contributor
- [TextField] Add password example to docs ([ref]) a contributor
- [docs] Fix layout edit button (4b5fedf902704b5e3dd2dba63fc2263f11e975d0) a contributor
- [docs] Fix IE11 issue (6ad3354ec1a844d0f03bf890a5e73a7987179be7) a contributor

#### Core

- [material-ui-icons] Modernize the package ([ref]) a contributor
- [core] Also take the demo into account for the regressions tests ([ref]) a contributor

## 1.0.0-alpha.11
###### *Apr 14, 2017*

#### Component Fixes / Enhancements

- [Drawer] Proper placement for anchor other than left ([ref]) a contributor
- [ListItemAvatar] Fix & refactor ([ref]) a contributor
- [style] Add missing blueGrey colors ([ref]) a contributor
- [ButtonBase] Change tests to use faketimers ([ref]) a contributor
- [ButtonBase] Add test coverage for handleKeyDown ([ref])
- [Tabs] Add scrollable behavior ([ref]) a contributor
- [Modal] Test focus ([ref]) a contributor
- [Chip] Add MuiChip to MUI_SHEET_ORDER ([ref]) a contributor
- [Collapse] Add test coverage for `handleExiting()` ([ref]) a contributor
- [Modal] Add test coverage for `handleDocumentKeyUp()` ([ref]) a contributor
- [Popover] Add test coverage for `handleRequestTimeout()` ([ref]) a contributor

#### Docs

- [package.json] Add test:unit:grep ([ref]) a contributor
- [docs] Fix build:docs command ([ref]) a contributor

#### Core

- [utils] Remove throttle ([ref]) a contributor
- [react] Upgrade to React@15.5.3 ([ref]) a contributor
- [core] Remove one babel transform as require the Symbol polyfill ([ref]) a contributor
- [core] Add missing babel-runtime dependency ([ref]) a contributor
- [core] Random small fixes ([ref]) a contributor
- [test] Makes sure argos run even if diff fails ([ref]) a contributor

## 1.0.0-alpha.10
###### *Apr 6, 2017*

We are continuing investing in the documentation and the test suite.

Visual regression tests are now sent to [argos-ci](https://www.argos-ci.com/mui-org/material-ui).
Thanks a contributor for increasing the test coverage of 1% since the last release (95.23%).
Thanks a contributor for fixing the inconsistency of the API and improving the API.

### Breaking changes

- [core][docs] Invert negative bool props ([ref]) a contributor

```diff
// Paper
-rounded
+square

// BottomNavigation
-showLabel
+showLabels

// Button, IconButton, Switch
-ripple
+disableRipple

// Modal, Dialog
-backdropVisible
+backdropInvisible

-backdrop
+disableBackdrop

-hideOnBackdropClick
+ignoreBackdropClick

-hideOnEscapeKeyUp
+ignoreEscapeKeyUp

// Backdrop
-visible
+invisible

// ListItem
-gutters
+disableGutters

// InputLabel, TextFieldLabel
-animated
+disableAnimation

// TableCell, List
-padding
+disablePadding

// Inputn
-underline
+disableUnderline

// CardAction
-actionSpacing
+disableActionSpacing

// CardHeader
-subhead
+subheader
```

#### Component Fixes / Enhancements

- [TextField] Forward name props to the input ([ref]) a contributor
- [MuiThemeProvider] Add test for for componentWillUpdate ([ref]) a contributor
- [styles.breakpoints] Add test for `only()` calling 'xl' ([ref]) a contributor
- [Menu] Add tests for handleEnter() ([ref]) a contributor
- [transitions] Add test coverage for getAutoHeightDuration ([ref]) a contributor
- [Popover] Add test for getoffset ([ref]) a contributor
- [breakpoints] Fix down function, eliminate overlap ([ref]) a contributor

#### Docs

- [docs] Add missing prop descriptions to all components ([ref]) a contributor
- [docs] Link version number to release notes ([ref]) a contributor
- [docs] Link between sections ([ref]) a contributor
- [docs] Add a 'edit this page' button ([ref]) a contributor
- [docs] Display the current version ([ref]) a contributor
- [docs] Upgrade the dependencies (567a35ea3d2aa634a3072fb8b0151c9890551447) a contributor

#### Core

- [test] Fix import paths for theme and MuiThemeProvider ([ref]) a contributor
- [test] Add argos-ci ([ref]) a contributor
- [test] Add HTML reporting of coverage from npm ([ref]) a contributor
- [TouchRipple] Remove react-addons-transition-group ([ref]) a contributor
- [core] Do not output any .map file ([ref]) a contributor

## 1.0.0-alpha.9
###### *Apr 1, 2017*

#### Component Fixes / Enhancements

- [Tab] Add labelClassName property ([ref]) a contributor
- [test] Fix absolute path in createShallow (444c60392550fe73bb3492ba0ebb63473c73162a) a contributor
- [material-ui-icons] Reinstate README and update scripts, update installation.md ([ref]) a contributor
- [Input] Add test for focus() ([ref]) a contributor
- [Input] Add test for componentDidMount() ([ref]) a contributor
- [RadioGroup] Add tests for edge cases ([ref]) a contributor
- [RadioGroup] Add missing teardown in test (8005d9d9b98ed58a041a9e49931fd88cb48687e2) a contributor
- [Ripple] Add a new test for the unmount logic ([ref]) a contributor

#### Docs

- [docs] Add API menu and demo button ([ref]) a contributor
- [docs] Link to the Collapse documentation ([ref]) a contributor
- [docs] Fix api.md indentation ([ref]) a contributor

#### Core

- [core] Upgrade the dev dependencies ([ref]) a contributor
- [test] Takes the Menu as an example in the test documentation (d13607581dc2bf6c86e88721c2d177b8b8b2d004) a contributor
- [Layout] Extract requireProp to utils ([ref]) a contributor


## 1.0.0-alpha.8
###### *Mar 25, 2017*

A big thanks to a contributor for increasing the test coverage by 4%.
We are now at 93.53%. That's pretty great.

#### Component Fixes / Enhancements

- [Chip] Add tests for handleKeyDown for Chip module ([ref]) a contributor
- [Chip] Add tests for onRequestDelete ([ref]) a contributor
- [Chip] Alignements issue on children, affecting safari only ([ref]) a contributor
- [Dialog] Test transition prop not a function ([ref]) a contributor
- [DialogTitle] Test scenario where children are a string ([ref]) a contributor
- [Drawer] Remove unreachable code in `getSlideDirection` ([ref]) a contributor
- [FormControl] Add tests for internal functions ([ref]) a contributor
- [FormGroup] Add spec ([ref]) a contributor
- [IconButton] Add test for rendering Icon children ([ref]) a contributor
- [Layout] Backport a fix at Doctolib for Chrome ([ref]) a contributor
- [Layout] Revise default value for aligns-items ([ref]) a contributor
- [List] Making list meet Material Guidelines ([ref]) a contributor
- [style] Expose createStyleSheet to reduce boilerplate ([ref]) a contributor
- [style] Expose the between breakpoints helper ([ref]) a contributor
- [TableSortLabel] Add spec ([ref]) a contributor
- [test] Expose the test helpers ([ref]) a contributor
- [TouchRipple] Add tests for edge cases ([ref]) a contributor

#### Docs

- [docs] Use material-ui-icons package ([ref]) a contributor

#### Core

- [SvgIcons] Update build ([ref]) a contributor

## 1.0.0-alpha.7
###### *Mar 12, 2017*

#### Component Fixes / Enhancements

- [Slide] Fix displaying when in=false at first ([ref]) a contributor
- [Ripple] Improve the animation ([ref]) a contributor
- [color] Add missing blueGrey color ([ref]) a contributor
- [Table] Fix paddings according to guidelines ([ref]) a contributor
- [Table] Replace font icon to svg icon in sort label ([ref]) a contributor
- [Table] Add visual regression tests ([ref]) a contributor
- [Button] Use faded text color for hover state ([ref]) a contributor

#### Docs

- [docs] Add a Color section ([ref]) a contributor
- [docs] Add information to typography ([ref]) a contributor

#### Core

- [test] Server-side render some element to be sure ([ref]) a contributor
- [npm] Add correct extension ([ref]) a contributor
- [core] Rename travis to circle as we migrated (e7fba22bd19f82f5489cb52eaaaaff23f2f57939) a contributor
- [core] Fix docs:start command on Windows ([ref]) a contributor
- [core] Upgrade the npm dependencies ([ref]) a contributor

## 1.0.0-alpha.6
###### *Feb 26, 2017*

#### Core

- [core] Fix component wrong propType (03f0fdc627951b5ddd3b28bd1a4cbdcee96f2a1c) a contributor

## 1.0.0-alpha.5
###### *Feb 26, 2017*

#### Core

- [core] Fix propTypes usage (9a220173a59e51108f7ee9d059a312f174113ac2) a contributor

## 1.0.0-alpha.4
###### *Feb 26, 2017*

#### Component Fixes / Enhancements

- [Button] Fix boxSizing when not rending a native button ([ref]) a contributor
- [Divider] Fix negative margin causes overflow/scrollbars ([ref]) a contributor
- [LinearProgress] Add an accessibility property ([ref]) a contributor
- [Text] Add more option to the align property ([ref]) a contributor
- [icon-builder] Update to generate standalone package ([ref]) a contributor
- [style] transitions theme API reworked ([ref]) a contributor
- [svg-icons] Change target package name ([ref]) a contributor
- [transitions] Fix an unknown property warning ([ref]) a contributor
- [transitions] Fix allowing fraction numbers as delay/duration ([ref]) a contributor

#### Docs

- [docs] Use webpack 2 & dll bundle ([ref]) a contributor
- [docs] Improve the user experience on mobile ([ref]) a contributor
- [docs] Fix the Table examples on mobile (425d8ed47e0282b8c0409517c53e00ef61374b02) a contributor
- [docs] Add an API section ([ref]) a contributor
- [docs] Normalize the container property ([ref]) a contributor

#### Core

- [core] Fix typos in styles/transitions pointed out in issue ([ref]) a contributor
- [core] Lightweight the build ([ref]) a contributor
- [core] Add exports to index.js for inclusion in webpack bundle ([ref]) a contributor
- [test] Integration of test suite to run on BrowserStack ([ref]) a contributor
- [test] Bump vrtest version for exit code fix (1831aa76fe72e9b22a0b82f2a360f860ca89fdce) a contributor

## 1.0.0-alpha.3
###### *Feb 12, 2017*

#### Component Fixes / Enhancements

- [Button] Make the node isRequired ([ref]) a contributor
- [TextField] value propType ([ref]) a contributor
- [TextField] Fix width issue ([ref]) a contributor
- [TextField] Add an inputProps property ([ref]) a contributor
- [Checkbox] Not selecting label text on quick clicks ([ref]) a contributor
- [Tabs] Add a disabled property ([ref]) a contributor
- [Paper] Rename zDepth -> elevation everywhere ([ref]) a contributor

#### Docs

- [docs] Add simple example in the Badge API ([ref]) a contributor
- [docs] Add a Drawer section ([ref]) a contributor

#### Core

- [core] Simplify test suite and use vrtest for regressions ([ref]) a contributor
- [core] Prefix stylesheet names to prevent collisions ([ref]) a contributor
- [core] Remove stringOrNumber propTypes ([ref]) a contributor

## 1.0.0-alpha.2
###### *Feb 7, 2017*

One year from now, we were struggling with removing all the mixins from the project.
Now, it's about rewriting all our components.
We gonna try doing frequent alpha releases to keep some intertie. At least once per week would be good.
As always, we are keeping the [documentation](https://material-ui.com) up to date.

#### Component Fixes / Enhancements

- [Badge] Port the Badge Component ([ref]) a contributor
- [Layout] Warn about wrong usage of the item & container combination ([ref]) a contributor
- [Layout] Explicit the box-sizing dependency ([ref]) a contributor
- [Drawer] Open/close animation easing and timing ([ref]) a contributor

#### Docs

- [docs] Add a composition section ([ref]) a contributor
- [docs] Explain how to use the visual regression tests ([ref]) a contributor
- [docs] Improve the Server Rendering section ([ref]) a contributor

## 1.0.0-alpha.1
###### *Jan 28, 2017*

This is the first public alpha release. It's still work in progress.
People will be able to start giving us feedback with this release.
Please keep in mind that [semver](https://docs.npmjs.com/getting-started/semantic-versioning) won't be respected between pre-releases.
In other words, the API will change if we need to.

## 0.16.7
###### *Jan 15, 2017*

A big thanks to the 20 contributors who are making this release possible.

#### Component Fixes / Enhancements

- [DropDownMenu] Add keyboard accessibility ([ref]) a contributor
- [EnhancedButton] Remove unnecessary hack, improving overall performance ([ref]) a contributor
- [FloatingActionButton] Fix thin white border ([ref]) a contributor
- [IconButton] Fix a onTouchStart error ([ref]) a contributor
- [IconButton] Fix hoveredStyle prop override style prop ([ref]) a contributor
- [IconMenu] Fix React warning ([ref]) a contributor
- [Menu] Add onFocusIndexChange property ([ref]) a contributor
- [Menu] Fix support of any type of children ([ref]) a contributor
- [style] Shorthand syntax for a color object ([ref]) a contributor
- [style] Fix user-agent all with display flex ([ref]) a contributor
- [Tab] Allow overriding button style on tabs ([ref]) a contributor
- [Tabs] Fix a regression ([ref]) a contributor
- [Table] Add an integration tests ([ref]) a contributor
- [Table] Fix TableBody selectedRows state ([ref]) a contributor
- [Table] Remove useless padding ([ref]) a contributor
- [TableBody] Fix row selection re-render ([ref]) a contributor
- [test] Fix typo in the iOSHelpers.spec.js ([ref]) a contributor

#### Docs

- [docs] Add payment components to Related projects ([ref]) a contributor
- [docs] Add showcase for "humorista.org" ([ref]) a contributor
- [docs] Fix broken link (b7d9a373320b49f62e47f4e2e5ca4aa882265904) a contributor
- [docs] Fix spelling mistake in PropTypeDescription.js ([ref]) a contributor
- [docs] Fix typo ([ref]) a contributor
- [docs] It is exciting ([ref]) a contributor
- [Tabs] Fix typo in initialSelectedIndex prop description ([ref]) a contributor
- [withWidth] Fix typo in the withWidth.spec.js ([ref]) a contributor

#### Core

- [test] Use simpler assert API (e017d365f45b07933e8b896f95d6d1455b666516) a contributor

## 0.16.6
###### *Dec 25, 2016*

We are releasing sooner than we use to for this **special day** :christmas_tree::gift:.
17 contributors are making that last release of the year possible.

2016 has been an exceptional year for Material-UI.
- We went from 40k to 180k [downloads](https://npm-stat.com/charts.html?package=material-ui&from=2014-12-24&to=2016-12-25) a month. :package:
- We went from 12k to 22k [stars](http://www.timqian.com/star-history/#mui-org/material-ui). :star:

That wouldn't have been possible without this awesome community.
**Thank you!**

But this's just the beginning, some [exciting stuff](https://github.com/mui-org/material-ui/blob/master/ROADMAP.md) is coming in 2017 :sparkles:.
You can preview a **very early** version of the `next` branch following [this link](https://material-ui-next.com).

#### Component Fixes / Enhancements

- [IconButton] Add a hoveredStyle property ([ref])
- [Menu] Add a dividerStyle property ([ref])
- [Menu][DropDownMenu][SelectField] Add menuItemStyle and menuItemSelectedStyle properties ([ref])
- [Popover] Fix ghost clicks in onRequestClose ([ref])
- [Popover] Fix bad positioning on IOS devices ([ref])
- [Popover] Revert the latest PR following a regression ([ref])
- [Stepper] Allow custom step connector ([ref])
- [Stepper] Fix content container's height expantion ([ref])
- [TimeDisplay] Inherit text color from theme ([ref])
- [TouchRipple] Fix issue [ref] ([ref])

#### Docs

- [AutoComplete] Add a controlled example ([ref])
- [Slider] Add onChange callback signatures to docs ([ref])
- [TextField] Add callback signatures to docs ([ref])
- [docs] Add link to babel-plugin-material-ui ([ref])
- [docs] Node is written mostly in C++, not in C ([ref])
- [docs] Remove redundant words ([ref])
- [docs] Add showcase item - Realty Advisors Elite ([ref])

#### Core

- [core] Add support for Webpack 2/Rollup tree shaking in `svg-icons` sub module ([ref])

## 0.16.5
###### *Dec 9, 2016*

This is another release improving the stability of `v0.16.x`.

#### Component Fixes / Enhancements

- [AutoComplete] Add an onClose callback property ([ref])
- [AutoComplete] Fix the controlled behavior ([ref])
- [DatePicker] Auto switch the view when a year is selected ([ref])
- [DropDownMenu] Add an onClose callback property ([ref])
- [DropDownMenu] Do not wrap below dropdown menu ([ref])
- [EnhancedButton] Fix an accessibility issue ([ref])
- [EnhancedButton] Only apply type when needed ([ref])
- [IconMenu] Add listStyle prop ([ref])
- [IconMenu] Fix controlled IconMenus to honor onRequestChange ([ref])
- [MenuItem] Add right padding when there is icon ([ref])
- [Popover] Add the missing zIndex ([ref])
- [List] Fix padding styles object ([ref])
- [SelectField] Scroll wheel event bubbling to parent container ([ref])
- [StepLabel] Address a box model issue ([ref])
- [SelectField] Add listStyle prop ([ref])
- [TextField] Fix errorStyle priority ([ref])
- [TextField] Add a floatingLabelShrinkStyle property ([ref])
- [autoprefixer] Fix a style issue with user agent all and display flex ([ref])
- [makeSelectable] Fix missing check for existence of onChange ([ref])

#### Docs

- [docs] Add a Q&A section around the next branch ([ref])
- [docs] Fix typo with sentence for AutoComplete ([ref])
- [docs] Fix origin documentation ([ref])
- [docs] Fix Linear Progress Prop Documentation ([ref])
- [docs] Fix a scroll issue on (iOS) (a12dca847af6833dbf671e48c736047d6909ec53)

#### Core

- [core] Apply 3 different fixes ([ref])

## 0.16.4
###### *Nov 17, 2016*

#### Component Fixes / Enhancements

- [npm] Rollback the react dependency path to `v15.0.0` (417913e41fbc3366c6997258263270c6d7465c1a)

## 0.16.3
###### *Nov 17, 2016*

This release is intended to solve an [issue]([ref]) with `react-tap-event-plugin` following the release of React `v15.4.0`.

#### Component Fixes / Enhancements

- [ListItem] Fix hover on touch devices ([ref])
- [core] include `react-tap-event-plugin@^2.0.0` for `react@^15.4.0` ([ref])
- [core] Add support for Webpack 2/Rollup tree shaking ([ref])

#### Docs

- [docs] Upgrade React to v15.4.0 ([ref])

## 0.16.2
###### *Nov 13, 2016*

This is another release improving the stability of `v0.16.x` while we are working on get `next` out of the door.

#### Component Fixes / Enhancements

- [AutoComplete] Fire onUpdateInput when an item from the dropdown is selected ([ref])
- [AutoComplete] Fix Popover's style overriding popoverProps ([ref])
- [Card] Add closeIcon and openIcon for customizability ([ref])
- [FloatingActionButton] Fix regression with n children ([ref])
- [GridList] Add the support for cellHeight="auto" ([ref])
- [GridTitle] Add a titleStyle property ([ref])
- [IconMenu] Change IconMenu to conditionally merge button styles ([ref])
- [IE] Remove the unsupported initial property ([ref])
- [MenuItem][ListItem] Allow overriding hoverColor ([ref])
- [ListItem] Fix an issue with the controlled behavior ([ref])
- [ListItem] Clear hover state if componet get's disabled ([ref])
- [Popover] Fix support for invalid `anchorEl` ([ref])
- [RaisedButton] Fix hover on touch devices ([ref])
- [Stepper] Fix children count method ([ref])
- [Stepper] Add iconContainerStyle to StepButton and StepLabel ([ref])
- [Tabs] Fix Firefox height issue (bf25bc118523b359bba5a5540205174a1c2d9e27)
- [Table] Warning on rendering attempt of unsupported child ([ref])
- [TextField] Add ability to style label color when a value is present ([ref])
- [TextField] Fix wrong style behing applied to div elements ([ref])
- [TextField] Fix floatingLabelFocusStyle when floatingLabelFixed is true ([ref])
- [TextField] Remove the isClean logic ([ref])
- [TimePicker] Fix `autoOk` closing the dialog too early ([ref])
- [ToolbarGroup] Fix vertical alignment ([ref])
- [ToolbarTitle] Take font family from base theme ([ref])
- [Toggle] Fix label propTypes from `string` to `node` ([ref])

#### Core

- [npm] Upgrade the dependencies ([ref], [ref])

#### Docs

- [docs] Add one more resource around the style migration (0d375d6271a2c65e6e608dde28ee4ca55defd81b)
- [docs] Add a note regarding other properties ([ref])
- [docs] Add redux-form in the Related projects section (3e10f203bc3a7d79f94011586c134b6e17a69016)
- [docs] Add CReMa in the Related projects section ([ref])


## 0.16.1
###### *Oct 18, 2016*

This is a small release improving the stability of `v0.16.x`.

#### Component Fixes / Enhancements

- [ClickAwayListener] Improve the propTypes definition (2d99b2d66f0a895389f61e866c8840abebcf2b72)
- [DropDownMenu] Fix usage of null child ([ref])
- [FloatingActionButton] Set touch flag in handleTouchEnd ([ref])
- [FloatingActionButton] Fix overriding the style property on the children ([ref])
- [IconMenu] Updating error message for IconButton ([ref])
- [IconMenu] Makes the warning message more explicit ([ref])
- [Menu] Fix the key theme used for the selectedTextColor ([ref])
- [MenuItem] Add min-height to MenuItem to allow null options in SelectItem (11639b02e62cc60861582eb9c1516e1fe46d5ccb)
- [Popover] Making sure Popover has correct position ([ref])
- [Popover] Add missing animated=false ([ref])
- [RadioButtonGroup] Modifying `selected` initial value check to account for falsy value ([ref])
- [RaisedButton] Add a overlayStyle property (c16147d9eb81a69a82f88d21fb0d7a356b95e2af)
- [RefreshIndicator] Fix Unknown props react warning ([ref])
- [Tabs] Add tabTemplateStyle prop to Tabs ([ref])
- [TableFooter] Render the children independently of adjustForCheckbox ([ref])
- [TableRowColumn] Revert Tooltip visible with TableRowColumn ([ref])
- [TextField] Fix a failing test with the controlled behavior ([ref])
- [TextField] Fix leaking appearance property on a div ([ref])
- [withWidth] Fix the SSR reconciliation ([ref])

#### Core

- [GitHub] Improve ISSUE_TEMPLATE to ask for a running snippet ([ref])
- [npm] Upgrade the dependencies ([ref])

#### Docs

- [docs] Add LireLactu to the showcase ([ref])
- [docs] Document the muiThemeable HOC ([ref])
- [docs] Fix non-compiling example code on Themes page ([ref])


## 0.16.0
###### *Oct 3, 2016*

This release contains a ton of bug fixes and small improvements :boom:.

We have **shifted goals** for `v0.16.0`.
Across a number of issues over the last ~5 months we have been telling people that certain improvements are coming in `v0.16.0` ranging from performance to component API issues and more.
Those improvements are coming with the `next` branch :sparkles:.
We are switching in goal so we can release changes more **often**.

Regarding going forward, this is likely to be the last `minor` release using the **inline-style** approach.
We are migrating all the components to a **CSS-in-JS** approach on the `next` branch.

For more details, you can have a look a the [next milestone](https://github.com/mui-org/material-ui/milestone/14) as well as the [next project](https://github.com/mui-org/material-ui/projects/1)

:warning: New features based on the `master` branch (inline-style) have low priority and will most likely not be reviewed nor merged.

#### Component Fixes / Enhancements

- [Card] Fix unused property subtitleColor ([ref])

#### Core

- [Core] Use lodash.merge/throttle for faster require() ([ref])

#### Docs

- [docs] Add a single line example for GridLists ([ref])
- [docs] Add react-dnd (7e1d9d3d1d61a3ee8e6dbf57cd2261754a3285f3)
- [docs] Add Casalova to the showcase (7c0df3be32813ddb003cd47b6529431f3cd41679)

## 0.16.0-rc2
###### *Sep 24, 2016*

##### Breaking Changes

- [TimePicker] Remove the call to onDismiss when already calling onAccept ([ref])

#### Component Fixes / Enhancements

- [AppBar] Fix onTouchTap handler ([ref])
- [AutoComplete] Add popoverProps to pass to Popover ([ref])
- [DatePicker] Improve the RTL support ([ref])
- [DatePicker] Improve the i18n support ([ref])
- [IconButton] Remove dead code ([ref])
- [Popover] Fix a callback leak ([ref])
- [RaisedButton] Add a buttonStyle property ([ref])
- [Switch] Add thumbSwitchedStyle and trackSwitchedStyle ([ref])
- [Snackbar] Fix the element covering up 100% width of the screen ([ref])
- [Snackbar] Add a contentStyle property ([ref])
- [Tabs] Fix an edge case where children and value props change ([ref])
- [Tabs] Fix onChange bubbling ([ref])
- [TimePicker] Fix a conflict with box-sizing reset (5529138)
- [withWidth] Compute the width as soon as possible ([ref])

#### Docs

- [AppBar] Add a composition example ([ref])
- [RaisedButton] Update file upload example ([ref])
- [docs] Add material-ui-chip-input to related projects ([ref])
- [docs] Add material-auto-rotating-carousel to related projects ([ref])
- [docs] Explicit the prerequisites section to required knowledge ([ref])
- [docs] Update the server-rendering section ([ref])

#### Core

- [core] Add babel-runtime to the release ([ref])
- [core] Use the ^15.0.0 as a dependency for React ([ref])
- [npm] Upgrade the dependencies ([ref])

## 0.16.0-rc1
###### *Sep 8, 2016*

##### Breaking Changes
- [Badge] Swapped primary and accent colors ([ref])
- [CircularProgress] The API has become more flexible and straightforward. `size` attribute now means the outer diameter in pixels. Line thickness is variable and should be defined via the `thickness` attribute. Default margins are eliminated. If you'd like to upgrade your existing app without changing the actual sizes of your `CircularProgress` components, here are the formulas:
```js
newSize = 59.5 * oldSize;
thickness = 3.5 * oldSize;
margin = (oldSize < 0.71) ?
  ((50 - 59.5 * oldSize) / 2) :
  (5.25 * oldSize);
```
Examples:
```
// Before:
<CircularProgress />
<CircularProgress size={2} />

// After:
<CircularProgress size={59.5} style={{margin: 5.25}} /> // Thickness is 3.5 by default
<CircularProgress size={119} thickness={7} style={{margin: 10.5}} />
```
([ref])
- [core] Wrap the `propTypes` definitions so they can be removed in production ([ref])
- [core] Remove the deprecated code ([ref])
- [List] Rename MakeSelectable to makeSelectable ([ref])

#### Component Fixes / Enhancements

- [BottomNavigation] Fix SVG icon positioning ([ref])
- [Buttons] Reset hover state when disabled prop is changed ([ref])
- [CardHeader] Fixes warning: Unknown props titleColor (0e787c7)
- [Checkbox] Tweak the transition to allow different shapes ([ref])
- [DatePicker] Improve dark theme support ([ref])
- [DatePicker] Changes opacity of disabled day-buttons ([ref])
- [EnhancedTextarea] Guard for if scrollHeight is not present ([ref])
- [FloatingActionButton] Reset hover state when disabled prop is changed ([ref])
- [IconMenu] Warn when not providing an IconButton to iconButtonElement ([ref])
- [NestedList] Prevent rendering the children when the nested list is hidden ([ref])
- [Popover] Prevent creating multiple timeouts when popover is closing ([ref])
- [ListItem] Fix primaryTogglesNestedList not working with checkbox ([ref])
- [RaisedButton] Fixes warning: Unknown props on <button> ([ref])
- [RefreshIndicator] Passing other props to the root element ([ref])
- [RTL] Add a new directionInvariant property ([ref])
- [TableRowColumn] Tooltip visible with TableRowColumn ([ref])
- [TextField] Better support for type=search ([ref])

#### Docs

- [docs] Fix 404 links ([ref])
- [examples] Move to own repositories ([ref])
- [showcase] Add some new projects ([ref], [ref])

#### Core

- [Slider] Clean up the implementation ([ref])
- [test] Reduce the noise when running the test suite (ea2538e)

## 0.15.4
###### *Aug 11, 2016*

#### Component Fixes / Enhancements
- [BottomNavigation] Initial implementation ([ref])
- [DropDownMenu] Revert the commit causing a regression in 0.15.3 (#f76302e)
- [Snackbar] Add the material fontFamily ([ref])
- [ListItem] New property open to toggle nested list ([ref])
- [Slider] Fix an issue where not updating when max prop changes ([ref])
- [Slider] Fix more warnings introduced by React v15.3.0 ([ref])

#### Docs
- [js] Explain the ECMAScript `stage-1` dependencies of the examples ([ref])

## 0.15.3
###### *Jul 31, 2016*

This release is mostly about bug fixes. All the new warnings introduced by React
v15.2.1 and v15.3.0 should be addressed in this version.

##### Breaking Changes

- Remove a workaround regarding the context propagation as it was fixed in the React Core.
Upgrade to React v15.2.1 if you are affected. ([ref])

#### Component Fixes / Enhancements
- [AutoComplete] Add a textFieldStyle property ([ref])
- [AutoComplete] Call onNewRequest once the animation is done ([ref])
- [Card] Fix bottom padding ([ref])
- [Chip] Fix invalid `labelColor` being passed ([ref])
- [DropDownMenu] Display the first item in case there's no one with the corresponding value ([ref])
- [FlatButton] Merge styles prop for FontIcon node ([ref])
- [GridList] Fix RTL alignment ([ref])
- [List] Prefix the style properties (#1cb0617)
- [ListItem] Trigger onNestedListToggle callback after state update ([ref])
- [ListItem] Fix incorrect nestedLevel ([ref])
- [Menu] TypeError: key is undefined ([ref])
- [MenuItem] Add cursor pointer back to the menu items ([ref])
- [Popover] Forward the animation property to this component ([ref])
- [RadioButtonGroup] Fix propTypes to accept anything ([ref])
- [RaisedButton] Fix the icon style override (#4f2fd22)
- [React] Fix more invalid props warning ([ref], [ref], [ref], [ref])
- [Snackbar] Change the action's PropType to node ([ref])
- [TextField] False should be a valid value ([ref])

#### Core
- [dependencies] Update to the latest release version ([ref])
- [eslint] Find new rules with ease ([ref])
- [react] Fix the warnings of the latest release v15.3.0 ([ref])

#### Docs
- [ROADMAP] Remove old addressed issues ([ref])
- [ROADMAP] Update to what the core team is working on ([ref])
- [docs] Replaces images on Card page with hosted images ([ref])
- [showcase] Add https://www.spouti.com ([ref])

## 0.15.2
###### *Jul 7, 2016*

During the release of 0.15.1 something went teribly wrong :sweat_smile: and some
commits were left out even though they were mentioned in the changelog. This release
includes the missing commits and some extra.

##### Deperecations
- [Buttons] Deprecate linkButton property ([ref])

##### General
- [React] Upgrade React to `v15.2.0` ([ref], [ref], [ref])
- [Docs] Don't document standard DOM events ([ref])
- [Form Components] Set `cursor:not-allowed` style when disabled ([ref])
- [Styles] Upgrade the inline-style-prefixer dependency to v2 ([ref])
- [Styles] Check for nulls for RTL ([ref])

##### Browser support

Our support for IE and Safari improved in this release.
Thanks a contributor, a contributor, a contributor and a contributor for their effort.

#### Component Fixes / Enhancements
- [AppBar] Improve props checking to be more resilient ([ref])
- [AutoComplete] Use the right dataSource key ([ref])
- [Badge] Fixed incorrect color usage (primary/accent were swapped) ([ref])
- [Button] Never allow a disabled button to be in a hovered state ([ref])
- [Button] Improve the propType definition for the label ([ref])
- [Chip] Add to the index ([ref])
- [ClickAwayListener] Add better support for IE11 ([ref])
- [DatePicker] Expose dialog container style ([ref])
- [DatePicker] Fix year overflow ([ref])
- [DropDownMenu] Remove Synthetic Event from pooling when used asynchronously ([ref])
- [EnhancedButton] Fix href style ([ref])
- [FlatButton] Add a condition to check for zero in the label warning ([ref])
- [LinearProgress] Fix calculating of getRelativeValue ([ref])
- [ListItem] Fix error with props access in state assignment for ie9/10 ([ref])
- [ListItem] Make the dark theme follow more closely the material spec ([ref])
- [MenuItem] Allow styles on lefticon in non-desktop mode ([ref])
- [RadioButton] Changed the value type to any ([ref])
- [RadioButtonGroup] Fix error with props access in state assignment for ie9/10 ([ref])
- [RaisedButton] Fix the `fullWidth` regression ([ref])
- [RenderToLayer] Fix an internal issue with React ([ref])
- [SelectField] Make the maxHeight prop to pass down to DropDownMenu ([ref])
- [Slider] Add a sliderStyle property ([ref])
- [Slider] Add support for vertical/reversible sliders ([ref])
- [Stepper] Fix transition bug in safari ([ref])
- [SvgIcon] Add support for color attribute ([ref])
- [SvgIcon] Add themeable color ([ref])
- [SvgIcon] Remove unused style assignment ([ref])
- [TextField] Keep spreading properties when children is set ([ref])
- [TextField] Fix multi-line overflow ([ref])

## 0.15.1
###### *Jun 16, 2016*

##### Breaking Changes
- [Avatar] Now uses `img` instead of `div` ([ref])
- [DatePicker] `className` prop is now set on the root element instead of being passed down ([ref])
- [Drawer] Changed muiTheme key name from navDrawer to drawer ([ref])
- [SelectField] Move {...other} spread props from DropDownMenu to Textfield as part of ([ref])

##### New Component
- [Chip] First implementation ([ref])

##### General
- [Examples] Simplify the examples ([ref])
- [Core] Upgrade EventListener dependency ([ref])
- [Core] Upgrade some npm dependencies ([ref])
- [Core] Remove react-addons-update dependency ([ref])
- [Core] Move to the normal lodash ([ref])
- [Docs] Use `copy-webpack-plugin` for dev ([ref])
- [Icon Builder] Add muiName to generated SvgIcons ([ref], [ref])
- [Icon Builder] Fix SvgIcon require path to icons generated with --mui-require absolute ([ref])
- [Themes] Fix MuiThemeProvider default theme ([ref])
- [withWidth] Accept width optional parameter ([ref])
- [eslint] Add a mocha plugin to enforce good practices ([ref])

#### Component Fixes / Enhancements
- [AppBar] Add `iconStyleLeft` prop ([ref])
- [AppBar] Fix a styling regression ([ref])
- [AutoComplete] Add text and value field keys for objects list dataSource ([ref])
- [AutoComplete] Fix filter property leaking ([ref])
- [AutoComplete] Fix first item selection on keyboard focus ([ref])
- [AutoComplete] Use sublime text like search instead of Levenshtein Distance for fuzzy search ([ref])
- [Avatar] Fix a layout regression ([ref])
- [Avatar] Remove the border ([ref])
- [Button] Save some bytes on the production build ([ref])
- [DatePicker] Added className prop to DatePicker ([ref])
- [DatePicker] Fix layout when used with border-box ([ref])
- [DatePicker] Fix the issue about onDismiss function will fire by handleTouchTapOk ([ref])
- [DatePicker] Fix `weekTitleDayStyle` ([ref])
- [Drawer] Fix muiTheme key name ([ref])
- [DropDownMenu] Add an animated property ([ref])
- [DropDownMenu] Add check if there is onChange prop before calling it ([ref])
- [EnhancedButton] Fix not setting focus when keyboardFocused prop set ([ref])
- [FlatButton] Fix Icon color prop issue ([ref])
- [FloatingActionButton] Fix SvgIcon fill color ([ref])
- [FontIcon] Prevent parent components from overriding icon's `color` property ([ref])
- [IconMenu] Add an animated property ([ref])
- [ListItem] Fix theme not propagating on update ([ref])
- [Menu] Add basic hotkey-focusing feature ([ref])
- [Menu] Fix theme not propagating on update ([ref])
- [MenuItem] Fix theme not propagating on update ([ref])
- [Picker] Disable userSelect on TimePicker and DatePicker ([ref])
- [Pickers] Add some test regarding the expect value property ([ref])
- [Popover] Fix typo from innerWith to innerWidth ([ref])
- [RaisedButton] Don't override SvgIcon color prop ([ref])
- [RaisedButton] Respect theme fontSize ([ref])
- [RenderToLayer] Cleanup ([ref])
- [SelectField] Add callback signatures to docs and improve other props ([ref])
- [SelectField] Add support for `floatingLabelFixed` prop ([ref])
- [SelectField] Fix errorText position when no value selected ([ref])
- [Snackbar] Add a new test and fix consecutive updates leading to displaying old message ([ref])
- [Stepper] Add more tests and fix an issue with `StepButton` event handlers ([ref])
- [Stepper] Fix vertical stepper on mobile ([ref])
- [Tabs] Fixes tabindex ([ref])
- [TextField] Fix `floatingLabelText` intercepting click events ([ref])
- [Timepicker] Add explicit box-sizing to Clock component ([ref])
- [TimePicker] Expose two TimePickerDialog style props ([ref])
- [TimePicker] Fix auto reset of time on window resize ([ref])
- [TimePicker] Remove some dead code ([ref])

##### Deperecations
- [SelectField] Deprecate selectFieldRoot prop and replace with menuStyle ([ref])

## 0.15.0
###### *May 5, 2016*

Please read through the alpha and beta releases of 0.15.0 too as their changes are not listed here.

##### General
- [Core] Add a `withWidth` HOC ([ref])
- [Core] Use named imports for createClass, Component & PropTypes ([ref])
- [Core] Update dependencies and remove a couple of unneeded ([ref])
- [eslint] Use the js format instead of the yaml one ([ref])
- [codemod] Improve the path migration ([ref])
- [codemod] Add a babel transpilation for npm ([ref])
- [Tests] Refactor karma tests, add JSDOM for node tests and improve coverage ([ref])
- [Tests] Add basic README for test setup ([ref])
- [colorManipulator] Prevent illegal color values ([ref])
- Added the following eslint rules:
  1. Enforce `jsx-first-prop-new-line` ([ref])
  1. Enforce `react/prefer-es6-class` ([ref])

#### Component Fixes / Enhancements
- [Avatar] Fix icon size issue for non-default Avatar size ([ref])
- [Buttons] Address various browser compatibility issues ([ref])
- [Buttons] Fixed alignment related regressions ([ref])
- [Card] Add `containerStyle` prop ([ref])
- [CircularProgress] Fix for Android ([ref])
- [DatePicker] Add support for built-in en-US locale ([ref])
- [Datepicker] Redesign datepicker as per material spec ([ref])
- [Dialog] Stop mixing `padding` and `paddingTop` ([ref])
- [EnhancedButton] Fix keyboard focus jumping ([ref])
- [Slider] Fix Slider div style ([ref])
- [TextField] Add `floatingLabelFocusStyle` property ([ref])

##### Deprecations
- [styleResizable] This mixin has been deprecated in favor of `withWidth` HOC ([ref])

## 0.15.0-beta.2
###### *Apr 21, 2016*

##### General
- [.gitignore] Ignore `jsconfig.json` - VSCode config file ([ref])
- [Docs] Update usage docs with muiTheme instructions ([ref])
- [Docs] Add beta installation details to the README ([ref])
- [Examples] Update import statements ([ref])

#### Component Fixes / Enhancements
- [AutoComplete] Change `error`, `hint`, `floatingLabel` property validators to `PropTypes.node` ([ref])
- [Dialog] Add border to title and actions when content is scrollable ([ref])
- [Dialog] Add support for the Alert ([ref])
- [Dialog] Merge title style when title it a node ([ref])
- [ListItem] Fix flexbox shrinking [issue]([ref]) ([ref])
- [Menu] Fix regression that caused nested menus to be unreachable ([ref])
- [RaisedButton] fix hover overlay for icon only buttons, fixes [ref] ([ref])
- [RefreshIndicator] Fix timer leaks ([ref])
- [SelectField] Fix server-side rendering ([ref])
- [Tab] Fix the justify content when there is only one child ([ref])

##### Deprecations
- [List] Deprecate the `valueLink` property ([ref])

## 0.15.0-beta.1
###### *Apr 13, 2016*

#### React 15 compatibility :tada: :tada:

This release also ensures compatibility with React 15. You should update to
this version if you need it.

#### Simplify import statements :tada:

This release changes how components are imported. You will need to update every
import statement, Like:

```js
import RaisedButton from 'material-ui/lib/raised-button';
import Tabs from 'material-ui/tabs/tabs';
import Tab from 'material-ui/tabs/tab';
```

to:

```js
import RaisedButton from 'material-ui/RaisedButton';
import {Tabs, Tab} from 'material-ui/Tabs';
```

The exact import statements for each component can be found in their respective
documentation page.

Have a ton of imports? almost had a heart attack? worry not, we also made a tool
to ease your pain. checkout the
[readme](https://github.com/mui-org/material-ui/tree/master/packages/material-ui-codemod/README.md).

##### Breaking Changes
- [Core] Improve import path for published lib ([ref])
- [Core] PascalCase component names, reorganise directory structure ([ref])
- [Core] Remove default theme handling from components ([ref])

As of now you will need to provide theme on context, see:
https://v0.material-ui.com/#/customization/themes

- [Core] Removed redundant default export from the main library `index.js`.

You will probably need to turn

```js
import Mui from 'material-ui';
```
into
```js
import * as Mui from 'material-ui';
```

Although we discourage you to use this library like that.

- [LeftNav] Rename to Drawer ([ref])
- [GridList] Replace `rootClass` with `containerElement` ([ref]) (`rootClass` was broken before this change)
- [Core] These changes are for internal modules and will affect you only if they were directly required in your code
  1. Rename utils/children.js ([ref])
  1. Remove unused utils/keyLine.js ([ref])
  1. Remove cssEvent util ([ref])
  1. Remove utils/shallowEqual.js and replace with recompose ([ref])
  1. Move DateTime utils to component directories ([ref])

##### General
- [Core] Update to React v15 ([ref]) :tada: :tada:
- [Core] Remove dependency on lodash.flowright ([ref])
- [Core] update components to es6 classes ([ref]) :tada: :tada:
- [Core] Add a `material-ui-codemod` package ([ref])
- [Core] Update export syntax, move unit tests, update test dependencies ([ref])
- [Core] Use .js extension instead of .jsx ([ref])
- [Themes] colorManipulator cleanup ([ref])
- [SvgIcon] Add the new Material Icons ([ref])
- [Docs] Add example for slider showing how to access value ([ref])
- [Docs] Document callback signatures ( Thanks to a contributor )
  - [IconMenu]([ref])
  - [LeftNav]([ref])
  - [List]([ref])
  - [ListItem]([ref])
  - [Popover]([ref])
  - [RadioButton]([ref])
  - [Menu]([ref])
  - [MenuItem]([ref])
  - [RaisedButton]([ref])
- Added the following eslint rules:
  1. Enforce `jsx-handler-names` ([ref])
  1. Enforce `spaced-comment` ([ref])

#### Component Fixes / Enhancements
- [AutoComplete] Add `onKeyDown` property ([ref])
- [AutoComplete] Fix the regressions ([ref])
- [Avatar] Use semi-transparent border ([ref])
- [DatePicker] ok/cancel labels in date pickers should be of PropTypes.node ([ref])
- [DropDownMenu] Fix support for autoWidth and custom width ([ref])
- [DropDownMenu] Slightly improve performance ([ref])
- [FloatingActionButton] fixed an error when element gets focus via tab ([ref])
- [IconButton] Fix tooltip on hover ([ref])
- [IconMenu] Removed props.ref call ([ref])
- [LinearProgress] Prevent instances from sharing state ([ref])
- [ListItem] Change color of rightIcon from `grey400` to `grey600` ([ref])
- [ListItem] Fix duplicate prepareStyles with primaryText element ([ref])
- [ListItem] Use the new icons to follow the material spec ([ref])
- [MenuItem] Revert flex props from [ref], fixes [ref], reopens [ref] ([ref])
- [Overlay] Split out AutoLockScrolling ([ref])
- [Popover] Fix rendering for nested Menus ([ref])
- [RaisedButton] Fix for Uncaught `TypeError` when tabbing onto button ([ref])
- [Stepper] Refactor Stepper ([ref])
- [Tab] Change the ripple color to follow the spec ([ref])
- [Tab] Fix centering for label with SvgIcon ([ref])
- [TableHeaderColumn] Remove props.key calls ([ref])
- [TableRowColumn] Remove props.key calls ([ref])
- [Tabs] Better type checking on Tab children ([ref])
- [TextField] Fix incorrect state in getStyles() ([ref])
- [TimePicker] Add disabled property with example ([ref])
- [TimePicker] Fix label for 12AM as per material spec ([ref])
- [TimePicker] ok/cancel labels in time pickers should be of PropTypes.node ([ref])

## 0.15.0-alpha.2
###### *Mar 18, 2016*

##### Breaking Changes
- [Core] if you used Material-UI from npm in CommonJS environment,
you need to add `.default` to your requires ([ref]):

```diff
- const MUI = require('material-ui');
+ const MUI = require('material-ui').default;
```

If you used ES modules, you’re already all good:
```js
import MUI from 'material-ui'; // no changes here :D
```

- [Core] Remove uniqueId utils ([ref])
- [Styles] RaisedButton, FlatButton, and FloatingActionButton now properly use primary/secondary colors ([ref])
- [Menu] Remove Paper ([ref])
- [List] Remove Paper ([ref])
- [TextField] Remove `valueLink` ([ref])

##### New Component
- [Stepper]([ref]) ( Big Thanks to a contributor )

##### General
- [Core] Remove gulp in favour of npm scripts for linting ([ref])
- [Core] Update `package.json` to prevent building the `lib` after install ([ref])
- [Docs] Hide internal properties of `MenuItem`, `Table` and `Tabs` in docs ([ref])
- [Docs] Document `Card` subcomponent properties ([ref])
- [Docs] Add return types ([ref])
- [Docs] Add support for multi-line function ([ref])
- [Docs] Document callback signatures ( Thanks to a contributor )
  - [AutoComplete]([ref])
  - [Card]([ref])
  - [Checkbox]([ref])
  - [DatePicker]([ref])
  - [DropDownMenu]([ref])
  - [FlatButton]([ref])
  - [FloatingActionButton]([ref])
  - [FontIcon]([ref])
  - [IconButton]([ref])
- [Tests] Add mocha grep passthrough for browser tests ([ref])
- [Tests] Add `EnhancedButton` unit test and tweak karma config ([ref])
- [Tests] Add `FlatButton` unit test ([ref])
- [Tests] Add `Divider` unit test ([ref])
- [Tests] Add `Paper` unit tests ([ref])
- [Tests] Add `Slider` unit tests ([ref])
- [IconBuilder] Move to packages directory ([ref])
- Added the following eslint rules:
  1. Enforce `operator-linebreak` ([ref])
  1. Enforce `no-multiple-empty-lines` ([ref])
  1. Enforce `@ignore` before comment ([ref])

#### Component Fixes / Enhancements
- [AppBar] Fix the title height variation ([ref])
- [AutoComplete] Add key support for `dataSource` ([ref])
- [AutoComplete] Fix browser compatibility ([ref])
- [AutoComplete] Fix `openOnFocus` and item click ([ref])
- [AutoComplete] Proxy focus and blur calls ([ref])
- [AutoComplete] Set `canAutoPosition` to `false` for `Popover` ([ref])
- [CardHeader] Handle wide titles, allow them to wrap ([ref])
- [CardHeader] Remove `title` from injected node attributes (to avoid native tooltip) ([ref])
- [DatePicker] Add a check to fetch current system date ([ref])
- [DatePicker] Fix cursor pointer of the header ([ref])
- [DatePicker] Fix selectYear range ([ref])
- [DatePicker] Use popover for the inline mode ([ref])
- [EnhancedButton] fix `onKeyboardFocus` being called with nullified event object ([ref])
- [EnhancedSwitch] Remove the uniqueId as it unused ([ref])
- [FlatButton] Fix icon alignment when no label provided ([ref])
- [FlatButton] Fix icon styling when no label provided ([ref])
- [FlatButton] Fix the text align issue ([ref])
- [IconButton] Expose `disableTouchRipple` ([ref])
- [IconMenu] Add missing default iconStyle ([ref])
- [IconMenu] Set container as `anchorEl` when using prop 'open' ([ref])
- [ListItem] Add stopPropagation in touch ripple to avoid touch event bubbling ([ref])
- [MenuItem] Add flex property ([ref])
- [Popover] Avoid nested `<noscript/>` ([ref])
- [RaisedButton] Account for `backgroundColor` prop which was previously ignored ([ref])
- [RaisedButton] Fix styling issues ([ref])
- [RaisedButton] Fix the text align issue ([ref])
- [Slider] Add keyboard support ([ref])
- [Snackbar] Make on request close optional ([ref])
- [Tab] Fix `style` prop being ignored ([ref])
- [TableRowColumn] Propagate events ([ref])
- [TextField] Add `floatingLabelFixed` property ([ref])
- [TextField] Add `shouldComponentUpdate` function ([ref])
- [TextField] Add the ability to call select ([ref])
- [TextField] Fix `defaultValue` overlays `floatingLabelText` on mount ([ref])
- [TextField] Standardize onChange callback ([ref])
- [TimePicker] Reinstate [ref] - Add support for custom button labels ([ref])
- [TimePicker] Remove a useless div element ([ref])
- [Toolbar] Fix existing design flaws by using flex ([ref])

##### Deprecations
- [DatePicker] Deprecate `wordings` with `cancelLabel` and `okLabel` ([ref])

## 0.15.0-alpha.1
###### *Feb 27, 2016*

This release includes huge improvements to the implementation
of components and utility modules. The most important improvement
is the removal of mixins from the library, thanks to the
[great efforts]([ref])
of a contributor :+1:

There are also improvements to the unit testing infrastructure. We own this
great improvement to a contributor, thanks a lot :+1:.

Please note that `raw-themes` are deprecated with no warning! they will be removed
from the code with the 0.16.0 release.

##### Breaking Changes
- [Cleanup] Remove the deprecated API of `0.14.x`. ([ref])
- [Styles] Removed all `getStyles` functions from the components ([ref])
- [Core] Remove the `window-listenable` mixin ([ref])
- [Core] Remove `context-pure` mixin ([ref])
- [Core] Remove `click-awayable` mixin ([ref])
- [Core] Utilize keycode library and remove `key-code` util ([ref])
- [FloatingActionButton] `className` is now set on the root element ([ref])
- [RaisedButton] `className` is now set on the root element ([ref])
- [LeftNav] `className` and `style` are now set on the root element ([ref])
- [Colors] Removed default export in favor of singular exports ([ref]) <br>
**Note** This can be temporarily worked around by changing <br>
`import Colors from 'material-ui/lib/styles/colors';` <br> to <br>
`import * as Colors from 'material-ui/lib/styles/colors';`.
- [DatePicker] Standardize for ISO8601. ([ref])

##### New Component
- [Subheader]([ref]) (Thanks to a contributor)

##### General
- [Tests] Updates to test setup and additional testing option for unit tests ([ref])
- [Tests] Add support for codecov ([ref])
- [Tests] Badge unit tests ([ref]) (Thanks to a contributor)
- [Tests] AppBar unit tests ([ref]) (Thanks to a contributor)
- [Tests] GridList unit tests ([ref]) (Thanks to a contributor)
- [Tests] SvgIcon unit tests ([ref]) (Thanks to a contributor)
- [Tests] FontIcon unit tests ([ref]) (Thanks to a contributor)
- [Theme] Apply overall themeing improvements ([ref], [ref], [ref], [ref])
- [Style] Fix the prefixer tool regression ([ref])
- [Style] Make some unthemeable elements themeable ([ref]) (Thanks to a contributor)
- [Style] Fix tap highlight color ([ref])
- [Core] Replace merge implementation in utils/styles with Object.assign ([ref])
- [Core] Remove dependency on utils/styles from components ([ref])
- [Core] Remove style-propable mixin from components ([ref])
- [Core] Remove `window-listenable` mixin from components ([ref]) (Thanks to a contributor)
- [Core] Typography moved inside muitheme ([ref])
- [Core] Update lodash version to 4.1.0 ([ref])
- [Core] Migrate color to muiTheme ([ref])
- [Core] Remove usage of `isMounted()` ([ref])
- [Docs] Add page title ([ref])
- [Docs] DatePicker - Add disabled dates example ([ref])
- [Docs] Upgrade dependencies ([ref])
- [Docs] Enable GPU rasterization ([ref])
- [Docs] Add versions to docs site ([ref])
- [eslint] Upgrade to v2 ([ref])
- Added the following eslint rules:
  1. Enforce `arrow-parens` ([ref])
  1. Enforce `prefer-template` ([ref], [ref])
  1. Enforce `no-unneeded-ternary` ([ref])
  1. Enforce `prefer-const` ([ref])
  1. Enforce `jsx-space-before-closing` ([ref])
  1. Enforce `id-blacklist` and blacklist `e` ([ref])
  1. Enforce `padded-blocks: never` ([ref])

#### Component Fixes / Enhancements
- [AutoComplete] Added `maxSearchResults` property ([ref])
- [AutoComplete] Apply the style property only on the root component ([ref])
- [AutoComplete] Apply various improvement ([ref]) (Thanks to a contributor)
- [Autocomplete] Disable browser default autocomplete popup ([ref])
- [AutoComplete] Fix the focus / blur issue ([ref]) (Thanks to a contributor)
- [Card] Removed hidden overflow ([ref])
- [Card] Support for controlled expansion ([ref]) (Thanks to a contributor)
- [CardActions] Allow to accept false as child ([ref])
- [Checkbox] Disabled style error fix ([ref])
- [DatePicker] Default to ISO-8601 DateTimeFormat & `firstDayOfWeek` ([ref])
- [Dialog] Fix overflow ([ref])
- [DropDownMenu] Expose Menu listStyle property ([ref])
- [DropDownMenu] Fix `openImmediately` regression ([ref])
- [DropDownMenu] Safari select-field fix ([ref])
- [EnhancedButton] Fix enhanced buttons containing a link instead of a button ([ref])
- [EnhancedSwitch] Added inputStyle prop to enhanced switch ([ref])
- [EnhancedTextArea] Provide various style fixes ([ref])
- [FlatBotton] Fix alignment between text and icons ([ref])
- [FloatingActionButton] Expose Paper zDepth ([ref])
- [IconButton] Fixed tooltip for disabled component ([ref])
- [IconButton] Fixed tooltip ripple size for IE ([ref])
- [IconMenu] Document `multiple` property of Menu ([ref])
- [IconMenu] Enable `useLayerForClickAway` ([ref])
- [IconMenu] Support MenuItem nested menuItems ([ref])
- [InkBar] remove `&nbsp;` ([ref])
- [LeftNav] Add a configurable zDepth ([ref])
- [LeftNav] Add iOS momentum scroll ([ref])
- [List] Fix issue with styling on list related components ([ref])
- [ListItem] Fix hardcoded `secondaryTextColor` ([ref])
- [Menu] Fix `_isChildSelected` child not recognising first child ([ref])
- [Menu] Fix a regression that would apply the select style to all the MenuItems ([ref])
- [Menu] Safari select-field fix ([ref])
- [Popover] Handle the touch event on touch enabled devices ([ref])
- [RadioButton] Allow customising icons ([ref])
- [RaisedButton] Customizable ripple effect style ([ref])
- [RaisedButton] Fix alignment between text and icons ([ref])
- [Slider] Remove style-propable mixin and react-dom ([ref]) (Thanks to a contributor)
- [SvgIcon] Fix behavior for `onMouseEnter` and `onMouseLeave` ([ref])
- [SvgIcon] Use stateless functional component instead of `React.createClass` ([ref])
- [Table] Send event object after click, hover, hoverOut on cell ([ref])
- [TextField] Add textareaStyle property ([ref])
- [TextField] Fix defaultValue behavior ([ref])
- [TextField] Fix wrong label id ([ref])
- [TextField] Fixed a bug where clicking on floating label and typing simultaneuosly loses keypress ([ref])
- [TextField] Fixed ie9-ie10 click focus problem ([ref])
- [TimePicker] Update time state on new defaultTime prop ([ref])
- [Toggle] Fixes styling issue ([ref])
- [ToolbarTitle] Fix overflow ([ref])
- [TouchRipple] Abort on scroll ([ref])

##### Deprecations
- [Menu] Deprecated built in `animated` ([ref])
- [Core] Deprecated `style-propable` mixin and `utils/styles` ([ref])
- [Core] Deprecated `ThemeDecorator` in favor of `MuiThemeProvider` ([ref])
- [Core] Deprecated `theme-manager` and `raw-themes` ([ref])

## 0.14.4
###### *Feb 02, 2016*

##### General
- [CRITICAL] Fixed a regression that completely disabled the auto-prefixer ([ref])
- [Core] Implements prepareStyles as composition of functions in muiTheme ([ref]) (Thanks to a contributor)
- [Docs] Contributing guide ([ref])
- [Docs] Added a `Related Projects` section ([ref])
- [Examples] General updates ([ref])

#### Component Fixes / Enhancements
- [Tabs] Removed the calc style property ([ref])
- [Tabs] Added icon and text ([ref])
- [Tabs] Use `FlatButtons` for tabs ([ref])
- [AutoComplete] Fixed regression of undefined muiTheme ([ref])
- [List] Auto-expand SelectableList ([ref])
- [DatePicker] Added `disabled` property ([ref])
- [Buttons] Fixed the vertical alignment issue ([ref])
- [RaisedButton] Fix the default value of `labelPosition` ([ref])
- [FlatButton] Fix the default value of `labelPosition` ([ref])

## 0.14.3
###### *Jan 26, 2016*

##### Breaking Changes

Note that these are not essentially breaking changes.
Unless you have used these implementation details in your code.

- [Internal] Remove `controllable.js` mixin ([ref])
- [Internal] Remove `mergeAndPrefix()` ([ref])
- [Internal] Remove `utils/extend.js` ([ref])
- [Internal] Remove `utils/immutability-helper.js` ([ref])

##### General
- [Examples] Move `DateTimeFormat` polyfill to the example ([ref])
- [Docs] Add title and description to code examples, thanks to a contributor's hard work ([ref])
- [Docs] Add a showcase section ([ref])
- [Docs] Hide code examples by default ([ref])
- [Docs] Add [Cloudcraft](https://cloudcraft.co/) to Showcase ([ref])
- [Docs] Migrated the following pages to use the new documentation standard:
  1. [TimePicker] ([ref])
  1. [Table] ([ref])
  1. [Switches] ([ref])
  1. [Buttons] ([ref])
  1. [AutoComplete] ([ref])
  1. [Popover] ([ref])
  1. [IconMenu] ([ref])
- Added the following eslint rules:
  1. Extend `eslint:recommended` ([ref])
  1. `one-var` ([ref])
  1. `brace-style` ([ref])
  1. `react/jsx-pascal-case` ([ref])
  1. `react/jsx-max-props-per-line` ([ref])
  1. `react/jsx-closing-bracket-location` ([ref])
  1. `jsx-equals-spacing` ([ref])
- [Performance] Fix V8 deopt, leakage of `arguments` ([ref])
- [ServerSideRendering] Make userAgent contexual ([ref])

#### Component Fixes / Enhancements
- [Slider] Avoid selection when dragging ([ref])
- [Snackbar] Execute onDimiss callback after snackbar has closed ([ref])
- [Table] Don't use `for...of` on table children ([ref])
- [RenderToLayer] Fix leaking of event ([ref])
- [FlatButton] Fix shared memory property modification ([ref])
- [DatePicker] Add `firstDayOfWeek` and days abbreviations ([ref])
- [ListItem] Added nestedItemStyle prop ([ref])
- [ListItem] when disabled, `className` is ignored ([ref])
- [EnhancedButton] Make keyup event respect `disableKeyboardFocus` ([ref])
- [Dialog] Fix overlay scroll for nested dialogs ([ref])
- [SvgIcons] Remove fill attributes ([ref])
- [Paper] Allow the box shadow color to be changed ([ref])

##### Deprecations
- [DropDownIcon] Will be removed with `0.15.0` ([ref])

## 0.14.2
###### *Jan 08, 2016*

##### General
- [CRITICAL] Fix imports using require() style syntax ([ref]) thanks a contributor
- [Examples] Upgrade to babel 6 for browserify ([ref])
- [Docs] Migrated the following pages to use the new documentation standard:
  1. [RefreshIndicator] ([ref])
  1. [Icon] ([ref])
  1. [Lists] ([ref])
  1. [Progress] ([ref])
  1. [Sliders] ([ref])
  1. [Paper] ([ref])
  1. [Menus] ([ref])
- Added the following eslint rules:
  1. `react/jsx-indent` ([ref])

#### Component Fixes / Enhancements
- [DatePicker] Update slide direction ([ref])
- [AutoComplete] Add 2 extra filters for text matching ([ref])
- [TableRow] Fix row height in IE ([ref])

## 0.14.1
###### *Jan 05, 2016*

##### General
- Upgrade to babel v6 ([ref], [ref])
- [Docs] Improve the performance of the production build ([ref])
- [Docs] Improve the AppLeftNav for mobile ([ref])
- [Docs] Use a single LeftNav ([ref])
- [Docs] Migrated the following pages to use the new documentation standard:
  1. [DatePicker] ([ref])
  1. [GridList] ([ref])
  1. [SelectField] ([ref])
  1. [IconButton] ([ref])
- Added the following eslint rules:
  1. react/sort-comp ([ref], [ref])

#### Component Fixes / Enhancements
- [MenuItem] Fix icon position ([ref])
- [SelectableList] Recursively extend children ([ref])
- [SelectField] Add hintStyle ([ref])
- [EnhancedButton] Avoid rendering `<a>` element ([ref])
- [LeftNav] Only transition the transform property ([ref])
- [TextField] Fix `errorText` when using `multiLine` ([ref])
- [TimePicker] Update am/pm buttons ([ref])

##### Deprecations
- [Dialog] Deprecate width ([ref])

## 0.14.0
###### *Dec 25, 2015*

The chagnes in `0.14.0-rc1` and `o.14.0-rc2` are also included as part of this release.
Have a look at them as well.

##### General
- [Docs] Migrated the following pages to use the new documentation standard:
  1. [Tabs] ([ref])
  1. [Snackbar] ([ref])
  1. [DropDownMenu] ([ref])
  1. [Card] ([ref])
- Added the following eslint rules:
  1. key-spacing ([ref])
- [SvgIcon] Improved the code generation tasks ([ref])
- [ES6] Use module everywhere ([ref])
- Added a temporary bootstrap project for ReactNative to pave the way for ReactNative support ([ref])
- Clean up CSS classes ([ref])

#### Component Fixes / Enhancements
- [SelectField] [TextField] Fixed error styling issue ([ref])
- [TextField] Implemented optional underline ([ref])
- [AutoComplete] Migrated to use popover ([ref])

##### Deprecations
- [DropDownMenu] [SelectField] Deprecated `menuItems`, these components are now composable. ([ref])

## 0.14.0-rc2
###### *Dec 15, 2015*

##### Breaking Changes

- [Menu] Depreciation of the old menu, introduces a very small breaking change ([ref])
- [Dialog] Removed deprecated API ([ref])
- zIndex, rework them to be more coherent ([ref])

##### General
- Decoupled `Popover` animation from the component to increase flexibility ([ref])
- [Tests] Migrated tests to use the new `react-addons-test-utils` package ([ref])
- [Docs] Improvements to the documentation site ([ref], [ref], [ref], [ref], [ref])
- [Docs] Migrated the following pages to use the new documentation standard:
  1. [AppBar] ([ref]) *also where the new standard was introduced by a contributor*
  1. [Avatar] ([ref])
  1. [Toolbars] ([ref])
  1. [Badge] ([ref])
  1. [Dialog] ([ref])
  1. [LeftNav] ([ref])
- Added the following eslint rules:
  1. react/jsx-indent-props ([ref])
  1. max-len ([ref])
  1. wrap-multilines ([ref])

#### Component Fixes / Enhancements
- [Card] Use `preventDefault()` when handling expansion ([ref])
- [CardHeader] Made `avatar` property optional ([ref])
- [Checkbox] Now updates it's state when `checked` property changes ([ref])
- [DatePicker] Fix year selection ([ref])
- [Dialog] Added `overlayStyle` property ([ref])
- [Dialog] Added `width` property ([ref])
- [Divider] Initial implementation. Thanks to a contributor ([ref])
- [DropDownMenu] Added `menuStyle` property ([ref])
- [DropDownMenu] Now uses `Popover` ([ref])
- [DropDownMenu] Now bubbles keyboard events ([ref])
- [FlatButton] Adjusted background, hover and ripple colors ([ref])
- [IconMenu] Added `open` and `onRequestChange` properties ([ref])
- [ListItem] Added option to toggle nested list items on primary action ([ref])
- [Menu] Fixed an error when children is only one child ([ref])
- [Menu] Remove absolute positioning ([ref])
- [Menu] Fixed issue when passed null children ([ref])
- [SelectField] Fixed the propagation of underline styles ([ref])
- [TableRow] Fixed a bug when unselectable rows could still be selected ([ref])

##### Deprecations
- The old menu components under the `material-ui/lib/menu` folder ([ref])
- The `actions` property of `Dialog` accepting a JSON is deprecated ([ref])
- The `menuItems` of `LeftNav` and all the related properties are now deprecated in favor of composibility ([ref])


## 0.14.0-rc1
###### *Dec 4, 2015*

##### Breaking Changes
- [IconMenu] removed openDirection prop in favor of anchorOrigin and targetOrigin ([ref])

##### General
- Use ES6 import / export syntax over require ([ref], [ref], [ref])
- Dialog render-to-layer version ([ref])
- Add declarative props to LeftNav, deprecate methods ([ref], [ref])
- Add linting to test files ([ref])
- Support nested menu items using Popover ([ref])
- [DropdownMenu] add labelMember prop ([ref])
- Add new ESLint rules ([ref], [ref], [ref], [ref], [ref], [ref], [ref])
- Add unit tests for Dialog ([ref])
- [AutoComplete] Support changing searchText via props ([ref])
- [AutoComplete] dataSource prop is of type array ([ref])
- [AppBar] add titleStyle prop ([ref])
- [TimePicker] update as per spec ([ref])
- [Popover] add useLayerForClickAway prop ([ref])

#### Component Fixes / Enhancements
- Fix wrong proptype for value in RadioButton ([ref])
- Make LeftNav swipeable only from far left / right ([ref])
- [TextField] allow rowsMax prop to equal rows prop ([ref])
- Fix Invariant Violation error in ClickAwayable mixin ([ref])
- [DatePicker] fix calendarTextColor context key ([ref])
- Fix and improve examples ([ref], [ref])
- [Dropdown][SelectField] change value PropType to React.PropTypes.any ([ref])
- [CardActions] prevent children styles from being overridden ([ref])

## 0.13.4
###### *Nov 24, 2015*

##### General
- Introduced SelectableEnhance HOC to wrap List with valueLink ([ref])
- Added color prop to LinearProgress and RefreshIndicator ([ref])
- [AutoComplete] new component! ([ref]) (thanks a contributor)
- [Table] added wrapperStyle prop to override table wrapper's styles ([ref])
- Updated SVG icons ([ref])
- [Table] added props for headerStyle, bodyStyle and footerStyle ([ref])

#### Component Fixes / Enhancements
- Fixed double ripple due to compat mouse down ([ref])
- [RenderToLayer] iframe support for clickaway ([ref])
- [TextField] Fixed floating label element not allowing focus ([ref])
- [SelectField] onFocus and onBlur handlers passed to underlying TextField component ([ref])

## 0.13.3
###### *Nov 17, 2015*

##### General
- [Snackbar] add bodyStyle prop to style child div ([ref])
- [DatePicker] add container prop to display DatePicker in-line or inside Dialog ([ref] and [ref])
- [AppBar] add relative positioning for z-index to take effect ([ref])
- [AppBar] add onTitleTouchTap prop to AppBar ([ref])
- [Popover] new component! ([ref]) (thanks a contributor)
- Split [SelectField] and [TextField] doc pages ([ref])

#### Component Fixes / Enhancements
- [SelectField] onChange triggered consistently when using value prop ([ref])
- [Dialog] fix page scrolling behind dialog after resizing ([ref])
- [DatePicker] fix calendar height ([ref])
- [TimePicker] allow to set time to null ([ref])

## 0.13.2
###### *Nov 9, 2015*

##### General
- Add tabs with slide effect ([ref])
- Universal rendering support ([ref]) (thanks a contributor)
- Add labelPosition prop to buttons ([ref])
- Add RenderToLayer component ([ref]) (thanks a contributor)
- Open state of of dialog now controlled through props ([ref])
  - openImmediately, show(), dismiss() deprecated
- Update TextField docs ([ref])
- New Badge component ([ref]) (thanks a contributor)
- Add import statements to components' docs pages ([ref])

#### Component Fixes / Enhancements
- Fix server-side rendering ([ref])
- Add key to TableHeaderColumn for selectAll ([ref])
- Fix Circular Progress transition ([ref])
- Fix Snackbar getting stuck when receiving new props ([ref])
- iPad enhanced textarea fix ([ref])
- Table clickAway triggers onRowSelection ([ref])
- Theme color fixes for Slider and Toggle ([ref])

## 0.13.1
###### *Oct 29, 2015*

##### General
- [SVGIcons] added index.js and index-generator script ([ref])
- [TimePicker] openDialog() function ([ref]) and autoOk prop ([ref]) added
- [DatePicker] i18n support added ([ref])
- [LeftNav] supports nested children (w/o menuItems) ([ref])
- [Snackbar] updated for new specification ([ref])
- [Tabs] added tabTemplate prop ([ref])

#### Component Fixes / Enhancements
- [TextArea] height issue fixed ([ref])
- [GridList] doc added ([ref]) with code examples ([ref])
- [TextField] fixed custom theme color hiding backgroundColor ([ref])
- [TimePicker] added style and textFieldStyle props ([ref])
- [Card] text color is now pulled from theme ([ref])

## 0.13.0
###### *Oct 21, 2015*

##### Breaking Changes
- Material-UI for React 0.14.x

#### Component Fixes / Enhancements
- FloatingActionButton now has iconStyle prop ([ref])
- Card title and subtitle props can be any node ([ref])

## 0.12.5
###### *Oct 21, 2015*

v0.12.4 should have really been v0.13.0 as it breaks compatibility with React 0.13.3. This version fixes that. We reverted some commits (related to React 0.14.0 support) from v0.12.4 to bring to you v0.12.5 that works as expected.

#### Component Fixes / Enhancements
- DatePicker performance has been improved ([ref])
- Docs code now follows ESLint rules more strictly ([ref])
- Removed duplicate keys in component definitions ([ref])

## 0.12.4
###### *Oct 19, 2015*

**This version is not compatible with React 0.13.x.** If you're on React 0.13.x, use Material-UI v0.12.5 instead.

##### General
- React 0.14 compatible

#### Component Fixes / Enhancements
- ThemeDecorator supports props ([ref])
- Full RTL support included ([ref])
- react-draggable dependency removed for Slider ([ref])

## 0.12.3
###### *Oct 7, 2015*

#### Component Fixes / Enhancements
- Quick-fix version until react 0.14 support is somewhat stable
  - Changed react dependency to ~0.13 in package.json ([ref])

## 0.12.2
###### *Oct 6, 2015*

##### General
- NEW GridList component and documentation! Thanks to a contributor ([ref])

#### Component Fixes / Enhancements
- Added back canvasColor to theme palette ([ref])
- Added hintStyle prop to TextField ([ref])
- Add isScrollbarVisible function to table ([ref])
- Add rowsMax prop to EnhancedTextarea ([ref])
- Tab "item three" renamed on docs site ([ref])
- Fixed docs server to run on Windows ([ref])
- FlatButton now has a backgroundColor prop ([ref])
- Fixed DropdownMenu buggy value prop check ([ref])

## 0.12.1
###### *Sep 28, 2015*

#### Component Fixes / Enhancements
- Fix broken documentation site
  - Fix theme display switch problem in doc ([ref])
  - Fix typo in src/card-expandable.jsx ([ref])
  - Fix broken link to v0.12.0 release tag
- Use correct require calls
  - for react addons ([ref])
  - for raw themes ([ref])
- Remove hard-coded color values from theme-manager
  - Use consistent values from raw theme ([ref])

## 0.12.0
###### *Sep 25, 2015*

##### Breaking Changes
- Theming has been re-done so that material-ui components can be used without having to worry about passing a theme (all components implement a default theme) ([ref])
  - There's now a concept of `mui theme` and `raw theme`, `mui theme` is produced from `raw theme`
  - `ThemeManager` has been changed, no longer needs `new` in call
  - `ThemeManager` produces `mui theme` from `raw theme`. Raw themes may be user-defined.
  - Functions in `ThemeManager` allow to modify theme variables. Component-level styles may be overriden in the `mui theme`.
  - See new documentation [here](http://material-ui.com/#/customization/themes)
- Function names in the context-pure mixin have been changed ([ref])
  - `getContextProps()` has been changed to `getRelevantContextKeys()`

##### General
- Updated dependency of `react-tap-event-plugin` ([ref])

#### Component Fixes / Enhancements
- Dialog component ([ref])
  - `actions` now has `id` property
  - Fixed a bug in dialog where a faulty check caused an error in console
  - Text field ipad scrolling in dialog

## 0.11.1
###### *Sep 15, 2015*

#### Component Fixes / Enhancements
- DatePicker - Updated to new design specs ([ref])
- LeftNav - Fix sidebar position for browsers that don't support transform3d ([ref])
- TextField - Added props to override underlineStyle when disabled ([ref])

## 0.11.0
###### *Aug 24, 2015*

##### Breaking Changes
- The Table component is now composable. ([ref])
  - JSON objects to create the table and the table component will no longer generate the table for you.
    The docs site provides a complete example of how a table might look: http://material-ui.com/#/components/table.
    The example also includes a 'super header' and 'super footer' row.
  - **Upgrade Path:** Instead of passing in the raw JSON data, you'll need to generate the appropriate
    TableHeader/TableRow/TableHeaderColumn components and pass them in as children. The same should be applied
    to the rowData and the footer.
- Tabs can now be controlled. In order to make this work we had to change the parameters being passed back to
  the `onChange` event to: `onChange(value, e, tab)`. Where value is the value of the tab that it was changed
  to, e is the event, and tab is the actual tab component. ([ref], [ref])
- Added a new `static` flag to the ThemeManager that defaults to `true`. If you're mutating your theme variables
  after the app initializes, set this flag to `false`. This will allow us to perform some optimizations to
  components that require theme variables. ([ref])
- ListItem ([ref], [ref])
  - Nested list items should no longer be passed in as children. Use the `nestedItems` prop instead.
  - The `open` prop has been renamed to `initiallyOpen`.
- Removed classable mixin
  - This mixin was no longer used in the library. Removing it allowed us to get rid of the `classnames`
    dependency. If you were using this mixin in your own projects, you'll need to pull the source and manually
    include it.

#### Component Fixes / Enhancements
- Buttons - Fixed a bug that caused buttons to not gain keyboard focus in some cases ([ref], [ref], [ref])
- Card
  - Properly merge `CardAction` and `CardExpandable` styles. ([ref])
  - Added Right-To-Left support to `CardExpandable`. To use this, set `isRtl` to `true` in the theme. ([ref])
- DatePicker - Fixed an error that occurred when using valueLink ([ref])
- DropDownMenu - Added `disabled` prop ([ref])
- FlatButton - Added `labelPosition` prop. ([ref])
- InkBar - Added color prop and inkBar.backgroundColor to theme variables. ([ref])
- Ripple
  - Fixed display glitch on Safari ([ref])
  - Fixed an error when ripples were unMounted ([ref])
- SelectField
  - Added `floatingLabelStyle` prop ([ref] [ref])
- Slider
  - Fixed a bug when setting the width attr ([ref])
  - Fixed a bug with disabled sliders ([ref])
  - Fixed a focus style glitch and other style problems ([ref], [ref], [ref])
- Snackbar - Added onShow and onDismiss ([ref])
- Table - Ensure that the table component properly keeps track of selected rows ([ref])
- TextField
  - Added `underlineFocusStyle` prop ([ref], [ref])
  - `hintText` can now be a `string` or `element` ([ref], [ref])
- TimePicker
  - Fixed a bug that caused the am/pm selector to switch ([ref])
  - Fixed a bug that caused defaultTime to not be set ([ref])
- Tooltip - Probably center tooltips when tooltip text changes ([ref])
- Theme - Added `setContentFontFamily` ([ref])

## 0.10.4
###### *Aug 8, 2015*

#### Component Fixes / Enhancements
- TouchRipple - Fixed a bug that caused onClick to not fire on the first click ([ref])

## 0.10.3
###### *Aug 8, 2015*

##### General
- We've set up the project to perform automated tests - now we just need to increase our test coverage. :) ([ref])
- The style auto-prefixer now caches browser test results so that it only has to perform them once.

##### New Components
- RefreshIndicator ([ref])

#### Component Fixes / Enhancements
- AppBar - showMenuIconButton now only affects the icon next to the title ([ref], [ref])
- CardMedia - CardMedia children styles are now being properly merged ([ref])
- Dialog - fixed a bug that caused the dialog height to be incorrect on window resize ([ref])
- FloatingActionButton - Added backgroundColor and disabledColor props ([ref])
- FocusRipples now only get rendered when needed.
- IconMenu - Added isOpen() ([ref])
- LeftNav
  - Added menuItemClassName, menuItemClassNameSubheader, menuItemClassNameLink props ([ref])
  - Fixed a display problem that cuased icons to not be the correct color ([ref])
- ListItem - fixed incorrect styling on disabled list items ([ref])
- SelectField
  - Fixed a bug that happened when select field was controlled and the value was undefined ([ref])
  - Fixed error text positioning ([ref], [ref])
  - Added errorStyle prop ([ref])
- Snackbar - Clickaway is now properly bound when openOnMount is true ([ref])
- Tabs - Added contentContainerClassName prop ([ref])
- TextField - Added underlineStyle prop ([ref])
- TimePicker - Added pedantic prop ([ref], [ref])

## 0.10.2
###### *Jul 29, 2015*

##### Breaking Changes (Missed in the original release notes.)
- Changed `date-picker/index.js` to expose DatePicker and DatePickerDialog.
  Hence `require('material-ui/lib/date-picker')` no longer works. Use
  `require('material-ui/lib/date-picker/date-picker')` instead.

##### General
- Replaced onMouseOver / onMouseOut with onMouseEnter / onMouseLeave to achieve hover affects.
  This prevented extra unnecessary renders from happening. ([ref])
- All svg icons inside the /svg-icons folder now uses the PureRenderMixin.

##### Icon Builder
- Added tests, build process, file template, and file suffix ([ref], [ref], [ref], [ref], [ref])

#### Component Fixes / Enhancements
- AppBar - Fixed a styling bug in Safari ([ref])
- Cards can now expand and collapse ([ref])
- DatePicker
  - Allow using DatePicker as a controlled input ([ref])
  - Added valueLink support and openDialog() ([ref])
  - Fixed a bug that caused dates to get selected when switching months ([ref])
  - Avoid handling keyboard events when calendar is not active ([ref])
  - Fixed display glitch on Firefox ([ref], [ref])
- Dialog
  - Hitting the ESC key no longer closes the window if modal is set to true ([ref], [ref])
  - The onShow event now called after all contents in the dialog have been rendered. ([ref])
- DropDownMenu - Clicking away no longer triggers other click events to happen ([ref], [ref])
- FocusRipples now only render when actually shown.
- IconMenu
  - Fixed a bug that caused a scrollable menu to jump after selecting an item.
  - Fixed keyboard focus when user hits ESC.
- LeftNav
  - Added some Perf improvements ([ref])
  - Fixed a bug that caused onNavOpen to sometimes not fire ([ref])
  - Added disableSwipeToOpen prop ([ref])
- Menu
  - Performance improvements when opening a menu.
  - Added animated prop.
- RaisedButton - Fixed a bug that caused rounded corners not to round ([ref])
- SelectField - Now passes the index and payload back in the onChange callback ([ref], [ref])
- Slider - Fixed a bug that caused value to not be set correctly ([ref])
- Snackbar - Extra props are now being passed down to the root ([ref])
- SvgIcon - Added code to remove some unnecessary renders on hover.
- Toolbar - Fixed display glitch on Firefox ([ref], [ref])

## 0.10.1
###### *Jul 13, 2015*

#### Component Fixes / Enhancements
- CircularProgress - Fixed animation bug in Safari ([ref], [ref])
- Dialog
  - `contentClassName` is now being passed down to the appropriate child ([ref])
  - Fixed max height on vertically scrollable dialogs ([ref], [ref])
- DropDownMenu
  - Fixed display height ([ref])
  - Fixed display height when menu items change ([ref])
- IconMenu - Added `closeOnItemTouchTap` prop ([ref])
- LeftNav - Performance improvements during show/hide ([ref])
- SelectField - `errorText` is now being passed down to underlying `textField` ([ref])
- Table - Added static width to checkbox columns ([ref])
- Tabs - Added `inkBarStyle` prop ([ref])
- TextField - `errorStyle` prop is now being properly merged ([ref])

## 0.10.0
###### *Jul 9, 2015*

##### Breaking Changes
- Removed `input.jsx` file. This component was deprecated long ago, but was never removed from the project.
- Buttons now default to a type of `button` instead of the browser's default of `submit`. We found that
  most of the buttons in our apps were not submit buttons and it was more intuitive to default to `button`.
  If you need a submit button, be sure to pass in a type of `submit`. ([ref])
- The `DialogWindow` component was refactored into `Dialog`. `DialogWindow` was never documented and was just
  a lower level component that was used by `Dialog`. It was, however, exposed on the main `index.js` and has
  since been removed. If you were using `DialogWindow` before, you should be able to safely use
  `Dialog` instead.

##### New Components
- SvgIcons & Icon Builder
  - We've created SvgIcon versions of all the
    [material-design-icons](https://github.com/google/material-design-icons). These SvgIcon
    components can be found in the `/lib/svg-icons` directory and were not added to the main `index.js`
    file. To use these icons, require them directly: `require('material-ui/lib/svg-icons/action/face')`.
    These icons were created using a script that crawls the icon repo and generates the
    appropriate `js` and `jsx` files and can be found in the `/icon-builder` directory.
- Menu, MenuItem, MenuDivider
  - This is a new implementation of menus and menu items. With it comes:
    - better composability
    - scrollable menus
    - better transitions
    - better keyboard access
    - selectable with value and valueLink
  - We're working on migrating some of our other components to use this new implementation. Until that's
    thats done, require these components directly if you'd like to use them:
    `require('material-ui/lib/menus/menu')`.
- IconMenu
  - This component replaces `DropDownIcon` and has all of the new menu features mentioned above.

#### Component Fixes / Enhancements
- AppBar
  - IconButton styles are now being properly merged ([ref])
  - FlatButtons are now being properly styled ([ref])
- AppCanvas - AppBar child styles can now be overridable ([ref])
- Avatar - Added `size` prop ([ref])
- CardMedia - Styles are now being properly merged using the `mediaStyle` prop ([ref])
- CircularProgress - Added `color` and `innerStyle` prop ([ref])
- DatePicker
  - Prevent root styles from propagating to child input ([ref])
  - Fixed DatePicker year/month navigation buttons ([ref], [ref])
- Dialog
  - Window scrolling is now enabled on unmount as well ([ref])
  - Allow dialog window to scroll for long content ([ref], [ref])
  - Drastically improved dialog performance ([ref])
  - Dialogs now honor modal property. ([ref])
  - Fixed vertical centering on smaller screen sizes ([ref])
- FloatingActionButton - Now accepts `FontIcon` and `SvgIcon` as children ([ref], [ref])
- FontIcon - Now supports `material-icon` ligatures ([ref], [ref])
- IconButton
  - Added `tooltipPosition` prop ([ref])
  - Added `tooltipStyles` prop ([ref], [ref])
  - Pass iconStyle props to every children ([ref])
  - Now supports `material-icon` ligatures ([ref], [ref])
- LeftNav - Fixed swipe gesture to open / close ([ref], [ref], [ref], [ref])
- List - Added `zDepth` prop.
- ListItem
  - Fixed display glitch on touch devices ([ref])
  - List items can now be keyboard focused
  - Allow drop downs to be displayed inside a list item ([ref])
  - Fixed a bug that caused rightIconButton events to not propagate ([ref])
  - List Items can now be nested ([ref])
  - Added `primaryText` prop ([ref])
- Menu
  - Fixed a bug that caused closed menu to be selectable ([ref])
  - Fixed menu height and width when menu items change ([ref], [ref], [ref])
  - Subheader styles are now being properly merged ([ref])
- MenuItems now properly renders icons ([ref])
- Overlay
  - Added to main `index.js` ([ref])
  - Fix issue where Overlay can prevent the body from scrolling ([ref], [ref])
- RaisedButton
  - Fixed a display glitch when changing the button's height ([ref], [ref])
  - Added `backgroundColor`, `labelColor`, `disabledBackgroundColor`, `disabledLabelColor` props ([ref])
  - Added `fullWidth` prop ([ref])
- SelectField
  - Fixed menu and error text display glitches ([ref])
  - Added hint text functionality ([ref])
  - Fixed display problem when `floatingLabelText` is set ([ref])
  - Fixed font size ([ref])
- Slider
  - `className` can now be set ([ref], [ref])
  - Added min/max prop validation ([ref], [ref])
- Snackbar
  - Root styles are not being merged properly ([ref])
  - Added `autoHideDuration` prop ([ref], [ref])
  - Clicking slider track advances the slider knob. ([ref], [ref])
- Table
  - Fixed `displayRowCheckbox` prop ([ref])
  - Table rows can be selected in the rowData configuration ([ref])
  - Removed duplicate table calls and support multiple tables ([ref], [ref], [ref])
- Tab - Added `contentContainerStyle` prop ([ref])
- Tabs - Fixed a bug that caused inkbar to not display properly ([ref], [ref])
- TextField
  - Fix error when setting the value of the textfield `input`. ([ref])
  - Style fixes for floating label ([ref])
  - Fixed display glitch for long hint text and error text ([ref], [ref], [ref])
  - Fixed display problem when value is 0 ([ref])
  - Added `errorStyle` prop ([ref])
- TimePicker - Fixed key warnings ([ref])
- Toolbar
  - Fixed display glitch with DropDownIcons ([ref], [ref])
  - Styles are now being properly merged for `DropDownMenu`, `DropDownIcon`, `RaisedButton`, `FontIcon` ([ref])

## 0.9.2
###### *Jun 20, 2015*

##### New Components
- SelectField ([ref])
- Card, CardActions, CardHeader, CardMedia, CardText, CardTitle ([ref])
- Table ([ref])

##### Components
- AppBar - Long AppBar titles now render ellipses ([ref])
- Buttons
  - Added containerElement prop ([ref])
  - Fixed styling for disabled link buttons
- DropDownMenu - Added keyboard functionality ([ref])
- FontIcon - Added color and hoverColor props
- ListItem
  - Fixed display problem with Single line checkboxes ([ref])
  - Added rightIconButton prop
- Slider - Added step functionality ([ref])
- Switches - Added labelStyle prop ([ref])
- SvgIcon - Added color and hoverColor props
- TextField - Made element styles overridable ([ref])
- TimePicker
  - Fixed clock functionality for various browsers ([ref])
  - Fixed clock numbers positioning for Safari ([ref])
  - Fixed clock handles on Android Chrome ([ref])
- Toggle
  - Made element styles overridable ([ref])
  - Fixed style bug on IE 10, 11 ([ref])
- Toolbar - Fixed error when a child element is null ([ref])

##### Theming
- Theme spacing can now be overriden ([ref])

## 0.9.1
###### *Jun 14, 2015*

##### General
The following components have been modified to allow for style overrides:
Radio Button Group, Radio Button, Enhanced Switch Label, Text Field, Toggle, Checkbox ([ref])

##### New Components
- List, ListItem, ListDivider, Avatar ([ref])

##### Components
- Checkbox - Added checkedIcon and unCheckedIcon props. This is useful to create icon toggles.
- Dialog - Fixed a bug with the open immediately flag ([ref])
- DropDownIcon - Added support for icon ligature ([ref])
- Menu - Fixed a style problem ([ref])
- RadioButtonGroup - Fixed a bug with mapping Radio children ([ref])
- Slider - Fixed a glitch that happened when click on the slider handle ([ref])
- TextField - Added fullWidth prop ([ref])
- TimePicker
  - Fixed a bug with the defaultTime setting ([ref])
  - Fixed clock handles on Firefox ([ref])

## 0.9.0
###### *Jun 9, 2015*

##### Breaking
We've cleaned up some of our click/tap events. ([ref]) Upgrade should be straight forward, please see below:
- DropDownIcon - closeOnMenuItemClick has been replaced with closeOnMenuItemTouchTap.
- Menu - onItemClick has been removed; use onItemTap instead.
- MenuItem - onClick event has been removed; use onTouchTap instead.

##### General
- ClickAwayable is now bound to onTouchTap instead of onClick ([ref])

##### Components
- AppBar will now render its children ([ref])
- DatePicker will now properly handle defaultDate prop changes ([ref])
- Dialog actions now respond to onTouchTap ([ref])
- LeftNav
  - Fixed line height style bug ([ref])
  - Fixed a bug that caused the LeftNav to immediately close on iOS full screen mode ([ref], [ref])
- Menu
  - Will now adjust its height when props change ([ref], [ref])
  - MenuItemStyle prop is now passed down to nested menus ([ref])
- RadioButtonGroup can now have its styles overridden ([ref])
- RaisedButtons - Fixed a bug that caused incorrect transitions ([ref], [ref])
- SvgIcon - ViewBox can now be passed in as a prop ([ref])
- Tabs - Components inside tabs now keep their state when switching between tabs ([ref], [ref])
- TextField
  - Multi-line text fields can now be initialized with a certain number of rows ([ref])
  - Fixed style bug that caused width to not be set on disabled text-fields
  - Fixed style bug that caused focus underline to be black
  - Fixed style problem that caused text to jump on multi-line inputs
- Theme (New)
  - This is a high order component that can be used to set your theme overrides ([ref])

## 0.8.0
###### *May 24, 2015*

##### Breaking Changes
- Refactored all CSS into Javascript ([ref], [ref])
  - All Material-UI components now have their styles defined inline. This solves
    many problems with CSS as mentions in [a contributor's presentation](https://speakerdeck.com/vjeux/react-css-in-js)
    such as polluting the global namespace with classes that really should be
    component specific. In addition to the benefits mentioned in the
    presentation, inline styles allow Material-UI to become CSS preprocessor
    agnostic and make Themeing much more dynamic and simple.
    [Read our CSS in JS discussion]([ref])
  - Upgrade path:
    - *If you are overriding component CSS classes:* Redefine your overrides as
      an object following [React's inline styles format](https://facebook.github.io/react/tips/inline-styles.html),
      then pass it into the material-ui component via the `style` prop. These
      changes are applied to the root element of the component. If you are
      overriding a nested element of the component, check the component's
      documentation and see if there is a style prop available for that nested
      element. If a style prop does not exist for the component's nested element
      that you are trying to override, [submit an issue]([ref])
      requesting to have it added.
    - *If you are using any of Material-UI's Less files:* These files have been
      refactored into their [own javascript files](https://github.com/mui-org/material-ui/tree/css-in-js/src/styles)
      and can be accessed like so `var FILENAME = require('material-ui').Styles.FILENAME;`.
      Material-UI has moved away from being a CSS Framework to being simply a
      set of React components.
- Paper component no longer generates nested divs ([ref])
  - This allowed us to simplify styling of paper containers. As a result, styling the inner div is no longer necessary.

##### General
- Themes have been added ([ref])
- Requiring individual components is now supported ([ref])
  - An example would be: `var SvgIcon = require('material-ui/lib/svg-icon);`
  - The `/lib` folder in Material-UI contains the file structure needed when referencing individual components.

##### Components
- Date Picker
  - Added AutoOK Prop ([ref])
  - Added ability to specify min and max dates ([ref])
  - Added Year Selector ([ref])
- Dialog now repositions on screen resize ([ref])
- Left Nav will now close with a swipe gesture ([ref])
- Linear and Circular Progress Indicators - NEW ([ref])
- TimePicker - NEW ([ref])

## 0.7.5
###### *Apr 27, 2015*

###### General
- Removed deprecation warnings by replacing `this.getDOMNode()` with `React.findDOMNode()` ([ref])
- Replaced `process.NODE_ENV` with `process.env.NODE_ENV` ([ref])

##### Components
- DropDownMenu
  - Fixed `props is not defined` error when `onChange` is invoked ([ref])
- Floating Action Button
  - Fixed alignment bug on Chrome when using FAB as a link ([ref])

## 0.7.4
###### *Apr 21, 2015*

##### General
- Updated to react v0.13

##### Components
- AppBar
  - Fixed IE toString.Call() issue ([ref], [ref])
- Buttons
  - Button events now do not fire on disabled buttons ([ref])
  - Fixed rapid keyboard tabbing issue ([ref])
- DatePicker
  - Added autoOk, minDate, and maxDate props ([ref])
- Dialog
  - Fixed IE toString.Call() issue ([ref], [ref])
  - Added modal prop ([ref])
  - Fixed warnings caused by overwriting props ([ref])
  - Added ability to give an action button autofocus ([ref])
- DropDownMenu
  - Handle selectIndex less than 0 ([ref])
  - Fixed issue of using this component outside strict mode ([ref])
- LeftNav
  - Added onNavOpen & onNavClose events ([ref])
- Switches
  - Fixed errors on disabled switches on mobile ([ref])

## 0.7.3
###### *Apr 1, 2015*

##### General
- Updated mui to use peer dependency changes ([ref])
- Replaced `DOMIdable` with `UniqueId` ([ref])

##### Components
- Dialog
  - Changed `title` prop to accept node types instead of just strings ([ref])
- Link Menu Item
  - Fixed anchor attribute name ([ref])
- Menu
  - Nested menus expand when hovered ([ref])

## 0.7.2
###### *Mar 25, 2015*

##### General
- Updated react-draggable2 dependency ([ref])
- Updated react and peer dependecies to React v0.13 ([ref])

##### Components
- Date Picker
  - Added `onShow` and `onDismiss` props ([ref])
- Dialog
  - Fixed scrolling issue when opened immediately ([ref])
  - `onShow` is now called when opened immediately ([ref])
- Flat Button
  - Disabled primary buttons use disabled styling over primary ([ref])
- Floating Action Button
  - Fixed zdepth to update when `disabled` prop changes ([ref])
  - Disabled secondary buttons use disabled styling over secondary ([ref])
- Left Nav
  - Scrolling is prevented when displayed ([ref])
- Menu
  - Menu and menu-related components have been moved into `js/menu/*` ([ref])
  - Added LinkMenuItem component ([ref])
- Menu Item
  - Added `disable` prop ([ref])
- Overlay
  - Now control scroll un/locking. ([ref])
- Paper
  - Added `innerStyle` prop ([ref])
- Raised Button
  - Disabled primary buttons use disabled styling over primary ([ref])
- Tabs
  - Added `initialSelectedIndex` prop ([ref])

## 0.7.1
###### *Mar 4, 2015*

##### General
- Allow removal of debug code in production builds ([ref])

##### Components
- AppBar
  - Fixed a styling bug that caused icons not to show ([ref])
  - Title prop can now be an element ([ref])
  - Added iconClassNameLeft, iconElementLeft, iconElementRight props ([ref])
- Date Picker
  - Fixed a bug that caused the date picker dialog window to ghost on small screen widths ([ref])
- Dialog Window
  - Window no longer loses scroll position after opening a dialog window. ([ref])
- DropDown Icon
  - Added closeOnMenuItemClick prop ([ref])
- Flat Buttons
  - Fixed a styling bug with touch ripples.
- Icon Buttons
  - Fixed a styling bug with touch ripples. ([ref])
- Menu Item
  - Link targets can now be set on menu items. ([ref])
- Slider
  - Fixed percentage calculation in getInitialState ([ref])
- Tabs
  - The onChange event now passed in the tabIndex, and tab to the callBack ([ref])
- Text Field
  - Added onEnterKeyDown prop. ([ref])
  - Fixed a bug with setting multiLine values ([ref], [ref])

## 0.7.0
###### *Feb. 13, 2015*

##### Breaking Changes
- Removed Icon component - Replaced with FontIcon and SvgIcon ([ref], [ref], [ref])
  - The main motivation here is to give developers more control over which font icons to include
    in their project. Instead of automatically including all material design icons in material-ui,
    developers can now create their own custom icon font file and just pass the icon className into
    the FontIcon component.
  - Upgrade path:
    - If you were using the Icon component before, you'll need switch to either using FontIcon or SvgIcon.
      For FontIcon, create a custom font file and include it in your project and just pass the Icon
      className into the FontIcon component. For SvgIcon, create a new React component that represents
      that particular icon. This will allow you to package your icons inside your js files. Examples
      can be found [here](https://github.com/mui-org/material-ui/tree/master/src/js/svg-icons).
    - Additionally, all components that had an icon prop now take an iconClassName prop instead. These
      include FloatingActionButton, IconButton, Menu, MenuItem, and DropDownIcon.

##### General
- All jsx files are now being compiled before publishing to npm. ([ref], [ref])

##### Components
- Buttons
  - Fixed a bug that cause onClick to not fire in Safari ([ref])
  - You can now pass down children into all buttons. This allows you to add icons to flat and raised buttons
    or to add a file input element. ([ref], [ref])
- Menu Item
  - Fixed toggle display bug ([ref])
  - Toggle props can now be passed in ([ref])
- Slider
  - Removed inline style a contributor ([ref])
- Switches
  - Switches now support focusability and can be focused/changed via keyboard inputs. ([ref])
  - Added focus and touch ripple animations.
  - All switches use the labelPosition prop (as opposed to labelPositionRight), including RadioButtonGroup.
  - Added innerClassName prop. ([ref])
- Tabs
  - Fixes width transition for ink bar ([ref])
- Text Field
  - Fixed a bug with using valueLink with a multiline Text Field ([ref])
  - Fixed a bug with multiline defaultValues in a multiline Text Field ([ref])

## 0.6.1
###### *Jan. 26, 2015*

##### Fixes
- Checkbox & Toggle
  - Fixed a bug that caused checkboxes and toggles to not uncheck.

## 0.6.0
###### *Jan. 26, 2015*

##### General
- Fixed dependencies to prevent multiple versions of React getting loaded on the docs site ([ref])

##### Deprecated
- Input - Please use TextField instead.

##### New
- Radio Button Group
  - This component was created to make it easier to work with groups of radio buttons ([ref])
- Tabs
  - Added new Tabs component.
- TextField
  - This component replaces Input. It extends the native input element and will support all of
    its props and events. It also supports valueLink and can be controlled or uncontrolled.
  - MultiLine text fields now grow and shrink as the user inputs data.
  - Allow for both floating labels and hint text in the same input.
  - Floating labels now generate a label element.

##### Fixes
- AppBar
  - Added icon prop. ([ref])
- Checkbox
  - Checkbox styling now matches material design specs
  - This component has been revamped and can now be controlled or uncontrolled.
- Date Picker
  - Fixed a bug with getDate() ([ref])
  - Added onChange prop ([ref])
- Dialog
  - Actions can now be passed in as an array of react elements. ([ref])
- Menu Item
  - Menu Items now respond to onTouchTap
- Radio Button
  - Radio Button styling now matches material design specs
  - This component has been revamped and can now be controlled or uncontrolled.
- Slider
  - Fixed a css bug with slider handles ([ref])
  - Added onDragStart and onDragStop props ([ref])
- Snackbar
  - Fixed Ghost hidden snackbar ([ref])
- Toggle
  - This component now extends a native input checkbox.
  - It can now be controlled or uncontrolled.
- Toolbar
  - Fixed FlatButton positioning inside toolbar ([ref])

## 0.5.0
###### *Jan. 3, 2015*

##### Breaking Changes
- Removed lesshat dependency. Be sure to change your build process to include an
  [autoprefixer](https://github.com/sindresorhus/gulp-autoprefixer).

##### Components
- Buttons
  - Ripple animations are much faster now. The animation starts onMouseDown or onTouchStart
    and completes onMouseUp or onTouchEnd. Now we can spam buttons all day long. :)
  - Spacebar key up triggers button clicks. ([ref])
- Slider
  - Changed slider cursor ([ref])
- Snackbar **(New)**
  - Added a snackbar component.

## 0.4.1
###### *Dec. 25, 2014*

##### General
- Updated to react 0.12.2; browserify 7.0.3
- Fixed ripple animation on Firefox ([ref])
- Updated red, green, and blue color variables to match specs ([ref])

##### Components
- Buttons
  - Added secondary button colors
  - Removed underline styles on link buttons ([ref])
- Date Picker **(New)**
  - Added new date picker component.
  - Dialog version is implemented, inline version to follow in upcoming release.
  - Has both portrait and landscape modes.
  - Keyboard support: arrow keys advance dates, shift+arrow advances month.
- Dialog
  - Dialog actions now generate buttons with secondary colors.
  - Added contentClassName prop. This is used to style the actual dialog window.
    For example, setting its width.
  - Dialog contents no longer are removed from the DOM when the dialog is dismissed.
  - Disabled scrolling when the dialog window is open.
- Input
  - Added disabled input styles ([ref])
  - Added blur() method
  - Added support for email input type ([ref])
  - Fix textarea placeholder focus exception ([ref])
  - Added mui-is-not-empty class when the input isn't empty ([ref])
- Slider
  - Trigger onChange when clicking on slider ([ref])

## 0.4.0
###### *Dec. 15, 2014*

##### Breaking Changes
- Removed PaperButton - Use FlatButton, RaisedButton, or FloatingActionButton
- Removed Roboto font import ([ref]) - Be sure to [include the Roboto](http://www.google.com/fonts#UsePlace:use/Collection:Roboto:400,300,500) font in your project.

##### General
- Added react-draggable2 dependency

##### Components
- Buttons
  - Added linkButton functionality ([ref])
- Icon Buttons
  - Added tooltip functionality
- Input
  - Added method to set focus
- Left Nav
  - Added method to open left nav panel
- Radio Button
  - Added defaultChecked prop
- Slider (New)
  - Added slider component
- Toggle
  - Updated styles to match material design specs

## 0.3.3
###### *Dec. 7, 2014*

##### General
- Added a basic example project in /example

##### Components
- Dialog
  - Actions are now real buttons
  - Added transitions
  - Prefixed classNames with mui
  - Cleaned up styles
- Input
  - Fixed a bug that caused placeholder to not show on focus ([ref])
  - Placeholders can now be displayed in-line by setting inlinePlaceholder to true.
  - The initial number of rows can now be set with the rows prop.
- Toggle
  - Fixed alignment issue ([ref])
  - The inital state of the toggle can now be set with the toggled prop.

## 0.3.2
###### *Nov. 30, 2014*

##### General
- Upgraded dependencies: react 0.12.1, browserify 6.3.3, reactify: 0.17.1

##### Components
- Dialog
  - Added key prop to dialog actions. ([ref])
  - Added onDismiss event callback. ([ref])
  - Dialog is now positioned onMound and onUpdate ([ref])
  - Fixed a bug that cuased dialog to not be vertically centered on long pages
- Dropdown Menu
  - Added autoWidth prop ([ref])
- Menu
  - Added autoWidth prop
- Nested Menu
  - Fixed bug that caused some nesteed menus to not show. ([ref])
- Paper
  - Updated to use spread operator
- Radio Button
  - Fixed radio button label styles. ([ref])
- Ripple
  - Account for page scrolling on ripple animation. ([ref])

## 0.3.1
###### *Nov. 28, 2014*

##### General
- Removed browserify react addons alias. ([ref])

##### Components
- FlatButton, RaisedButton, and FloatingActionButton (NEW)
  - These buttons will replace the current PaperButton which will be
    depreciated in v.0.4.0.
  - They generate actual button tags, are keyboard focusable and listen
    to onTouchTap. ([ref], [ref])
- Icon Button
  - Pressing enter when the button is in focus now fires onTouchTap
  - Added dark theme ripple colors
  - Focus and click animations now use Scale Transforms to improve performance.
- Input
  - Added support for ReactLink and use JSX spread attributes
  - Error messages are now props instead of internal states ([ref])
- LeftNav
  - Pressing ESC now closes the left nav
- PaperButton
  - Will be depreciated in v.0.4.0.
- Radio Button
  - Fixed toggle bug. ([ref])

##### Mixins
- WindowListenable is now available from Mixins.WindowListenable

##### Utils
- Added KeyCodes constants

## 0.3.0
###### *Nov. 17, 2014*

##### General
- Updated Browserify & Reactify versions
- Enabled reactify es6 transformations
- Removed jQuery dependency ([ref])
- Added reaact-tap-event-plugin dependency

##### Components
- Dialog
  - Width is now determined by content
  - Position is centered horizontally inside parent container
  - Pressing Esc now closes the dialog ([ref])
- Dropdown Menu
  - Added underline ([ref])
  - Fixed display problem on double click ([ref])
- Icon
  - Transfer all props to underlying span
- Icon Button (New)
  - Buttons...that are icons. :)
- Input
  - Added required, min, max and step
- LeftNav
  - Fixed left nav style when docked ([ref])
  - Transition now uses translate3d instead of left
  - Overlay now listens to onTouchTap
- Menu Items
  - Added user select none styles ([ref])
- Paper
  - Added onMouseOver & onMouseOut props
- Toolbar
  - Items are now passed in as children instead of groupItem prop

##### Mixins
- Added WindowListenable. Allows listening to window events.

##### Utils
- Added Dom and Events utility functions
- Fixed a bug that caused CSS Events to bind twice

##### Less
- Added media query variables
- Added no-wrap mixin
- Removed unnecessary style resets
- Removed tab highlight color on all elements

## 0.2.2
###### *Nov. 11, 2014*
- Changed project structure to be less confusing. Material-UI components/styles live in the src directory.
  Docs site code lives in the docs directory. This still allows us to easily test components in the docs site
  as we are working on them
- Added .editorconfig to help keep code formatting consistent among contributors. See http://editorconfig.org/
- Fixed drop down display issue in safari
-  Fixed nested menu arrow icon
-  Added hover transitions to menus
- Improved ripple animation on buttons

## 0.2.1
###### *Nov. 8, 2014*
- Fixed icon font reference. We're now including it as part of the project
  instead of an npm dependency.

## 0.2.0
###### *Nov. 7, 2014*
- Icon
  - Added all font icons from the unoffical material design icon font:
    https://github.com/designjockey/material-design-fonticons
  - All icon names had to change because of this. Sorry. :(
- PaperButton
  - Added href prop
  - Css fixes
- Dialog
  - Added onShow event
  - Children contents of the dialog is only rendered if the dialog is opened
- LeftNav
  - Fixed a bug that caused docked LeftNav component to close on menu click
  - Removed isInitiallyOpen prop
- Input
  - onLineBreak event now passes back event (e) on callback

## 0.1.29
###### *Nov. 5, 2014*
- css fix on paper component
- hover transition fix on buttons
- removed selected state on drop down icon component
- css fix on left nav component
- added prop on left nav component to allow left nav to be docked and hidden
