# Change Log

All notable changes to this project will be documented in this file.
This project adheres to [Semantic Versioning].

This change log follows the format documented in [Keep a CHANGELOG].

[semantic versioning]: http://semver.org/
[keep a changelog]: http://keepachangelog.com/

## v2.23.0 - 2021-07-23

Thanks to [Liam Tait](https://code.example.com/contributor), [fturmel](https://code.example.com/contributor), [Takuya Uehara](https://code.example.com/contributor), [Branislav Lazic](https://code.example.com/contributor), [Seyyed Morteza Moosavi](https://code.example.com/contributor), [Felipe Armoni](https://code.example.com/contributor), [Sasha Koss](https://code.example.com/contributor), [Michael Mok](https://code.example.com/contributor), [Tan75](https://code.example.com/contributor) and [Maxim Topciu](https://code.example.com/contributor) for working on the release.

### Changed

- [Improved `nextDay` performance by roughly 50%.]([ref])

- [Added more ordinal formatting to the Japanese locale.]([ref])

### Added

- [Added a new `clamp` function that allows to bound a date to an interval.]([ref])

- [Added Bosnian locale (bs).]([ref])

- [Allowed passing `undefined` in the duration to add and sub functions.]([ref])

## v2.22.1 - 2021-05-28

Thanks to [Sasha Koss](https://code.example.com/contributor) for working on the release.

### Fixed

- Fixed constant typings. ([[ref]]([ref]))

## v2.22.0 - 2021-05-28

[Sasha Koss](https://code.example.com/contributor), [Lucas Silva](https://code.example.com/contributor), [Lay](https://code.example.com/contributor), [jwbth](https://code.example.com/contributor), [fturmel](https://code.example.com/contributor), [Tan75](https://code.example.com/contributor) and [Anastasia Kobzar](https://code.example.com/contributor) worked on this release.

### Fixed

- [Fixed Taiwanese locale to use traditional Chinese and removed unnecessary spaces.]([ref])

- [Fixed Russian locale to use correct long formats.]([ref])

### Added

- [Added 18 new conversion functions]([ref]):
  - `daysToWeeks`
  - `hoursToMilliseconds`
  - `hoursToMinutes`
  - `hoursToSeconds`
  - `millisecondsToHours`
  - `millisecondsToMinutes`
  - `millisecondsToSeconds`
  - `minutesToHours`
  - `minutesToMilliseconds`
  - `minutesToSeconds`
  - `monthsToQuarters`
  - `monthsToYears`
  - `quartersToMonths`
  - `quartersToYears`
  - `secondsToHours`
  - `secondsToMilliseconds`
  - `secondsToMinutes`
  - `weeksToDays`
  - `yearsToMonths`
  - `yearsToQuarters`

## v2.21.3 - 2021-05-08

This release is brought to you by [Maxim Topciu](https://code.example.com/contributor).

### Fixed

- [Fixed IE11 support by babelifing the shorthand properties.]([ref])

## v2.21.2 - 2021-05-05

Kudos to [Aleksei Korzun](https://code.example.com/contributor), [Maxim Topciu](https://code.example.com/contributor), [Jonas L](https://code.example.com/contributor), [Mohammad ali Ali panah](https://code.example.com/contributor) and [Tan75](https://code.example.com/contributor) for working on the release.

### Fixed

- [`differenceInBusinessDays` now returns `NaN` instead of `Invalid Date` when an invalid argument is passed to the function.]([ref])

- [Fixed `weekStartsOn` in Persian locale.]([ref])

## v2.21.1 - 2021-04-15

Thanks to [Sasha Koss](https://code.example.com/contributor) for working on the release.

### Fixed

- [Fixed a breaking change introduced by using modern default argument value syntax (see [ref]).]([ref])

## v2.21.0 - 2021-04-14

This release is brought to you by [Aleksei Korzun](https://code.example.com/contributor), [Tan75](https://code.example.com/contributor), [Rubens Mariuzzo](https://code.example.com/contributor), [Christoph Stenglein](https://code.example.com/contributor) and [Clément Tamisier](https://code.example.com/contributor).

### Fixed

- [Made `formatDistanceStrict` return `12 months` instead of `1 year` when `unit: 'month'`.]([ref])

### Added

- [Added Haitian Creole (`ht`) locale.]([ref])
- [Added Austrian German (`de-AT`) locale.]([ref])

## v2.20.3 - 2021-04-13

Kudos to [fturmel](https://code.example.com/contributor) for working on the release.

### Fixed

- [Fixed broken tree-shaking caused by missing links to corresponding ESM.]([ref]) ([[ref]]([ref]))

## v2.20.2 - 2021-04-12

Kudos to [Maxim Topciu](https://code.example.com/contributor) for working on the release.

### Fixed

- [Fixed IE11 incompatibility caused by the usage of spread syntax.]([ref]) ([[ref]]([ref]))

## v2.20.1 - 2021-04-09

This release is brought to you by [Sasha Koss](https://code.example.com/contributor) and [Tan75](https://code.example.com/contributor).

### Fixed

- Fixed `isDate` Flow typings that we broke in `v2.20.0`.

## v2.20.0 - 2021-04-08

This release is brought to you by [Sasha Koss](https://code.example.com/contributor), [Maxim Topciu](https://code.example.com/contributor), [tu4mo](https://code.example.com/contributor), [Tan75](https://code.example.com/contributor), [Ardit Dine](https://code.example.com/contributor), [Carl Rosell](https://code.example.com/contributor), [Roman Mahotskyi](https://code.example.com/contributor), [Mateusz Krzak](https://code.example.com/contributor), [fgottschalk](https://code.example.com/contributor), [Anastasia Kobzar](https://code.example.com/contributor), [Bilguun Ochirbat](https://code.example.com/contributor), [Lesha Koss](https://code.example.com/contributor), [YuLe](https://code.example.com/contributor) and [guyroberts21](https://code.example.com/contributor).

### Fixed

- [Made `formatDistanceStrict` and `formatDistanceToNowStrict` always return `1 year` instead of `12 months`.]([ref]) ([[ref]]([ref]))

- Fixed `nextDay`, `nextMonday` and `nextTuesday` missing in exports and type definitions. ([[ref]]([ref]))

- [Fixed a DST bug in `formatDistanceStrict`.]([ref]) ([[ref]]([ref]))

### Added

- [Added new `eachMinuteOfInterval` function.]([ref])

- [Added Albanian (`sq`) locale]([ref])

- [Added Mongolian (`mn`) locale]([ref])

- [Added `nextWednesday`, `nextThursday`, `nextFriday`, `nextSaturday` and `nextSunday`.]([ref])

## v2.19.0 - 2021-03-05

[Tan75](https://code.example.com/contributor) worked on this release.

### Fixed

- [Assigned the correct `firstWeekContainsDate` value (`4`) for the French locale.]([ref]) ([[ref]]([ref]))

- [Fixed torsdag abbreviation in the Swedish locale.]([ref])

- [Fixed a bug in `differenceInMonths` and `intervalToDuration` that occurs when dealing with the 28th of February.]([ref]) ([[ref]]([ref]))

### Added

- [Added new functions: `nextDay`, `nextMonday` and `nextTuesday` that allows getting the next day of the week, Monday or Tuesday respectively.]([ref])

## v2.18.0 - 2021-03-01

Thanks to [Tan75](https://code.example.com/contributor) and [Lesha Koss](https://code.example.com/contributor).

### Fixed

- [Fixed documentation missing for `intlFormat`.]([ref]) ([[ref]]([ref]))

- [Fixed date formats in the Latvian locale.]([ref]) ([[ref]]([ref]))

### Added

- [Added support of positive and negative offsets in `parseJSON`.]([ref]) ([[ref]]([ref]))

## [2.17.0] - 2021-02-05

Kudos to [a contributor]([ref]), a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor and a contributor.

### Fixed

- [Fixed Russian locale parsing issue]([ref]).

- [Fixed `differenceInMonths` for edge cases, such as the end of February dates]([ref]).

- [Fixed suffixes for the Kazakh locale]([ref]).

- [Fixed `formatDuration` week translation in `pt` and `pt-BR` locales]([ref]).

- [Made Japanese locale to use the correct value for the start of the week]([ref]).

- [Adjusted date formats in the Basque locale]([ref]).

- [Fixed the short and medium date formats in the Czech locale]([ref]).

- [Adjusted the Polish translations of `formatDistance`]([ref]).

- [Fixed the week's abbreviations in the Brazilian Portuguese]([ref]).

### Added

- [Added `intlFormat`]([ref]) a lightweight formatting function that uses [Intl API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl). Eventually, it will become the default formatting function, so it's highly recommended for new code.

- [Added `en-ZA` locale]([ref]).

- [Added an ability to format lowercase am/pm with `aaa` and `bbb` tokens]([ref]).

- [Added ordinal formatting for Japanese year values]([ref]).

## [2.16.1] - 2020-07-31

Kudos to a contributor, a contributor and a contributor for pull-requests!

### Fixed

- [Fixed a typo in Scottish Gaelic (gd) locale]([ref]).
- [Fixed typos in Serbian Latin locale]([ref]).
- [Fixed greek grammar for Saturday on `formatRelative`]([ref]).
- Removed locale snapshots from the npm package making it lighter.

## [2.16.0] - 2020-08-27

Kudos to a contributor, a contributor, a contributor, a contributor, a contributor and a contributor for working on the release. Also thanks to a contributor, a contributor, a contributor, a contributor and a contributor for improving the documentation.

### Fixed

- [Added correct translations for Welsh `1 minute` and `2 days`]([ref]).
- [Fixed `formatRFC3339` formatting timezone offset with minutes]([ref]).
- [Added missing locale type definition for `formatDuration`]([ref])
- [Fixed Scottish Gaelic locale issues]([ref]).

### Changed

- [Used shorter Hebrew alternative for "about"]([ref]).
- [Improved string arguments warning after upgrading to v2]([ref]).

### Added

- [Added Luxembourgish (lb) locale]([ref]).

## [2.15.0] - 2020-07-17

Thanks to a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor and a contributor for working on the release. Also kudos to a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor and a contributor for improving the documentation.

### Fixed

- [Fixed behavior of `addBusinessDays` when input date is a weekend day]([ref]).
- [Fixed `parseISO` not returning `Invalid Date` on incorrect string when there are spaces in it]([ref]).
- [Fixed `es` round-tripping dates with Wednesday]([ref]).
- [Fixed round-trip bug with `d`/`EEEE` ordering in tokens like `PPPPP`]([ref]).
- [Fixed issues with parsing values in Japanese]([ref]).
- [Fixed Hungarian breaking IE11]([ref]).
- [Fixed Spanish accents in Saturday and Wednesday]([ref]).

### Changed

- [Improved the message of protected tokens error]([ref]).

### Added

- [Added Swiss-French `fr-CH` locale]([ref]).
- [Added Flemish `nl-BE` locale]([ref]).
- [Added Scottish Gaelic `gd` locale]([ref]).
- [Added New Zealand English `en-NZ` locale]([ref]).
- [Added `isMatch` function]([ref]).

## [2.14.0] - 2020-05-18

Kudos to a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor and a contributor for working on the release!

### Fixed

- [Fixed DST issues with `add`, `addDays` and `addMonths`]([ref]).
- [Fixed "quarter" translation in the Bulgarian locale]([ref]).
- [Fixed `formatDistance` strings in the Hungarian locale]([ref]).
- [Fixed Danish month abbreviations]([ref]).
- [Fixed parsing of mei in the Dutch locale]([ref]).
- [Fixed missing preposition in `formatLong` in the Spanish locale]([ref]).
- [Fixed `formatRelative` in the Italian locale]([ref]).

### Added

- [Added `eachQuarterOfInterval`]([ref]).
- [Added Basque (`eu`) locale]([ref]).
- [Added Indian English (`en-IN`) locale]([ref]).
- [Added `eachHourOfInterval`]([ref]).

## [2.13.0] - 2020-05-06

Thanks to a contributor, a contributor, a contributor and a contributor for working on the release!

### Fixed

- [Fixed mei abbreviation in the Dutch locale]([ref]).
- [Fixed `differenceInDays` DST behavior broken in 2.12.0]([ref]).

### Added

- [Added Kannada locale support]([ref]).
- [Added `formatISODuration` function]([ref]).
- [Added `intervalToDuration` function]([ref]).

## [2.12.0] - 2020-04-09

Kudos to a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor and a contributor for working on the release!

### Fixed

- [Fixed minulý štvrtok in Slovak locale]([ref]).
- Fixed date ordinalNumber for [ja/zh-CN/zh-TW]([ref]) and [ko]([ref]).
- [Fixed quarters parsing]([ref]).
- [Fixed `setDay` with `weekStartsOn` != 0]([ref]).
- [Fixed differenceInDays across DST]([ref]).
- [Fixed required arguments exception message]([ref]).

### Added

- [Added new function `formatDistanceToNowStrict`]([ref]).

## [2.11.1] - 2020-03-26

### Fixed

- Rebuilt TypeScript and flow types.

## [2.11.0] - 2020-03-13

Kudos to a contributor, a contributor, a contributor, a contributor, [a contributor](a contributor://code.example.com/contributor), a contributor, a contributor, a contributor and a contributor for working on the release.

### Fixed

- [Fixed a bug in `differenceInYears` causing incorrect results when the left date is a leap day]([ref]).
- [Fixed `parseISO` to work correctly around time shift dates]([ref]).
- [Fixed `format` to work correctly with GMT-0752/GMT-0456 and similar timezones]([ref]).

### Changed

- [Changed `getDay` typings to return `0|1|2|3|4|5|6` instead of `number`]([ref]).
- [Improved Chinese locale]([ref]):
  - Change date format to meet the national standard (GB/T 7408-2005).
  - Improve `ordinalNumber` function behavior.
  - Add prefix in `formatRelative` depending on if it's a current week or not.

### Added

- [Added Uzbek `uz` locale]([ref]).
- [Updated Macedonian locale for v2]([ref]).
- [Added Maltese `mt` locale]([ref]).

## [2.10.0] - 2020-02-25

### Fixed

- [Fixed `formatISO` when formatting time with timezones with minute offsets > 0]([ref]). Kudos to a contributor.

### Fixed

- Fixed a bug in setDay when using weekStartsOn that is not 0

### Added

- [Added `weeks` to `Duration`]([ref]).
- [Added `weeks` support to `add` and `sub`]([ref]).
- [Added details message in `throwProtectedError`]([ref]).

## [2.9.0] - 2020-01-08

Thanks to a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor, a contributor and a contributor for working on the release.

### Fixed

- [Fixed a bug with addBusinessDays returning the Tuesday when adding 1 day on weekends. Now it returns the Monday]([ref]).
- [Added missing timezone to `formatISO`]([ref]).
- [Removed dots from short day period names in the Kazakh locale]([ref]).
- [Fixed typo in formatDistance in the Czech locale]([ref]).
- [Fixed shortenings in the Bulgarian locale]([ref]).
- [Fixed regex for the May in the Portuguese locale]([ref]).

### Added

- [Added `eachMonthOfInterval` and `eachYearOfInterval`]([ref]).
- [Added `inclusive` option to `areIntervalsOverlapping]([ref]).
- [Added `isExists` function that checks if the given date is exists]([ref]).
- [Added `add` function to add seconds, minutes, hours, weeks, years in single call]([ref]).
- [Added `sub` function, the opposite of `add`]([ref]).
- [Added `Duration` type used in `add` and `sub`]([ref]).
- [Added Azerbaijani (az) locale]([ref]).
- [Added Moroccan Arabic (ar-MA) locale]([ref]).

### Changed

- [Reduced the total minified build size by 1Kb/4%]([ref]).
- [Made all properties in `Locale` type optional]([ref]).
- [Added missing properties to `Locale` type]([ref]).
- [Add the locale code to `Locale` type]([ref]).
- [Added support of space time separator to `parseJSON`]([ref]).
- [Allowed up to 7 digits in milliseconds in `parseJSON`]([ref]).

## [2.8.1] - 2019-11-22

Thanks to a contributor for the bug fix!

### Fixed

- [Add colon between the hour and minutes for `formatRFC3339`]([ref]). [See [ref]]([ref]).

## [2.8.0] - 2019-11-19

Kudos to a contributor, a contributor, a contributor, a contributor and a contributor for working on the release.

### Fixed

- [Remove the next week preposition in the Swedish locale]([ref]).

### Added

- [Added Malay (ms) locale]([ref]).
- [Added `formatISO`, `formatISO9075`, `formatRFC3339`, and `formatRFC7231` functions]([ref]).

## [2.7.0] - 2019-11-07

Thanks to a contributor, a contributor, a contributor, a contributor, a contributor, a contributor for contributing to the release.

### Fixed

- [Fixed a mistake in the Slovenian locale]([ref]).
- [Fixed incorrect behavior of `parseISO` in Firefox caused by differences in `getTimezoneOffset`]([ref]).

### Changed

- [Make object arguments types more elaborate in Flow type definitions]([ref]).
- [Get rid of deprecated Function in Flow type definitions]([ref]).
- [Allow `parseJSON` to accept strings without trailing 'Z' symbol and with up to 6 digits in the milliseconds' field]([ref]).

### Added

- [Added Bulgarian (bg) locale]([ref]).

## [2.6.0] - 2019-10-22

Kudos to a contributor, a contributor and a contributor for working on the release!

### Added

- [Added `parseJSON` - lightweight function (just 411 B) that parses dates formatted with `toJSON`]([ref]).
- [Added the language code to each locale]([ref]).
- [Added `subBusinessDays` function]([ref]).
- [Added both Serbian - cyrillic (sr) and latin (sr-Latn) locales]([ref]).

## [2.5.1] - 2019-10-18

Thanks to a contributor for the bug fix!

### Fixed

- [Fixed infinite loop in `addBusinessDays`]([ref]).

## [2.5.0] - 2019-10-16

Kudos to a contributor, a contributor, a contributor, a contributor, a contributor and a contributor for making the release happen.

### Fixed

- [Fixed compatibility with IE11 by removing `findIndex` from the code]([ref]).
- [Fixed Greek locale patterns]([ref]).

### Added

- [Added Kazakh (kk) locale]([ref]).
- [Added Telugu (te) locale]([ref]).
- [Added Canadian French (fr-CA) locale]([ref]).
- [Added Australian English (en-AU) locale]([ref]).
- [Exported `Interval` and `Locale` types from Flow typings]([ref]).

## [2.4.1] - 2019-09-28

Thanks to a contributor for reporting the issue and a contributor for fixing it.

### Fixed

- [Fixed am/pm mixup in the Czech locale]([ref]).

## [2.4.0] - 2019-09-27

This release is brought to you by these amazing people: a contributor, a contributor, a contributor and a contributor. You rock!

### Fixed

- [Fixed Vietnamese parsing patterns]([ref]).
- [Fixed Czech parsing regexes]([ref]).
- [Fixed offset for Eastern Hemisphere in `parseISO`]([ref]).

### Added

- [Added Armenian locale support]([ref]).

## [2.3.0] - 2019-09-24

Huge thanks to a contributor who improved 8 (!) locales in an unstoppable open-source rampage and a contributor for fixing Slovenian locale 👏

### Fixed

- [Fixed the translation of "yesterday" in the Slovenian locale]([ref]).
- [Fixed French parsing issues with June and August]([ref]).
- [Improved Turkish parsing]([ref]).
- [Fixed "March" in Dutch parsing patterns]([ref]).
- [Fixed Hindi parsing patterns]([ref]).

### Added

- [Added Finnish matching patterns]([ref]).
- [Accept abbreviated March, June, July in Norwegian locales]([ref]).
- [Added parsing for Greek months with long formatting]([ref]).

## [2.2.1] - 2019-09-12

Kudos to date-fns contributors: a contributor, a contributor, a contributor, a contributor and a contributor.

### Added

- [Added new `set` function]([ref]).
- [Updated Slovenian (sl) locale for v2]([ref]).
- [Added Tamil (ta) locale]([ref]).
- [Added Hindi (hi) locale]([ref]).
- [Added support of `\n` in `format`, `lightFormat` and `parse`]([ref]).

## [2.1.0] - 2019-09-06

Thanks to date-fns contributors: a contributor, a contributor, a contributor, a contributor and at last but not the least a contributor!

### Fixed

- [Set start of the week to Sunday for Thai locale]([ref]).
- [Fixed month matching in Polish locale]([ref]).
- [Fixed `eachWeekendOfInterval` skipping the first date in the supplied interval]([ref]).

### Added

- [Added Gujarati locale]([ref]).

## [2.0.1] - 2019-08-23

### Fixed

- [Fix]([ref]) `getWeekOfMonth` with `options.weekStartsOn` set to 1 [not working for Sundays]([ref]). Kudos to a contributor!

## [2.0.0] - 2019-08-20

If you're upgrading from v2 alpha or beta, [see the pre-release changelog](https://gist.github.com/kossnocorp/a307a464760b405bb78ef5020a4ab136).

### Fixed

- Fixed the `toDate` bug occurring when parsing ISO-8601 style dates (but not valid ISO format)
  with a trailing Z (e.g `2012-01Z`), it returned Invalid Date for FireFox/IE11 [[ref]](https://code.example.com/date-fns/date-fns/issue/510)

- Fixed `differenceIn...` functions returning negative zero in some cases:
  [[ref]]([ref])

- `isDate` now works properly with dates passed across iframes [[ref]]([ref]).

- Fixed a few bugs that appeared in timezones with offsets that include seconds (e.g. GMT+00:57:44).
  See PR [[ref]]([ref]).

- [Fixed DST issue]([ref]). See [[ref]]([ref]) and [[ref]]([ref]) for more details.

- Fixed DST issue in `eachDayOfInterval` that caused time in the days
  after DST change to have the shift as well.

- Fixed bug in Galician locale caused by incorrect usage of `getHours`
  instead of `getUTCHours`.

### Changed

- **BREAKING**: now functions don't accept string arguments, but only
  numbers or dates. When a string is passed, it will result in
  an unexpected result (`Invalid Date`, `NaN`, etc).

  From now on a string should be parsed using `parseISO` (ISO 8601)
  or `parse`.

  In v1 we've used `new Date()` to parse strings, but it resulted in many
  hard-to-track bugs caused by inconsistencies in different browsers.
  To address that we've implemented our ISO 8601 parser but that made
  library to significantly grow in size. To prevent inevitable bugs
  and keep the library tiny, we made this trade-off.

  See [this post](https://blog.date-fns.org/post/we-cut-date-fns-v2-minimal-build-size-down-to-300-bytes-and-now-its-the-smallest-date-library-18f2nvh2z0yal) for more details.

  ```javascript
  // Before v2.0.0
  addDays('2016-01-01', 1)

  // v2.0.0 onward
  addDays(parseISO('2016-01-01'), 1)
  ```

- **BREAKING**: new format string API for `format` function
  which is based on [Unicode Technical Standard [ref]](https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table).
  See [this post](https://blog.date-fns.org/post/unicode-tokens-in-date-fns-v2-sreatyki91jg) for more details.

  | Unit                            | v2 Pattern | v1 Pattern | Result examples                   |
  | ------------------------------- | ---------- | ---------- | --------------------------------- |
  | Era                             | G..GGG     |            | AD, BC                            |
  |                                 | GGGG       |            | Anno Domini, Before Christ        |
  |                                 | GGGGG      |            | A, B                              |
  | Calendar year                   | y          |            | 44, 1, 1900, 2017                 |
  |                                 | yo         |            | 44th, 1st, 0th, 17th              |
  |                                 | yy         | YY         | 44, 01, 00, 17                    |
  |                                 | yyy        |            | 044, 001, 1900, 2017              |
  |                                 | yyyy       | YYYY       | 0044, 0001, 1900, 2017            |
  |                                 | yyyyy      |            | ...                               |
  | Local week-numbering year       | Y          |            | 44, 1, 1900, 2017                 |
  |                                 | Yo         |            | 44th, 1st, 1900th, 2017th         |
  |                                 | YY         |            | 44, 01, 00, 17                    |
  |                                 | YYY        |            | 044, 001, 1900, 2017              |
  |                                 | YYYY       |            | 0044, 0001, 1900, 2017            |
  |                                 | YYYYY      |            | ...                               |
  | ISO week-numbering year         | R          |            | -43, 0, 1, 1900, 2017             |
  |                                 | RR         | GG         | -43, 00, 01, 1900, 2017           |
  |                                 | RRR        |            | -043, 000, 001, 1900, 2017        |
  |                                 | RRRR       | GGGG       | -0043, 0000, 0001, 1900, 2017     |
  |                                 | RRRRR      |            | ...                               |
  | Extended year                   | u          |            | -43, 0, 1, 1900, 2017             |
  |                                 | uu         |            | -43, 01, 1900, 2017               |
  |                                 | uuu        |            | -043, 001, 1900, 2017             |
  |                                 | uuuu       |            | -0043, 0001, 1900, 2017           |
  |                                 | uuuuu      |            | ...                               |
  | Quarter (formatting)            | Q          |            | 1, 2, 3, 4                        |
  |                                 | Qo         |            | 1st, 2nd, 3rd, 4th                |
  |                                 | QQ         |            | 01, 02, 03, 04                    |
  |                                 | QQQ        |            | Q1, Q2, Q3, Q4                    |
  |                                 | QQQQ       |            | 1st quarter, 2nd quarter, ...     |
  |                                 | QQQQQ      |            | 1, 2, 3, 4                        |
  | Quarter (stand-alone)           | q          | Q          | 1, 2, 3, 4                        |
  |                                 | qo         | Qo         | 1st, 2nd, 3rd, 4th                |
  |                                 | qq         |            | 01, 02, 03, 04                    |
  |                                 | qqq        |            | Q1, Q2, Q3, Q4                    |
  |                                 | qqqq       |            | 1st quarter, 2nd quarter, ...     |
  |                                 | qqqqq      |            | 1, 2, 3, 4                        |
  | Month (formatting)              | M          |            | 1, 2, ..., 12                     |
  |                                 | Mo         |            | 1st, 2nd, ..., 12th               |
  |                                 | MM         |            | 01, 02, ..., 12                   |
  |                                 | MMM        |            | Jan, Feb, ..., Dec                |
  |                                 | MMMM       |            | January, February, ..., December  |
  |                                 | MMMMM      |            | J, F, ..., D                      |
  | Month (stand-alone)             | L          | M          | 1, 2, ..., 12                     |
  |                                 | Lo         |            | 1st, 2nd, ..., 12th               |
  |                                 | LL         | MM         | 01, 02, ..., 12                   |
  |                                 | LLL        | MMM        | Jan, Feb, ..., Dec                |
  |                                 | LLLL       | MMMM       | January, February, ..., December  |
  |                                 | LLLLL      |            | J, F, ..., D                      |
  | Local week of year              | w          |            | 1, 2, ..., 53                     |
  |                                 | wo         |            | 1st, 2nd, ..., 53th               |
  |                                 | ww         |            | 01, 02, ..., 53                   |
  | ISO week of year                | I          | W          | 1, 2, ..., 53                     |
  |                                 | Io         | Wo         | 1st, 2nd, ..., 53th               |
  |                                 | II         | WW         | 01, 02, ..., 53                   |
  | Day of month                    | d          | D          | 1, 2, ..., 31                     |
  |                                 | do         | Do         | 1st, 2nd, ..., 31st               |
  |                                 | dd         | DD         | 01, 02, ..., 31                   |
  | Day of year                     | D          | DDD        | 1, 2, ..., 365, 366               |
  |                                 | Do         | DDDo       | 1st, 2nd, ..., 365th, 366th       |
  |                                 | DD         |            | 01, 02, ..., 365, 366             |
  |                                 | DDD        | DDDD       | 001, 002, ..., 365, 366           |
  |                                 | DDDD       |            | ...                               |
  | Day of week (formatting)        | E..EEE     |            | Mon, Tue, Wed, ..., Su            |
  |                                 | EEEE       |            | Monday, Tuesday, ..., Sunday      |
  |                                 | EEEEE      |            | M, T, W, T, F, S, S               |
  |                                 | EEEEEE     |            | Mo, Tu, We, Th, Fr, Su, Sa        |
  | ISO day of week (formatting)    | i          | E          | 1, 2, 3, ..., 7                   |
  |                                 | io         | do         | 1st, 2nd, ..., 7th                |
  |                                 | ii         |            | 01, 02, ..., 07                   |
  |                                 | iii        | ddd        | Mon, Tue, Wed, ..., Su            |
  |                                 | iiii       | dddd       | Monday, Tuesday, ..., Sunday      |
  |                                 | iiiii      |            | M, T, W, T, F, S, S               |
  |                                 | iiiiii     | dd         | Mo, Tu, We, Th, Fr, Su, Sa        |
  | Local day of week (formatting)  | e          |            | 2, 3, 4, ..., 1                   |
  |                                 | eo         |            | 2nd, 3rd, ..., 1st                |
  |                                 | ee         |            | 02, 03, ..., 01                   |
  |                                 | eee        |            | Mon, Tue, Wed, ..., Su            |
  |                                 | eeee       |            | Monday, Tuesday, ..., Sunday      |
  |                                 | eeeee      |            | M, T, W, T, F, S, S               |
  |                                 | eeeeee     |            | Mo, Tu, We, Th, Fr, Su, Sa        |
  | Local day of week (stand-alone) | c          |            | 2, 3, 4, ..., 1                   |
  |                                 | co         |            | 2nd, 3rd, ..., 1st                |
  |                                 | cc         |            | 02, 03, ..., 01                   |
  |                                 | ccc        |            | Mon, Tue, Wed, ..., Su            |
  |                                 | cccc       |            | Monday, Tuesday, ..., Sunday      |
  |                                 | ccccc      |            | M, T, W, T, F, S, S               |
  |                                 | cccccc     |            | Mo, Tu, We, Th, Fr, Su, Sa        |
  | AM, PM                          | a..aaa     | A          | AM, PM                            |
  |                                 | aaaa       | aa         | a.m., p.m.                        |
  |                                 | aaaaa      |            | a, p                              |
  | AM, PM, noon, midnight          | b..bbb     |            | AM, PM, noon, midnight            |
  |                                 | bbbb       |            | a.m., p.m., noon, midnight        |
  |                                 | bbbbb      |            | a, p, n, mi                       |
  | Flexible day period             | B..BBB     |            | at night, in the morning, ...     |
  |                                 | BBBB       |            | at night, in the morning, ...     |
  |                                 | BBBBB      |            | at night, in the morning, ...     |
  | Hour [1-12]                     | h          |            | 1, 2, ..., 11, 12                 |
  |                                 | ho         |            | 1st, 2nd, ..., 11th, 12th         |
  |                                 | hh         |            | 01, 02, ..., 11, 12               |
  | Hour [0-23]                     | H          |            | 0, 1, 2, ..., 23                  |
  |                                 | Ho         |            | 0th, 1st, 2nd, ..., 23rd          |
  |                                 | HH         |            | 00, 01, 02, ..., 23               |
  | Hour [0-11]                     | K          |            | 1, 2, ..., 11, 0                  |
  |                                 | Ko         |            | 1st, 2nd, ..., 11th, 0th          |
  |                                 | KK         |            | 1, 2, ..., 11, 0                  |
  | Hour [1-24]                     | k          |            | 24, 1, 2, ..., 23                 |
  |                                 | ko         |            | 24th, 1st, 2nd, ..., 23rd         |
  |                                 | kk         |            | 24, 01, 02, ..., 23               |
  | Minute                          | m          |            | 0, 1, ..., 59                     |
  |                                 | mo         |            | 0th, 1st, ..., 59th               |
  |                                 | mm         |            | 00, 01, ..., 59                   |
  | Second                          | s          |            | 0, 1, ..., 59                     |
  |                                 | so         |            | 0th, 1st, ..., 59th               |
  |                                 | ss         |            | 00, 01, ..., 59                   |
  | Fraction of second              | S          |            | 0, 1, ..., 9                      |
  |                                 | SS         |            | 00, 01, ..., 99                   |
  |                                 | SSS        |            | 000, 0001, ..., 999               |
  |                                 | SSSS       |            | ...                               |
  | Timezone (ISO-8601 w/ Z)        | X          |            | -08, +0530, Z                     |
  |                                 | XX         |            | -0800, +0530, Z                   |
  |                                 | XXX        |            | -08:00, +05:30, Z                 |
  |                                 | XXXX       |            | -0800, +0530, Z, +123456          |
  |                                 | XXXXX      |            | -08:00, +05:30, Z, +12:34:56      |
  | Timezone (ISO-8601 w/o Z)       | x          |            | -08, +0530, +00                   |
  |                                 | xx         | ZZ         | -0800, +0530, +0000               |
  |                                 | xxx        | Z          | -08:00, +05:30, +00:00            |
  |                                 | xxxx       |            | -0800, +0530, +0000, +123456      |
  |                                 | xxxxx      |            | -08:00, +05:30, +00:00, +12:34:56 |
  | Timezone (GMT)                  | O...OOO    |            | GMT-8, GMT+5:30, GMT+0            |
  |                                 | OOOO       |            | GMT-08:00, GMT+05:30, GMT+00:00   |
  | Timezone (specific non-locat.)  | z...zzz    |            | GMT-8, GMT+5:30, GMT+0            |
  |                                 | zzzz       |            | GMT-08:00, GMT+05:30, GMT+00:00   |
  | Seconds timestamp               | t          | X          | 512969520                         |
  |                                 | tt         |            | ...                               |
  | Milliseconds timestamp          | T          | x          | 512969520900                      |
  |                                 | TT         |            | ...                               |
  | Long localized date             | P          |            | 5/29/53                           |
  |                                 | PP         |            | May 29, 1453                      |
  |                                 | PPP        |            | May 29th, 1453                    |
  |                                 | PPPP       |            | Sunday, May 29th, 1453            |
  | Long localized time             | p          |            | 12:00 AM                          |
  |                                 | pp         |            | 12:00:00 AM                       |
  |                                 | ppp        |            | 12:00:00 AM GMT+2                 |
  |                                 | pppp       |            | 12:00:00 AM GMT+02:00             |
  | Combination of date and time    | Pp         |            | 5/29/53, 12:00 AM                 |
  |                                 | PPpp       |            | May 29, 1453, 12:00 AM            |
  |                                 | PPPppp     |            | May 29th, 1453 at ...             |
  |                                 | PPPPpppp   |            | Sunday, May 29th, 1453 at ...     |

  Characters are now escaped using single quote symbols (`'`) instead of square brackets.
  `format` now throws RangeError if it encounters an unescaped latin character
  that isn't a valid formatting token.

  To use `YY` and `YYYY` tokens that represent week-numbering years,
  you should set `useAdditionalWeekYearTokens` option:

  ```javascript
  format(Date.now(), 'YY', { useAdditionalWeekYearTokens: true })
  //=> '86'
  ```

  To use `D` and `DD` tokens which represent days of the year,
  set `useAdditionalDayOfYearTokens` option:

  ```javascript
  format(Date.now(), 'D', { useAdditionalDayOfYearTokens: true })
  //=> '364'
  ```

- **BREAKING**: function submodules now use camelCase naming schema:

  ```javascript
  // Before v2.0.0
  import differenceInCalendarISOYears from 'date-fns/difference_in_calendar_iso_years'

  // v2.0.0 onward
  import differenceInCalendarISOYears from 'date-fns/differenceInCalendarISOYears'
  ```

- **BREAKING**: min and max functions now accept an array of dates
  rather than spread arguments.

  ```javascript
  // Before v2.0.0
  var date1 = new Date(1989, 6 /* Jul */, 10)
  var date2 = new Date(1987, 1 /* Feb */, 11)

  var minDate = min(date1, date2)
  var maxDate = max(date1, date2)

  // v2.0.0 onward:
  var dates = [new Date(1989, 6 /* Jul */, 10), new Date(1987, 1 /* Feb */, 11)]

  var minDate = min(dates)
  var maxDate = max(dates)
  ```

- **BREAKING**: make the second argument of `format` required for the sake of explicitness.

  ```javascript
  // Before v2.0.0
  format(new Date(2016, 0, 1))

  // v2.0.0 onward
  format(new Date(2016, 0, 1), "yyyy-MM-dd'T'HH:mm:ss.SSSxxx")
  ```

- **BREAKING** renamed ISO week-numbering year helpers:

  - `addISOYears` → `addISOWeekYears`
  - `differenceInCalendarISOYears` → `differenceInCalendarISOWeekYears`
  - `differenceInISOYears` → `differenceInISOWeekYears`
  - `endOfISOYear` → `endOfISOWeekYear`
  - `getISOYear` → `getISOWeekYear`
  - `isSameISOYear` → `isSameISOWeekYear`
  - `lastDayOfISOYear` → `lastDayOfISOWeekYear`
  - `setISOYear` → `setISOWeekYear`
  - `subISOYears` → `subISOWeekYears`

  i.e. "ISO year" renamed to "ISO week year", which is short for
  [ISO week-numbering year](https://en.wikipedia.org/wiki/ISO_week_date).
  It makes them consistent with locale-dependent week-numbering year helpers,
  e.g., `startOfWeekYear`.

- **BREAKING**: functions renamed:

  - `areRangesOverlapping` → `areIntervalsOverlapping`
  - `eachDay` → `eachDayOfInterval`
  - `getOverlappingDaysInRanges` → `getOverlappingDaysInIntervals`
  - `isWithinRange` → `isWithinInterval`

  This change was made to mirror the use of the word "interval" in standard ISO 8601:2004 terminology:

  ```
  2.1.3
  time interval
  part of the time axis limited by two instants
  ```

  Also these functions now accept an object with `start` and `end` properties
  instead of two arguments as an interval. All these functions
  throw `RangeError` if the start of the interval is after its end
  or if any date in the interval is `Invalid Date`.

  ```javascript
  // Before v2.0.0

  areRangesOverlapping(
    new Date(2014, 0, 10),
    new Date(2014, 0, 20),
    new Date(2014, 0, 17),
    new Date(2014, 0, 21)
  )

  eachDay(new Date(2014, 0, 10), new Date(2014, 0, 20))

  getOverlappingDaysInRanges(
    new Date(2014, 0, 10),
    new Date(2014, 0, 20),
    new Date(2014, 0, 17),
    new Date(2014, 0, 21)
  )

  isWithinRange(
    new Date(2014, 0, 3),
    new Date(2014, 0, 1),
    new Date(2014, 0, 7)
  )

  // v2.0.0 onward

  areIntervalsOverlapping(
    { start: new Date(2014, 0, 10), end: new Date(2014, 0, 20) },
    { start: new Date(2014, 0, 17), end: new Date(2014, 0, 21) }
  )

  eachDayOfInterval({
    start: new Date(2014, 0, 10),
    end: new Date(2014, 0, 20),
  })

  getOverlappingDaysInIntervals(
    { start: new Date(2014, 0, 10), end: new Date(2014, 0, 20) },
    { start: new Date(2014, 0, 17), end: new Date(2014, 0, 21) }
  )

  isWithinInterval(new Date(2014, 0, 3), {
    start: new Date(2014, 0, 1),
    end: new Date(2014, 0, 7),
  })
  ```

- **BREAKING**: functions renamed:

  - `distanceInWords` → `formatDistance`
  - `distanceInWordsStrict` → `formatDistanceStrict`
  - `distanceInWordsToNow` → `formatDistanceToNow`

  to make them consistent with `format` and `formatRelative`.

- **BREAKING**: The order of arguments of `distanceInWords` and `distanceInWordsStrict`
  is swapped to make them consistent with `differenceIn...` functions.

  ```javascript
  // Before v2.0.0

  distanceInWords(
    new Date(1986, 3, 4, 10, 32, 0),
    new Date(1986, 3, 4, 11, 32, 0),
    { addSuffix: true }
  ) //=> 'in about 1 hour'

  // v2.0.0 onward

  formatDistance(
    new Date(1986, 3, 4, 11, 32, 0),
    new Date(1986, 3, 4, 10, 32, 0),
    { addSuffix: true }
  ) //=> 'in about 1 hour'
  ```

- **BREAKING**: `partialMethod` option in `formatDistanceStrict` is renamed to `roundingMethod`.

  ```javascript
  // Before v2.0.0

  distanceInWordsStrict(
    new Date(1986, 3, 4, 10, 32, 0),
    new Date(1986, 3, 4, 10, 33, 1),
    { partialMethod: 'ceil' }
  ) //=> '2 minutes'

  // v2.0.0 onward

  formatDistanceStrict(
    new Date(1986, 3, 4, 10, 33, 1),
    new Date(1986, 3, 4, 10, 32, 0),
    { roundingMethod: 'ceil' }
  ) //=> '2 minutes'
  ```

- **BREAKING**: in `formatDistanceStrict`, if `roundingMethod` is not specified,
  it now defaults to `round` instead of `floor`.

- **BREAKING**: `unit` option in `formatDistanceStrict` now accepts one of the strings:
  'second', 'minute', 'hour', 'day', 'month' or 'year' instead of 's', 'm', 'h', 'd', 'M' or 'Y'

  ```javascript
  // Before v2.0.0

  distanceInWordsStrict(
    new Date(1986, 3, 4, 10, 32, 0),
    new Date(1986, 3, 4, 10, 33, 1),
    { unit: 'm' }
  )

  // v2.0.0 onward

  formatDistanceStrict(
    new Date(1986, 3, 4, 10, 33, 1),
    new Date(1986, 3, 4, 10, 32, 0),
    { unit: 'minute' }
  )
  ```

- **BREAKING**: `parse` that previously used to convert strings and
  numbers to dates now parses only strings in an arbitrary format
  specified as an argument. Use `toDate` to coerce numbers and `parseISO`
  to parse ISO 8601 strings.

  ```javascript
  // Before v2.0.0
  parse('2016-01-01')
  parse(1547005581366)
  parse(new Date()) // Clone the date

  // v2.0.0 onward
  parse('2016-01-01', 'yyyy-MM-dd', new Date())
  parseISO('2016-01-01')
  toDate(1547005581366)
  toDate(new Date()) // Clone the date
  ```

- **BREAKING**: `toDate` (previously `parse`) now doesn't accept string
  arguments but only numbers and dates. `toDate` called with an invalid
  argument will return `Invalid Date`.

- **BREAKING**: new locale format.
  See [docs/Locale](https://date-fns.org/docs/Locale).
  Locales renamed:

  - `en` → `en-US`
  - `zh_cn` → `zh-CN`
  - `zh_tw` → `zh-TW`

  ```javascript
  // Before v2.0.0
  import locale from 'date-fns/locale/zh_cn'

  // v2.0.0 onward
  import locale from 'date-fns/locale/zh-CN'
  ```

- **BREAKING**: now `closestTo` and `closestIndexTo` don't throw an exception
  when the second argument is not an array, and return Invalid Date instead.

- **BREAKING**: now `isValid` doesn't throw an exception
  if the first argument is not an instance of Date.
  Instead, argument is converted beforehand using `toDate`.

  Examples:

  | `isValid` argument        | Before v2.0.0 | v2.0.0 onward |
  | ------------------------- | ------------- | ------------- |
  | `new Date()`              | `true`        | `true`        |
  | `new Date('2016-01-01')`  | `true`        | `true`        |
  | `new Date('')`            | `false`       | `false`       |
  | `new Date(1488370835081)` | `true`        | `true`        |
  | `new Date(NaN)`           | `false`       | `false`       |
  | `'2016-01-01'`            | `TypeError`   | `false`       |
  | `''`                      | `TypeError`   | `false`       |
  | `1488370835081`           | `TypeError`   | `true`        |
  | `NaN`                     | `TypeError`   | `false`       |

  We introduce this change to make _date-fns_ consistent with ECMAScript behavior
  that try to coerce arguments to the expected type
  (which is also the case with other _date-fns_ functions).

- **BREAKING**: functions now throw `RangeError` if optional values passed to `options`
  are not `undefined` or have expected values.
  This change is introduced for consistency with ECMAScript standard library which does the same.

- **BREAKING**: `format`, `formatDistance` (previously `distanceInWords`) and
  `formatDistanceStrict` (previously `distanceInWordsStrict`) now throw
  `RangeError` if one of the passed arguments is invalid. It reflects behavior of
  `toISOString` and Intl API. See [[ref]]([ref]).

- **BREAKING**: all functions now implicitly convert arguments by following rules:

  |           | date         | number | string      | boolean |
  | --------- | ------------ | ------ | ----------- | ------- |
  | 0         | new Date(0)  | 0      | '0'         | false   |
  | '0'       | Invalid Date | 0      | '0'         | false   |
  | 1         | new Date(1)  | 1      | '1'         | true    |
  | '1'       | Invalid Date | 1      | '1'         | true    |
  | true      | Invalid Date | NaN    | 'true'      | true    |
  | false     | Invalid Date | NaN    | 'false'     | false   |
  | null      | Invalid Date | NaN    | 'null'      | false   |
  | undefined | Invalid Date | NaN    | 'undefined' | false   |
  | NaN       | Invalid Date | NaN    | 'NaN'       | false   |

  Notes:

  - as before, arguments expected to be `Date` are converted to `Date` using _date-fns'_ `toDate` function;
  - arguments expected to be numbers are converted to integer numbers using our custom `toInteger` implementation
    (see [[ref]]([ref]));
  - arguments expected to be strings are converted to strings using JavaScript's `String` function;
  - arguments expected to be booleans are converted to boolean using JavaScript's `Boolean` function.

  `null` and `undefined` passed to optional arguments (i.e. properties of `options` argument)
  are ignored as if no argument was passed.

  If any resulting argument is invalid (i.e. `NaN` for numbers and `Invalid Date` for dates),
  an invalid value will be returned:

  - `false` for functions that return booleans (expect `isValid`);
  - `Invalid Date` for functions that return dates;
  - and `NaN` for functions that return numbers.

  See tests and PRs [[ref]]([ref]) and
  [[ref]]([ref]) for exact behavior.

- **BREAKING**: all functions now check if the passed number of arguments is less
  than the number of required arguments and will throw `TypeError` exception if so.

- **BREAKING**: all functions that accept numbers as arguments, now coerce
  values using `Number()` and also round off decimals. Positive decimals are
  rounded using `Math.floor`, decimals less than zero are rounded using
  `Math.ceil`.

- **BREAKING**: The Bower & UMD/CDN package versions are no longer supported.

- **BREAKING**: `null` now is not a valid date. `isValid(null)` returns `false`;
  `toDate(null)` returns an invalid date. Since `toDate` is used internally
  by all the functions, operations over `null` will also return an invalid date.
  [See [ref]]([ref]) for the reasoning.

- `toDate` (previously `parse`) and `isValid` functions now accept `any` type
  as the first argument.

- [Exclude `docs.json` from the npm package]([ref]). Kudos to a contributor.

### Added

- FP functions like those in [lodash](https://github.com/lodash/lodash/wiki/FP-Guide),
  that support [currying](https://en.wikipedia.org/wiki/Currying), and, as a consequence,
  functional-style [function composing](https://medium.com/making-internets/why-using-chain-is-a-mistake-9bc1f80d51ba).

  Functions with options (`format`, `parse`, etc.) have two FP counterparts:
  one that has the options object as its first argument and one that hasn't.
  The name of the former has `WithOptions` added to the end of its name.

  In FP functions, the order of arguments is reversed.

  See [FP Guide](https://date-fns.org/docs/FP-Guide) for more information.

  ```javascript
  import addYears from 'date-fns/fp/addYears'
  import formatWithOptions from 'date-fns/fp/formatWithOptions'
  import eo from 'date-fns/locale/eo'

  // If FP function has not received enough arguments, it returns another function
  const addFiveYears = addYears(5)

  // Several arguments can be curried at once
  const dateToString = formatWithOptions({ locale: eo }, 'd MMMM yyyy')

  const dates = [
    new Date(2017, 0 /* Jan */, 1),
    new Date(2017, 1 /* Feb */, 11),
    new Date(2017, 6 /* Jul */, 2),
  ]

  const formattedDates = dates.map((date) => dateToString(addFiveYears(date)))
  //=> ['1 januaro 2022', '11 februaro 2022', '2 julio 2022']
  ```

- Added support for [ECMAScript Modules](http://www.ecma-international.org/ecma-262/6.0/#sec-modules).

  It allows usage with bundlers that support tree-shaking,
  like [rollup.js](http://rollupjs.org) and [webpack](https://webpack.js.org):

  ```javascript
  // Without tree-shaking:
  import format from 'date-fns/format'
  import parse from 'date-fns/parse'

  // With tree-shaking:
  import { format, parse } from 'date-fns'
  ```

  Also, ESM functions provide default export, they can be used with TypeScript
  to import functions in more idiomatic way:

  ```typescript
  // Before
  import * as format from 'date-fns/format'

  // Now
  import format from 'date-fns/format'
  ```

- `formatRelative` function. See [formatRelative](https://date-fns.org/docs/formatRelative)

- Flow typings for `index.js`, `fp/index.js`, `locale/index.js`, and their ESM equivalents.
  See PR [[ref]]([ref])

- New locale-dependent week-numbering year helpers:

  - `getWeek`

  - `getWeekYear`

  - `setWeek`

  - `setWeekYear`

  - `startOfWeekYear`

- Added `eachWeekOfInterval`, the weekly equivalent of `eachDayOfInterval`

- [Added `getUnixTime` function]([ref]). Kudos to a contributor.

- [New decade helpers]([ref]). Thanks to a contributor!

  - `getDecade`

  - `startOfDecade`

  - `endOfDecade`

  - `lastDayOfDecade`

- [New `roundToNearestMinutes` function]([ref]). Kudos to a contributor.

- Added new function `fromUnixTime`. Thansk to a contributor.

- New interval, month, and year helpers to fetch a list of all Saturdays and Sundays (weekends) for a given date interval. `eachWeekendOfInterval` is the handler function while the other two are wrapper functions. Kudos to a contributor!

  - `eachWeekendOfInterval`

  - `eachWeekendOfMonth`

  - `eachWeekendOfYear`

- Build-efficient `lightFormat` that only supports the popular subset of tokens. See [[ref]]([ref]).

- `parseISO` function that parses ISO 8601 strings. See [[ref]]([ref]).

- Add constants that can be imported directly from `date-fns` or the submodule `date-fns/constants`:

  - `maxTime`

  - `minTime`

- New locales:

  - [Norwegian Nynorsk locale (nn)]([ref])
    by a contributor.

  - [Ukrainian locale (ua)]([ref])
    by a contributor.

  - [Vietnamese locale (vi)]([ref])
    by a contributor.

  - [Persian locale (fa-IR)]([ref])
    by a contributor.

  - [Latvian locale (lv)]([ref])
    by a contributor.

  - [Bengali locale (bb)]([ref])
    by a contributor and a contributor.

  - [Hungarian (hu) and Lithuanian (lt) locales]([ref])
    by a contributor and [pardoeryanair](https://code.example.com/contributor).

  - [Canadian English locale (en-CA)]([ref])
    by a contributor.

  - [Great Britain English locale (en-GB)]([ref])
    by a contributor.

  - [Uighur locale (ug)]([ref])
    by a contributor.

- [Added new function `differenceInBusinessDays`]([ref])
  which calculates the difference in business days. Kudos to a contributor!

- [Added new function `addBusinessDays`]([ref]),
  similar to `addDays` but ignoring weekends. Thanks to a contributor!

## [1.30.1] - 2018-12-10

### Fixed

- [Fixed DST issue]([ref]). See [[ref]]([ref]) and [[ref]]([ref]) for more details. This fix was backported from v2.

- Fix a few bugs that appear in timezones with offsets that include seconds (e.g. GMT+00:57:44). See PR [[ref]]([ref]). This fix was backported from v2.

- [Fixed misspelled January in the Thai locale]([ref]). Thanks to a contributor!

### Added

- [Added Serbian locale]([ref]). Kudos to a contributor!

- [Added Belarusian locale]([ref]). Kudos to a contributor again!

### Changed

- [Improved ja translation of distanceInWords]([ref]). Thanks to a contributor!

## [1.30.0] - 2018-12-10

⚠️ The release got failed.

## [1.29.0] - 2017-10-11

### Fixed

- Fixed Italian translations for `formatDistance`. ([see the issue: [ref]]([ref]); [see the PR: [ref]]([ref]))
  Thanks to a contributor!

### Added

- [Hungarian locale (hu)]([ref])
  (thanks to László Horváth a contributor)

- [Slovenian locale (sl)]([ref])
  (thanks to Adam Stradovnik a contributor)

- Added `step` to `eachDay` function. Thanks to a contributor.
  See PR [[ref]]([ref]).

## [1.28.5] - 2017-05-19

### Fixed

- Fixed a.m./p.m. formatters in Chinese Simplified locale.
  Thanks to a contributor.
  See PR [[ref]]([ref])

## [1.28.4] - 2017-04-26

### Fixed

- Fixed accents on weekdays in the Italian locale.
  See PR [[ref]]([ref]).
  Thanks to a contributor

- Fixed typo in `ddd` format token in Spanish language locale.
  Kudos to a contributor.
  See PR [[ref]]([ref])

## [1.28.3] - 2017-04-14

### Fixed

- Fixed ordinal numbers for Danish language locale. Thanks to a contributor.
  See PR [[ref]]([ref])

## [1.28.2] - 2017-03-27

### Fixed

- Fixed `dd` and `ddd` formatters in Polish language locale. Kudos to a contributor.
  See PR: [[ref]]([ref])

## [1.28.1] - 2017-03-19

### Fixed

- Fixed DST border bug in `addMilliseconds`, `addSeconds`, `addMinutes`, `addHours`,
  `subMilliseconds`, `subSeconds`, `subMinutes` and `subHours`.
  See issue [[ref]]([ref])

- Minor fix for Indonesian locale. Thanks to a contributor.
  See PR: [[ref]]([ref])

## [1.28.0] - 2017-02-27

### Added

- [Romanian locale (ro)]([ref])
  (thanks to Sergiu Munteanu a contributor)

### Fixed

- All functions now convert all their arguments to the respective types.
  See PR: [[ref]]([ref])

- Fixes for ordinals (1er, 2, 3, …) in French locale.
  Thanks to a contributor.
  See PR: [[ref]]([ref])

## [1.27.2] - 2017-02-01

### Fixed

- Various fixes for Dutch locale. See PR: [[ref]]([ref]).
  Thanks to Ruben Stolk a contributor

## [1.27.1] - 2017-01-20

### Fixed

- Added generation of TypeScript locale sub-modules, allowing import of locales in TypeScript.

## [1.27.0] - 2017-01-19

### Added

- [Macedonian locale (mk)]([ref])
  (thanks to Petar Vlahu a contributor)

## [1.26.0] - 2017-01-15

### Added

- `getTime`

### Fixed

- Various fixes for Japanese locale. See PR: [395]([ref]).
  Thanks to Yamagishi Kazutoshi a contributor

## [1.25.0] - 2017-01-11

### Added

- [Bulgarian locale (bg)]([ref])
  (thanks to Nikolay Stoynov a contributor)

- [Czech locale (cs)]([ref])
  (thanks to David Rus a contributor)

## [1.24.0] - 2017-01-06

### Added

- [Modern Standard Arabic locale (ar)]([ref])
  (thanks to Abdallah Hassan a contributor)

## [1.23.0] - 2017-01-05

### Added

- Auto generate TypeScript and flow typings from documentation on release.
  Thanks to a contributor.
  See related PRs: [[ref]]([ref]),
  [[ref]]([ref])

- [Croatian locale (hr)]([ref])
  (thanks to Matija Marohnić a contributor)

- [Thai locale (th)]([ref])
  (thanks to Athiwat Hirunworawongkun a contributor)

- [Finnish locale (fi)]([ref])
  (thanks to Pyry-Samuli Lahti a contributor)

## [1.22.0] - 2016-12-28

### Added

- [Icelandic locale (is)]([ref])
  (thanks to Derek Blank a contributor)

## [1.21.1] - 2016-12-18

### Fixed

- Fixed `isBefore` and `isAfter` documentation mistakes.

## [1.21.0] - 2016-12-16

### Added

- [Filipino locale (fil)]([ref])
  (thanks to Ian De La Cruz a contributor)

- [Danish locale (da)]([ref])
  (kudos to Anders B. Hansen a contributor)

## [1.20.1] - 2016-12-14

### Fixed

- Fixed documentation for `getOverlappingDaysInRanges`.

## [1.20.0] - 2016-12-13

### Added

- `areRangesOverlapping` and `getOverlappingDaysInRanges`
  Thanks to Joanna T a contributor.
  See PR: [[ref]]([ref])

## [1.19.0] - 2016-12-13

### Added

- [Greek locale (el)]([ref])
  (kudos to Theodoros Orfanidis a contributor)

- [Slovak locale (sk)]([ref])
  (kudos to Marek Suscak a contributor)

- Added yarn support.
  Thanks to Uladzimir Havenchyk a contributor.
  See PR: [[ref]]([ref])

## [1.18.0] - 2016-12-12

### Added

- [Turkish locale (tr)]([ref])
  (kudos to Alpcan Aydın a contributor)

- [Korean locale (ko)]([ref])
  (thanks to Hong Chulju a contributor)

### Fixed

- `SS` and `SSS` formats in `format` are now correctly displayed with leading zeros.
  Thanks to Paul Dijou a contributor.
  See PR: [[ref]]([ref])

## [1.17.0] - 2016-12-10

### Added

- [Polish locale (pl)]([ref])
  (thanks to Mateusz Derks a contributor)

- [Portuguese locale (pt)]([ref])
  (thanks to Dário Freire a contributor)

- [Swedish locale (sv)]([ref])
  (thanks to Johannes Ulén a contributor)

- [French locale (fr)]([ref])
  (thanks to Jean Dupouy a contributor)

- Performance tests. See PR: [[ref]]([ref])

### Fixed

- Fixed TypeScript and flow typings for `isValid`.
  See PR: [[ref]]([ref])

- Fixed incorrect locale tests that could potentially lead to `format` bugs.
  Kudos to Mateusz Derks a contributor.
  See related PRs: [[ref]]([ref]),
  [[ref]]([ref])

- Minor language fixes in the documentation.
  Thanks to Vedad Šoše a contributor ([[ref]]([ref]))
  and Asia a contributor ([[ref]]([ref]))

### Changed

- `format` now returns `String('Invalid Date')` if the passed date is invalid.
  See PR: [[ref]]([ref])

- `distanceInWords`, `distanceInWordsToNow`, `distanceInWordsStrict` and `format` functions now
  check if the passed locale is valid, and fallback to English locale otherwise.
  See PR: [[ref]]([ref])

- _Internal_: use a loop instead of `Object.keys` in `buildFormattingTokensRegExp`
  to improve compatibility with older browsers.
  See PR: [[ref]]([ref])

## [1.16.0] - 2016-12-08

### Added

- [Italian locale (it)]([ref])
  (thanks to Alberto Restifo a contributor)

- For German `buildDistanceInWordsLocale`, add nominative case translations (for distances without a suffix).
  Kudos to Asia a contributor.
  See related PR: [[ref]]([ref])

## [1.15.1] - 2016-12-07

### Fixed

- Fixed TypeScript imports from individual modules.
  Thanks to a contributor.
  See related PR: [[ref]]([ref])

## [1.15.0] - 2016-12-07

### Added

- [Indonesian locale (id)]([ref])
  (thanks to Rahmat Budiharso a contributor)

- [Catalan locale (ca)]([ref])
  (thanks to Guillermo Grau a contributor)

### Fixed

- Fixed some inaccuracies in Spanish locale.
  Kudos to a contributor.
  See related PR: [[ref]]([ref])

## [1.14.1] - 2016-12-06

### Fixed

- Fixed broken test for Norwegian Bokmål locale.

## [1.14.0] - 2016-12-06

### Added

- [Norwegian Bokmål locale (nb)]([ref])
  (thanks to Hans-Kristian Koren a contributor)

## [1.13.0] - 2016-12-06

### Added

- [Chinese Traditional locale (zh_tw)]([ref])
  (thanks to tonypai a contributor).

- [Dutch language locale (nl)]([ref])
  (kudos to Jorik Tangelder a contributor)

## [1.12.1] - 2016-12-05

### Fixed

- Added `distanceInWordsStrict` to the list of supported functions in I18n doc.

## [1.12.0] - 2016-12-05

### Added

- [Spanish language locale (es)]([ref])
  (thanks to Juan Angosto a contributor).

### Fixed

- Fixed flow typings for some of the functions.
  See PR: [[ref]]([ref])

## [1.11.2] - 2016-11-28

### Fixed

- Bug in `parse` when it sometimes parses ISO week-numbering dates incorrectly.
  See PR: [[ref]]([ref])

- Bug in some functions which caused them to handle dates earlier than 100 AD incorrectly.
  See PR: [[ref]]([ref])

## [1.11.1] - 2016-11-24

### Fixed

- Include TypeScript typings with npm package.

## [1.11.0] - 2016-11-23

### Added

- `distanceInWordsStrict`.
  Kudos to a contributor.
  See related PR: [[ref]]([ref])

- [TypeScript](https://www.typescriptlang.org/) typings for all functions.
  Kudos to a contributor.
  See related PR: [[ref]]([ref])

## [1.10.0] - 2016-11-01

### Added

- `parse` now can parse dates that are ISO 8601 centuries (e.g., `19` and `+0019`).

  ```javascript
  var result = parse('19')
  //=> Mon Jan 01 1900 00:00:00
  ```

- In `parse`, added ability to specify the number of additional digits
  for extended year or century format (possible values are 0, 1 or 2; default is 2).

  ```javascript
  parse('+002016-11-01')
  parse('+02016-11-01', { additionalDigits: 1 })
  parse('+2016-11-01', { additionalDigits: 0 })
  ```

## [1.9.0] - 2016-10-25

### Added

- Got index.js imports to work with SystemJS.

## [1.8.1] - 2016-10-24

### Fixed

- Added Japanese and German language locales to the list in I18n doc.

## [1.8.0] - 2016-10-23

### Added

- [Japanese language locale (ja)]([ref])
  (thanks to Thomas Eilmsteiner a contributor again!)

- `getISODay`

- `setISODay`

## [1.7.0] - 2016-10-20

### Added

- [German language locale (de)]([ref])
  (thanks to Thomas Eilmsteiner a contributor).

## [1.6.0] - 2016-10-16

### Added

- [Chinese Simplified locale (zh_cn)]([ref])
  (kudos to Changyu a contributor Geng).

## [1.5.2] - 2016-10-13

### Fixed

- Incorrectly generated docs for `format`.

- Fixed typo in I18n doc.

## [1.5.1] - 2016-10-12

### Fixed

- A change log entry for [1.5.0] is added.

## [1.5.0] - 2016-10-12

### Added

- [The initial I18n support](https://date-fns.org/docs/I18n)

## [1.4.0] - 2016-10-09

### Added

- Basic [SystemJS](https://github.com/systemjs/systemjs) support.

### Fixed

- Fixed incorrect behaviour of `YYYY` and `YY` for years prior to 1000:
  now `format(new Date('0001-01-01'), 'YYYY-MM-DD')` returns `0001-01-01`
  instead of `1-01-01`.

## [1.3.0] - 2016-05-26

### Added

- `closestIndexTo`

## [1.2.0] - 2016-05-23

### Added

- Added an ability to pass negative numbers to `setDay`.

## [1.1.1] - 2016-05-19

### Fixed

- Fixed [Flow](http://flowtype.org/) declarations for some of the functions.

## [1.1.0] - 2016-05-19

### Added

- [Flow](http://flowtype.org/) declarations for each function
  in [the ".js.flow" style](http://flowtype.org/docs/declarations.html#declaration-files).
  Kudos to a contributor. See related PRs:

  - [[ref]]([ref])

  - [[ref]]([ref])

## [1.0.0] - 2016-05-18

### Fixed

- `format` now returns the correct result for key `E`.

- Prevent `startOf...`, `endOf...` and `lastDayOf...` functions
  to return dates with an incorrect time when the date is modifying
  into another time zone.

- `parse` now parses years from 1 AD to 99 AD correctly.

- Fix a bug in `getISOWeek` appearing because of a changing time zone
  (e.g., when the given date is in DST and the start of the ISO year is not).

### Changed

- **BREAKING**: all functions are moved to the root of the library, so they
  are now accessible with `require('date-fns/name_of_function')` or
  `import nameOfFunction from 'date-fns/name_of_function'`.

  ```javascript
  // Before v1.0.0
  var addMonths = require('date-fns/src/add_months')

  // v1.0.0 onward
  var addMonths = require('date-fns/add_months')
  ```

- **BREAKING**: functions that had the last optional argument `weekStartsAt`
  (i.e. `endOfWeek`, `isSameWeek`, `lastDayOfWeek`, `setDay`, `startOfWeek`)
  now instead receive the object `options` with the property `options.weekStartsOn`
  as the last argument.

  ```javascript
  // Before v1.0.0
  var result = endOfWeek(new Date(2014, 8, 2), 1)

  // v1.0.0 onward
  var result = endOfWeek(new Date(2014, 8, 2), { weekStartsOn: 1 })
  ```

- **BREAKING**: remove the function `getTimeSinceMidnight` that was used inside
  the other functions.

- **BREAKING**: `differenceInDays` now returns the number of full days instead
  of calendar days.

- **BREAKING**: `eachDay` and `isWithinRange` now throw an exception
  when the given range boundaries are invalid.

- Faster `isLeapYear`.

- _Internal_: make the documentation more verbose.

- _Internal_: convert the tests from Chai to power-assert allowing them
  to run against IE8.

### Added

- `addISOYears`

- `closestTo`

- `differenceInCalendarDays`

- `differenceInCalendarISOWeeks`

- `differenceInCalendarISOYears`

- `differenceInCalendarMonths`

- `differenceInCalendarQuarters`

- `differenceInCalendarWeeks`

- `differenceInCalendarYears`

- `differenceInHours`

- `differenceInISOYears`

- `differenceInMilliseconds`

- `differenceInMinutes`

- `differenceInMonths`

- `differenceInQuarters`

- `differenceInSeconds`

- `differenceInWeeks`

- `differenceInYears`

- `distanceInWords`

- `distanceInWordsToNow`

- `endOfISOWeek`

- `endOfISOYear`

- `endOfToday`

- `endOfTomorrow`

- `endOfYesterday`

- `getDaysInYear`

- `isDate`

- `isFriday`

- `isMonday`

- `isSameISOWeek`

- `isSameISOYear`

- `isSaturday`

- `isSunday`

- `isThisHour`

- `isThisISOWeek`

- `isThisISOYear`

- `isThisMinute`

- `isThisMonth`

- `isThisQuarter`

- `isThisSecond`

- `isThisWeek`

- `isThisYear`

- `isThursday`

- `isTomorrow`

- `isTuesday`

- `isValid`

- `isWednesday`

- `isYesterday`

- `lastDayOfISOWeek`

- `lastDayOfISOYear`

- `startOfISOWeek`

- `startOfToday`

- `startOfTomorrow`

- `startOfYesterday`

- `subISOYears`

- Add `Qo`, `W`, `Wo`, `WW`, `GG`, `GGGG`, `Z`, `ZZ`, `X`, `x` keys to `format`.

## [0.17.0] - 2015-09-29

### Fixed

- Fixed a lot of bugs appearing when date is modifying into other time zone
  (e.g., when adding months and original date is in DST but new date is not).

- Prevent instances of Date to lose milliseconds value when passed to.
  `parse` in IE10.

### Changed

- `setISOWeek` now keeps time from original date.

- _Internal_: reuse `getDaysInMonth` inside of `addMonths`.

### Added

- `differenceInDays`

- `getTimeSinceMidnight`

- `format` now has new format key `aa`, which returns `a.m.`/`p.m.`
  as opposed to `a` that returns `am`/`pm`.

- Complete UMD package (for Bower and CDN).

## [0.16.0] - 2015-09-01

### Changed

- Use `parse` to clean date arguments in all functions.

- `parse` now fallbacks to `new Date` when the argument
  is not an ISO formatted date.

- _Internal_: reuse `getDaysInMonth` inside of `setMonth`.

### Added

- `addQuarters`

- `addWeeks`

- `endOfQuarter`

- `getDate`

- `getDay`

- `getDaysInMonth`

- `getHours`

- `getISOWeeksInYear`

- `getMilliseconds`

- `getMinutes`

- `getMonth`

- `getSeconds`

- `getYear`

- `isLeapYear`

- `isSameHour`

- `isSameMinute`

- `isSameQuarter`

- `isSameSecond`

- `lastDayOfQuarter`

- `lastDayOfWeek`

- `max`

- `min`

- `setDate`

- `setDay`

- `setHours`

- `setMilliseconds`

- `setMinutes`

- `setSeconds`

- `startOfQuarter`

- `subQuarters`

- `subWeeks`

## [0.15.0] - 2015-08-26

### Changed

- `format` now returns `a.m.`/`p.m.` instead of `am`/`pm`.

- `setMonth` now sets last day of month if original date was last day
  of longer month.

- _Internal_: Fix code style according to ESLint.

- _Internal_: Make tests run through all time zones.

### Added

- `getQuarter`

- `setQuarter`

- `getDayOfYear`

- `setDayOfYear`

- `isPast`

- `addSeconds`

- `subSeconds`

- `startOfSecond`

- `endOfSecond`

- `startOfMinute`

- `endOfMinute`

- `addMilliseconds`

- `subMilliseconds`

- `endOfYear`

- `addYears`

- `subYears`

- `lastDayOfYear`

- `lastDayOfMonth`

## [0.14.11] - 2015-08-21

### Fixed

- `format` now uses `parse` to avoid time zone bugs.

### Changed

- `setIsoWeek` now sets time to the start of the day.

## [0.14.10] - 2015-07-29

### Fixed

- `format` now behaves correctly with 12:00 am.

- `format` now behaves correctly with ordinal numbers.

### Added

- `compareAsc`

- `compareDesc`

- `addHours`

- `subHours`

- `isSameDay`

- `parse`

- `getISOYear`

- `setISOYear`

- `startOfISOYear`

- `getISOWeek`

- `setISOWeek`

## [0.14.9] - 2015-01-14

### Fixed

- `addMonths` now correctly behaves with February
  (see [[ref]]([ref])).

## [0.14.8] - 2014-12-25

### Fixed

- `format` function now behaves correctly with `pm`/`am`.

## [0.14.6] - 2014-12-04

### Fixed

- Fix broken Bower support.

## [0.14.0] - 2014-11-05

### Added

- Bower package.

## [0.13.0] - 2014-10-22

### Added

- `addMinutes`

- `subMinutes`

- `isEqual`

- `isBefore`

- `isAfter`

## [0.12.1] - 2014-10-19

### Fixed

- Incorrect rounding in `DDD` formatter.

## [0.12.0] - 2014-10-15

### Added

- `isSameYear`

## [0.11.0] - 2014-10-15

### Added

- `isWithinRange`

## [0.10.0] - 2014-10-13

### Added

- `format`

- `startOfYear`

## [0.9.0] - 2014-10-10

### Changed

- _Internal_: simplify `isWeekend`

### Added

- `isFuture`

## [0.8.0] - 2014-10-09

### Changed

- _Internal_: reuse `addDays` inside of `subDays`.

### Added

- `addMonths`

- `subMonths`

- `setMonth`

- `setYear`

## [0.7.0] - 2014-10-08

### Added

- `isSameWeek`

## [0.6.0] - 2014-10-07

### Fixed

- Inconsistent behavior of `endOfMonth`.

### Added

- `isFirstDayOfMonth`

- `isLastDayOfMonth`

- `isSameMonth`

## [0.5.0] - 2014-10-07

### Added

- `addDays`

- `subDays`

## [0.4.0] - 2014-10-07

### Added

- `startOfWeek`

- `endOfWeek`

- `eachDay`

## [0.3.0] - 2014-10-06

### Changed

- `startOfDay` now sets milliseconds as well.

### Added

- `endOfDay`

- `startOfMonth`

- `endOfMonth`

## [0.2.0] - 2014-10-06

### Added

- `isToday`

- `isWeekend`

## 0.1.0 - 2014-10-06

### Added

- `startOfDay`

[unreleased]: [ref]
[2.16.1]: [ref]
[2.16.0]: [ref]
[2.15.0]: [ref]
[2.14.0]: [ref]
[2.13.0]: [ref]
[2.12.0]: [ref]
[2.11.1]: [ref]
[2.11.0]: [ref]
[2.10.0]: [ref]
[2.9.0]: [ref]
[2.8.1]: [ref]
[2.8.0]: [ref]
[2.7.0]: [ref]
[2.6.0]: [ref]
[2.5.1]: [ref]
[2.5.0]: [ref]
[2.4.1]: [ref]
[2.4.0]: [ref]
[2.3.0]: [ref]
[2.2.1]: [ref]
[2.1.0]: [ref]
[2.0.1]: [ref]
[2.0.0]: [ref]
[1.28.5]: [ref]
[1.28.4]: [ref]
[1.28.3]: [ref]
[1.28.2]: [ref]
[1.28.1]: [ref]
[1.28.0]: [ref]
[1.27.2]: [ref]
[1.27.1]: [ref]
[1.27.0]: [ref]
[1.26.0]: [ref]
[1.25.0]: [ref]
[1.24.0]: [ref]
[1.23.0]: [ref]
[1.22.0]: [ref]
[1.21.1]: [ref]
[1.21.0]: [ref]
[1.20.1]: [ref]
[1.20.0]: [ref]
[1.19.0]: [ref]
[1.18.0]: [ref]
[1.17.0]: [ref]
[1.16.0]: [ref]
[1.15.1]: [ref]
[1.15.0]: [ref]
[1.14.1]: [ref]
[1.14.0]: [ref]
[1.13.0]: [ref]
[1.12.1]: [ref]
[1.12.0]: [ref]
[1.11.2]: [ref]
[1.11.1]: [ref]
[1.11.0]: [ref]
[1.10.0]: [ref]
[1.9.0]: [ref]
[1.8.1]: [ref]
[1.8.0]: [ref]
[1.7.0]: [ref]
[1.6.0]: [ref]
[1.5.2]: [ref]
[1.5.1]: [ref]
[1.5.0]: [ref]
[1.4.0]: [ref]
[1.3.0]: [ref]
[1.2.0]: [ref]
[1.1.1]: [ref]
[1.1.0]: [ref]
[1.0.0]: [ref]
[0.17.0]: [ref]
[0.16.0]: [ref]
[0.15.0]: [ref]
[0.14.11]: [ref]
[0.14.10]: [ref]
[0.14.9]: [ref]
[0.14.8]: [ref]
[0.14.6]: [ref]
[0.14.0]: [ref]
[0.13.0]: [ref]
[0.12.1]: [ref]
[0.12.0]: [ref]
[0.11.0]: [ref]
[0.10.0]: [ref]
[0.9.0]: [ref]
[0.8.0]: [ref]
[0.7.0]: [ref]
[0.6.0]: [ref]
[0.5.0]: [ref]
[0.4.0]: [ref]
[0.3.0]: [ref]
[0.2.0]: [ref]
