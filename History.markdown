## 4.3.1 / 2022-10-26

### Bug Fixes

  * Respect user-defined name attribute in documents ([ref])
  * Revert &#34;Incrementally rebuild when a data file is changed&#34; ([ref])

### Documentation

  * Release post for v4.3.1 ([ref])

## 4.3.0 / 2022-10-20

### Minor Enhancements

  * Add webrick as a dependency ([ref])
  * Regenerate supported mime types ([ref])
  * Update include tag to be more permissive ([ref])
  * Optimize `Jekyll::Utils.parse_date` ([ref])
  * Update rubocop from 1.12 to 1.18 and min ruby from 2.4 to 2.5 ([ref])
  * Always hide cache-dir contents from Git ([ref])
  * Remove the warning about auto-regeneration on Windows ([ref])
  * Propagate _data folder from theme ([ref])
  * Support both tzinfo v1 and v2 along with non-half hour offsets. ([ref])
  * Run vendor-mimes to update mime.types ([ref])
  * Expose collection static files via `site.static_files` ([ref])
  * Expose `basename` from `document.rb` as `name` to Liquid templates ([ref])
  * Allow Configurable Converters on CSV ([ref])
  * Introduce `theme` drop to expose theme-gem details ([ref])
  * Relax version constraint to allow Rouge 4.x ([ref])
  * Incrementally rebuild when a data file is changed ([ref])
  * Support jekyll-sass-converter 3.x ([ref])

### Bug Fixes

  * fix: pin rubocop to 1.12 due to error with ruby 2.4 ([ref])
  * Load Jekyll plugins from BUNDLE_GEMFILE location ([ref])
  * fix(security):  CVE-2021-28834 ([ref])
  * Inject livereload script using `location.protocol` instead of `http:` ([ref])
  * Respect collections_dir config within include tag ([ref])
  * Fix regression in Convertible module from v4.2.0  ([ref])
  * Revert [ref]: &#34;Don&#39;t reset site.url to localhost:4000 by default&#34; ([ref])
  * Improve readability of CI logs ([ref])
  * Fix deprecation message for missing doc method ([ref])
  * Fix response header for content served via `jekyll serve` ([ref])
  * Trigger livereload in sites without pages ([ref])
  * Only enable BOM encoding option on UTF encodings ([ref])
  * Ensure theme config is a `Jekyll::Configuration` object ([ref])
  * Remove misleading totals row from `--profile` table ([ref])
  * Unlock Psych dependency ([ref])
  * Fix false positive conflicts for static files in a collection ([ref])

### Development Fixes

  * style: enable new cops ([ref])
  * Allow dependabot to keep github actions up-to-date ([ref])
  * Update actions/cache requirement to v2.1.3 ([ref])
  * Pin rubocop version ([ref])
  * style: add rubocop 1.9 cops ([ref])
  * Cross Version Testing Locally and Faster CI ([ref])
  * Use official Ruby setup GH action ([ref])
  * Spell check action for markdown documentation ([ref])
  * Update expect to cover docs/_posts ([ref])
  * Bump check-spelling/check-spelling from 0.0.18 to 0.0.19 ([ref])
  * Enable Rubocop accessor grouping, fix existing offenses ([ref])
  * Tags:Highlight: Decomposed HTMLLegacy formatter ([ref])
  * Relax Rubocop Dependency ([ref])
  * Add a workflow to build gems consistently ([ref])
  * Fix random test failures in TestExcerpt #to_liquid ([ref])
  * Lock gem `psych` to `v3.x` ([ref])
  * Fix typo in Bug Report template ([ref])
  * Check symlink outside site_source without Pathutil ([ref])
  * Stop testing with Rubies older than 2.7 on non-Windows  ([ref])
  * Bump actions/checkout from 2 to 3 ([ref])
  * Remove git.io shortlinks from repo ([ref])
  * Bump rubocop to 1.32 ([ref])
  * Bump RuboCop to `1.36.x` ([ref])
  * Use check-spelling/check-spelling@v0.0.20 ([ref])
  * Disable pending cops when running rubocop ([ref])
  * Relax RDoc version dependency ([ref])

### Documentation

  * typo - do instead of don&#39;t ([ref])
  * Document support for TSV files consistently ([ref])
  * Add a disclaimer to tutorials involving Ruby code ([ref])
  * Improve documentation on developing generators ([ref])
  * Fixes typo in layouts_dir documentation ([ref])
  * Fix i.e. typos in collections.md ([ref])
  * Remove GitHub Pages content which is in GitHub docs ([ref])
  * Step By Step Instructions Review ([ref])
  * Fix typo in migrating from 3.0 to 4.0 page ([ref])
  * Fix for important missing step in macOS Installation Docs: Add the Homebrew gems directory to the PATH ([ref])
  * Use latest Jekyll-action configuration ([ref])
  * docs: troubleshoot macOS with ARM64 architecture ([ref])
  * docs: add overview of .jekyll-cache dir ([ref])
  * docs: clarify where .jekyll-metadata comes from ([ref])
  * Razorops CI/CD added ([ref])
  * Specify default port and host for serve commands in docs ([ref])
  * Update third-party.md ([ref])
  * Add documentation for Sass configuration options ([ref])
  * Add formcarry to forms section ([ref])
  * Add step to set SDKROOT ([ref])
  * Improve the &#34;Markdown Options&#34; Docs ([ref])
  * Add &#39;webrick&#39; warning note to &#34;Quickstart&#34; Docs ([ref])
  * Update windows.md ([ref])
  * IRC networks - Libera, Freenode ([ref])
  * Improve GitHub Flavored Markdown Docs ([ref])
  * Fixing URL in MacOS install for rbenv-doctor ([ref])
  * Fix adjective in `troubleshooting.md` document ([ref])
  * Goodbye Frank. We&#39;ll miss you. 💔 ([ref])
  * Update index.html: Grammar fix. ([ref])
  * Prefer Libera. Remove Freenode. ([ref])
  * Update feature_request.md ([ref])
  * Remove AWS Amplify from the showcase ([ref])
  * Move Frank to Emeritus Core Team Members ([ref])
  * Release post for v4.2.1 ([ref])
  * Update CircleCI example ([ref])
  * Fix typo ([ref])
  * Added docs for running locally ([ref])
  * Linting README.markdown ([ref])
  * Remove text on GITHUB_TOKEN which is now built-in ([ref])
  * Add Security Policy document ([ref])
  * Manage repository meta documents consistently ([ref])
  * docs: add Layer0 deployment guide ([ref])
  * docs: Update README generated by `jekyll new-theme` ([ref])
  * Update resources.md ([ref])
  * Rewrite documentation on installing plugins ([ref])
  * Improve maintainers guide on releasing a new version ([ref])
  * Fix link for &#34;CloudSh&#34; ([ref])
  * Recommend using `actions/cache` in GitHub Actions documentation ([ref])
  * Remove references to EOL hakiri.io service ([ref])
  * Release post for v4.2.2 ([ref])
  * Document releasing off `*-stable` branches ([ref])
  * Update document by fix yaml syntax error ([ref])
  * Enhance option&#39;s case for Jekyll configuration ([ref])
  * Fix typo in `_docs/deployment/manual.md` ([ref])
  * Add quiet/verbose options ([ref])
  * Update README.markdown re IRC Pointer ([ref])
  * Remove Aerobatic ([ref])
  * Add Jekyll 3.9.2 release post to &#39;master&#39; branch ([ref])
  * Simplify macOS installation docs ([ref])
  * Improve document about Github Actions section ([ref])
  * Update permalinks.md  ([ref])
  * Add clarity to docs on permalinks placeholders and built-ins ([ref])
  * Remove Ionic Framework site from showcase ([ref])
  * Windows: describe which option to choose ([ref])
  * Improve links (http -&gt; https) ([ref])
  * Update ruby version for macos guide ([ref])
  * Update posts.md ([ref])
  * Release post for v4.3.0 ([ref])

### Site Enhancements

  * Improvements to CSS ([ref])
  * Slightly update lang `sh` code-block styling ([ref])

## 4.2.2 / 2022-03-03

### Bug Fixes

  * Lock `http_parser.rb` gem to `v0.6.x` on JRuby.

### Development Fixes

  * Backport [ref] for v4.2.x: Add a workflow to build gems consistently ([ref])
  * Lock `rubocop-performance` to `v1.11.x`.

## 4.2.1 / 2021-09-27

### Bug Fixes

  * Backport [ref] for v4.2.x: Revert [ref]: "Don't reset site.url to localhost:4000 by default" ([ref])
  * Backport [ref] for v4.2.x: Respect collections_dir config within include tag ([ref])
  * Backport [ref] for v4.2.x: Fix regression in Convertible module from v4.2.0 ([ref])

## 4.2.0 / 2020-12-14

### Minor Enhancements

  * Warn on command-line with permalink conflict ([ref])
  * Suppress warning issued for redirect pages ([ref])
  * Enhance detection of conflicting destination URLs ([ref])
  * Add `:post_convert` hook to modify HTML content before layout ([ref])
  * Allow triggering `:post_convert` events atomically ([ref])
  * Debug reading Page and Layout objects ([ref])
  * Do not reset `site.url` to `http://localhost:4000` by default ([ref])
  * Add custom debug strings for Jekyll objects ([ref])
  * Debug reading data files in a site ([ref])

### Bug Fixes

  * Replace nested conditional with guard clauses ([ref])
  * Fix: security bump ([ref])
  * Fix path matching regex in post_url Liquid tag ([ref])
  * Enable `Performance/ChainArrayAllocation` cop ([ref])
  * Enable Lint/NoReturnInBeginEndBlocks Cop ([ref])
  * Generate items from `site.include` list only once ([ref])
  * Explicitly return nil after site process phase ([ref])

### Optimization Fixes

  * Implement custom delegators for drop methods ([ref])
  * Handle `nil` argument to `Jekyll.sanitized_path` ([ref])
  * Cache `Jekyll.sanitized_path` ([ref])
  * Memoize array of drop getter method names ([ref])
  * Reduce string allocations from the `link` tag ([ref])
  * Optimize parsing of parameters in `include` tag ([ref])
  * Stash documents `write?` attribute in a variable ([ref])
  * Reduce string allocations from generating doc URLs ([ref])
  * Check if site is in incremental mode optimally ([ref])
  * Utilize flexibility of `Site#in_dest_dir` ([ref])
  * Reduce allocations from rendering item as liquid ([ref])
  * Compute relative_path of pages using PathManager ([ref])
  * Reduce allocation from `normalize_whitespace` filter ([ref])
  * Use `Regexp#match?` when `MatchData` is not required ([ref])
  * Check default front matter scope against symbols ([ref])
  * Stash frequently used `Drop` setter keys for reuse ([ref])
  * Memoize defaults computed for Convertibles ([ref])
  * Reduce array allocations from merging categories ([ref])
  * Memoize destination of pages, documents and staticfiles ([ref])
  * Reduce allocations from computing item property ([ref])
  * Optimize `Page#dir` with a private method ([ref])
  * Stash attribute hash for Liquid computed for pages ([ref])

### Development Fixes

  * Update cucumber gem to version 4.1 ([ref])
  * Move permalink styles data to constant ([ref])
  * Update rubocop gem to 0.87.1 ([ref])
  * Update RuboCop to-do file ([ref])
  * Fix `rake console` generating LoadError ([ref])
  * Configure Performance cops ([ref])
  * Update rubocop gem to 0.90.0 ([ref])
  * Refactor `Jekyll::Utils::Platforms` ([ref])
  * Bump RuboCop to v0.91.x ([ref])
  * Add workflow to build and profile third-party repo ([ref])
  * Bump RuboCop to v0.92.x
  * Update cucumber gem version to 5.1.2 ([ref])
  * Fix test suite compatibility with JRuby ([ref])
  * chore(deps): bump Rubocop to 0.93.0 ([ref])
  * Use Ruby 2.7.1 in GitHub Actions ([ref])
  * Test that Liquid expressions are not deeply evaled ([ref])
  * Test rendering arbitrary Liquid variables by default ([ref])
  * Migrate TravisCI jobs to GitHub Actions ([ref])

### Documentation

  * Update pointer to special permalink variables for collections ([ref])
  * Fix special treatment for &#39;page 1&#39; in docs of pagination ([ref])
  * Add Formcake to forms section ([ref])
  * Add a note on the rendering process in the docs ([ref])
  * Add refactoring type to PULL_REQUEST_TEMPLATE ([ref])
  * Update resources.md ([ref])
  * Extra apostrophes in an URL ([ref])
  * Clarify target of subordinate clause ([ref])
  * Cherry-pick commits from conflicting branch `docs-40`
  * Update documentation on third party site ([ref])
  * Update default.md with info requested in [ref] ([ref])
  * Clarify description of `safe` option ([ref])
  * Simplifying the Git post-receive hook-example ([ref])
  * Add missing doc for build and serve commands ([ref])
  * Docs Review: Getting Started ([ref])
  * Add note about rebooting system after installation ([ref])
  * Use data file to render table at `/docs/configuration/options/#global-configuration` ([ref])
  * Use data file(s) to render table(s) at `/docs/configuration/options/` ([ref])
  * Improve maintainability of config option data ([ref])
  * Remove CircleCI v1 docs ([ref])
  * Remove `NOKOGIRI_USE_SYSTEM_LIBRARIES` from Travis CI docs ([ref])
  * Add links to all Jekyll themes on GitHub tagged with #jekyll-theme ([ref])
  * Document initializing project Gemfile from scratch ([ref])
  * Document installation of additional dependencies for installing Jekyll on Fedora ([ref])
  * Improve documentation on Hooks in Jekyll ([ref])
  * Build docs site with GitHub Actions ([ref])
  * Add link to Assets page from `_sass` section in `_docs/structure.md` ([ref])

### Site Enhancements

  * Fix rendering of *showcase* images ([ref])

## 4.1.1 / 2020-06-24

### Bug Fixes

  * Disable page excerpts by default ([ref])
  * Revert introduction of PageDrop ([ref])
  * Don&#39;t generate excerpts for non-html pages ([ref])
  * Make page excerpts consistent with doc excerpts ([ref])

### Documentation

  * Replace deprecated &#39;show&#39; command with &#39;info&#39; ([ref])
  * Change name to ▲Vercel ([ref])
  * Add language and examples to describe how to use the configuration op… ([ref])
  * Fix missing yaml front matter colon and adjust/add clarifying language. ([ref])
  * correct typo ([ref])
  * Allow hyperlinks to specific filter documentation ([ref])
  * Update link to Netlify step-by-step guide ([ref])
  * Fix grammar in documentation section ([ref])

### Site Enhancements

  * Including correct Sketch website ([ref])
  * Release post for v4.1.1 ([ref])

### Development Fixes

  * Bump RuboCop to v0.85.x ([ref])
  * Expect drive letter only on vanilla windows ([ref])

## 4.1.0 / 2020-05-27

### Bug Fixes

  * Memoize `absolute_url` and `relative_url` filters ([ref])
  * Fix documentation comment for `Jekyll::Converters::Identity` ([ref])
  * Optimize `Jekyll::Filters#item_property` ([ref])
  * Allow multiple binary operators in `where_exp` filter ([ref])
  * Fix documents custom-ordering logic ([ref])
  * Use `layout.path` when rendering the Liquid layout ([ref])
  * Reduce array allocations from `StaticFile#path` ([ref])
  * Simplify `Jekyll::Renderer#validate_layout` ([ref])
  * Add static file's basename to its `url_placeholder` ([ref])
  * Clear cached Liquid template scope before render ([ref])
  * Cache `URLFilter` results of string inputs per site ([ref])
  * Use `platforms` instead of `install_if` in Gemfile ([ref])
  * Config include trailing slash ([ref])
  * Improve path normalization in liquid_renderer ([ref])
  * Switch slugify regex to support more Unicode character groups ([ref])
  * Check if entry is a directory once per enumerator ([ref])
  * Filter out exclusively excluded entries sooner ([ref])
  * Return `relative_url` if site.url is an empty string ([ref])
  * Configure kramdown toc_levels as array by default ([ref])
  * Reduce `Pathname` objects from front matter defaults ([ref])
  * Simplify `Jekyll::Hooks.trigger` logic ([ref])
  * Quicker categories for documents without superdirs ([ref])
  * Reduce `Jekyll::Renderer` instances during a build ([ref])
  * Escape regex characters in paths to match ([ref])
  * Provide invokables for common drop query keys ([ref])
  * Optimize path sanitization of default front matter ([ref])
  * Initialize static files' data hash only if needed ([ref])
  * Initialize include-files as Jekyll objects ([ref])

### Minor Enhancements

  * serve: add support for ECC certificates ([ref])
  * Update `item_property` to recognize integers ([ref])
  * Include `_config.yml` in a new theme's gemspec ([ref])
  * Add an option to easily disable disk-cache ([ref])
  * Optimize markdown parsing with Kramdown by reusing the options and parser objects ([ref])
  * Add `PageDrop` to provide Liquid templates with data ([ref])
  * Optimize `Kramdown::JekyllDocument#to_html` calls ([ref])
  * Configure default language for syntax-highlighting ([ref])
  * Remove dev dependencies from new theme-gem gemspec ([ref])
  * Allow disabling import of theme configuration ([ref])
  * Allow excerpts to be generated for `Page` objects ([ref])
  * Profile various stages of a site's build process ([ref])
  * Add find filters to optimize where-first chains ([ref])
  * Make `number_of_words` filter respect CJK characters ([ref])
  * Allow extensionless document in a strict site ([ref])
  * Add `:slugified_categories` URL placeholder ([ref])

### Documentation

  * Add dropped 'title: Staff' to the code ([ref])
  * Clarify docs for static files in collection ([ref])
  * Rephrase the CircleCI v2 section ([ref])
  * Update old GitHub wiki URL with new one ([ref])
  * Update JekyllConf page with 2019 talks ([ref])
  * link for memberships ([ref])
  * Doc: minor fix, should be greater or equal to min version ([ref])
  * Update third-party.md - Fix broken link ([ref])
  * clarify _config.yml/collections type ([ref])
  * Replace backticks with HTML tags in data file ([ref])
  * add new theme source ([ref])
  * fixed grammatical error (it&#39;s --&gt; its) ([ref])
  * Docs: Clarify organizing pages into subfolders ([ref])
  * Disambiguate the placeholder of permalink ([ref])
  * docs: add short serve command for livereload ([ref])
  * docs: add options for watch and force polling ([ref])
  * add install instructions for ArchLinux and openSUSE ([ref])
  * Improve index page of Jekyll documentation  ([ref])
  * Include path in `jekyll new` commands (Usage docs) ([ref])
  * Change `affect` to `effect` in the collections docs ([ref])
  * Changed deprecated command in themes documentation ([ref])
  * Adds some documentation for the `:clean`, `:on_obsolete` hook ([ref])
  * docs: fix broken link ([ref])
  * Corrected typo ([ref])
  * docs: remove watch option in config ([ref])
  * Correct a sentence in the documentation ([ref])
  * Fix YAML representation of `group_by` result ([ref])
  * Move `--baseurl` to build command options ([ref])
  * Correct documentation of filters ([ref])
  * Document sorting two documents by their `date` ([ref])
  * Fix English grammar error ([ref])
  * Update 03-front-matter.md ([ref])
  * Add Kentico Kontent CMS integration to resources ([ref])
  * Update 07-assets.md ([ref])
  * Fix file references in Step by Step Tutorial's Assets step ([ref])
  * docs: improve highlighting of code blocks ([ref])
  * remove leading slash from Sass file location ([ref])
  * [Docs] Fix asset link ref in step-by-step tutorial ([ref])
  * Corrected command to modify PATH ([ref])
  * Corrected command to modify PATH ([ref])
  * Docs: Render full contents of just the latest post ([ref])
  * docs: improvements for note boxes ([ref])
  * Non-deprecated `vendor/bundle` path configuration ([ref])
  * Update 09-collections.md ([ref])
  * Remove extra paragraph tags ([ref])
  * Add default front matter for tutorials collection ([ref])
  * Create CSV to table tutorial ([ref])
  * Add version badge for Custom Sorting of Documents ([ref])
  * Docs: Fix grammar in `_docs/front-matter.md` ([ref])
  * Update variables.md ([ref])
  * Add help about Gentoo/Linux ([ref])
  * Update documentation on third party site ([ref])
  * Added Clear Linux ([ref])
  * Added note about OS specific installation instructions. ([ref])
  * Fix broken URL in the Resources Page on the Documentation Site ([ref])
  * Docs: Deploy Jekyll site with GitHub Actions ([ref])
  * Clarify `bundle config` in Bundler tutorial ([ref])
  * docs: update your-first-plugin.md ([ref])
  * Fix typo in documentation on GitHub Actions ([ref])
  * Ease discovery of CLI commands (in their entirety) ([ref])
  * Remove `sudo` from Travis CI tutorial ([ref])
  * Add GitLab Pages to 3rd party list ([ref])
  * docs: add 21yunbox for deployment ([ref])
  * Improve documentation on tags and categories ([ref])

### Development Fixes

  * Ci/GitHub actions ([ref])
  * Rubocop version upgrade ([ref])
  * Split action steps to avoid using `&&` on Windows ([ref])
  * Upgrade rake to use version 13 ([ref])
  * Update dependency constraint to allow RuboCop v0.76 ([ref])
  * Use bash executable consistently ([ref])
  * Test with JRuby 9.2.9.0 ([ref])
  * Bump RuboCop to v0.79.x ([ref])
  * Remove post-install message from gemspec ([ref])
  * Attain Ruby 3.0 compatibility ([ref])
  * Test `where` filter handling numeric property values ([ref])
  * chore(deps): rubocop 0.80.0 ([ref])
  * Update unit tests for Kramdown-based converter ([ref])
  * Add Visual Studio Code Development Container ([ref])
  * chore: simplify require for `Jekyll::VERSION` ([ref])
  * Remove version-constraint relaxation for i18n gem ([ref])
  * Mirror `spec.homepage` as `metadata["homepage_uri"]` ([ref])
  * Bump Ruby versions on Travis builds ([ref])
  * chore(ci): cache dependencies ([ref])

### Site Enhancements

  * Optimize rendering of the documentation site ([ref])
  * Utilize `relative_url` filter in documentation site ([ref])
  * Render tutorial metadata in documentation site ([ref])
  * Improve syntax-highlighting in documentation site ([ref])
  * Site: Filter through just the *docs* collection ([ref])

## 4.0.1 / 2020-05-08

### Bug Fixes

  * Prevent console warning with Ruby 2.7 ([ref])
  * Clear cached Liquid template scope before render ([ref])
  * Add static file's basename to its url_placeholder ([ref])
  * Update item_property to recognize integers ([ref])

### Development Fixes

  * Fix Kramdown converter based tests for v4.0.x ([ref])

## 3.9.2 / 2022-03-27

### Bug Fixes

  * Lock `http_parser.rb` gem to `v0.6.x` on JRuby ([ref])
  * Backport [ref] for v3.9.x: Respect collections_dir config within include tag ([ref])
  * Backport [ref] for v3.9.x: Fix response header for content served via `jekyll serve` ([ref])

### Development Fixes

  * Update and fix CI for `3.9-stable` on Ruby 3.x ([ref])
  * Fix CI for commits to `3.9-stable` branch ([ref])

## 3.9.1 / 2021-04-08

### Bug Fixes

  * Backport [ref] for v3.9.x: Update include tag to be more permissive ([ref])

## 3.9.0 / 2020-08-05

### Minor Enhancements

  * Allow use of kramdown v2 ([ref])
  * Add default language for kramdown syntax highlighting ([ref])

## 3.8.7 / 2020-05-08

### Bug Fixes

  * Prevent console warnings with Ruby 2.7 ([ref])

## 4.0.0 / 2019-08-19

### Major Enhancements

  * Drop ruby 2.3 ([ref])
  * Drop support for Ruby 2.1 and 2.2 ([ref])
  * Drop support for older versions of Rouge ([ref])
  * Drop support for pygments as syntax-highlighter ([ref])
  * Drop support for Redcarpet ([ref])
  * Drop support for rdiscount ([ref])
  * Drop support for `jekyll-watch-1.4.0` and older ([ref])
  * Incorporate `relative_url` filter in `link` tag ([ref])
  * Upgrade kramdown dependency to v2.x ([ref])
  * Upgrade jekyll-sass-converter to v2.x - Sassc + sourcemaps ([ref])
  * Upgrade i18n to v1.x ([ref])
  * Add `Jekyll::Cache` class to handle caching on disk ([ref])
  * Cache converted markdown ([ref])
  * Cache: Do not dump undumpable objects ([ref])
  * Cache matched defaults sets for given parameters ([ref])
  * Ignore cache directory ([ref])
  * Add `Site#in_cache_dir` helper method ([ref])
  * Remove &#39;cache_dir&#39; during `jekyll clean` ([ref])
  * Cache parsed Liquid templates in memory ([ref])
  * Only read layouts from source_dir or theme_dir ([ref])
  * Allow custom sorting of collection documents ([ref])
  * Always exclude certain paths from being processed ([ref])
  * Remove Jekyll::Utils#strip_heredoc in favor of a Ruby &gt; 2.3 built in ([ref])
  * Incorporate `relative_url` within `post_url` tag ([ref])
  * Remove patch to modify config for kramdown ([ref])

### Minor Enhancements

  * Enhance `--blank` scaffolding ([ref])
  * Use `jekyll-compose` if installed ([ref])
  * Disable Liquid via front matter ([ref])
  * Configure cache_dir ([ref])
  * ISO week date drops ([ref])
  * Fix custom 404 page for GitHub pages ([ref])
  * Load config file from within current theme-gem ([ref])
  * Suggest re-running command with `--trace` on fail ([ref])
  * Support for binary operators in where_exp filter ([ref])
  * Automatically load `_config.toml` ([ref])
  * Add vendor folder to a newly installed site&#39;s .gitignore ([ref])
  * Output Jekyll Version while debugging ([ref])
  * Memoize computing excerpt&#39;s relative_path ([ref])
  * Skip processing posts that can not be read ([ref])
  * Memoize the return value of Site#documents ([ref])
  * Cache globbed paths in front matter defaults ([ref])
  * Cache computed item property ([ref])
  * Cleanup Markdown converter ([ref])
  * Do not process Liquid in post excerpt when disabled in front matter ([ref])
  * Liquefied link tag ([ref])
  * Update item_property to return numbers as numbers instead of strings ([ref])
  * Use `.markdown` extension for page templates ([ref])
  * Add support for `*.xhtml` files ([ref])
  * Allow i18n v0.9.5 and higher ([ref])
  * Ignore permission error of /proc/version ([ref])
  * Strip extra slashes via `Jekyll.sanitized_path` ([ref])
  * Site template: remove default config for markdown ([ref])
  * Add a custom inspect string for StaticFile objects ([ref])
  * Remind user to include gem in the Gemfile on error ([ref])
  * Search Front matter defaults for Page objects with relative_path ([ref])
  * Lock use of `tzinfo` gem to v1.x ([ref], [ref])
  * Utilize absolute paths of user-provided file paths ([ref])
  * Detect `nil` and empty values in objects with `where` filter ([ref])
  * Initialize mutations for Drops only if necessary ([ref])
  * Reduce Array allocations via Jekyll::Cleaner ([ref])
  * Encode and unencode urls only as required ([ref])
  * Reduce string allocations with better alternatives ([ref])
  * Reduce allocations from Jekyll::Document instances ([ref])
  * Add `type` attribute to Document instances ([ref])
  * Reduce allocations from where-filter ([ref])
  * Memoize SiteDrop#documents to reduce allocations ([ref])
  * Add PathManager class to cache interim paths ([ref])
  * Remove warnings and fixes for deprecated config ([ref])
  * Delegate --profile tabulation to `terminal-table` ([ref])

### Bug Fixes

  * Security: fix `include` bypass of `EntryFilter#filter` symlink check ([ref])
  * Theme gems: ensure directories aren&#39;t symlinks ([ref])
  * Add call to unused method `validate_options` in `commands/serve.rb` ([ref])
  * Check if scope applies to type before given path ([ref])
  * Document two methods, simplify one of the methods ([ref])
  * Check key in collections only if it isn&#39;t &#34;posts&#34; ([ref])
  * Interpolate Jekyll::Page subclass on inspection ([ref])
  * Measure the no. of times a template gets rendered ([ref])
  * Reduce array traversal in Jekyll::Reader ([ref])
  * Re-implement handling Liquid blocks in excerpts ([ref])
  * Documents should be able to render their date ([ref])
  * Fix Interpreter warning from Jekyll::Renderer ([ref])
  * Loggers should accept both numbers and symbols ([ref])
  * Replace regex arg to :gsub with a string arg ([ref])
  * Dont write static files from unrendered collection ([ref])
  * Excerpt handling of custom and intermediate tags ([ref])
  * Change future post loglevel to warn to help user narrow down issues ([ref])
  * Handle files with trailing dots in their basename ([ref])
  * Fix unnecessary allocations via StaticFileReader ([ref])
  * Don&#39;t check if site URL is absolute if it is nil ([ref])
  * Avoid unnecessary duplication of pages array ([ref])
  * Memoize Site#post_attr_hash ([ref])
  * Memoize Document#excerpt_separator ([ref])
  * Optimize Document::DATE_FILENAME_MATCHER to match valid filenames ([ref])
  * Escape valid special chars in a site&#39;s path name ([ref])
  * Replace `name` in Page#inspect with relative_path ([ref])
  * Log a warning when the slug is empty ([ref])
  * Push Markdown link refs to excerpt only as required ([ref])
  * Fix broken include_relative usage in excerpt ([ref])
  * Initialize and reset glob_cache only as necessary ([ref])
  * Revert memoizing Site#docs_to_write and #documents ([ref])
  * Backport [ref] for v3.8.x: Revert memoizing Site#docs_to_write and refactor #documents ([ref])
  * Backport [ref] and [ref] for v3.8.x: Fix broken include_relative usage in excerpt ([ref])
  * Don&#39;t read symlinks in site.include in safe mode ([ref])
  * Replace `String#=~` with `String#match?` ([ref])
  * Update log output for an invalid theme directory ([ref])
  * Remove configuration of theme sass files from Core ([ref])
  * Actually conditionally include liquid-c ([ref])
  * Test number_like regex on stringified property ([ref])

### Development Fixes

  * Upgrade liquid-c to v4.0 ([ref])
  * Bump RuboCop to v0.71.0 ([ref])
  * Target Ruby 2.4 syntax ([ref])
  * Fix: RuboCop offenses ([ref])
  * Use communicative method parameters ([ref])
  * Scan `assert_equal` methods and rectify any offenses with a custom RuboCop cop ([ref])
  * CI: Test with Ruby 2.6 ([ref])
  * CI: Test with Ruby 2.6 on AppVeyor ([ref])
  * CI: Update RuboCop config ([ref])
  * CI: Add a script to profile docs ([ref])
  * CI(Appveyor): shallow clone with 5 last commits ([ref])
  * CI: Test with oldest and latest Ruby only ([ref])
  * CI: Update excludes for CodeClimate Analyses ([ref])
  * CI: Lock Travis to Bundler-1.16.2 ([ref])
  * CI: Bump tested version of JRuby to 9.2.7.0 ([ref])
  * CI: Do not install docs on updating gems on Travis ([ref])
  * Update gemspec ([ref])
  * deps: relax version constraint on classifier-reborn gem ([ref])
  * deps: update yajl-ruby ([ref])
  * deps: bump yajl-ruby to v1.4.0 ([ref])
  * Create symlink only if target is accessible ([ref])
  * Switch to `:install_if` for wdm gem ([ref])
  * Add cucumber feature to test include_relative tag ([ref])
  * Small benchmark refactoring ([ref])
  * Fix incorrectly passed arguments to assert_equal ([ref])
  * fix up refute_equal call ([ref])
  * Fix RuboCop offences in test files ([ref])
  * Use assert_include ([ref])
  * Remember to release docs gem ([ref])
  * Useless privates removed ([ref])
  * Load Rouge for TestKramdown ([ref])
  * Update instructions for releasing docs Gem ([ref])
  * We are not using Ruby 2.2 anymore ([ref])
  * Remove unnecessary Jekyll::Page constant ([ref])
  * Remove unused error class ([ref])
  * Add a Cucumber feature for post_url tag ([ref])
  * Generate a &#34;TOTAL&#34; row for build-profile table ([ref])
  * Refactor Jekyll::Cache ([ref])
  * Store list of expected extnames in a constant ([ref])
  * Profile allocations from a build session ([ref])
  * Update small typo in contributing.md ([ref])
  * Remove override to Jekyll::Document#respond_to? ([ref])
  * Update TestTags in sync with Rouge v3.4 ([ref])
  * Use regexp to filter special entries ([ref])
  * Reduce Array objects generated from utility method ([ref])
  * Update mime.types ([ref])
  * Replace redundant Array#map with Array#each ([ref])
  * Reduce allocations by using #each_with_object ([ref])
  * Memoize fallback_data for Drop ([ref])
  * Use String#end_with? to check if entry is a backup ([ref])

### Documentation

  * Refactor docs ([ref])
  * Add a link to Giraffe Academy&#39;s tutorial ([ref])
  * Do not advise users to install Jekyll outside of Bundler ([ref])
  * Remove documentation for using Redcarpet ([ref])
  * Install Docs that Work on MacOS 10.14 ([ref])
  * Add Installation Instructions for Ubuntu ([ref])
  * Don&#39;t prompt for sudo when installing with Ubuntu WSL ([ref])
  * Installation instructions for Fedora ([ref])
  * Update Windows install docs ([ref])
  * List all standard liquid filters ([ref])
  * List all static files variables ([ref])
  * Improve how to include Rouge stylesheets ([ref])
  * Mention CommonMark plugins ([ref])
  * Add TSV to list of supported _data files. ([ref])
  * How to deploy using pre-push git hook ([ref])
  * Hosting with AWS Amplify ([ref])
  * CircleCI deployment through CircleCI v2 ([ref])
  * GitHub Pages: use themes from other repos ([ref])
  * Document page.dir and page.name ([ref])
  * Document custom tag blocks ([ref])
  * Document converter methods ([ref])
  * Document `{{ page.collection }}` ([ref])
  * Document Jekyll Filters with YAML data ([ref])
  * Document where Jekyll looks for layouts in a site ([ref])
  * plugin: liquid tag jekyll-flickr ([ref])
  * plugin: jekyll-target-blank ([ref])
  * plugin: json-get. ([ref])
  * plugin: `jekyll-info` ([ref])
  * plugin: jekyll-xml-source ([ref])
  * plugin: jekyll-firstimage filter ([ref])
  * plugin: CAT ([ref])
  * Resources: Statictastic ([ref])
  * Resources: Bonsai Search ([ref])
  * Resources: Formspark ([ref])
  * Resources: Jekpack([ref])
  * Resources: formX ([ref])
  * Resources: 99inbound&#39;s Jekyll post ([ref])
  * Resources: CloudSh ([ref])
  * Community:  DEV Community&#39;s Jekyll tag ([ref])
  * Showcase: developer.spotify.com ([ref])
  * Showcase: Isomer ([ref])
  * Add version number for group_by_exp doc ([ref])
  * Updated nginx configuration for custom-404-page documentation ([ref])
  * Clarify definition of &#39;draft&#39; ([ref])
  * _drafts need to be contained within the custom collection directory ([ref])
  * Updated to supported version ([ref])
  * Add Hints for some Improved Travis Config in Doc ([ref])
  * Update travis-ci.md to point out &#34;this is an example Gemfile&#34; ([ref])
  * Instructions to view theme’s files under Linux ([ref])
  * Use a real theme in the example ([ref])
  * Update docs about post creation ([ref])
  * Initialize upgrading doc for v4.0 ([ref])
  * Add version badge for date filters with ordinal ([ref])
  * Corrected sample usage of postfiles ([ref])
  * Resolve &#34;Unable to locate package ruby2.4&#34; error ([ref])
  * Correct stylesheet url in tutorial step 7 ([ref])
  * Removes quotes from markdown for assets ([ref])
  * Clarified front matter requirement ([ref])
  * Explicit location of where to create blog.html ([ref])
  * Reference the build command options that allows multiple config files ([ref])
  * Add more issue template(s) and pull request template ([ref])
  * Suggest sites use OpenSSL instead of GnuTLS for their site&#39;s CI ([ref])
  * Fix broken Contributors link in README.markdown ([ref])
  * Add title tag to item in RSS template ([ref])
  * Add link tag to item in RSS template ([ref])
  * Remove redundant instruction comment ([ref])
  * Textile is only supported through a converter plugin ([ref])
  * Add recursive navigation tutorial ([ref])
  * Remove installation instructions with Homebrew ([ref])
  * Fix dead link and misleading prose ([ref])
  * Fix content management section ([ref])
  * Apply ruby official guide documents ([ref])
  * Fix group_by_exp filter example ([ref])
  * Remove alt attribute from a tags ([ref])
  * Fix BASH code-block in ubuntu.md ([ref])
  * zlib is missing ([ref])
  * Fixed unnecessary articles and pronouns ([ref])
  * Store SSL key and cert in site source ([ref])
  * Fix typo in tutorial for converting existing site ([ref])
  * Check if var exists before include tag ([ref])
  * Clarify docs on collections regarding the need for front matter ([ref])
  * Fix incorrect Windows path in themes.md ([ref])
  * Addresses bundle not found. ([ref])
  * Update the contribution docs for draft pull requests ([ref])
  * Data file section adds TSV ([ref])
  * Indicate where the _sass folder is by default ([ref])
  * Docs: add version tags to new placeholders ([ref]) for permalinks ([ref])
  * Solve &#34;GitHub Page build failure&#34; in 10-deployment.md ([ref])
  * fix link to Site Source config ([ref])
  * Introduce frontmatter in step 2 ([ref])
  * Add a contributor to Core Team listing ([ref])
  * Link to Tidelift in site&#39;s footer ([ref])
  * Link to OpenCollective backing ([ref]
  * Link to sponsor listing in README ([ref])
  * Adjust team page listings ([ref])
  * Updates to CODE OF CONDUCT (v1.4.0) ([ref])
  * More inclusive writing ([ref])
  * Update Ruby version used in Travis-CI example ([ref])
  * Documentation for binary operators in where_exp ([ref])
  * Adding SmartForms as Forms service ([ref])

### Site Enhancements

  * Better Performance ([ref])
  * Add some minor improvements to image loading in Showcase page ([ref])
  * Simplify assigning classname to docs&#39; aside-links ([ref])
  * Simplify couple of includes in the docs site ([ref])
  * Avoid generating empty classnames ([ref])
  * Minimize rendering count ([ref])

### Release

  * Jekyll v4.0 release ([ref])
  * Release post for v4.0.0 beta1 ([ref])
  * Release post for v4.0.0.pre.alpha1 ([ref])
  * Release post for v3.8.0 ([ref])
  * Release post for v3.6.3, v3.7.4 and v3.8.4 ([ref])
  * Post: v4.0 development ([ref])

## 3.8.6 / 2019-07-02

### Bug Fixes

  * Update log output for an invalid theme directory ([ref])
  * Memoize `SiteDrop#documents` to reduce allocations ([ref])
  * Excerpt handling of custom and intermediate tags ([ref])
  * Escape valid special chars in a site's path name ([ref])
  * Revert memoizing `Site#docs_to_write` and refactor `#documents` ([ref])
  * Fix broken `include_relative` usage in excerpt ([ref])
  * Install platform-specific gems as required (3c06609406)

### Security Fixes

  * Theme gems: ensure directories aren't symlinks ([ref])

## 3.8.5 / 2018-11-04

### Bug Fixes

  * Re-implement handling Liquid blocks in excerpts ([ref])

## 3.8.4 / 2018-09-18

### Bug Fixes

  * 3.8.x: security: fix `include` bypass of `EntryFilter#filter` symlink check ([ref])

## 3.8.3 / 2018-06-05

### Bug Fixes

  * Fix --unpublished not affecting collection documents ([ref])

## 3.8.2 / 2018-05-18

### Development Fixes

  * Update rubocop version ([ref])

### Bug Fixes

  * Add whitespace control to LIQUID_TAG_REGEX ([ref])

## 3.8.1 / 2018-05-01

### Bug Fixes

  * Fix rendering Liquid constructs in excerpts ([ref])
  * Liquify documents unless published == false ([ref])

## 3.8.0 / 2018-04-19

### Development Fixes

  * move duplicate code to a single private method ([ref])
  * Test against Ruby 2.5 on AppVeyor ([ref])
  * Replace simple regex with a native Ruby method ([ref])
  * Codeclimate: exclude livereload.js ([ref])
  * Add a cucumber feature to test link tag ([ref])
  * Fix theme gem feature ([ref])
  * Replace simple regex with equivalent Ruby methods ([ref])
  * Rewrite `script/rubyprof` as a Ruby script ([ref])
  * Add debug output to theme rendering ([ref])
  * fix minitest deprecation warning in test ([ref])
  * Memoize `Site#site_data` ([ref])
  * Memoize document output extension ([ref])
  * Access document permalink attribute efficiently ([ref])
  * Minimize array allocations in the `where` filter ([ref])
  * Bump JRuby ([ref])
  * Assert existence of &lt;collection&gt;.files ([ref])
  * Bump RuboCop to 0.54.x ([ref])
  * Regenerate unconditionally unless its an incremental build ([ref])
  * Centralize require statements ([ref])
  * Bump to RuboCop 0.55 ([ref])
  * Refactor private method `HighlightBlock#parse_options` ([ref])

### Minor Enhancements

  * Two massive performance improvements for large sites ([ref])
  * Cache the list of documents to be written ([ref])
  * Allow Jekyll Doctor to detect stray posts dir ([ref])
  * Excerpt relative-path should match its path ([ref])
  * Remind user to resolve conflict in `jekyll new` with `--force` ([ref])
  * Memoize helper methods in site-cleaner ([ref])
  * Compute document&#39;s relative_path faster ([ref])
  * Create a single instance of PostReader per site ([ref])
  * Allow date filters to output ordinal days ([ref])
  * Change regex to sanitize and normalize filenames passed to LiquidRenderer ([ref])
  * Allow passing :strict_variables and :strict_filters options to Liquid&#39;s renderer ([ref])
  * Debug writing files during the build process ([ref])
  * Improve regex usage in `Tags::IncludeTag` ([ref])
  * Improve comment included in the starter index.md ([ref])
  * Store and retrieve converter instances for Jekyll::Filters via a hash ([ref])
  * Implement a cache within the `where` filter ([ref])
  * Store regexp in a constant ([ref])
  * Optimize computing filename in LiquidRenderer ([ref])

### Documentation

  * Adding the jekyll-algolia plugin to the list of plugins ([ref])
  * Added Premonition plugin to list of plugins ([ref])
  * Add document on releasing a new version ([ref])
  * Mention Talkyard, a new commenting system for Jekyll and others. ([ref])
  * Add &#39;jekyll-fontello&#39; to plugins ([ref])
  * Install dh-autoreconf on Windows ([ref])
  * Fix common typos ([ref])
  * Fix documentation for `{{ page.excerpt }}` ([ref])
  * Update docs on permalink configuration ([ref])
  * Propose fix some typos ([ref])
  * Say hello to Jekyll&#39;s New Lead Developer ([ref])
  * Add reference to Liquid to plugin docs ([ref])
  * Draft a release post for v3.7.3 ([ref])
  * add missing step for gem-based theme conversion ([ref])
  * Update windows.md to explain an issue with jekyll new. ([ref])
  * Add Bundler Installation Instructions ([ref])
  * Docs: describe difference between tags and categories ([ref])
  * Add `jekyll-random` plugin to docs ([ref])
  * Fixed typo in description of categories and tags ([ref])
  * Add missing ul-tag ([ref])
  * doc: add liquid tag plugin jekyll-onebox for html previews ([ref])
  * Add `jekyll-w2m` to plugins ([ref])
  * Fix tutorials navigation HTML ([ref])
  * add Arch Linux installation troubleshoot ([ref])
  * Docs: Install Jekyll on macOS ([ref])
  * Fix CodeClimate badges [ci skip] ([ref])
  * Update index.md ([ref])

### Site Enhancements

  * Remove links to Gists ([ref])
  * Always load Google Fonts over HTTPS ([ref])
  * always load analytics.js over HTTPS ([ref])

### Bug Fixes

  * Append appropriate closing tag to Liquid block in an excerpt ### -minor ([ref])
  * Bypass rendering via Liquid unless required ([ref])
  * Delegated methods after `private` keyword are meant to be private ([ref])
  * Improve handling non-default collection documents rendering and writing ([ref])
  * Fix passing multiline params to include tag when using the variable syntax  ([ref])
  * `include_relative` tag should find related documents in collections gathered within custom `collections_dir` ([ref])
  * Handle liquid tags in excerpts robustly ([ref])
  * Allow front matter defaults to be applied properly to documents gathered under custom `collections_dir` ([ref])

## 3.7.4 / 2018-09-07

### Bug Fixes

  * Security: fix `include` bypass of EntryFilter#filter symlink check ([ref])

## 3.7.3 / 2018-02-25

### Bug Fixes

  * Do not hardcode locale unless certainly necessary ([ref])

## 3.7.2 / 2018-01-25

### Development Fixes

  * CI: Test against Ruby 2.5.0 ([ref])
  * Bump rdoc to 6.0 ([ref])
  * Lint file and bump theme dependencies ([ref])
  * Write a Rubocop Cop to ensure no `#p` or `#puts` calls get committed to master. ([ref])
  * Remove redgreen gem ([ref])

### Site Enhancements

  * Display latest version in header ([ref])
  * Update version in `config.yml` via YAML load / dump ([ref])

### Documentation

  * Fix: Add note about posts in context of collections_dir ([ref])
  * Update deploy-script in documentation ([ref])
  * Add note about naming of collections_dir ([ref])
  * Update installation.md ([ref])
  * Add `jekyll-html` to plugins. ([ref])
  * Update plugins.md ([ref])
  * Release v3.7.1 ([ref])

### Bug Fixes

  * inform that symlinks are not allowed in safe mode ([ref])
  * Glob scope path only if configured with a pattern ([ref])
  * Add gem &#34;wdm&#34; to all newly generated Gemfiles ([ref])
  * Fix timezone inconsistencies between different ruby version ([ref])
  * Refactor collections_dir feature for consistency ([ref])

### Minor Enhancements

  * Require external library only if necessary ([ref])

## 3.7.0 / 2018-01-02

### Minor Enhancements

  * Add LiveReload functionality to Jekyll. ([ref])
  * Add Utils::Internet.connected? to determine whether host machine has internet connection. ([ref])
  * Disable default layouts for Pages with a `layout: none` declaration ([ref])
  * Scope path glob ([ref])
  * Allow the user to set collections_dir to put all collections under one subdirectory ([ref])
  * Upgrade to Rouge 3 ([ref])
  * Allow URL filters to work directly with documents ([ref])
  * filter relative_url should keep absolute urls with scheme/authority ([ref])
  * `.sass-cache` doesn&#39;t *always* land in `options[&#39;source&#39;]` ([ref])
  * Allow plugins to modify the obsolete files. ([ref])
  * Add latin mode to `slugify` ([ref])
  * Log Kramdown warnings if log level is WARN ([ref])
  * Add an option to configure kramdown warning output ([ref])
  * Add `json` extension to list of directory indices ([ref])
  * Dependency: Bump jekyll-watch to 2.0 ([ref])
  * Remove paginate check ([ref])
  * update classifier-reborn to 2.2.0 ([ref])
  * Switch to an actively-maintained TOML parser. ([ref])
  * Do not coerce layout paths in theme-gem to the source directory ([ref])

### Bug Fixes

  * Raise when theme root directory is not available ([ref])
  * Avoid block parser warning in SmartyPants ([ref])
  * Fail gracefully if &#34;sass&#34; gem cannot be loaded ([ref])
  * return correct file in dir if dir has same name as file ([ref])
  * Register reload hooks in Server#process ([ref])
  * Memoize path to metadata file ([ref])
  * Use `require_relative` to load Jekyll classes ([ref])

### Development Fixes

  * Added direct collection access to future collection item feature test([ref])
  * add failing test for non-utf8 encoding ([ref])
  * Upgrade to Cucumber 3.0 ([ref])
  * Provide a better default hash for tracking liquid stats ([ref])
  * Add configuration for first-timers bot ([ref])
  * Do not linkify escaped characters as PRs in History ([ref])
  * Rely on jekyll-mentions for linking usernames ([ref])
  * Update first-timers-issue-template.md ([ref])
  * Enable `Lint/RescueWithoutErrorClass` Cop ([ref])
  * Clean up Rubocop config ([ref])
  * Use Gem to discover the location of bundler ([ref])
  * Remove unnecessary encoding comment ([ref])
  * Suggest using Rubocop to automatically fix errors ([ref])
  * Assert raising Psych::SyntaxError when`&#34;strict_front_matter&#34;=&gt;true` ([ref])
  * Use Kernel#Array instead of explicit Array check ([ref])
  * RuboCop: Enable `Style/UnneededCapitalW` cop ([ref])
  * Refactor method to reduce ABC Metric size ([ref])
  * Remove parentheses around arguments to raise ([ref])
  * Use double-quotes around gem name ([ref])
  * Dependencies: upgrade to toml 0.2.0 ([ref])
  * Lock to cucumber 3.0.1 on Ruby 2.1 ([ref])
  * Bump JRuby version in Travis config ([ref])
  * Rescue from Psych::SyntaxError instead of SyntaxError after parsing YAML([ref])
  * Drop forwarding to private methods by exposing those methods as public([ref])
  * Upgrade pygments to v1.x ([ref])
  * Bump yajl-ruby ([ref])
  * Cleanup test_redcarpet.rb ([ref])
  * Add PageWithoutAFile class from jekyll plugins ([ref])
  * Cleanup LiveReloadReactor ([ref])

### Documentation

  * Add formester to the list of saas form backend ([ref])
  * GitHub Pages instructions ([ref])
  * Improve documentation for theme-gem installation ([ref])
  * Fix diff syntax-highlighting ([ref])
  * Update instructions ([ref])
  * Fix code-block highlighting in docs ([ref])
  * Filtering Posts with categories, tags, or other variables ([ref])
  * Fixes formatting on pre-formatted text. ([ref])
  * Added new tutorial to tutorials section on docs ([ref])
  * Updates ([ref])
  * Fix `collections_dir` example ([ref])
  * Renaming duplicate of &#34;Scenario 6&#34; to &#34;Scenario 7&#34; ([ref])
  * Mark `collection_dir` as unreleased ([ref])
  * Fix link to SUPPORT ([ref])
  * Fix list appearance by adding missing `ol` tag ([ref])
  * Explain how to override output collection index page ([ref])
  * Added github-cards to the list of plugins ([ref])
  * CoC violation correspondents ([ref])
  * Add a note about Liquid and syntax highlighting ([ref])
  * Remove `sudo` from macOS troubleshooting instructions ([ref])
  * Add a note on `:jekyll_plugins` group in the docs ([ref])
  * Updated custom-404-page.md ([ref])
  * Fix a few minor issues in the docs ([ref])
  * Add jekyll-pwa-plugin ([ref])
  * Remove Jekyll-Smartify from plugins directory ([ref])
  * Updated Jekyll-Pug listing to include official website ([ref])
  * Remove link to severely outdated asset plugin ([ref])
  * Default time zone depends upon server ([ref])
  * Add `disqus-for-jekyll` to plugins. ([ref])
  * Update &#34;Requirements&#34; for Ruby version ([ref])
  * Fix: Update link to i18n_filter plugin ([ref])
  * Correct WordPress capitalization ([ref])
  * Add Tweetsert, Stickyposts, Paginate::Content ([ref])
  * Post: Jekyll 3.7.0 released ([ref])

### Site Enhancements

  * Add special styling for code-blocks run in shell ([ref])
  * Add post about diversity ([ref])
  * Update list of files excluded from Docs site ([ref])
  * Update site History ([ref])
  * Add default twitter card image ([ref])
  * Update normalize.css to v7.0.0 ([ref])
  * Optimize images ([ref])
  * Back to original main navigation ([ref])
  * Styles: mobile-docs select element ([ref])
  * Search with DocSearch by a contributor ([ref])
  * Site header redesign ([ref])
  * Move logo above site navigation on small screens ([ref])
  * Docs: Include version badge for latest features ([ref])
  * Use version-badge on an existing feature intro ([ref])
  * Add jekyll-category-pages plugin ([ref])
  * Improve docs styling for code to be run in shell ([ref])
  * Fix permalink icon markup in news-item layout ([ref])

## 3.6.3 / 2018-09-18

### Bug Fixes

  * 3.6.x: security: fix `include` bypass of `EntryFilter#filter` symlink check ([ref])

## 3.6.2 / 2017-10-21

### Development Fixes

  * Update Rubocop to 0.51.0 ([ref])
  * Add test for layout as string ([ref])

### Bug Fixes

  * Problematic UTF+bom files ([ref])
  * Always treat `data.layout` as a string ([ref])

## 3.6.1 / 2017-10-20

### Documentation

  * Doc y_day in docs/permalinks ([ref])
  * Update frontmatter.md ([ref])
  * Elaborate on excluding items from processing ([ref])
  * Style lists in tables ([ref])
  * Remove duplicate &#34;available&#34; ([ref])

### Development Fixes

  * Bump rubocop to use `v0.50.x` ([ref])

## 3.6.0 / 2017-09-21

### Minor Enhancements

  * Ignore final newline in folded YAML string ([ref])
  * Add URL checks to Doctor ([ref])
  * Fix serving files that clash with directories ([ref]) ([ref])
  * Bump supported Ruby version to `>= 2.1.0` ([ref])
  * set `LiquidError#template_name` for errors in included file ([ref])
  * Access custom config array throughout session ([ref])
  * Add support for Rouge 2, in addition to Rouge 1 ([ref])
  * Allow `yield` to logger methods &amp; bail early on no-op messages ([ref])
  * Update mime-types. ([ref])
  * Use a Schwartzian transform with custom sorting ([ref])
  * Alias `Drop#invoke_drop` to `Drop#[]` ([ref])

### Bug Fixes

  * `Deprecator`: fix typo for `--serve` command ([ref])
  * `Reader#read_directories`: guard against an entry not being a directory ([ref])
  * kramdown: symbolize keys in-place ([ref])
  * Call `to_s` on site.url before attempting to concatenate strings ([ref])
  * Enforce Style/FrozenStringLiteralComment ([ref])
  * Update theme-template README to note &#39;assets&#39; directory ([ref])
  * Memoize the return value of `Document#url` ([ref])
  * delegate `StaticFile#to_json` to `StaticFile#to_liquid` ([ref])
  * Fix `Drop#key?` so it can handle a nil argument ([ref])
  * Guard against type error in absolute url ([ref])
  * Mutable drops should fallback to their own methods when a mutation isn&#39;t present ([ref])
  * Skip adding binary files as posts ([ref])
  * Don&#39;t break if bundler is not installed ([ref])

### Documentation

  * Fix a typo in `custom-404-page.md` ([ref])
  * Docs: fix links to issues in History.markdown ([ref])
  * Update deprecated gems key to plugins. ([ref])
  * Fixes minor typo in post text ([ref])
  * Execute build command using bundle. ([ref])
  * name unification - buddy details ([ref])
  * name unification - application index ([ref])
  * trim and relocate plugin info across docs ([ref])
  * update Jekyll&#39;s README ([ref])
  * add SUPPORT file for GitHub ([ref])
  * Rename CODE_OF_CONDUCT to show in banner ([ref])
  * Docs : illustrate page.id for a collection&#39;s document ([ref])
  * Docs: post&#39;s date can be overridden in front matter ([ref])
  * Docs: `site.url` behavior on development and production environments ([ref])
  * Fix typo in site.url section of variables.md :-[ ([ref])
  * Docs: updates ([ref])
  * Fix precedence docs ([ref])
  * add note to contributing docs about `script/console` ([ref])
  * Docs: Fix permalink example ([ref])

### Site Enhancements

  * Adding DevKit helpers ([ref])
  * Customizing url in collection elements clarified ([ref])
  * Plugins is the new gems ([ref])

### Development Fixes

  * Strip unnecessary leading whitespace in template ([ref])
  * Users should be installing patch versions. ([ref])
  * Fix tests ([ref])
  * Define path with `__dir__` ([ref])
  * exit site.process sooner ([ref])
  * make flakey test more robust ([ref])
  * Add a quick test for DataReader ([ref])
  * script/backport-pr: commit message no longer includes the `#` ([ref])
  * Add Add CODEOWNERS file to help automate reviews. ([ref])
  * Fix builds on codeclimate ([ref])
  * Bump rubies on Travis ([ref])

## 3.5.2 / 2017-08-12

### Bug Fixes

  * Backport [ref] for v3.5.x: Fix `Drop#key?` so it can handle a nil argument ([ref])
  * Backport [ref] for v3.5.x: Guard against type error in `absolute_url` ([ref])
  * Backport [ref] for v3.5.x: Memoize the return value of `Document#url` ([ref])
  * Backport [ref] for v3.5.x: delegate `StaticFile#to_json` to `StaticFile#to_liquid` ([ref])
  * Backport [ref] for v3.5.x: `Reader#read_directories`: guard against an entry not being a directory ([ref])
  * Backport [ref] for v3.5.x: kramdown: symbolize keys in-place ([ref])

## 3.5.1 / 2017-07-17

### Minor Enhancements

  * Use Warn for deprecation messages ([ref])
  * site template: Use plugins key instead of gems  ([ref])

### Bug Fixes

  * Backward compatibilize URLFilters module ([ref])
  * Static files contain front matter default keys when `to_liquid`'d  ([ref])
  * Always normalize the result of the `relative_url` filter ([ref])

### Documentation

  * Update reference to trouble with OS X/macOS ([ref])
  * added BibSonomy plugin ([ref])
  * add plugins for multiple page pagination ([ref])
  * Update minimum Ruby version in installation.md ([ref])
  * Add information about finding a collection in `site.collections` ([ref])
  * Add `{% raw %}` to Liquid example on site ([ref])
  * Added improved Pug plugin - removed 404 Jade plugin ([ref])
  * Linking the link ([ref])
  * Small correction in documentation for includes ([ref])
  * Fix docs site page margin ([ref])

### Development Fixes

  * Add jekyll doctor to GitHub Issue Template ([ref])
  * Test with Ruby 2.4.1-1 on AppVeyor ([ref])
  * set minimum requirement for jekyll-feed ([ref])

## 3.5.0 / 2017-06-18

### Minor Enhancements

  * Upgrade to Liquid v4 ([ref])
  * Convert StaticFile liquid representation to a Drop & add front matter defaults support to StaticFiles ([ref])
  * Add support for Tab-Separated Values data files (`*.tsv`) ([ref])
  * Specify version constraint in subcommand error message. ([ref])
  * Add a template for custom 404 page ([ref])
  * Require `runtime_dependencies` of a Gem-based theme from its `.gemspec` file ([ref])
  * Don't raise an error if URL contains a colon ([ref])
  * Date filters should never raise an exception ([ref])
  * add `plugins` config key as replacement for `gems` ([ref])
  * create configuration from options only once in the boot process ([ref])
  * Add option to fail a build with front matter syntax errors ([ref])
  * Disable default layouts for documents with a `layout: none` declaration ([ref])
  * In `jekyll new`, make copied site template user-writable ([ref])
  * Add top-level `layout` liquid variable to Documents ([ref])
  * Address reading non-binary static files in themes ([ref])
  * Allow filters to sort & select based on subvalues ([ref])
  * Add strip_index filter ([ref])

### Documentation

  * Install troubleshooting on Ubuntu ([ref])
  * Add Termux section on troubleshooting ([ref])
  * fix ial css classes in theme doc ([ref])
  * Update installation.md ([ref])
  * Update Aerobatic docs ([ref])
  * Add note to collections doc on hard-coded collections. ([ref])
  * Makes uri_escape template docs more specific. ([ref])
  * Remove duplicate footnote_nr from default config ([ref])
  * Fixed tutorial for publishing gem to include repo. ([ref])
  * update broken links ([ref])
  * Fix typo in contribution information ([ref])
  * update plugin repo URL to reflect repo move ([ref])
  * Update exclude array in configuration.md ([ref])
  * Fixed path in "Improve this page" link in Tutorials section ([ref])
  * Corrected permalink ([ref])
  * Included more details about adding defaults to static files ([ref])
  * Create buddyworks ([ref])
  * added (buddyworks) to ci list ([ref])
  * Add a tutorial on serving custom Error 404 page ([ref])
  * add custom 404 to tutorial navigation ([ref])
  * Add link to order of interpretation tutorial in Tutorials nav ([ref])
  * Document Jekyll's Philosophy ([ref])
  * Require Ruby > 2.1.0 ([ref])
  * Fix broken link ([ref])
  * Default options for script/proof ([ref])
  * Mention Bash on Ubuntu on Windows ([ref])
  * Document `--unpublished` flag introduced in 91e9ecf ([ref])
  * Update upgrading.md to mention usage of `bundle update` ([ref])
  * Fix missing quotation mark ([ref])
  * New tutorial: Convert an HTML site to Jekyll ([ref])
  * Revamp Permalink section ([ref])
  * Fixup tutorial on creating theme from existing HTML templates ([ref])
  * Standardise on "URLs" without apostrophe in docs ([ref])
  * Added txtpen in tutorial ([ref])
  * fix typo using past participle ([ref])
  * changed formatting to fit the style of the documentation ([ref])
  * doc fix typo word usage ([ref])
  * corrected reference to layout in index.md ([ref])
  * (Minor) Update MathJax CDN ([ref])
  * Add MvvmCross to samples ([ref])
  * Update travis-ci.md to correct procedure ([ref])
  * fix sentence in documentation ([ref])
  * rephrase a sentence in posts.md to be more direct ([ref])
  * Compress Website Sass output ([ref])
  * doc correct spelling error ([ref])
  * adjusted date-format in sitemap ([ref])
  * Typo fix (welcomed change -> welcome change). ([ref])
  * Fixed documentation inconsistency ([ref])
  * Add own plugin -> Jekyll Brand Social Wall ([ref])
  * Added plugin jekyll-analytics ([ref])
  * Use more precise language when explaining links ([ref])
  * Update plugins.md ([ref])
  * windows 10 tutorial ([ref])
  * Explain how to override theme styles ([ref])
  * updated Bash on Ubuntu on Windows link in tutorial ([ref])
  * Fix wording in `_docs/templates.md` links section ([ref])
  * Update windows.md ([ref])
  * Added windows to docs.yml ([ref])
  * Be more specific on what to upload ([ref])
  * Remove Blank Newlines from "Jekyll on Windows" Page ([ref])
  * Link the troubleshooting page in the quickstart page ([ref])
  * add documentation about the &#34;pinned&#34; label ([ref])
  * docs(JekyllOnWindows): Add a new Installation way ([ref])
  * corrected windows.md ([ref])
  * Refine documentation for Windows ([ref])

### Development Fixes

  * Rubocop: add missing comma ([ref])
  * Appease classifier-reborn ([ref])
  * Allow releases & development on `*-stable` branches ([ref])
  * Add script/backport-pr ([ref])
  * Prefer .yaml over .toml ([ref])
  * Fix Appveyor with DST-aware cucumber steps ([ref])
  * Use Rubocop v0.47.1 till we're ready for v0.48 ([ref])
  * Test against Ruby 2.4.0 ([ref])
  * rubocop: lib/jekyll/renderer.rb complexity fixes ([ref])
  * Use yajl-ruby 1.2.2 (now with 2.4 support) ([ref])
  * Bump Rubocop to v0.48 ([ref])
  * doc use example.com ([ref])
  * fix typo ([ref])
  * Fix CI  ([ref])
  * Remove `ruby RUBY_VERSION` from generated Gemfile ([ref])
  * Test if hidden collections output a document with a future date ([ref])
  * Add test for uri_escape on reserved characters ([ref])
  * Allow you to specify the rouge version via an environment variable for testing ([ref])
  * Bump Rubocop to 0.49.1 ([ref])
  * Lock nokogiri to 1.7.x for Ruby 2.1 ([ref])

### Site Enhancements

  * Corrected date for version 3.4.0 ([ref])
  * Add the correct year to the 3.4.0 release date ([ref])
  * Add documentation about order of interpretation ([ref])
  * Documentation on how to build navigation ([ref])
  * Navigation has been moved out from docs ([ref])
  * Make links in sidebar for current page more prominent ([ref])
  * Update normalize.css to v6.0.0 ([ref])
  * Docs: rename `gems` to `plugins` ([ref])
  * plugins -> gems ([ref])
  * Document difference between cgi_escape and uri_escape [ref] ([ref])

### Bug Fixes

  * Exclude Gemfile by default ([ref])
  * Convertible#validate_permalink!: ensure the return value of `data["permalink"]` is a string before asking if it is empty ([ref])
  * Allow abbreviated post dates ([ref])
  * Remove dependency on include from default about.md ([ref])
  * Allow colons in `uri_escape` filter ([ref])
  * Re-surface missing public methods in `Jekyll::Document` ([ref])
  * absolute_url should not mangle URL if called more than once ([ref])
  * patch URLFilters to prevent `//` ([ref])
  * add test to ensure variables work in `where_exp` condition ([ref])
  * Read explicitly included dot-files in collections. ([ref])
  * Default `baseurl` to `nil` instead of empty string ([ref])
  * Filters#time helper: Duplicate time before calling #localtime. ([ref])

## 3.4.5 / 2017-06-30

  * Backport [ref] for v3.4.x: Always normalize the result of the `relative_url` filter ([ref])

## 3.4.4 / 2017-06-17

  * Backport [ref] for v3.4.x: Default `baseurl` to `nil` instead of empty string ([ref])

## 3.4.3 / 2017-03-21

  * Backport [ref] for v3.4.x: Allow colons in `uri_escape` filter ([ref])

## 3.4.2 / 2017-03-09

  * Backport [ref] for v3.4.x: Convert StaticFile liquid representation to a Drop & add front matter defaults support to StaticFiles ([ref])

## 3.4.1 / 2017-03-02

  * Backport [ref] for v3.4.x: Allow abbreviated post dates ([ref])

## 3.4.0 / 2017-01-27

### Minor Enhancements

  * Add connector param to `array_to_sentence_string` filter ([ref])
  * Adds `group_by_exp` filter ([ref])
  * Use Addressable instead of URI to decode ([ref])
  * throw IncludeTagError if error occurs in included file ([ref])
  * Write Jekyll::Utils::Exec.run for running shell commands. ([ref])
  * Use the current year for the LICENSE of theme ([ref])
  * Update License ([ref])

### Bug Fixes

  * Escaped regular expressions when using `post_url`. ([ref])
  * fix date parsing in file names to be stricter ([ref])
  * Add a module to re-define `ENV["TZ"]` in Windows ([ref])
  * Use each instead of map to actually return nothing ([ref])
  * include: fix 'no implicit conversion of nil to String' ([ref])
  * Don't include the theme's includes_path if it is nil. ([ref])
  * test double slash when input = '/' ([ref])
  * use logger.info for related posts ([ref])

### Site Enhancements

  * Use only the used Font Awesome icons. ([ref])
  * Switch to `https` when possible. ([ref])
  * Update `_font-awesome.scss` to move .woff file before .ttf ([ref])
  * Update documentation on updating FontAwesome Iconset ([ref])
  * Use defaults for docs and news-items ([ref])
  * Sort gems in `docs/_config.yml` ([ref])
  * Add missing class ([ref])
  * Improve template docs ([ref])

### Development Fixes

  * clean unit-test names in `test/test_tags.rb` ([ref])
  * Add cucumber feature to test for bonafide theme gems ([ref])
  * Use `assert_nil` instead of `assert_equal nil` ([ref])
  * Rubocop -a on lib/jekyll ([ref])
  * Bump to rake 12.0 ([ref])
  * Rubocop Gemfile ([ref])
  * update Classifier-Reborn to 2.1.0 ([ref])
  * Rubocop: fix Rakefile and gemspec ([ref])
  * Use `assert_nil` ([ref])
  * Sort gems in `jekyll.gemspec` ([ref])
  * Rubocop: Require consistent comma in multiline literals ([ref])
  * Bump rubocop ([ref])
  * New rubocop security checks ([ref])
  * test/helper: fix flaky plugin path test by removing calls to Dir.chdir without a block ([ref])
  * Use latest jemoji gem ([ref])
  * Bump htmlproofer ([ref])
  * Bump rubies we test against ([ref])
  * Bump rdoc to v5.0 ([ref])
  * Bump codeclimate-test-reporter to v1.0.5 ([ref])

### Documentation

  * Improve quickstart docs ([ref])
  * Add Jekyll-Post to list of plugins ([ref])
  * Add jekyll-numbered-headings ([ref])
  * Docs: move permalinks from documents into config ([ref])
  * Improve collections docs ([ref])
  * Fix [ref]: add gcc and make to the list of requirements ([ref])
  * Remove instructions to install Jekyll 2 on Windows ([ref])
  * Fix example URL inconsistency ([ref])
  * Replace backticks within HTML blocks with HTML tags ([ref])
  * Add jekyll-migrate-permalink ([ref])
  * Fix bad config YAML in collections example ([ref])
  * Bring documentation on 'Directory Structure' up-to-date ([ref])
  * Fixed typo ([ref])
  * use backticks for Gemfile for consistency since in the next sentence … ([ref])
  * Update Core team list in the README file ([ref])
  * Improve Permalinks documentation. ([ref])
  * Fix typo in Variables doc page ([ref])
  * Fix a couple of typos in the docs ([ref])
  * Update windows.md ([ref])
  * Improve permalinks docs ([ref])
  * Document --unpublished build option ([ref])
  * Improve pages docs ([ref])
  * Added new includes.md topic to docs ([ref])
  * Replace a dead link with a web-archived one ([ref])
  * Remove duplicate paragraph. ([ref])
  * Addition of a sample "typical post" ([ref])
  * Fix a minor grammatical mistake on themes' document ### -dev ([ref])
  * Correct comments in data_reader.rb ([ref])
  * Add jekyll-pre-commit to plugins list ([ref])
  * Update quickstart.md ([ref])
  * Correct minor typo ([ref])
  * Fix a markdown link to look properly on the web ([ref])
  * Info about the help command usage ([ref])
  * Add missing merge labels for jekyllbot ([ref])
  * Fix broken links in documentation ([ref])
  * Docs: add `match_regex` and `replace_regex` filters ([ref])
  * Got that diaper money? ([ref])
  * Sort content by popularity using Google Analytics ([ref])
  * Rework CI doc to include multiple providers. ([ref])
  * Improve theme docs ([ref])
  * Add mention of classifier-reborn for LSI ([ref])
  * Added note about --blank flag ([ref])
  * Fixed inaccuracy in "Built-in permalink styles" docs ([ref])

## 3.3.1 / 2016-11-14

### Minor Enhancements

  * Collapse `gsub` for performance ([ref])
  * URL: warn if key doesn't exist in url drop ([ref])

### Bug Fixes

  * Fix typo in `theme_template` README ([ref])
  * Do not swallow all exceptions on render ([ref])
  * Site template: fixed `_config.yml` comment typo ([ref])
  * `jekyll new-theme` should specify Jekyll as a runtime dependency for the theme ([ref])
  * Be much more specific about ignoring specific vendored directories. ([ref])
  * Only warn about auto-regeneration bug on Bash On Windows. ([ref])
  * Allow permalink template to have underscores ([ref])

### Site Enhancements

  * Documentation: `link` Liquid tag  ([ref])
  * Updating install instruction link for Jekyll 3 on Windows ([ref])
  * Update normalize.css to v5.0.0 ([ref])
  * Add jekyll-data to the list of plugins ([ref])
  * Add info about checking version + updating ([ref])
  * Add jekyll-include-absolute-plugin to list of third-party plugins ([ref])
  * Remove jekyll-hook from deployment methods ([ref])
  * Update deployment-methods.md ([ref])
  * Ubuntu users should install ruby2.3-dev ([ref])
  * Remove Glynn as deployment option ([ref])
  * Fix broken forum link ([ref])
  * Move documentation to docs folder ([ref])
  * Fix broken links in CONTRIBUTING ([ref])
  * Update documentation on jekyllrb.com ([ref])
  * Fix HTML rendering ([ref])
  * Remove outdated deployment information ([ref])
  * no more invalid US-ASCII on lines 30 and 97 ([ref])
  * Add permalinks to docs in '/maintaining/' ([ref])
  * Add jekyll-pinboard to list of third-party plugins ([ref])
  * Fix formatting in 2-to-3.md ([ref])
  * Add two plugins to the plugins page ([ref])
  * Use site.baseurl before link and post_url tags ([ref])
  * Fix link to jekyll-pinboard plugin ([ref])
  * mention `docs` folder as a way to deploy on GitHub Pages ([ref])

### Development Fixes

  * fix rubocop errors on testing with Rubocop 0.44 ([ref])
  * script/test: add missing whitespace ([ref])
  * Restrict Rubocop version ([ref])
  * include a hashbang for all benchmark scripts & make them executable ([ref])
  * Update source in script/proof ([ref])
  * Collections.feature: conditional steps to have it pass on Windows ([ref])
  * Fix tests to get script/test to pass on Windows ([ref])

## 3.3.0 / 2016-10-06

### Minor Enhancements

  * Colorize interpolated output in logger.info ([ref])
  * Site template: exclude Gemfile and Gemfile.lock in site config ([ref])
  * Fix [ref]: Increase our ability to detect Windows. ([ref])
  * update gitignore template to ignore theme gems built by user ([ref])
  * Adds ability to link to all files ([ref])
  * Exclude vendor by default ([ref])
  * Add ThemeAssetsReader which reads assets from a theme ([ref])
  * Add bundle install to jekyll new command ([ref])
  * Add absolute_url and relative_url filters. ([ref])
  * Site template: remove `css/` from new site scaffolding ([ref])
  * Site template: Move contents of the index.html page to the 'home' layout ([ref])
  * Exclude node_modules by default ([ref])
  * Run hooks in priority order. ([ref])
  * Add `static_file.name` and `.basename` Liquid attributes ([ref])
  * set site.url in dev environment to `http://localhost:4000` ([ref])
  * Add support for indented link references on excerpt ([ref])

### Bug Fixes

  * Use jekyll-feed to generate the default site's RSS feed ([ref])
  * Site#configure_theme: do not set theme unless it's a string ([ref])
  * Convertible: set self.output in #render_all_layouts and #do_layout ([ref])
  * Only complain about `kramdown.coderay` if it is actually in the config ([ref])
  * Clarify documentation in theme gem's README template ([ref])
  * Allow underscore in highlighter language ([ref])
  * Site template: set empty url in config file by default ([ref])
  * Site template config: prepend 'jekyll serve' with 'bundle exec' ([ref])
  * Don't call `File.utime` for StaticFiles if it's a symlink ([ref])
  * Fix handling of non-ASCII characters in new `*_url` filters ([ref])
  * Remove autoload of Draft which no longer exists. ([ref])
  * Fix issue where Windows drive name is stripped from Jekyll.sanitized_path incorrectly ([ref])
  * Fix bug where `post_url` tag matched incorrect post with subdirectory ([ref])
  * Fix loading data from subdir with a period in name ([ref])
  * Revert Commands::Serve#server_address signature change. ([ref])

### Site Enhancements

  * Document `to_integer` and `inspect` filters ([ref])
  * Fix path in the prompt ([ref])
  * need subcommand build ([ref])
  * Add the Jekyll Cloudinary plugin ([ref])
  * Documentation : `new-theme` command ([ref])
  * Document `link` Liquid tag ([ref])
  * Remove mention of page for link tag in release post ([ref])
  * fixed typo ([ref])
  * Add missing comma ([ref])
  * Maintain aspect ratio with `height: auto;` ([ref])
  * Fix a link in deployment-methods.md ([ref])
  * Documentation: improve highlight in `Creating a theme` ([ref])
  * Bundler isn't installed by default ([ref])
  * Update troubleshooting documentation to include fix for issue with vendored gems ([ref])
  * Link `--lsi` option's description to Wikipedia docs on LSI ([ref])
  * Document `--profile` option on the configuration page ([ref])
  * Update homepage to sync with merge of [ref] ([ref])
  * Add post about Jekyll Admin initial release ([ref])
  * Replace liquid highlight tag with backticks ([ref])
  * Word update ([ref])
  * Site documentation section links always point to https://jekyllrb.com ([ref])
  * Missing `:site, :post_render` payload documentation on site ([ref])
  * Site: exclude README.md and .gitignore ([ref])
  * Add link to Staticman ([ref])
  * Update url for OpenShift ([ref])
  * Add help for missing static_file e.g. on heroku ([ref])
  * Add a line about updating theme-gems in the docs ([ref])
  * Explain how to copy a theme's files ([ref])
  * .md as default extension in examples ([ref])
  * Fix small typo in docs ([ref])
  * Add missing period to sentence in first paragraph. ([ref])
  * added jekyll-spotify plugin ([ref])
  * Add jekyll-menus to the list of plugins. ([ref])
  * macOS and one grammar fix ([ref])
  * Add documentation for `relative_url` and `absolute_url` ([ref])
  * Bugfix on logo in JSON-LD ([ref])
  * Fix Travis.ci documentation ([ref])
  * Update documentation regarding `bundle install` after `jekyll new` ([ref])
  * Replace classic box-sizing reset with inheritance reset ([ref])
  * Update Wikipedia YAML list link ([ref])
  * Add Jekyll 3.3 release post ([ref])

### Development Fixes

  * Update appveyor.yml and fix optional deps for Ruby x64 ([ref])
  * Improve tests for Jekyll::PluginManager ([ref])
  * Update Ruby versions in travis.yml ([ref])
  * Avoid installing unnecessary gems for site testing ([ref])
  * Proposal: Affinity teams and their captains ([ref])
  * Replace duplicate with positive local test in issue template ([ref])
  * Update AppVeyor config. ([ref])
  * Execute jekyll from clone instead of defined binary when running 'script/default-site' ([ref])
  * rubocop: lib/jekyll/document.rb complexity fixes ([ref])
  * Proxy a number of Convertible methods to Renderer ([ref])
  * Run executable for Cucumber via Ruby instead of Shell ([ref])
  * Appease Rubocop ([ref])
  * remove features' directories on windows with proper access ([ref])
  * `site_configuration.feature`: use UTC format in timezone ([ref])
  * swallow bundle output from `jekyll new` while in CI ([ref])
  * Add .editorconfig ([ref])

## 3.2.1 / 2016-08-02

### Bug Fixes

  * Include theme directories in default gemspec ([ref])
  * Fix for symlinked themes ([ref])
  * Layout: set `relative_path` without using Pathname ([ref])

### Development Fixes

  * Add test to build the default site ([ref])
  * script/default-site: specify `BUNDLE_GEMFILE` for new site ([ref])
  * script/default-site: read Jekyll source from local clone ([ref])

### Site Enhancements

  * Enable site excerpts ([ref])
  * Initial 404 page ([ref])
  * Remove the "this feature is unreleased" warning from the theme docs ([ref])
  * Future True on GitHub Pages note ([ref])
  * Minor updates and corrections ([ref])
  * index.html: update instructions to require bundler  ([ref])
  * docs/quickstart: update instructions to require bundler ([ref])

## 3.2.0 / 2016-07-26

### Minor Enhancements

  * Stop testing with Ruby 2.0.x EOL ([ref])
  * Allow collections to have documents that have no file extension ([ref])
  * Add size property to `group_by` result ([ref])
  * Site Template: Removed unnecessary nesting from `_base.scss` ([ref])
  * Adding a debug log statement for skipped future documents. ([ref])
  * Site Template: Changed main `<div>` to `<main>` and added accessibility info ([ref])
  * Add array support to `where` filter ([ref])
  * 'jekyll clean': also remove .sass-cache ([ref])
  * Clean up `Tags::PostUrl` a bit, including better errors and date parsing ([ref])
  * Use `String#encode` for `xml_escape` filter instead of `CGI.escapeHTML` ([ref])
  * Add `show_dir_listing` option for serve command and fix index file names ([ref])
  * Site Template: write a Gemfile which is educational to the new site ([ref])
  * Site template: add explanation of site variables in the example `_config.yml` ([ref])
  * Adds `link` Liquid tag to make generation of URLs easier ([ref])
  * Allow static files to be symlinked in unsafe mode or non-prod environments ([ref])
  * Add `:after_init` hook & add `Site#config=` to make resetting config easy ([ref])
  * DocumentDrop: add `#<=>` which sorts by date (falling back to path) ([ref])
  * Add a `where_exp` filter for filtering by expression ([ref])
  * Globalize Jekyll's Filters. ([ref])
  * Gem-based themes ([ref])
  * Allow symlinks if they point to stuff inside `site.source` ([ref])
  * Update colorator dependency to v1.x ([ref])
  * Move EntryFilter to use Pathutil & fix `glob_include?` ([ref])
  * Add 'jekyll new-theme' command to help users get up and running creating a theme ([ref])
  * `markdownify` and `smartify` should convert input to string before conversion ([ref])
  * Run `Site#generate` for 'jekyll doctor' to catch plugin issues ([ref])
  * Add `normalize_whitespace` filter ([ref])
  * Move bin/jekyll to exe/jekyll to prevent collision with binstubs ([ref])
  * Cleaning up site template & theme updates. ([ref])
  * Add fetch method to Drops ([ref])
  * Extract tag name to class method ([ref])
  * check if relative URL contains a colon ([ref])
  * Enable strict (or lax) liquid parsing via a config variable. ([ref])
  * Add filter: `to_integer` ([ref])
  * watcher: pass site instance to watch plugin ([ref])
  * Show liquid warnings. ([ref])
  * Add `--baseurl` to `build` subcommand ([ref])

### Bug Fixes

  * Site Template: Added a default lang attribute ([ref])
  * Site template: Escape title and description where it is used in HTML ([ref])
  * `Document#date`: drafts which have no date should use source file mtime ([ref])
  * `Filters#time`: clone an input Time so as to be non-destructive ([ref])
  * Doctor: fix issue where `--config` wasn't a recognized flag ([ref])
  * Ensures `related_posts` are only set for a post ([ref])
  * `EntryFilter#special?`: ignore filenames which begin with `~` ([ref])
  * Cleaner: `keep_files` should only apply to the beginning of paths, not substrings with index > 0 ([ref])
  * Use SSLEnable instead of EnableSSL and make URL HTTPS. ([ref])
  * convertible: use `Document::YAML_FRONT_MATTER_REGEXP` to parse transformable files ([ref])
  * Example in the site template should be IANA-approved example.com ([ref])
  * 3.2.x/master: Fix defaults for Documents (posts/collection docs) ([ref])
  * Don't rescue LoadError or bundler load errors for Bundler. ([ref])
  * `Serve.process` should receive same config as `Build.process` ([ref])
  * Prevent reset of page in Liquid payload right before rendering layouts ([ref])
  * Add missing fields to ExcerptDrop ([ref])
  * Stringify configuration overrides before first use ([ref])
  * hooks: move `after_init` hook call at the end of `Site#initialize` ([ref])
  * filters: raise error if no input given to date filters ([ref])
  * `where_exp` filter should filter posts ([ref])

### Forward Ports

  * From v3.1.4: Add ExcerptDrop and remove excerpt's ability to refer to itself in Liquid ([ref])
  * From v3.1.4: Configuration permalink fix and addition of Configuration.from and sorting `site.collections` by label ([ref])
  * From v3.1.4: Fix `{{ layout }}` oddities (proper inheritance & fixing overflow of old data) ([ref])
  * From v3.1.5: Sort the results of the `require_all` glob ([ref])
  * From v3.1.6: Add ability to render drops as JSON ([ref])

### Development Fixes

  * Add project maintainer profile links ([ref])
  * Fix state leakage in Kramdown test ([ref])
  * Unify method for copying special files from repo to site ([ref])
  * Refresh the contributing file ([ref])
  * change smartify doc from copy/paste of markdownify doc ([ref])
  * Update Rake & disable warnings when running tests ([ref])
  * Fix many warnings ([ref])
  * Don't blindly assume the last system when determining "open" cmd ([ref])
  * Fix "locally" typo in contributing documentation ([ref])
  * Update Rubocop rules ([ref])
  * Flesh out the issue template to be much more detailed ([ref])
  * Fixing rubocop offenses in lib/jekyll/cleaner.rb ([ref])
  * Update `jekyll/commands*` to pass rubocop rules ([ref])
  * Clean up many test files to pass Rubocop rules ([ref])
  * Rubocop cleanup for some utils and further test files ([ref])
  * Rubocop: Low hanging fruit ([ref])
  * Rubocop: `Drop` changes from v3.1 forward-ports ([ref])
  * Rubocop: cleanup for misc files ([ref])
  * Rubocop: Stevenson ([ref])
  * Rubocop: lib/jekyll/entry_filter.rb ([ref])
  * Rubocop: `test/*` ([ref])
  * Rubocop: features ([ref])
  * Rubocop: Liquid renderer ([ref])
  * Rubocop: converters ([ref])
  * Rubocop: Site Drop ([ref])
  * Rubocop: tags ([ref])
  * Rubocop: Readers ([ref])
  * rubocop: jekyll/lib/frontmatter_defaults.rb ([ref])
  * rubocop: features/step_definitions.rb ([ref])
  * Rubocop theme and url jekyll libs ([ref])
  * Rubocop jekyll.rb ([ref])
  * Rubocop: use %r for all regular expressions. ([ref])
  * Cleanup and make misc files compliant with Rubocop. ([ref])
  * Rubocop: jekyll/lib/site.rb ([ref])
  * Add timings for each scenario in cucumber & print worst offenders ([ref])
  * rubocop: jekyll/lib/filters.rb ([ref])
  * Fix rubocop offenses in exe/jekyll ([ref])
  * Rubocop: lib/jekyll/command.rb ([ref])
  * rubocop: lib/jekyll/static_file.rb ([ref])
  * rubocop: lib/jekyll/utils.rb ([ref])
  * rubocop: lib/jekyll/regenerator.rb ([ref])
  * rubocop: lib/jekyll/configuration.rb ([ref])
  * rubocop: lib/jekyll/renderer.rb style fixes ([ref])
  * rubocop: lib/jekyll/convertible.rb style fixes ([ref])
  * rubocop: lib/jekyll/document.rb style fixes ([ref])
  * Remove ruby-head from Travis matrix & fix jruby failures ([ref])
  * Remove useless statement from Configuration test ([ref])
  * Change baseurl to example.com for some test cases ([ref])
  * use activesupport < 5 if we are on a Ruby < 2.2.2 ([ref])
  * Internal documentation for working on Jekyll ([ref])
  * rubocop: lib/jekyll/collection.rb ([ref])
  * tests: Typo fixes. ([ref])
  * Normalize yml files. ([ref])
  * Whitespace cleanup. ([ref])
  * Add AppVeyor support. ([ref])
  * appveyor.yml: drop Ruby 2.0.0. ([ref])
  * Fix indentation in benchmark ([ref])
  * Style fixes for Rubocop 0.42.0 - var == 0 becomes var.zero? - when defining method_missing, also define respond_to_missing? ([ref])

### Site Enhancements

  * Add jekyll-seo-tag, jekyll-avatar, and jekyll-sitemap to the site ([ref])
  * Add Google search query to /docs/help/ ([ref])
  * Upgrading, documentation ([ref])
  * Add 'view source' entry ([ref])
  * Add jekyll-video-embed to list of third-party plugins. ([ref])
  * Adding Aerobatic to list of deployment options ([ref])
  * Update documentation: HTMLProofer CLI command ([ref])
  * Document that subdirectories of `_posts` are no longer categories ([ref])
  * Update continuous-integration docs with sudo: false information ([ref])
  * Blog post on refreshed contributing file and new affinity teams ([ref])
  * Fixes typo on collections ([ref])
  * Documentation: future option also works for collections ([ref])
  * Additional package needed for Fedora 23 Workspace ([ref])
  * Fix typo on Chocolatey name in Windows documentation ([ref])
  * Use the correct URL, Fixes [ref] ([ref])
  * Add jekyll-paspagon plugin ([ref])
  * Bold-italicize note in assets documentation about needing front matter ([ref])
  * Highlight the `script/` calls in the Contributing documentation ([ref])
  * Add Hawkins to the list of third-party plugins ([ref])
  * Fix a typo in pagination doc ([ref])
  * Switch second GitHub Pages link to HTTPS ([ref])
  * Explain data file format requirements more clearly in documentation ([ref])
  * Add jekyll-i18n_tags to list of third-party plugins ([ref])
  * Remove Leonard Lamprecht's website from Sites page ([ref])
  * Updates documentation for collections to include `date` property ([ref])
  * Added an explicit rerun note to configuration.md, defaults section ([ref])
  * Update Rack-Jekyll Heroku deployment blog post url ([ref])
  * Added missing single quote on rsync client side command ([ref])
  * Organize Form Platforms-as-a-Service into unified list & add FormSpree.io ([ref])
  * Fixed typo on Configuration page ([ref])
  * Update FormKeep URL on the Resources doc ([ref])
  * site: use liquid & reduce some whitespace noise ([ref])
  * Add jekyll-breadcrumbs to list of third-party plugins ([ref])
  * Added Pug converter to list of third-party plugins ([ref])
  * Add jekyll-ideal-image-slider to list of third-party plugins ([ref])
  * Add Jekyll Tips and the Cheatsheet to the list of resources ([ref])
  * Removed extra `</p>` from `site/_docs/permalinks.md` ([ref])
  * Add pubstorm deployment instructions to docs ([ref])
  * Corrected pagination docs for hidden: true feature ([ref])
  * Remove a Broken Link for Refheap Plugin ([ref])
  * Instructions on how to install github-gem on Windows ([ref])
  * Minor tweak to fix missing apostrophe ([ref])
  * Instructions on how to install github-gem on Windows (v2) ([ref])
  * Fix inaccurate HTTP response header field name ([ref])
  * Add post about GSoC project ([ref])
  * Link to the HTML page instead of Markdown ([ref])
  * Update normalize.css to v4.0.0. ([ref])
  * Add jekyll-tags-list-plugin to list of third-party plugins ([ref])
  * Windows docs: Command needs to be called from blog path ([ref])
  * Update text to be consistent with example ([ref])
  * Update template links to point to core Liquid site ([ref])
  * Add generator-jekyllized to third-party plugins ([ref])
  * Add Jekyll Art Gallery generator plugin to list of third-party plugins ([ref])
  * Add Formingo to the list of Jekyll form SaaS ([ref])
  * Highlight help nav item when navigated to. ([ref])
  * Update normalize.css to v4.2.0. ([ref])
  * Updates html-proofer code ([ref])
  * Jekyll Community ([ref])
  * Typo in documentation file templates.md ([ref])
  * Slightly, improve PNG compression. ([ref])
  * docs: add jekyll-maps plugin reference ([ref])
  * docs: fix link to plugins page source ([ref])
  * Update the configuration docs to match the code ([ref])
  * Removed confusing word repetition. ([ref])
  * Add a note about script/fmt ([ref])

## 3.1.6 / 2016-05-19

### Bug Fixes

  * Add ability to `jsonify` Drops such that, e.g. `site | jsonify`, works. ([ref])

## 3.1.5 / 2016-05-18

### Bug Fixes

  * Sort the results of the `require_all` glob (affects Linux only). ([ref])

## 3.1.4 / 2016-05-18

### Bug Fixes

  * Add `ExcerptDrop` and remove excerpt's ability to refer to itself in Liquid ([ref])
  * Configuration permalink fix where `collections.posts.permalink` inherits properly from `permalink` only when it doesn't exist ([ref])
  * Add `Configuration.from` to make it easier to build configs from just a hash
  * Sorting `site.collections` in Liquid by label ([ref])
  * Fix bug where `layout` in Liquid would inherit from previously-rendered layouts' metadatas ([ref])
  * Fix bug where `layout` in Liquid would override in the wrong direction (more-specific layouts' data were overwritten by their parent layouts' data; this has now been reversed) ([ref])

## 3.1.3 / 2016-04-18

  * Fix defaults for Documents to lookup defaults based on `relative_path` instead of `url` ([ref])
  * Use SSLEnable instead of EnableSSL and make URL HTTPS (WEBrick) ([ref])

## 3.1.2 / 2016-02-19

### Minor Enhancements

  * Include `.rubocop.yml` in Gem ([ref])
  * `LiquidRenderer#parse`: parse with line numbers. ([ref])
  * Add consistency to the no-subcommand deprecation message ([ref])

### Bug Fixes

  * Fix syntax highlighting in kramdown by making `@config` accessible in the Markdown converter. ([ref])
  * `Jekyll.sanitized_path`: sanitizing a questionable path should handle tildes ([ref])
  * Fix `titleize` so already capitalized words are not dropped ([ref])
  * Permalinks which end in a slash should always output HTML ([ref])

### Development Fixes

  * Require at least cucumber version 2.1.0 ([ref])

### Site Enhancements

  * Add jekyll-toc plugin ([ref])
  * Docs: Quickstart - added documentation about the `--force` option ([ref])
  * Fix broken links to the Code of Conduct ([ref])
  * Upgrade notes: mention trailing slash in permalink; fixes [ref] ([ref])
  * Add hooks to the plugin categories toc ([ref])
  * Jekyll 3 requires newer version of Ruby. ([ref])
  * Fix typo in upgrading docs ([ref])
  * Add note about upgrading documentation on jekyllrb.com/help/ ([ref])
  * Update Rake link ([ref])
  * Update & prune the short list of example sites ([ref])
  * Added amp-jekyll plugin to plugins docs ([ref])
  * A few grammar fixes ([ref])
  * Correct a couple mistakes in structure.md ([ref])

## 3.1.1 / 2016-01-29

### Meta

  * Update the Code of Conduct to the latest version ([ref])

### Bug Fixes

  * `Page#dir`: ensure it ends in a slash ([ref])
  * Add `Utils.merged_file_read_opts` to unify reading & strip the BOM ([ref])
  * `Renderer#output_ext`: honor folders when looking for ext ([ref])

### Development Fixes

  * Suppress stdout in liquid profiling test ([ref])

## 3.1.0 / 2016-01-23

### Minor Enhancements

  * Use `Liquid::Drop`s instead of `Hash`es in `#to_liquid` ([ref])
  * Add 'sample' Liquid filter Equivalent to Array#sample functionality ([ref])
  * Cache parsed include file to save liquid parsing time. ([ref])
  * Slightly speed up url sanitization and handle multiples of ///. ([ref])
  * Print debug message when a document is skipped from reading ([ref])
  * Include tag should accept multiple variables in the include name ([ref])
  * Add `-o` option to serve command which opens server URL ([ref])
  * Add CodeClimate platform for better code quality. ([ref])
  * General improvements for WEBrick via jekyll serve such as SSL & custom headers ([ref], [ref])
  * Add a default charset to content-type on webrick. ([ref])
  * Switch `PluginManager` to use `require_with_graceful_fail` for better UX ([ref])
  * Allow quoted date in front matter defaults ([ref])
  * Add a Jekyll doctor warning for URLs that only differ by case ([ref])
  * drops: create one base Drop class which can be set as mutable or not ([ref])
  * drops: provide `#to_h` to allow for hash introspection ([ref])
  * Shim subcommands with indication of gem possibly required so users know how to use them ([ref])
  * Add smartify Liquid filter for SmartyPants ([ref])
  * Raise error on empty permalink ([ref])
  * Refactor Page#permalink method ([ref])

### Bug Fixes

  * Pass build options into `clean` command ([ref])
  * Allow users to use .htm and .xhtml (XHTML5.) ([ref])
  * Prevent Shell Injection. ([ref])
  * Convertible should make layout data accessible via `layout` instead of `page` ([ref])
  * Avoid using `Dir.glob` with absolute path to allow special characters in the path ([ref])
  * Handle empty config files ([ref])
  * Rename `@options` so that it does not impact Liquid. ([ref])
  * utils/drops: update Drop to support `Utils.deep_merge_hashes` ([ref])
  * Make sure jekyll/drops/drop is loaded first. ([ref])
  * Convertible/Page/Renderer: use payload hash accessor & setter syntax for backwards-compatibility ([ref])
  * Drop: fix hash setter precedence ([ref])
  * utils: `has_yaml_header?` should accept files with extraneous spaces ([ref])
  * Escape html from site.title and page.title in site template ([ref])
  * Allow custom file extensions if defined in `permalink` front matter ([ref])
  * Fix deep_merge_hashes! handling of drops and hashes ([ref])
  * Page should respect output extension of its permalink ([ref])
  * Disable auto-regeneration when running server detached ([ref])
  * Drop#: only use public_send for keys in the content_methods array ([ref])
  * Extract title from filename successfully when no date. ([ref])

### Development Fixes

  * `jekyll-docs` should be easily release-able ([ref])
  * Allow use of Cucumber 2.1 or greater ([ref])
  * Modernize Kramdown for Markdown converter. ([ref])
  * Change TestDoctorCommand to JekyllUnitTest... ([ref])
  * Create namespaced rake tasks in separate `.rake` files under `lib/tasks` ([ref])
  * markdown: refactor for greater readability & efficiency ([ref])
  * Fix many Rubocop style errors ([ref])
  * Fix spelling of "GitHub" in docs and history ([ref])
  * Reorganize and cleanup the Gemfile, shorten required depends. ([ref])
  * Remove script/rebund. ([ref])
  * Implement codeclimate platform ([ref])
  * Remove ObjectSpace dumping and start using inherited, it's faster. ([ref])
  * Add script/travis so all people can play with Travis-CI images. ([ref])
  * Move Cucumber to using RSpec-Expectations and furthering JRuby support. ([ref])
  * Rearrange Cucumber and add some flair. ([ref])
  * Remove old FIXME ([ref])
  * Clean up the Gemfile (and keep all the necessary dependencies) ([ref])

### Site Enhancements

  * Add three plugins to directory ([ref])
  * Add upgrading docs from 2.x to 3.x ([ref])
  * Add `protect_email` to the plugins index. ([ref])
  * Add `jekyll-deploy` to list of third-party plugins ([ref])
  * Clarify plugin docs ([ref])
  * Add Kickster to deployment methods in documentation ([ref])
  * Add DavidBurela's tutorial for Windows to Windows docs page ([ref])
  * Change GitHub code block to highlight tag to avoid it overlaps parent div ([ref])
  * Update FormKeep link to be something more specific to Jekyll ([ref])
  * Remove example Roger Chapman site, as the domain doesn't exist ([ref])
  * Added configuration options for `draft_posts` to configuration docs ([ref])
  * Fix checklist in `_assets.md` ([ref])
  * Add Markdown examples to Pages docs ([ref])
  * Add jekyll-paginate-category to list of third-party plugins ([ref])
  * Add `jekyll-responsive_image` to list of third-party plugins ([ref])
  * Add `jekyll-commonmark` to list of third-party plugins ([ref])
  * Add documentation for incremental regeneration ([ref])
  * Add note about removal of relative permalink support in upgrading docs ([ref])
  * Add Pro Tip to use front matter variable to create clean URLs ([ref])
  * Fix grammar in the documentation for posts. ([ref])
  * Add documentation for smartify Liquid filter ([ref])
  * Fixed broken link to blog on using mathjax with jekyll ([ref])
  * Documentation: correct reference in Precedence section of Configuration docs ([ref])
  * Add a contributor's guide to github-pages doc page ([ref])
  * Added the Wordpress2Jekyll Wordpress plugin ([ref])
  * Add Contentful Extension to list of third-party plugins ([ref])
  * Correct Minor spelling error ([ref])

## 3.0.5 / 2016-04-26

  * Remove call to `#backwards_compatibilize` in `Configuration.from` ([ref])

## 3.0.4 / 2016-04-18

  * Fix defaults for Documents to lookup defaults based on `relative_path` instead of `url` ([ref])
  * Configuration: allow users to specify a `collections.posts.permalink` directly without `permalink` clobbering it ([ref])

## 3.0.3 / 2016-02-08

### Bug Fixes

  * Fix extension weirdness with folders ([ref])
  * EntryFilter: only include 'excluded' log on excluded files ([ref])
  * `Jekyll.sanitized_path`: escape tildes before sanitizing a questionable path ([ref])
  * `LiquidRenderer#parse`: parse with line numbers ([ref])
  * `Document#<=>`: protect against nil comparison in dates. ([ref])

## 3.0.2 / 2016-01-20

### Bug Fixes

  * Document: throw a useful error when an invalid date is given ([ref])

## 3.0.1 / 2015-11-17

### Bug Fixes

  * Document: only superdirectories of the collection are categories ([ref])
  * `Convertible#render_liquid` should use `render!` to cause failure on bad Liquid ([ref])
  * Don't generate `.jekyll-metadata` in non-incremental build ([ref])
  * Set `highlighter` config val to `kramdown.syntax_highlighter` ([ref])
  * Align hooks implementation with documentation ([ref])
  * Fix the deprecation warning in the doctor command ([ref])
  * Fix case in `:title` and add `:slug` which is downcased ([ref])

### Development Fixes

  * Fix test warnings when doing rake {test,spec} or script/test ([ref])

### Site Enhancements

  * Update normalize.css to v3.0.3. ([ref])
  * Update Font Awesome to v4.4.0. ([ref])
  * Adds a note about installing the jekyll-gist gem to make gist tag work ([ref])
  * Align hooks documentation with implementation ([ref])
  * Add Jekyll Flickr Plugin to the list of third party plugins ([ref])
  * Remove link to now-deleted blog post ([ref])
  * Update the liquid syntax in the pagination docs ([ref])
  * Add jekyll-language-plugin to plugins.md ([ref])
  * Updated to reflect feedback in [ref] ([ref])
  * Clarify assets.md based on feedback of [ref] ([ref])
  * Re-correct the liquid syntax in the pagination docs ([ref])

## 3.0.0 / 2015-10-26

### Major Enhancements

  * Liquid profiler (i.e. know how fast or slow your templates render) ([ref])
  * Incremental regeneration ([ref])
  * Add Hooks: a new kind of plugin ([ref])
  * Upgrade to Liquid 3.0.0 ([ref])
  * `site.posts` is now a Collection instead of an Array ([ref])
  * Add basic support for JRuby (commit: 0f4477)
  * Drop support for Ruby 1.9.3. ([ref])
  * Support Ruby v2.2 ([ref])
  * Support RDiscount 2 ([ref])
  * Remove most runtime deps ([ref])
  * Move to Rouge as default highlighter ([ref])
  * Mimic GitHub Pages `.html` extension stripping behavior in WEBrick ([ref])
  * Always include file extension on output files ([ref])
  * Improved permalinks for pages and collections ([ref])
  * Sunset (i.e. remove) Maruku ([ref])
  * Remove support for relative permalinks ([ref])
  * Iterate over `site.collections` as an array instead of a hash. ([ref])
  * Adapt StaticFile for collections, config defaults ([ref])
  * Add a Code of Conduct for the Jekyll project ([ref])
  * Added permalink time variables ([ref])
  * Add `--incremental` flag to enable incremental regen (disabled by default) ([ref])

### Minor Enhancements

  * Deprecate access to Document#data properties and Collection#docs methods ([ref])
  * Sort static files just once, and call `site_payload` once for all collections ([ref])
  * Separate `jekyll docs` and optimize external gem handling ([ref])
  * Improve `Site#getConverterImpl` and call it `Site#find_converter_instance` ([ref])
  * Use relative path for `path` Liquid variable in Documents for consistency ([ref])
  * Generalize `Utils#slugify` for any scripts ([ref])
  * Added basic microdata to post template in site template ([ref])
  * Store log messages in an array of messages. ([ref])
  * Allow collection documents to override `output` property in front matter ([ref])
  * Keep file modification times between builds for static files ([ref])
  * Only downcase mixed-case categories for the URL ([ref])
  * Added per post `excerpt_separator` functionality ([ref])
  * Allow collections YAML to end with three dots ([ref])
  * Add mode parameter to `slugify` Liquid filter ([ref])
  * Perf: `Markdown#matches` should avoid regexp ([ref])
  * Perf: Use frozen regular expressions for `Utils#slugify` ([ref])
  * Split off Textile support into jekyll-textile-converter ([ref])
  * Improve the navigation menu alignment in the site template on small screens ([ref])
  * Show the regeneration time after the initial generation ([ref])
  * Site template: Switch default font to Helvetica Neue ([ref])
  * Make the `include` tag a teensy bit faster. ([ref])
  * Add `pkill -f jekyll` to ways to kill. ([ref])
  * Site template: collapsed, variable-driven font declaration ([ref])
  * Site template: Don't always show the scrollbar in code blocks ([ref])
  * Site template: Remove undefined `text` class from `p` element ([ref])
  * Site template: Optimize text rendering for legibility ([ref])
  * Add `draft?` method to identify if Post is a Draft & expose to Liquid ([ref])
  * Write regeneration metadata even on full rebuild ([ref])
  * Perf: Use `String#end_with?("/")` instead of regexp when checking paths ([ref])
  * Docs: document 'ordinal' built-in permalink style ([ref])
  * Upgrade liquid-c to 3.x ([ref])
  * Use consistent syntax for deprecation warning ([ref])
  * Added build --destination and --source flags ([ref])
  * Site template: remove unused `page.meta` attribute ([ref])
  * Improve the error message when sorting null objects ([ref])
  * Added liquid-md5 plugin ([ref])
  * Documentation: RR replaced with RSpec Mocks ([ref])
  * Documentation: Fix subpath. ([ref])
  * Create 'tmp' dir for test_tags if it doesn't exist ([ref])
  * Extract reading of data from `Site` to reduce responsibilities. ([ref])
  * Removed the word 'Jekyll' a few times from the comments ([ref])
  * `bin/jekyll`: with no args, exit with exit code 1 ([ref])
  * Incremental build if destination file missing ([ref])
  * Static files `mtime` liquid should return a `Time` obj ([ref])
  * Use `Jekyll::Post`s for both LSI indexing and lookup. ([ref])
  * Add `charset=utf-8` for HTML and XML pages in WEBrick ([ref])
  * Set log level to debug when verbose flag is set ([ref])
  * Added a mention on the Gemfile to complete the instructions ([ref])
  * Perf: Cache `Document#to_liquid` and invalidate where necessary ([ref])
  * Perf: `Jekyll::Cleaner#existing_files`: Call `keep_file_regex` and `keep_dirs` only once, not once per iteration ([ref])
  * Omit jekyll/jekyll-help from list of resources. ([ref])
  * Add basic `jekyll doctor` test to detect fsnotify (OSX) anomalies. ([ref])
  * Added talk.jekyllrb.com to "Have questions?" ([ref])
  * Performance: Sort files only once ([ref])
  * Performance: Marshal metadata ([ref])
  * Upgrade highlight wrapper from `div` to `figure` ([ref])
  * Upgrade mime-types to `~> 2.6` ([ref])
  * Update windows.md with Ruby version info ([ref])
  * Make the directory for includes configurable ([ref])
  * Rename directory configurations to match `*_dir` convention for consistency ([ref])
  * Internal: trigger hooks by owner symbol ([ref])
  * Update MIME types from mime-db ([ref])
  * Add header to site template `_config.yml` for clarity & direction ([ref])
  * Site template: add timezone offset to post date front matter ([ref])
  * Make a constant for the regex to find hidden files ([ref])
  * Site template: refactor github & twitter icons into includes ([ref])
  * Site template: add background to Kramdown Rouge-ified backtick code blocks ([ref])

### Bug Fixes

  * `post_url`: fix access deprecation warning & fix deprecation msg ([ref])
  * Perform jekyll-paginate deprecation warning correctly. ([ref])
  * Make permalink parsing consistent with pages ([ref])
  * `time()`pre-filter method should accept a `Date` object ([ref])
  * Remove unneeded end tag for `link` in site template ([ref])
  * Kramdown: Use `enable_coderay` key instead of `use_coderay` ([ref])
  * Unescape `Document` output path ([ref])
  * Fix nav items alignment when on multiple rows ([ref])
  * Highlight: Only Strip Newlines/Carriage Returns, not Spaces ([ref])
  * Find variables in front matter defaults by searching with relative file path. ([ref])
  * Allow variables (e.g `:categories`) in front matter permalinks ([ref])
  * Handle nil URL placeholders in permalinks ([ref])
  * Template: Fix nav items alignment when in "burger" mode ([ref])
  * Template: Remove `!important` from nav SCSS introduced in [ref] ([ref])
  * The `:title` URL placeholder for collections should be the filename slug. ([ref])
  * Trim the generate time diff to just 3 places past the decimal place ([ref])
  * The highlight tag should only clip the newlines before and after the *entire* block, not in between ([ref])
  * highlight: fix problem with linenos and rouge. ([ref])
  * `Site#read_data_file`: read CSV's with proper file encoding ([ref])
  * Ignore `.jekyll-metadata` in site template ([ref])
  * Template: Point documentation link to the documentation pages ([ref])
  * Removed the trailing slash from the example `/blog` baseurl comment ([ref])
  * Clear the regenerator cache every time we process ([ref])
  * Readd (bring back) minitest-profile ([ref])
  * Add WOFF2 font MIME type to Jekyll server MIME types ([ref])
  * Be smarter about extracting the extname in `StaticFile` ([ref])
  * Process metadata for all dependencies ([ref])
  * Show error message if the front matter on a page/post is invalid. ([ref])
  * Upgrade redcarpet to 3.2 (Security fix: [ref]) ([ref])
  * Create #mock_expects that goes directly to RSpec Mocks. ([ref])
  * Open `.jekyll-metadata` in binary mode to read binary Marshal data ([ref])
  * Incremental regeneration: handle deleted, renamed, and moved dependencies ([ref])
  * Fix typo on line 19 of pagination.md ([ref])
  * Fix it so that 'blog.html' matches 'blog.html' ([ref])
  * Remove occasionally-problematic `ensure` in `LiquidRenderer` ([ref])
  * Fixed an unclear code comment in site template SCSS ([ref])
  * Fix reading of binary metadata file ([ref])
  * Remove var collision with site template header menu iteration variable ([ref])
  * Change non-existent `hl_linenos` to `hl_lines` to allow passthrough in safe mode ([ref])
  * Add missing flag to disable the watcher ([ref])
  * Update CI guide to include more direct explanations of the flow ([ref])
  * Set `future` to `false` in the default config ([ref])
  * filters: `where` should compare stringified versions of input & comparator ([ref])
  * Read build options for `jekyll clean` command ([ref])
  * Fix [ref]: Use Gem::Version to compare versions, not `>`.
  * Abort if no subcommand. Fixes confusing message. ([ref])
  * Whole-post excerpts should match the post content ([ref])
  * Change default font weight to 400 to fix bold/strong text issues ([ref])
  * Document: Only auto-generate the excerpt if it's not overridden ([ref])
  * Utils: `deep_merge_hashes` should also merge `default_proc` (45f69bb)
  * Defaults: compare paths in `applies_path?` as `String`s to avoid confusion (7b81f00)

### Development Fixes

  * Remove loader.rb and "modernize" `script/test`. ([ref])
  * Improve the grammar in the documentation ([ref])
  * Update the LICENSE text to match the MIT license exactly ([ref])
  * Update rake task `site:publish` to fix minor bugs. ([ref])
  * Switch to shields.io for the README badges. ([ref])
  * Use `FileList` instead of `Dir.glob` in `site:publish` rake task ([ref])
  * Fix test script to be platform-independent ([ref])
  * Instead of symlinking `/tmp`, create and symlink a local `tmp` in the tests ([ref])
  * Fix some spacing ([ref])
  * Fix comment typo in `lib/jekyll/frontmatter_defaults.rb` ([ref])
  * Move all `regenerate?` checking to `Regenerator` ([ref])
  * Factor out a `read_data_file` call to keep things clean ([ref])
  * Proof the site with CircleCI. ([ref])
  * Update LICENSE to 2015. ([ref])
  * Upgrade tests to use Minitest ([ref])
  * Remove trailing whitespace ([ref])
  * Use `fixture_site` for Document tests ([ref])
  * Remove adapters deprecation warning ([ref])
  * Minor fixes to `url.rb` to follow GitHub style guide ([ref])
  * Minor changes to resolve deprecation warnings ([ref])
  * Convert remaining textile test documents to markdown ([ref])
  * Migrate the tests to use rspec-mocks ([ref])
  * Remove `activesupport` ([ref])
  * Added tests for `Jekyll:StaticFile` ([ref])
  * Force minitest version to 5.5.1 ([ref])
  * Update the way cucumber accesses Minitest assertions ([ref])
  * Add `script/rubyprof` to generate cachegrind callgraphs ([ref])
  * Upgrade cucumber to 2.x ([ref])
  * Update Kramdown. ([ref])
  * Updated the scripts shebang for portability ([ref])
  * Update JRuby testing to 9K ([3ab386f]([ref]))
  * Organize dependencies into dev and test groups. ([ref])
  * Contributing.md should refer to `script/cucumber` ([ref])
  * Update contributing documentation to reflect workflow updates ([ref])
  * Add script to vendor mime types ([ref])
  * Ignore .bundle dir in SimpleCov ([ref])

### Site Enhancements

  * Add 'info' labels to certain notes in collections docs ([ref])
  * Remove extra spaces, make the last sentence less awkward in permalink docs ([ref])
  * Update the permalinks documentation to reflect the updates for 3.0 ([ref])
  * Add blog post announcing Jekyll Help ([ref])
  * Add Jekyll Talk to Help page on site ([ref])
  * Change Ajax pagination resource link to use HTTPS ([ref])
  * Fixing the default host on docs ([ref])
  * Add `jekyll-thumbnail-filter` to list of third-party plugins ([ref])
  * Add link to 'Adding Ajax pagination to Jekyll' to Resources page ([ref])
  * Add a Resources link to tutorial on building dynamic navbars ([ref])
  * Semantic structure improvements to the post and page layouts ([ref])
  * Add new AsciiDoc plugin to list of third-party plugins. ([ref])
  * Specify that all transformable collection documents must contain front matter ([ref])
  * Assorted accessibility fixes ([ref])
  * Update configuration docs to mention `keep_files` for `destination` ([ref], [ref])
  * Break when we successfully generate nav link to save CPU cycles. ([ref])
  * Update usage docs to mention `keep_files` and a warning about `destination` cleaning ([ref])
  * Add logic to automatically generate the `next_section` and `prev_section` navigation items ([ref])
  * Some small fixes for the Plugins TOC. ([ref])
  * Added versioning comment to configuration file ([ref])
  * Add `jekyll-minifier` to list of third-party plugins ([ref])
  * Add blog post about the Jekyll meet-up ([ref])
  * Use `highlight` Liquid tag instead of the four-space tabs for code ([ref])
  * 3.0.0.beta1 release post ([ref])
  * Add `twa` to the list of third-party plugins ([ref])
  * Remove extra spaces ([ref])
  * Fix small grammar errors on a couple pages ([ref])
  * Fix typo on Templates docs page ([ref])
  * s/three/four for plugin type list ([ref])
  * Release jekyllrb.com as a locally-compiled site. ([ref])
  * Add a jekyllrb.com/help page which elucidates places from which to get help ([ref])
  * Remove extraneous dash on Plugins doc page which caused a formatting error ([ref])
  * Fix broken link to Jordan Thornquest's website. ([ref])
  * Change the link to an extension ([ref])
  * Fix Twitter link on the help page ([ref])
  * Fix wording in code snippet highlighting section ([ref])
  * Add a `/` to `paginate_path` in the Pagination documentation ([ref])
  * Add a link on all the docs pages to "Improve this page". ([ref])
  * Add jekyll-auto-image generator to the list of third-party plugins ([ref])
  * Replace link to the proposed `picture` element spec ([ref])
  * Add front matter date formatting information ([ref])
  * Improve consistency and clarity of plugins options note ([ref])
  * Add permalink warning to pagination docs ([ref])
  * Fix grammar in Collections docs API stability warning ([ref])
  * Restructure `excerpt_separator` documentation for clarity ([ref])
  * Fix accidental line break in collections docs ([ref])
  * Add information about the `.jekyll-metadata` file ([ref])
  * Document addition of variable parameters to an include ([ref])
  * Add `jekyll-files` to the list of third-party plugins. ([ref])
  * Define the `install` step in the CI example `.travis.yml` ([ref])
  * Expand collections documentation. ([ref])
  * Add the "warning" note label to excluding `vendor` in the CI docs page ([ref])
  * Upgrade pieces of the Upgrading guide for Jekyll 3 ([ref])
  * Showing how to access specific data items ([ref])
  * Clarify pagination works from within HTML files ([ref])
  * Add note to `excerpt_separator` documentation that it can be set globally ([ref])
  * Fix some names on Troubleshooting page ([ref])
  * Add `remote_file_content` tag plugin to list of third-party plugins ([ref])
  * Update the Redcarpet version on the Configuration page. ([ref])
  * Update the link in the welcome post to point to Jekyll Talk ([ref])
  * Update link for navbars with data attributes tutorial ([ref])
  * Add `jekyll-asciinema` to list of third-party plugins ([ref])
  * Update pagination example to be agnostic to first pagination dir ([ref])
  * Detailed instructions for rsync deployment method ([ref])
  * Add Jekyll Portfolio Generator to list of plugins ([ref])
  * Add `site.html_files` to variables docs ([ref])
  * Add Static Publisher tool to list of deployment methods ([ref])
  * Fix a few typos. ([ref])
  * Add `jekyll-youtube` to the list of third-party plugins ([ref])
  * Add Views Router plugin ([ref])
  * Update install docs (Core dependencies, Windows reqs, etc) ([ref])
  * Use Jekyll Feed for jekyllrb.com ([ref])
  * Add jekyll-umlauts to plugins.md ($3966)
  * Troubleshooting: fix broken link, add other mac-specific info ([ref])
  * Add a new site for learning purposes ([ref])
  * Added documentation for Jekyll environment variables ([ref])
  * Fix broken configuration documentation page ([ref])
  * Add troubleshooting docs for installing on El Capitan ([ref])
  * Add Lazy Tweet Embedding to the list of third-party plugins ([ref])
  * Add installation instructions for 2 of 3 options for plugins ([ref])
  * Add alternative jekyll gem installation instructions ([ref])
  * Fix a few typos and formatting problems. ([ref])
  * Fix pretty permalink example ([ref])
  * Note that `_config.yml` is not reloaded during regeneration ([ref])
  * Apply code block figure syntax to blocks in CONTRIBUTING ([ref])
  * Add jekyll-smartify to the list of third-party plugins ([ref])

## 2.5.3 / 2014-12-22

### Bug Fixes

  * When checking a Markdown extname, include position of the `.` ([ref])
  * Fix `jsonify` Liquid filter handling of boolean values ([ref])
  * Add comma to value of `viewport` meta tag ([ref])
  * Set the link type for the RSS feed to `application/rss+xml` ([ref])
  * Refactor `#as_liquid` ([ref])

### Development Fixes

  * Exclude built-in bundles from being added to coverage report ([ref])

### Site Enhancements

  * Add a contributor to the @jekyll/core team. :tada: ([ref])
  * Document the `-q` option for the `build` and `serve` commands ([ref])
  * Fix some minor typos/flow fixes in documentation website content ([ref])
  * Add `keep_files` to configuration documentation ([ref])
  * Repeat warning about cleaning of the `destination` directory ([ref])
  * Add jekyll-500px-embed to list of third-party plugins ([ref])
  * Simplified platform detection in Gemfile example for Windows ([ref])
  * Add the `jekyll-jalali` plugin added to the list of third-party plugins. ([ref])
  * Add Table of Contents to Troubleshooting page ([ref])
  * Add `inline_highlight` plugin to list of third-party plugins ([ref])
  * Add `jekyll-mermaid` plugin to list of third-party plugins ([ref])

## 2.5.2 / 2014-11-17

### Minor Enhancements

  * `post_url` should match `post.name` instead of slugs and dates ([ref])

### Bug Fixes

  * Fix bundle require for `:jekyll_plugins` ([ref])
  * Remove duplicate regexp phrase: `^\A` ([ref])
  * Remove duplicate `Conversion error:` message in `Convertible` ([ref])
  * Print full conversion error message in `Renderer#convert` ([ref])

### Site Enhancements

  * Change variable names in Google Analytics script ([ref])
  * Mention CSV files in the docs for data files ([ref])
  * Add trailing slash to `paginate_path` example. ([ref])
  * Get rid of noifniof (`excerpt_separator`) ([ref])
  * Sass improvements, around nesting mostly. ([ref])
  * Add webmentions.io plugin to the list of third-party plugins ([ref])
  * Add Sass mixins and use them. ([ref])
  * Slightly compress jekyll-sticker.jpg. ([ref])
  * Update gridism and separate out related but custom styles. ([ref])
  * Add remote-include plugin to list of third-party plugins ([ref])

## 2.5.1 / 2014-11-09

### Bug Fixes

  * Fix path sanitation bug related to Windows drive names ([ref])

### Development Fixes

  * Add development time dependencies on minitest and test-unit to gemspec for cygwin ([ref])
  * Use Travis's built-in caching. ([ref])

## 2.5.0 / 2014-11-06

### Minor Enhancements

  * Require gems in `:jekyll_plugins` Gemfile group unless `JEKYLL_NO_BUNDLER_REQUIRE` is specified in the environment. ([ref])
  * Centralize path sanitation in the `Site` object ([ref])
  * Allow placeholders in permalinks ([ref])
  * Allow users to specify the log level via `JEKYLL_LOG_LEVEL`. ([ref])
  * Fancy Indexing with WEBrick ([ref])
  * Allow Enumerables to be used with `where` filter. ([ref])
  * Meta descriptions in the site template now use `page.excerpt` if it's available ([ref])
  * Change indentation in `head.html` of site template to 2 spaces from 4 ([ref])
  * Use a `$content-width` variable instead of a fixed value in the site template CSS ([ref])
  * Strip newlines in site template `<meta>` description. ([ref])
  * Add link to atom feed in `head` of site template files ([ref])
  * Performance optimizations ([ref])
  * Use `Hash#each_key` instead of `Hash#keys.each` to speed up iteration over hash keys. ([ref])
  * Further minor performance enhancements. ([ref])
  * Add 'b' and 's' aliases for build and serve, respectively ([ref])

### Bug Fixes

  * Fix Rouge's RedCarpet plugin interface integration ([ref])
  * Remove `--watch` from the site template blog post since it defaults to watching in in 2.4.0 ([ref])
  * Fix code for media query mixin in site template ([ref])
  * Allow post URLs to have `.htm` extensions ([ref])
  * `Utils.slugify`: Don't create new objects when gsubbing ([ref])
  * The jsonify filter should deep-convert to Liquid when given an Array. ([ref])
  * Apply `jsonify` filter to Hashes deeply and effectively ([ref])
  * Use `127.0.0.1` as default host instead of `0.0.0.0` ([ref])
  * In the case that a Gemfile does not exist, ensure Jekyll doesn't fail on requiring the Gemfile group ([ref])

### Development Fixes

  * Fix a typo in the doc block for `Jekyll::URL.escape_path` ([ref])
  * Add integration test for `jekyll new --blank` in TestUnit ([ref])
  * Add unit test for `jekyll new --force` logic ([ref])
  * Update outdated comment for `Convertible#transform` ([ref])
  * Add Hakiri badge to README. ([ref])
  * Add some simple benchmarking tools. ([ref])

### Site Enhancements

  * `NOKOGIRI_USE_SYSTEM_LIBRARIES=true` **decreases** installation time. ([ref])
  * Add FormKeep to resources as Jekyll form backend ([ref])
  * Fixing a mistake in the name of the new Liquid tag ([ref])
  * Update Font Awesome to v4.2.0. ([ref])
  * Fix link to [ref] in 2.4.0 release post. ([ref])
  * Add Big Footnotes for Kramdown plugin to list of third-party plugins ([ref])
  * Remove warning regarding GHP use of singular types for front matter defaults ([ref])
  * Fix quote character typo in site documentation for templates ([ref])
  * Point Liquid links to Liquid’s GitHub wiki ([ref])
  * Add HTTP Basic Auth (.htaccess) plugin to list of third-party plugins ([ref])
  * (Minor) Grammar & `_config.yml` filename fixes ([ref])
  * Added `mathml.rb` to the list of third-party plugins. ([ref])
  * Add `--force_polling` to the list of configuration options ([ref])
  * Escape unicode characters in site CSS ([ref])
  * Add note about using the github-pages gem via pages.github.com/versions.json ([ref])
  * Update usage documentation to reflect 2.4 auto-enabling of `--watch`. ([ref])
  * Add `--skip-initial-build` to configuration docs ([ref])
  * Fix a minor typo in Templates docs page ([ref])
  * Add a ditaa-ditaa plugin under Other section on the Plugins page ([ref])
  * Add `build/serve -V` option to configuration documentation ([ref])
  * Add 'Jekyll Twitter Plugin' to list of third-party plugins ([ref])
  * Docs: Update normalize.css to v3.0.2. ([ref])
  * Fix typo in Continuous Integration documentation ([ref])
  * Clarify behavior of `:categories` in permalinks ([ref])

## 2.4.0 / 2014-09-09

### Minor Enhancements

  * Support a new `relative_include` tag ([ref])
  * Auto-enable watch on 'serve' ([ref])
  * Render Liquid in CoffeeScript files ([ref])
  * Array Liquid filters: `push`, `pop`, `unshift`, `shift` ([ref])
  * Add `:title` to collection URL template fillers ([ref])
  * Add support for CSV files in the `_data` directory ([ref])
  * Add the `name` variable to collection permalinks ([ref])
  * Add `inspect` liquid filter. ([ref])
  * Add a `slugify` Liquid filter ([ref])

### Bug Fixes

  * Use `Jekyll.sanitized_path` when adding static files to Collections ([ref])
  * Fix encoding of `main.scss` in site template ([ref])
  * Fix orientation bugs in default site template ([ref])

### Development Fixes

  * Update simplecov gem to 0.9 ([ref])
  * Remove `docs/` dir ([ref])
  * add class `<< self` idiom to `New` command ([ref])
  * Allow Travis to 'parallelize' our tests ([ref])
  * Fix test for Liquid rendering in Sass ([ref])
  * Fixing "vertycal" typo in site template's `_base.scss` ([ref])

### Site Enhancements

  * Document the `name` variable for collection permalinks ([ref])
  * Adds info about installing jekyll in current dir ([ref])
  * Remove deprecated `jekyll-projectlist` plugin from list of third-party plugins ([ref])
  * Remove tag plugins that are built in to Jekyll ([ref])
  * Add `markdown-writer` package for Atom Editor to list of third-party plugins ([ref])
  * Fix typo in site documentation for collections ([ref])
  * Fix minor typo on plugins docs page ([ref])
  * Replace markdown with HTML in `sass_dir` note on assets page ([ref])
  * Fixed "bellow" typo in datafiles docs ([ref])
  * Fix code/markdown issue in documentation for variables ([ref])
  * Remove Good Include third-party plugin from plugins page ([ref])
  * Add some more docs on `include_relative` ([ref])

## 2.3.0 / 2014-08-10

### Minor Enhancements

  * Allow Convertibles to be converted by >= 1 converters ([ref])
  * Allow Sass files to be rendered in Liquid, but never place them in layouts. ([ref])
  * Add `jekyll help` command ([ref])
  * Use `.scss` for `site_template` styles. ([ref])
  * Don't require the `scope` key in front matter defaults ([ref])
  * No longer set `permalink: pretty` in the `_config.yml` for the site template ([ref])
  * Rework site template to utilize Sass ([ref])
  * Notify the user when auto-regeneration is disabled. ([ref])
  * Allow partial variables in include tag filename argument ([ref])
  * Move instances of `Time.parse` into a Utils method ([ref])
  * Ignore subfolders in the `_posts` folder ([ref]) REVERTS ([ref])
  * Front Matter default types should always be pluralized ([ref])
  * Read in static files into `collection.files` as `StaticFile`s ([ref])
  * Add `sassify` and `scssify` Liquid filters ([ref])
  * Replace `classifier` gem with `classifier-reborn` ([ref])

### Bug Fixes

  * Use only the last extname when multiple converters exist ([ref])
  * Call `#to_liquid` before calling `#to_json` in jsonify filter ([ref])
  * Use non padded config in `strftime` to avoid parse string twice ([ref])
  * Replace deprecated Ruby methods with undeprecated ones ([ref])
  * Catch errors when parsing Post `date` front matter value & produce nice error message ([ref])
  * Allow static files in Collections ([ref])
  * Fixed typo in `Deprecator#gracefully_require` error message ([ref])
  * Remove preemptive loading of the 'classifier' gem. ([ref])
  * Use case-insensitive checking for the file extensions when loading config files ([ref])
  * When Reading Documents, Respect `encoding` Option ([ref])
  * Refactor based on jekyll-watch clean-up. ([ref])
  * `Document#to_s` should produce just the content of the document ([ref])

### Development Fixes

  * Only include lib files in the gem ([ref])
  * Fix `git diff` command in `proof` script ([ref])
  * Make default rake task a multitask so tests run in parallel ([ref])

### Site Enhancements

  * Use Sass and a Docs Collection ([ref])
  * Add `latest_version.txt` file to the site ([ref])
  * Be more ambiguous about `page.content`. But more transparent. ([ref])
  * Streamlining front matter wording (instead of front-matter/frontmatter) ([ref])
  * Add note that source directory cannot be modified in GitHub Pages ([ref])
  * Fix links from [ref] to be actual HTML. Whoops. ([ref])
  * Add link to `jekyll-slim` in list of third-party plugins ([ref])
  * Add Barry Clark's Smashing Magazine tutorial to resources page ([ref])
  * Reorganize and update default configuration settings ([ref])
  * Fixing indentation in the configuration docs about Redcarpet exts ([ref])
  * Use `null` in YAML instead of `nil` in default config list ([ref])
  * Fix typo in Continuous Integration docs ([ref])

## 2.2.0 / 2014-07-29

### Minor Enhancements

  * Throw a warning if the specified layout does not exist ([ref])
  * Whitelist Pygments options in safe mode ([ref])

### Bug Fixes

  * Remove unnecessary `Jekyll::Tags::IncludeTag#blank?` method ([ref])
  * Categories in the path are ignored ([ref])

### Development Fixes

  * Refactoring Errors & Requires of Third-Party stuff ([ref])
  * Add further tests for categories ([ref])
  * Proof site with html-proofer on change ([ref])
  * Fix up bug in [ref] which caused proofing the site not to function ([ref])
  * Use `bundle exec` in `script/proof` ([ref])

### Site Enhancements

  * Update Kramdown urls ([ref])
  * Add `Jekyll::AutolinkEmail` and `Jekyll::GitMetadata` to the list of third-party plugins ([ref])
  * Fix a bunch of broken links in the site ([ref])
  * Replace dead links with working links ([ref])
  * Add jekyll-hook to deployment methods ([ref])
  * Added kramdown-with-pygments plugin to the list of third-party plugins ([ref])
  * Update outdated "Extras" page and remove duplicate documentation ([ref])
  * Add co2 plugin to list of third-party plugins ([ref])
  * Attempt to clarify the way Sass imports happen ([ref])

## 2.1.1 / 2014-07-01

### Bug Fixes

  * Patch read vulnerabilities for data & confirm none for layouts ([ref])
  * Update Maruku dependency to allow use of the latest version ([ref])
  * Remove conditional assignment from document URL to prevent stale urls ([ref])

### Site Enhancements

  * Add vertical margin to `highlight` to separate code blocks ([ref])
  * Add `html_pages` to Variables docs ([ref])
  * Fixed broken link to Permalinks page ([ref])
  * Update link to Windows installation guide ([ref])

## 2.1.0 / 2014-06-28

### Minor Enhancements

  * Bump to the latest Liquid version, 2.6.1 ([ref])
  * Add support for JSON files in the `_data` directory ([ref])
  * Allow subclasses to override `EXCERPT_ATTRIBUTES_FOR_LIQUID` ([ref])
  * Add `Jekyll.env` and `jekyll.environment` (the Liquid var) ([ref])
  * Use `_config.yaml` or `_config.yml` (`.yml` takes precedence) ([ref])
  * Override collection url template ([ref])
  * Allow subdirectories in `_data` ([ref])
  * Extract Pagination Generator into gem: `jekyll-paginate` ([ref])
  * Utilize `date_to_rfc822` filter in site template ([ref])
  * Add categories, last build datetime, and generator to site template feed ([ref])
  * Configurable, replaceable Logger-compliant logger ([ref])
  * Extract `gist` tag into a separate gem ([ref])
  * Add `collection` attribute to `Document#to_liquid` to access the document's collection label. ([ref])
  * Upgrade listen to `2.7.6 <= x < 3.0.0` ([ref])
  * Allow configuration of different Twitter and GitHub usernames in site template ([ref])
  * Bump Pygments to v0.6.0 ([ref])
  * Front matter defaults for documents in collections ([ref])
  * Include files with a url which ends in `/` in the `site.html_pages` list ([ref])
  * Make `highlight` tag use `language-` prefix in CSS class ([ref])
  * Lookup item property via `item#to_liquid` before `#data` or `#[]` in filters ([ref])
  * Skip initial build of site on serve with flag ([ref])
  * Add support for `hl_lines` in `highlight` tag ([ref])
  * Spike out `--watch` flag into a separate gem ([ref])

### Bug Fixes

  * Liquid `sort` filter should sort even if one of the values is `nil` ([ref])
  * Remove padding on `pre code` in the site template CSS ([ref])
  * Set `log_level` earlier to silence info level configuration output ([ref])
  * Only list pages which have `title` in site template ([ref])
  * Accept `Numeric` values for dates, not `Number` values ([ref])
  * Prevent code from overflowing container in site template ([ref])
  * Encode URLs in UTF-8 when escaping and unescaping ([ref])
  * No Layouts or Liquid for Asset Files ([ref])
  * Allow front matter defaults to set post categories ([ref])
  * Fix command in subcommand deprecation warning ([ref])
  * Keep all parent directories of files/dirs in `keep_files` ([ref])
  * When using RedCarpet and Rouge without Rouge installed, fixed erroneous error which stated that redcarpet was missing, not rouge. ([ref])
  * Ignore *all* directories and files that merit it on auto-generation ([ref])
  * Before copying file, explicitly remove the old one ([ref])
  * Merge file system categories with categories from YAML. ([ref])
  * Deep merge front matter defaults ([ref])
  * Ensure exclude and include arrays are arrays of strings ([ref])
  * Allow collections to have dots in their filenames ([ref])
  * Collections shouldn't try to read in directories as files ([ref])
  * Be quiet very quickly. ([ref])

### Development Fixes

  * Test Ruby 2.1.2 instead of 2.1.1 ([ref])
  * Add test for sorting UTF-8 characters ([ref])
  * Use `https` for GitHub links in documentation ([ref])
  * Remove coverage reporting with Coveralls ([ref])
  * Fix a bit of missing TomDoc to `Jekyll::Commands::Build#build` ([ref])

### Site Enhancements

  * Set `timezone` to `America/Los_Angeles` ([ref])
  * Improve JavaScript in `anchor_links.html` ([ref])
  * Remove note on Quickstart page about default markdown converter ([ref])
  * Remove broken link in extras.md to a Maruku fork ([ref])
  * Update Font Awesome to v4.1.0. ([ref])
  * Fix broken link on Installation page to Templates page ([ref])
  * Prevent table from extending parent width in permalink style table ([ref])
  * Add collections to info about pagination support ([ref])
  * Add `jekyll_github_sample` plugin to list of third-party plugins ([ref])
  * Clarify documentation around front matter defaults and add details about defaults for collections. ([ref])
  * Add Jekyll Project Version Tag to list of third-party plugins ([ref])
  * Use `https` for GitHub links across whole site ([ref])
  * Add StickerMule + Jekyll post ([ref])
  * Add Jekyll Asset Pipeline Reborn to list of third-party plugins ([ref])
  * Add link to jekyll-compress-html to list of third-party plugins ([ref])
  * Add Piwigo Gallery to list of third-party plugins ([ref])
  * Set `show_drafts` to `false` in default configuration listing ([ref])
  * Provide an updated link for Windows installation instructions ([ref])
  * Remove `url` from configuration docs ([ref])
  * Documentation for Continuous Integration for your Jekyll Site ([ref])

## 2.0.3 / 2014-05-08

### Bug Fixes

  * Properly prefix links in site template with URL or baseurl depending upon need. ([ref])
  * Update gist tag comments and error message to require username ([ref])
  * Fix `permalink` setting in site template ([ref])
  * Don't fail if any of the path objects are nil ([ref])
  * Instantiate all descendants for converters and generators, not just direct subclasses ([ref])
  * Replace all instances of `site.name` with `site.title` in site template ([ref])
  * `Jekyll::Filters#time` now accepts UNIX timestamps in string or number form ([ref])
  * Use `item_property` for `where` filter so it doesn't break on collections ([ref])
  * Rescue errors thrown so `--watch` doesn't fail ([ref])

### Site Enhancements

  * Add missing "as" to assets docs page ([ref])
  * Update docs to reflect new `baseurl` default ([ref])
  * Add links to headers who have an ID. ([ref])
  * Use symbol instead of HTML number in `upgrading.md` ([ref])
  * Fix link to front matter defaults docs ([ref])
  * Fix for `History.markdown` in order to fix history page in docs ([ref])

## 2.0.2 / 2014-05-07

### Bug Fixes

  * Correct use of `url` and `baseurl` in the site template. ([ref])
  * Default `baseurl` to `""` ([ref])

### Site Enhancements

  * Correct docs for the `gist` plugin so it always includes the username. ([ref])
  * Clarify new (defaults, `where` filter) features in docs ([ref])

## 2.0.1 / 2014-05-06

### Bug Fixes

  * Require `kramdown` gem instead of `maruku` gem

## 2.0.0 / 2014-05-06

### Major Enhancements

  * Add "Collections" feature ([ref])
  * Add gem-based plugin whitelist to safe mode ([ref])
  * Replace the commander command line parser with a more robust solution for our needs called `mercenary` ([ref])
  * Remove support for Ruby 1.8.x ([ref])
  * Move to jekyll/jekyll from mojombo/jekyll ([ref])
  * Allow custom markdown processors ([ref])
  * Provide support for the Rouge syntax highlighter ([ref])
  * Provide support for Sass ([ref])
  * Provide a 300% improvement when generating sites that use `Post#next` or `Post#previous` ([ref])
  * Provide support for CoffeeScript ([ref])
  * Replace Maruku with Kramdown as Default Markdown Processor ([ref])
  * Expose `site.static_files` to Liquid ([ref])
  * Complete redesign of the template site generated by `jekyll new` ([ref])
  * Update Listen from 1.x to 2.x ([ref])
  * Front matter defaults ([ref])
  * Deprecate `relative_permalinks` configuration option (default to `false`) ([ref])
  * Exclude files based on prefix as well as `fnmatch?` ([ref])

### Minor Enhancements

  * Move the EntryFilter class into the Jekyll module to avoid polluting the global namespace ([ref])
  * Add `group_by` Liquid filter create lists of items grouped by a common property's value ([ref])
  * Add support for Maruku's `fenced_code_blocks` option ([ref])
  * Update Redcarpet dependency to ~> 3.0 ([ref])
  * Automatically sort all pages by name ([ref])
  * Better error message when time is not parseable ([ref])
  * Allow `include` tag variable arguments to use filters ([ref])
  * `post_url` tag should raise `ArgumentError` for invalid name ([ref])
  * Bump dependency `mercenary` to `~> 0.2.0` ([ref])
  * Bump dependency `safe_yaml` to `~> 1.0` ([ref])
  * Allow sorting of content by custom properties ([ref])
  * Add `--quiet` flag to silence output during build and serve ([ref])
  * Add a `where` filter to filter arrays based on a key/value pair ([ref])
  * Route 404 errors to a custom 404 page in development ([ref])
  * Excludes are now relative to the site source ([ref])
  * Bring MIME Types file for `jekyll serve` to complete parity with GH Pages servers ([ref])
  * Adding Breakpoint to make new site template more responsive ([ref])
  * Default to using the UTF-8 encoding when reading files. ([ref])
  * Update Redcarpet dependency to ~> 3.1 ([ref])
  * Remove support for Ruby 1.9.2 ([ref])
  * Add `.mkdown` as valid Markdown extension ([ref])
  * Add `index.xml` to the list of WEBrick directory index files ([ref])
  * Make the `layouts` config key relative to CWD or to source ([ref])
  * Update Kramdown to `~> 1.3` ([ref])
  * Remove unnecessary references to `self` ([ref])
  * Update to Mercenary v0.3.x ([ref])
  * Ship Sass support as a separate gem ([ref])
  * Extract core extensions into a Utils module ([ref])
  * Refactor CLI & Commands For Greater Happiness ([ref])
  * Provide useful error when Pygments returns `nil` and error out ([ref])
  * Add support for unpublished drafts ([ref])
  * Add `force_polling` option to the `serve` command ([ref])
  * Clean up the `<head>` in the site template ([ref])
  * Permit YAML blocks to end with three dots to better conform with the YAML spec ([ref])
  * Use `File.exist?` instead of deprecated `File.exists?` ([ref])
  * Require newline after start of front matter header ([ref])
  * Add the ability for pages to be marked as `published: false` ([ref])
  * Add `Jekyll::LiquidExtensions` with `.lookup_variable` method for easy looking up of variable values in a Liquid context. ([ref])
  * Remove literal lang name from class ([ref])
  * Return `utf-8` encoding in header for webrick error page response ([ref])
  * Make template site easier to customize ([ref])
  * Add two-digit year to permalink template option ([ref])
  * Add `site.documents` to Liquid payload (list of all docs) ([ref])
  * Take into account missing values in the Liquid sort filter ([ref])

### Bug Fixes

  * Don't allow nil entries when loading posts ([ref])
  * Remove the scrollbar that's always displayed in new sites generated from the site template ([ref])
  * Add `#path` to required methods in `Jekyll::Convertible` ([ref])
  * Default Maruku fenced code blocks to ON for 2.0.0-dev ([ref])
  * Change short opts for host and port for `jekyll docs` to be consistent with other subcommands ([ref])
  * Fix typos ([ref])
  * Lock Maruku at 0.7.0 to prevent bugs caused by Maruku 0.7.1 ([ref])
  * Fixes full path leak to source directory when using include tag ([ref])
  * Don't generate pages that aren't being published ([ref])
  * Use `SafeYAML.load` to avoid conflicts with other projects ([ref])
  * Relative posts should never fail to build ([ref])
  * Remove executable bits of non executable files ([ref])
  * `#path` for a draft is now `_drafts` instead of `_posts` ([ref])
  * Patch a couple show-stopping security vulnerabilities ([ref])
  * Sanitize paths uniformly, in a Windows-friendly way ([ref], [ref])
  * Update gem build steps to work correctly on Windows ([ref])
  * Remove obsolete `normalize_options` method call from `bin/jekyll` ([ref])
  * Remove `+` characters from Pygments lexer names when adding as a CSS class ([ref])
  * Remove some code that caused Ruby interpreter warnings ([ref])
  * Only strip the drive name if it begins the string ([ref])
  * Remove default post with invalid date from site template ([ref])
  * Fix `Post#url` and `Page#url` escape ([ref])
  * Strip newlines from the `{% highlight %}` block content ([ref])
  * Load in `rouge` only when it's been requested as the highlighter ([ref])
  * Convert input to string before XML escaping (`xml_escape` liquid filter) ([ref])
  * Modify configuration key for Collections and reset properly. ([ref])
  * Avoid duplicated output using `highlight` tag ([ref])
  * Only use Jekyll.logger for output ([ref])
  * Close the file descriptor in `has_yaml_header?` ([ref])
  * Add `output` to `Document` liquid output hash ([ref])

### Development Fixes

  * Add a link to the site in the README.md file ([ref])
  * Add in History and site changes from `v1-stable` branch ([ref])
  * Testing additions on the Excerpt class ([ref])
  * Fix the `highlight` tag feature ([ref])
  * Test Jekyll under Ruby 2.1.0 ([ref])
  * Add script/cibuild for fun and profit ([ref])
  * Use `Forwardable` for delegation between `Excerpt` and `Post` ([ref])
  * Rename `read_things` to `read_content` ([ref])
  * Add `script/branding` script for ASCII art lovin' ([ref])
  * Update the README to reflect the repo move ([ref])
  * Add the project vision to the README ([ref])
  * Speed up Travis CI builds by using Rebund ([ref])
  * Use Yarp as a Gem proxy for Travis CI ([ref])
  * Remove Yarp as a Gem proxy for Travis CI ([ref])
  * Move the reading of layouts into its own class ([ref])
  * Test Sass import ([ref])
  * Switch Maruku and Kramdown in lists of Runtime vs. Development dependencies ([ref])
  * Clean up the gemspec for the project ([ref])
  * Add Japanese translation of README and CONTRIBUTING docs. ([ref])
  * Re-align the tables in Cucumber ([ref])
  * Trim trailing spaces and convert tabs to spaces ([ref])
  * Fix the failing Travis scenarios due to Cucumber issues ([ref])
  * Wrap `bundle install` in `travis_retry` to retry when RubyGems fails ([ref])
  * Refactor tags and categories ([ref])
  * Extract plugin management into its own class ([ref])
  * Add missing tests for `Command` ([ref])
  * Update `rr` link in CONTRIBUTING doc ([ref])
  * Streamline Cucumber execution of `jekyll` subcommands ([ref])
  * Refactor `Commands::Serve`. ([ref])
  * Refactor `highlight` tag ([ref])
  * Update `Util` hash functions with latest from Rails ([ref])
  * Workaround for Travis bug ([ref])

### Site Enhancements

  * Document Kramdown's GFM parser option ([ref])
  * Move CSS to includes & update normalize.css to v2.1.3 ([ref])
  * Minify CSS only in production ([ref])
  * Fix broken link to installation of Ruby on Mountain Lion blog post on Troubleshooting docs page ([ref])
  * Fix issues with 1.4.1 release blog post ([ref])
  * Add note about deploying to OpenShift ([ref])
  * Collect all Windows-related docs onto one page ([ref])
  * Fixed typo in datafiles doc page ([ref])
  * Clarify how to access `site` in docs ([ref])
  * Add closing `<code>` tag to `context.registers[:site]` note ([ref])
  * Fix link to a contributor's site source ([ref])
  * Add `paginate: nil` to default configuration in docs ([ref])
  * Add link to our License in the site footer ([ref])
  * Add a charset note in "Writing Posts" doc page ([ref])
  * Disallow selection of path and prompt in bash examples
  * Add jekyll-compass to the plugin list ([ref])
  * Add note in Posts docs about stripping `<p>` tags from excerpt ([ref])
  * Add additional info about the new exclude behavior ([ref])
  * Linkify 'awesome contributors' to point to the contributors graph on GitHub ([ref])
  * Update `docs/sites.md` link to GitHub Training materials ([ref])
  * Update `master` with the release info from 1.4.3 ([ref])
  * Define docs nav in datafile ([ref])
  * Clarify the docs around the naming convention for posts ([ref])
  * Add missing `next` and `previous` docs for post layouts and templates ([ref])
  * Add note to `Writing posts` page about how to strip html from excerpt ([ref])
  * Add `jekyll-humanize` plugin to plugin list ([ref])
  * Add `jekyll-font-awesome` plugin to plugin list ([ref])
  * Add `sublime-jekyll` to list of Editor plugins ([ref])
  * Add `vim-jekyll` to the list of Editor plugins ([ref])
  * Fix non-semantic nesting of `p` tags in `news_item` layout ([ref])
  * Document destination folder cleaning ([ref])
  * Updated instructions for NearlyFreeSpeech.NET installation ([ref])
  * Update link to rack-jekyll on "Deployment Methods" page ([ref])
  * Fix typo in /docs/configuration ([ref])
  * Fix count in docs for `site.static_files` ([ref])
  * Update configuration docs to indicate utf-8 is the default for 2.0.0 and ASCII for 1.9.3 ([ref])
  * Add info about unreleased feature to the site ([ref])
  * Add whitespace to liquid example in GitHub Pages docs ([ref])
  * Clarify the way Sass and CoffeeScript files are read in and output ([ref])
  * Add lyche gallery tag plugin link to list of plugins ([ref])
  * Add Jekyll Pages Directory plugin to list of plugins ([ref])
  * Update Configuration docs page with new markdown extension ([ref])
  * Add `jekyll-image-set` to the list of third-party plugins ([ref])
  * Losslessly compress images ([ref])
  * Update normalize.css to 3.0.0 ([ref])
  * Update modernizr to v2.7.1 ([ref])
  * Add `jekyll-ordinal` to list of third-party plugins ([ref])
  * Add `jekyll_figure` to list of third-party plugins ([ref])
  * Clarify the documentation for safe mode ([ref])
  * Some HTML tidying ([ref])
  * Remove modernizr and use html5shiv.js directly for IE less than v9 ([ref])
  * Remove unused images ([ref])
  * Use `array_to_sentence_string` filter when outputting news item categories ([ref])
  * Add link to Help repo in primary navigation bar ([ref])
  * Switch to using an ico file for the shortcut icon ([ref])
  * Use numbers to specify font weights and only bring in font weights used ([ref])
  * Add a link to the list of all tz database time zones ([ref])
  * Clean-up and improve documentation `feed.xml` ([ref])
  * Remove duplicate entry in list of third-party plugins ([ref])
  * Reduce the whitespace in the favicon. ([ref])
  * Add `jekyll-page-collections` to list of third-party plugins ([ref])
  * Add a cross-reference about `post_url` ([ref])
  * Add `jekyll-live-tiles` to list of third-party plugins ([ref])
  * Fixed broken link to GitHub training material site source ([ref])
  * Update link to help repo, now called `jekyll-help` ([ref])
  * Fix capitalization of 'Jekyll' on Deployment Methods page ([ref])
  * Include plugins by sonnym in list of third-party plugins ([ref])
  * Add deprecated articles keeper filter to list of third-party plugins ([ref])
  * Simplify and improve our CSS. ([ref])
  * Use black text color for the mobile navbar ([ref])
  * Use the built in date filter and `site.time` for the copyright year. ([ref])
  * Update html5shiv to v3.7.2 ([ref])
  * Add 2.0.0 release post ([ref])
  * Add docs for custom markdown processors ([ref])
  * Add docs for `where` and `group_by` Liquid filters ([ref])
  * Remove notes in docs for unreleased features ([ref])

## 1.5.1 / 2014-03-27

### Bug Fixes

  * Only strip the drive name if it begins the string ([ref])

## 1.5.0 / 2014-03-24

### Minor Enhancements

  * Loosen `safe_yaml` dependency to `~> 1.0` ([ref])
  * Bump `safe_yaml` dependency to `~> 1.0.0` ([ref])

### Bug Fixes

  * Fix issue where filesystem traversal restriction broke Windows ([ref])
  * Lock `maruku` at `0.7.0` ([ref])

### Development Fixes

  * Lock `cucumber` at `1.3.11` ([ref])

## 1.4.3 / 2014-01-13

### Bug Fixes

  * Patch show-stopping security vulnerabilities ([ref])

## 1.4.2 / 2013-12-16

### Bug Fixes

  * Turn on Maruku fenced code blocks by default ([ref])

## 1.4.1 / 2013-12-09

### Bug Fixes

  * Don't allow nil entries when loading posts ([ref])

## 1.4.0 / 2013-12-07

### Major Enhancements

  * Add support for TOML config files ([ref])

### Minor Enhancements

  * Sort plugins as a way to establish a load order ([ref])
  * Update Maruku to 0.7.0 ([ref])

### Bug Fixes

  * Add a space between two words in a Pagination warning message ([ref])
  * Upgrade `toml` gem to `v0.1.0` to maintain compat with Ruby 1.8.7 ([ref])

### Development Fixes

  * Remove some whitespace in the code ([ref])
  * Remove some duplication in the reading of posts and drafts ([ref])

### Site Enhancements

  * Fixed case of a word in the Jekyll v1.3.0 release post ([ref])
  * Fixed the mime type for the favicon ([ref])

## 1.3.1 / 2013-11-26

### Minor Enhancements

  * Add a `--prefix` option to passthrough for the importers ([ref])
  * Push the paginator plugin lower in the plugin priority order so other plugins run before it ([ref])

### Bug Fixes

  * Fix the include tag when ran in a loop ([ref])
  * Fix errors when using `--watch` on 1.8.7 ([ref])
  * Specify where the include is called from if an included file is missing ([ref])

### Development Fixes

  * Extract `Site#filter_entries` into its own object ([ref])
  * Enable Travis' bundle caching ([ref])
  * Remove trailing whitespace in some files ([ref])
  * Fix a duplicate test name ([ref])

### Site Enhancements

  * Update link to example Rakefile to point to specific commit ([ref])
  * Fix drafts docs to indicate that draft time is based on file modification time, not `Time.now` ([ref])
  * Add `jekyll-monthly-archive-plugin` and `jekyll-category-archive-plugin` to list of third-party plugins ([ref])
  * Add `jekyll-asset-path-plugin` to list of third-party plugins ([ref])
  * Add `emoji-for-jekyll` to list of third-part plugins ([ref])
  * Fix previous section link on plugins page to point to pagination page ([ref])
  * Add `org-mode` converter plugin to third-party plugins ([ref])
  * Point "Blog migrations" page to http://import.jekyllrb.com ([ref])
  * Add docs for `post_url` when posts are in subdirectories ([ref])
  * Update the docs to point to `example.com` ([ref])

## 1.3.0 / 2013-11-04

### Major Enhancements

  * Add support for adding data as YAML files under a site's `_data` directory ([ref])
  * Allow variables to be used with `include` tags ([ref])
  * Allow using gems for plugin management ([ref])

### Minor Enhancements

  * Decrease the specificity in the site template CSS ([ref])
  * Add `encoding` configuration option ([ref])
  * Provide better error handling for Jekyll's custom Liquid tags ([ref])
  * If an included file causes a Liquid error, add the path to the include file that caused the error to the error message ([ref])
  * If a layout causes a Liquid error, change the error message so that we know it comes from the layout ([ref])
  * Update Kramdown dependency to `~> 1.2` ([ref])
  * Update `safe_yaml` dependency to `~> 0.9.7` ([ref])
  * Allow layouts to be in subfolders like includes ([ref])
  * Switch to listen for site watching while serving ([ref])
  * Add a `json` liquid filter to be used in sites ([ref])
  * Point people to the migration docs when the `jekyll-import` gem is missing ([ref])

### Bug Fixes

  * Fix up matching against source and destination when the two locations are similar ([ref])
  * Fix the missing `pathname` require in certain cases ([ref])
  * Use `+` instead of `Array#concat` when building `Post` attribute list ([ref])
  * Print server address when launching a server ([ref])
  * Downgrade to Maruku `~> 0.6.0` in order to avoid changes in rendering ([ref])
  * Fix error with failing include tag when variable was file name ([ref])
  * Downcase lexers before passing them to pygments ([ref])
  * Capitalize the short verbose switch because it conflicts with the built-in Commander switch ([ref])
  * Fix compatibility with 1.8.x ([ref])
  * Fix an error with the new file watching code due to library version incompatibilities ([ref])

### Development Fixes

  * Add coverage reporting with Coveralls ([ref])
  * Refactor the Liquid `include` tag ([ref])
  * Update launchy dependency to `~> 2.3` ([ref])
  * Update rr dependency to `~> 1.1` ([ref])
  * Update cucumber dependency to `~> 1.3` ([ref])
  * Update coveralls dependency to `~> 0.7.0` ([ref])
  * Update rake dependency to `~> 10.1` ([ref])
  * Clean up `site.rb` comments to be more concise/uniform ([ref])
  * Use the master branch for the build badge in the readme ([ref])
  * Refactor Site#render ([ref])
  * Remove duplication in command line options ([ref])
  * Add tests for all the coderay options ([ref])
  * Improve some of the Cucumber test code ([ref])
  * Improve comparisons of timestamps by ignoring the seconds ([ref])

### Site Enhancements

  * Fix params for `JekyllImport::WordPress.process` arguments ([ref])
  * Add `jekyll-suggested-tweet` to list of third-party plugins ([ref])
  * Link to Liquid's docs for tags and filters ([ref])
  * Add note about installing Xcode on the Mac in the Installation docs ([ref])
  * Simplify/generalize pagination docs ([ref])
  * Add documentation for the new data sources feature ([ref])
  * Add more information on how to create generators ([ref], [ref])
  * Improve the instructions for mimicking GitHub Flavored Markdown ([ref])
  * Add `jekyll-import` warning note of missing dependencies ([ref])
  * Fix grammar in the Usage section ([ref])
  * Add documentation for the use of gems as plugins ([ref])
  * Document the existence of a few additional plugins ([ref])
  * Document that the `date_to_string` always returns a two digit day ([ref])
  * Fix navigation in the "Working with Drafts" page ([ref])
  * Fix an error with the data documentation ([ref])

## 1.2.1 / 2013-09-14

### Minor Enhancements

  * Print better messages for detached server. Mute output on detach. ([ref])
  * Disable reverse lookup when running `jekyll serve` ([ref])
  * Upgrade RedCarpet dependency to `~> 2.3.0` ([ref])
  * Upgrade to Liquid `>= 2.5.2, < 2.6` ([ref])

### Bug Fixes

  * Fix file discrepancy in gemspec ([ref])
  * Force rendering of Include tag ([ref])

### Development Fixes

  * Add a rake task to generate a new release post ([ref])
  * Mute LSI output in tests ([ref])
  * Update contributor documentation ([ref])

### Site Enhancements

  * Fix a couple of validation errors on the site ([ref])
  * Make navigation menus reusable ([ref])
  * Fix link to History page from Release v1.2.0 notes post.
  * Fix markup in History file for command line options ([ref])
  * Expand 1.2 release post title to 1.2.0 ([ref])

## 1.2.0 / 2013-09-06

### Major Enhancements

  * Disable automatically-generated excerpts when `excerpt_separator` is `""`. ([ref])
  * Add checking for URL conflicts when running `jekyll doctor` ([ref])

### Minor Enhancements

  * Catch and fix invalid `paginate` values ([ref])
  * Remove superfluous `div.container` from the default html template for `jekyll new` ([ref])
  * Add `-D` short-form switch for the drafts option ([ref])
  * Update the links in the site template for Twitter and GitHub ([ref])
  * Update dummy email address to example.com domain ([ref])
  * Update normalize.css to v2.1.2 and minify; add rake task to update normalize.css with greater ease. ([ref])
  * Add the ability to detach the server ran by `jekyll serve` from it's controlling terminal ([ref])
  * Improve permalink generation for URLs with special characters ([ref])
  * Expose the current Jekyll version to posts and pages via a new `jekyll.version` variable ([ref])

### Bug Fixes

  * Markdown extension matching matches only exact matches ([ref])
  * Fixed NoMethodError when message passed to `Stevenson#message` is nil ([ref])
  * Use binary mode when writing file ([ref])
  * Fix 'undefined method `encoding` for "mailto"' errors w/ Ruby 1.8 and Kramdown > 0.14.0 ([ref])
  * Do not force the permalink to be a dir if it ends on .html ([ref])
  * When a Liquid Exception is caught, show the full path rel. to site source ([ref])
  * Properly read in the config options when serving the docs locally ([ref])
  * Fixed `--layouts` option for `build` and `serve` commands ([ref])
  * Remove kramdown as a runtime dependency since it's optional ([ref])
  * Provide proper error handling for invalid file names in the include tag ([ref])

### Development Fixes

  * Remove redundant argument to Jekyll::Commands::New#scaffold_post_content ([ref])
  * Add new dependencies to the README ([ref])
  * Fix link to contributing page in README ([ref])
  * Update TomDoc in Pager#initialize to match params ([ref])
  * Refactor `Site#cleanup` into `Jekyll::Site::Cleaner` class ([ref])
  * Several other small minor refactorings ([ref])
  * Ignore `_site` in jekyllrb.com deploy ([ref])
  * Add Gem version and dependency badge to README ([ref])

### Site Enhancements

  * Add info about new releases ([ref])
  * Update plugin list with jekyll-rss plugin ([ref])
  * Update the site list page with Ruby's official site ([ref])
  * Add `jekyll-ditaa` to list of third-party plugins ([ref])
  * Add `postfiles` to list of third-party plugins ([ref])
  * For internal links, use full path including trailing `/` ([ref])
  * Use curly apostrophes in the docs ([ref])
  * Update the docs for Redcarpet in Jekyll ([ref])
  * Add `pluralize` and `reading_time` filters to docs ([ref])
  * Fix markup for the Kramdown options ([ref])
  * Fix typos in the History file ([ref])
  * Add trailing slash to site's post URL ([ref])
  * Clarify that `--config` will take multiple files ([ref])
  * Fix docs/templates.md private gist example ([ref])
  * Use `site.repository` for Jekyll's GitHub URL ([ref])
  * Add `jekyll-pageless-redirects` to list of third-party plugins ([ref])
  * Clarify that `date_to_xmlschema` returns an ISO 8601 string ([ref])
  * Add `jekyll-good-include` to list of third-party plugins ([ref])
  * XML escape the blog post title in our feed ([ref])
  * Add `jekyll-toc-generator` to list of third-party plugins ([ref])

## 1.1.2 / 2013-07-25

### Bug Fixes

  * Require Liquid 2.5.1 ([ref])

## 1.1.1 / 2013-07-24

### Minor Enhancements

  * Remove superfluous `table` selector from main.css in `jekyll new` template ([ref])
  * Abort with non-zero exit codes ([ref])

### Bug Fixes

  * Fix up the rendering of excerpts ([ref])

### Site Enhancements

  * Add Jekyll Image Tag to the plugins list ([ref])
  * Remove erroneous statement that `site.pages` are sorted alphabetically.
  * Add info about the `_drafts` directory to the directory structure docs ([ref])
  * Improve the layout of the plugin listing by organizing it into categories ([ref])
  * Add generator-jekyllrb and grunt-jekyll to plugins page ([ref])
  * Mention Kramdown as option for markdown parser on Extras page ([ref])
  * Update Quick-Start page to include reminder that all requirements must be installed ([ref])
  * Change filename in `include` example to an HTML file so as not to indicate that Jekyll will automatically convert them. ([ref])
  * Add an RSS feed for commits to Jekyll ([ref])

## 1.1.0 / 2013-07-14

### Major Enhancements

  * Add `docs` subcommand to read Jekyll's docs when offline. ([ref])
  * Support passing parameters to templates in `include` tag ([ref])
  * Add support for Liquid tags to post excerpts ([ref])

### Minor Enhancements

  * Search the hierarchy of pagination path up to site root to determine template page for pagination. ([ref])
  * Add the ability to generate a new Jekyll site without a template ([ref])
  * Use redcarpet as the default markdown engine in newly generated sites ([ref], [ref])
  * Add `redcarpet` as a runtime dependency so `jekyll build` works out-of-the-box for new sites. ([ref])
  * In the generated site, remove files that will be replaced by a directory ([ref])
  * Fail loudly if a user-specified configuration file doesn't exist ([ref])
  * Allow for all options for Kramdown HTML Converter ([ref])

### Bug Fixes

  * Fix pagination in subdirectories. ([ref])
  * Fix an issue with directories and permalinks that have a plus sign (+) in them ([ref])
  * Provide better error reporting when generating sites ([ref])
  * Latest posts first in non-LSI `related_posts` ([ref])

### Development Fixes

  * Merge the theme and layout Cucumber steps into one step ([ref])
  * Restrict activesupport dependency to pre-4.0.0 to maintain compatibility with `<= 1.9.2`
  * Include/exclude deprecation handling simplification ([ref])
  * Convert README to Markdown. ([ref])
  * Refactor Jekyll::Site ([ref])

### Site Enhancements

  * Add "News" section for release notes, along with an RSS feed ([ref], [ref], [ref])
  * Add "History" page.
  * Restructured docs sections to include "Meta" section.
  * Add message to "Templates" page that specifies that Python must be installed in order to use Pygments. ([ref])
  * Update link to the official Maruku repo ([ref])
  * Add documentation about `paginate_path` to "Templates" page in docs ([ref])
  * Give the quick-start guide its own page ([ref])
  * Update ProTip on Installation page in docs to point to all the info about Pygments and the 'highlight' tag. ([ref])
  * Run `site/img` through ImageOptim (thanks a contributor!) ([ref])
  * Added Jade Converter to `site/docs/plugins` ([ref])
  * Fix location of docs pages in Contributing pages ([ref])
  * Add ReadInXMinutes plugin to the plugin list ([ref])
  * Remove plugins from the plugin list that have equivalents in Jekyll proper ([ref])
  * Add jekyll-assets to the plugin list ([ref])
  * Add jekyll-pandoc-multiple-formats to the plugin list ([ref])
  * Remove dead link to "Using Git to maintain your blog" ([ref])
  * Tidy up the third-party plugins listing ([ref])
  * Update contributor information ([ref])
  * Update URL of article about Blogger migration ([ref])
  * Specify that RedCarpet is the default for new Jekyll sites on Quickstart page ([ref])
  * Added `site.pages` to Variables page in docs ([ref])
  * Add Youku and Tudou Embed link on Plugins page. ([ref])
  * Add note that `gist` tag supports private gists. ([ref])
  * Add `jekyll-timeago` to list of third-party plugins. ([ref])
  * Add `jekyll-swfobject` to list of third-party plugins. ([ref])
  * Add `jekyll-picture-tag` to list of third-party plugins. ([ref])
  * Update the GitHub Pages documentation regarding relative URLs ([ref])
  * Update the S3 deployment documentation ([ref])
  * Add suggestion for Xcode CLT install to troubleshooting page in docs ([ref])
  * Add 'Working with drafts' page to docs ([ref])
  * Add information about time zones to the documentation for a page's date ([ref])

## 1.0.3 / 2013-06-07

### Minor Enhancements

  * Add support to gist tag for private gists. ([ref])
  * Fail loudly when Maruku errors out ([ref])
  * Move the building of related posts into their own class ([ref])
  * Removed trailing spaces in several places throughout the code ([ref])
  * Add a `--force` option to `jekyll new` ([ref])
  * Convert IDs in the site template to classes ([ref])

### Bug Fixes

  * Fix typo in Stevenson constant "ERROR". ([ref])
  * Rename Jekyll::Logger to Jekyll::Stevenson to fix inheritance issue ([ref])
  * Exit with a non-zero exit code when dealing with a Liquid error ([ref])
  * Make the `exclude` and `include` options backwards compatible with versions of Jekyll prior to 1.0 ([ref])
  * Fix pagination on Windows ([ref])
  * Fix the application of Pygments' Generic Output style to Go code ([ref])

### Site Enhancements

  * Add a Pro Tip to docs about front matter variables being optional ([ref])
  * Add changelog to site as History page in /docs/ ([ref])
  * Add note to Upgrading page about new config options in 1.0.x ([ref])
  * Documentation for `date_to_rfc822` and `uri_escape` ([ref])
  * Documentation highlight boxes shouldn't show scrollbars if not necessary ([ref])
  * Add link to jekyll-minibundle in the doc's plugins list ([ref])
  * Quick patch for importers documentation
  * Fix prefix for WordpressDotCom importer in docs ([ref])
  * Add jekyll-contentblocks plugin to docs ([ref])
  * Make code bits in notes look more natural, more readable ([ref])
  * Fix logic for `relative_permalinks` instructions on Upgrading page ([ref])
  * Add docs for post excerpt ([ref])
  * Add docs for gist tag ([ref])
  * Add docs indicating that Pygments does not need to be installed separately ([ref], [ref])
  * Update the migrator docs to be current ([ref])
  * Add the Jekyll Gallery Plugin to the plugin list ([ref])

### Development Fixes

  * Use Jekyll.logger instead of Jekyll::Stevenson to log things ([ref])
  * Fix pesky Cucumber infinite loop ([ref])
  * Do not write posts with timezones in Cucumber tests ([ref])
  * Use ISO formatted dates in Cucumber features ([ref])

## 1.0.2 / 2013-05-12

### Major Enhancements

  * Add `jekyll doctor` command to check site for any known compatibility problems ([ref])
  * Backwards-compatibilize relative permalinks ([ref])

### Minor Enhancements

  * Add a `data-lang="<lang>"` attribute to Redcarpet code blocks ([ref])
  * Deprecate old config `server_port`, match to `port` if `port` isn't set ([ref])
  * Update pygments.rb version to 0.5.0 ([ref])
  * Update Kramdown version to 1.0.2 ([ref])

### Bug Fixes

  * Fix issue when categories are numbers ([ref])
  * Catching that Redcarpet gem isn't installed ([ref])

### Site Enhancements

  * Add documentation about `relative_permalinks` ([ref])
  * Remove pygments-installation instructions, as pygments.rb is bundled with it ([ref])
  * Move pages to be Pages for realz ([ref])
  * Updated links to Liquid documentation ([ref])

## 1.0.1 / 2013-05-08

### Minor Enhancements

  * Do not force use of `toc_token` when using `generate_tok` in RDiscount ([ref])
  * Add newer `language-` class name prefix to code blocks ([ref])
  * Commander error message now preferred over process abort with incorrect args ([ref])

### Bug Fixes

  * Make Redcarpet respect the pygments configuration option ([ref])
  * Fix the index build with LSI ([ref])
  * Don't print deprecation warning when no arguments are specified. ([ref])
  * Add missing `</div>` to site template used by `new` subcommand, fixed typos in code ([ref])

### Site Enhancements

  * Changed https to http in the GitHub Pages link ([ref])
  * Remove CSS cruft, fix typos, fix HTML errors ([ref])
  * Removing manual install of Pip and Distribute ([ref])
  * Updated URL for Markdown references plugin ([ref])

### Development Fixes

  * Markdownify history file ([ref])
  * Update links on README to point to new jekyllrb.com ([ref])

## 1.0.0 / 2013-05-06

### Major Enhancements

  * Add `jekyll new` subcommand: generate a Jekyll scaffold ([ref])
  * Refactored Jekyll commands into subcommands: build, serve, and migrate. ([ref])
  * Removed importers/migrators from main project, migrated to jekyll-import sub-gem ([ref])
  * Added ability to render drafts in `_drafts` folder via command line ([ref])
  * Add ordinal date permalink style (/:categories/:year/:y_day/:title.html) ([ref])

### Minor Enhancements

  * Site template HTML5-ified ([ref])
  * Use post's directory path when matching for the `post_url` tag ([ref])
  * Loosen dependency on Pygments so it's only required when it's needed ([ref])
  * Parse strings into Time objects for date-related Liquid filters ([ref])
  * Tell the user if there is no subcommand specified ([ref])
  * Freak out if the destination of `jekyll new` exists and is non-empty ([ref])
  * Add `timezone` configuration option for compilation ([ref])
  * Add deprecation messages for pre-1.0 CLI options ([ref])
  * Refactor and colorize logging ([ref])
  * Refactor Markdown parsing ([ref])
  * Added application/vnd.apple.pkpass to mime.types served by WEBrick ([ref])
  * Move template site to default markdown renderer ([ref])
  * Expose new attribute to Liquid via `page`: `page.path` ([ref])
  * Accept multiple config files from command line ([ref])
  * Add page variable to liquid custom tags and blocks ([ref])
  * Add `paginator.previous_page_path` and `paginator.next_page_path` ([ref])
  * Backwards compatibility for 'auto' ([ref], [ref])
  * Added date_to_rfc822 used on RSS feeds ([ref])
  * Upgrade version of pygments.rb to 0.4.2 ([ref])
  * Added short month (e.g. "Sep") to permalink style options for posts ([ref])
  * Expose site.baseurl to Liquid templates ([ref])
  * Adds excerpt attribute to posts which contains first paragraph of content ([ref])
  * Accept custom configuration file via CLI ([ref])
  * Load in GitHub Pages MIME Types on `jekyll serve` ([ref], [ref])
  * Improve debuggability of error message for a malformed highlight tag ([ref])
  * Allow symlinked files in unsafe mode ([ref])
  * Add 'gist' Liquid tag to core ([ref], [ref])
  * New format of Jekyll output ([ref])
  * Reinstate `--limit_posts` and `--future` switches ([ref])
  * Remove ambiguity from command descriptions ([ref])
  * Fix SafeYAML Warnings ([ref])
  * Relaxed Kramdown version to 0.14 ([ref])
  * Aliased `jekyll server` to `jekyll serve`. ([ref])
  * Updated gem versions for Kramdown, Rake, Shoulda, Cucumber, and RedCarpet. ([ref])
  * Refactored Jekyll subcommands into Jekyll::Commands submodule, which now contains them ([ref])
  * Rescue from import errors in Wordpress.com migrator ([ref])
  * Massively accelerate LSI performance ([ref])
  * Truncate post slugs when importing from Tumblr ([ref])
  * Add glob support to include, exclude option ([ref])
  * Layout of Page or Post defaults to 'page' or 'post', respectively ([ref]) REPEALED by ([ref])
  * "Keep files" feature ([ref])
  * Output full path & name for files that don't parse ([ref])
  * Add source and destination directory protection ([ref])
  * Better YAML error message ([ref])
  * Bug Fixes
  * Paginate in subdirectories properly ([ref])
  * Ensure post and page URLs have a leading slash ([ref])
  * Catch all exceptions, not just StandardError descendents ([ref])
  * Bullet-proof `limit_posts` option ([ref])
  * Read in YAML as UTF-8 to accept non-ASCII chars ([ref])
  * Fix the CLI option `--plugins` to actually accept dirs and files ([ref])
  * Allow 'excerpt' in front matter to override the extracted excerpt ([ref])
  * Fix cascade problem with site.baseurl, site.port and site.host. ([ref])
  * Filter out directories with valid post names ([ref])
  * Fix symlinked static files not being correctly built in unsafe mode ([ref])
  * Fix integration with directory_watcher 1.4.x ([ref])
  * Accepting strings as arguments to jekyll-import command ([ref])
  * Force usage of older directory_watcher gem as 1.5 is broken ([ref])
  * Ensure all Post categories are downcase ([ref], [ref])
  * Force encoding of the rdiscount TOC to UTF8 to avoid conversion errors ([ref])
  * Patch for multibyte URI problem with `jekyll serve` ([ref])
  * Order plugin execution by priority ([ref])
  * Fixed Page#dir and Page#url for edge cases ([ref])
  * Fix broken `post_url` with posts with a time in their front matter ([ref])
  * Look for plugins under the source directory ([ref])
  * Tumblr Migrator: finds `_posts` dir correctly, fixes truncation of long post names ([ref])
  * Force Categories to be Strings ([ref])
  * Safe YAML plugin to prevent vulnerability ([ref])
  * Add SVG support to Jekyll/WEBrick. ([ref], [ref])
  * Prevent custom destination from causing continuous regen on watch ([ref], [ref], [ref])

### Site Enhancements

  * Responsify ([ref])
  * Fix spelling, punctuation and phrasal errors ([ref])
  * Update quickstart instructions with `new` command ([ref])
  * Add docs for page.excerpt ([ref])
  * Add docs for page.path ([ref])
  * Clean up site docs to prepare for 1.0 release ([ref])
  * Bring site into master branch with better preview/deploy ([ref])
  * Redesigned site ([ref])

### Development Fixes

  * Exclude Cucumber 1.2.4, which causes tests to fail in 1.9.2 ([ref])
  * Added "features:html" rake task for debugging purposes, cleaned up Cucumber profiles ([ref])
  * Explicitly require HTTPS rubygems source in Gemfile ([ref])
  * Changed Ruby version for development to 1.9.3-p374 from p362 ([ref])
  * Including a link to the GitHub Ruby style guide in CONTRIBUTING.md ([ref])
  * Added script/bootstrap ([ref])
  * Running Simplecov under 2 conditions: ENV(COVERAGE)=true and with Ruby version of greater than 1.9 ([ref])
  * Switch to Simplecov for coverage report ([ref])

## 0.12.1 / 2013-02-19

### Minor Enhancements

  * Update Kramdown version to 0.14.1 ([ref])
  * Test Enhancements
  * Update Rake version to 10.0.3 ([ref])
  * Update Shoulda version to 3.3.2 ([ref])
  * Update Redcarpet version to 2.2.2 ([ref])

## 0.12.0 / 2012-12-22

### Minor Enhancements

  * Add ability to explicitly specify included files ([ref])
  * Add `--default-mimetype` option ([ref])
  * Allow setting of RedCloth options ([ref])
  * Add `post_url` Liquid tag for internal post linking ([ref])
  * Allow multiple plugin dirs to be specified ([ref])
  * Inline TOC token support for RDiscount ([ref])
  * Add the option to specify the paginated url format ([ref])
  * Swap out albino for pygments.rb ([ref])
  * Support Redcarpet 2 and fenced code blocks ([ref])
  * Better reporting of Liquid errors ([ref])
  * Bug Fixes
  * Allow some special characters in highlight names
  * URL escape category names in URL generation ([ref])
  * Fix error with `limit_posts` ([ref])
  * Properly select dotfile during directory scan ([ref], [ref], [ref])
  * Allow setting of Kramdown `smart_quotes` ([ref])
  * Ensure front matter is at start of file ([ref])

## 0.11.2 / 2011-12-27

  * Bug Fixes
  * Fix gemspec

## 0.11.1 / 2011-12-27

  * Bug Fixes
  * Fix extra blank line in highlight blocks ([ref])
  * Update dependencies

## 0.11.0 / 2011-07-10

### Major Enhancements

  * Add command line importer functionality ([ref])
  * Add Redcarpet Markdown support ([ref])
  * Make markdown/textile extensions configurable ([ref])
  * Add `markdownify` filter

### Minor Enhancements

  * Switch to Albino gem
  * Bundler support
  * Use English library to avoid hoops ([ref])
  * Add Posterous importer ([ref])
  * Fixes for Wordpress importer ([ref], [ref], [ref])
  * Better error message for invalid post date ([ref])
  * Print formatted fatal exceptions to stdout on build failure
  * Add Tumblr importer ([ref])
  * Add Enki importer ([ref])
  * Bug Fixes
  * Secure additional path exploits

## 0.10.0 / 2010-12-16

  * Bug Fixes
  * Add `--no-server` option.

## 0.9.0 / 2010-12-15

### Minor Enhancements

  * Use OptionParser's `[no-]` functionality for better boolean parsing.
  * Add Drupal migrator ([ref])
  * Complain about YAML and Liquid errors ([ref])
  * Remove orphaned files during regeneration ([ref])
  * Add Marley migrator ([ref])

## 0.8.0 / 2010-11-22

### Minor Enhancements

  * Add wordpress.com importer ([ref])
  * Add `--limit-posts` cli option ([ref])
  * Add `uri_escape` filter ([ref])
  * Add `--base-url` cli option ([ref])
  * Improve MT migrator ([ref])
  * Add kramdown support ([ref])
  * Bug Fixes
  * Fixed filename basename generation ([ref])
  * Set mode to UTF8 on Sequel connections ([ref])
  * Prevent `_includes` dir from being a symlink

## 0.7.0 / 2010-08-24

### Minor Enhancements

  * Add support for rdiscount extensions ([ref])
  * Bug Fixes
  * Highlight should not be able to render local files
  * The site configuration may not always provide a 'time' setting ([ref])

## 0.6.2 / 2010-06-25

  * Bug Fixes
  * Fix Rakefile 'release' task (tag pushing was missing origin)
  * Ensure that RedCloth is loaded when textilize filter is used ([ref])
  * Expand source, destination, and plugin paths ([ref])
  * Fix `page.url` to include full relative path ([ref])

## 0.6.1 / 2010-06-24

  * Bug Fixes
  * Fix Markdown Pygments prefix and suffix ([ref])

## 0.6.0 / 2010-06-23

### Major Enhancements

  * Proper plugin system ([ref], [ref])
  * Add safe mode so unsafe converters/generators can be added
  * Maruku is now the only processor dependency installed by default. Other processors will be lazy-loaded when necessary (and prompt the user to install them when necessary) ([ref])

### Minor Enhancements

  * Inclusion/exclusion of future dated posts ([ref])
  * Generation for a specific time ([ref])
  * Allocate `site.time` on render not per site_payload invocation ([ref])
  * Pages now present in the site payload and can be used through the `site.pages` and `site.html_pages` variables
  * Generate phase added to site#process and pagination is now a generator
  * Switch to RakeGem for build/test process
  * Only regenerate static files when they have changed ([ref])
  * Allow arbitrary options to Pygments ([ref])
  * Allow URL to be set via command line option ([ref])
  * Bug Fixes
  * Render highlighted code for non markdown/textile pages ([ref])
  * Fix highlighting on Ruby 1.9 ([ref])
  * Fix extension munging when pretty permalinks are enabled ([ref])
  * Stop sorting categories ([ref])
  * Preserve generated attributes over front matter ([ref])
  * Fix source directory binding using `Dir.pwd` ([ref])

## 0.5.7 / 2010-01-12

### Minor Enhancements

  * Allow overriding of post date in the front matter ([ref], [ref])
  * Bug Fixes
  * Categories isn't always an array ([ref])
  * Empty tags causes error in read_posts ([ref])
  * Fix pagination to adhere to read/render/write paradigm
  * Test Enhancement
  * Cucumber features no longer use site.posts.first where a better alternative is available

## 0.5.6 / 2010-01-08

  * Bug Fixes
  * Require redcloth >= 4.2.1 in tests ([ref])
  * Don't break on triple dashes in front matter ([ref])

### Minor Enhancements

  * Allow .mkd as markdown extension
  * Use $stdout/err instead of constants ([ref])
  * Properly wrap code blocks ([ref])
  * Add javascript mime type for webrick ([ref])

## 0.5.5 / 2010-01-08

  * Bug Fixes
  * Fix pagination % 0 bug ([ref])
  * Ensure all posts are processed first ([ref])
  * After this point I will no longer be giving credit in the history; that is what the commit log is for.

## 0.5.4 / 2009-08-23

  * Bug Fixes
  * Do not allow symlinks (security vulnerability)

## 0.5.3 / 2009-07-14

  * Bug Fixes
  * Solving the permalink bug where non-html files wouldn't work (a contributor)

## 0.5.2 / 2009-06-24

  * Enhancements
  * Added --paginate option to the executable along with a paginator object for the payload (a contributor)
  * Upgraded RedCloth to 4.2.1, which makes `<notextile>` tags work once again.
  * Configuration options set in config.yml are now available through the site payload (a contributor)
  * Posts can now have an empty front matter or none at all (@ bahuvrihi)
  * Bug Fixes
  * Fixing Ruby 1.9 issue that requires `#to_s` on the err object (a contributor)
  * Fixes for pagination and ordering posts on the same day (a contributor)
  * Made pages respect permalinks style and permalinks in yml front matter (a contributor)
  * Index.html file should always have index.html permalink (a contributor)
  * Added trailing slash to pretty permalink style so Apache is happy (a contributor)
  * Bad markdown processor in config fails sooner and with better message (@ gcnovus)
  * Allow CRLFs in front matter (a contributor)
  * Added Date#xmlschema for Ruby versions < 1.9

## 0.5.1 / 2009-05-06

### Major Enhancements

  * Next/previous posts in site payload (a contributor, a contributor)
  * Permalink templating system
  * Moved most of the README out to the GitHub wiki
  * Exclude option in configuration so specified files won't be brought over with generated site (a contributor)
  * Bug Fixes
  * Making sure config.yaml references are all gone, using only config.yml
  * Fixed syntax highlighting breaking for UTF-8 code (a contributor)
  * Worked around RDiscount bug that prevents Markdown from getting parsed after highlight (a contributor)
  * CGI escaped post titles (a contributor)

## 0.5.0 / 2009-04-07

### Minor Enhancements

  * Ability to set post categories via YAML (a contributor)
  * Ability to set prevent a post from publishing via YAML (a contributor)
  * Add textilize filter (a contributor)
  * Add 'pretty' permalink style for wordpress-like urls (a contributor)
  * Made it possible to enter categories from YAML as an array (a contributor)
  * Ignore Emacs autosave files (a contributor)
  * Bug Fixes
  * Use block syntax of popen4 to ensure that subprocesses are properly disposed (a contributor)
  * Close open4 streams to prevent zombies (a contributor)
  * Only query required fields from the WP Database (a contributor)
  * Prevent `_posts` from being copied to the destination directory (a contributor)
  * Refactors
  * Factored the filtering code into a method (a contributor)
  * Fix tests and convert to Shoulda (a contributor, a contributor)
  * Add Cucumber acceptance test suite (a contributor, a contributor)

## 0.4.1

### Minor Enhancements

  * Changed date format on wordpress converter (zeropadding) (a contributor)
  * Bug Fixes
  * Add Jekyll binary as executable to gemspec (a contributor)

## 0.4.0 / 2009-02-03

### Major Enhancements

  * Switch to Jeweler for packaging tasks

### Minor Enhancements

  * Type importer (a contributor)
  * `site.topics` accessor (a contributor)
  * Add `array_to_sentence_string` filter (a contributor)
  * Add a converter for textpattern (a contributor)
  * Add a working Mephisto / MySQL converter (a contributor)
  * Allowing .htaccess files to be copied over into the generated site (a contributor)
  * Add option to not put file date in permalink URL (a contributor)
  * Add line number capabilities to highlight blocks (a contributor)
  * Bug Fixes
  * Fix permalink behavior (a contributor)
  * Fixed an issue with pygments, markdown, and newlines (a contributor)
  * Ampersands need to be escaped (a contributor, a contributor)
  * Test and fix the site.categories hash (a contributor)
  * Fix site payload available to files (a contributor)

## 0.3.0 / 2008-12-24

### Major Enhancements

  * Added `--server` option to start a simple WEBrick server on destination directory (a contributor and a contributor)

### Minor Enhancements

  * Added post categories based on directories containing `_posts` (a contributor)
  * Added post topics based on directories underneath `_posts`
  * Added new date filter that shows the full month name (a contributor)
  * Merge Post's front matter into its to_liquid payload (a contributor)
  * Restrict includes to regular files underneath `_includes`
  * Bug Fixes
  * Change YAML delimiter matcher so as to not chew up 2nd level markdown headers (a contributor)
  * Fix bug that meant page data (such as the date) was not available in templates (a contributor)
  * Properly reject directories in `_layouts`

## 0.2.1 / 2008-12-15

  * Major Changes
  * Use Maruku (pure Ruby) for Markdown by default (a contributor)
  * Allow use of RDiscount with `--rdiscount` flag

### Minor Enhancements

  * Don't load directory_watcher unless it's needed (a contributor)

## 0.2.0 / 2008-12-14

  * Major Changes
  * related_posts is now found in `site.related_posts`

## 0.1.6 / 2008-12-13

  * Major Features
  * Include files in `_includes` with `{% include x.textile %}`

## 0.1.5 / 2008-12-12

### Major Enhancements

  * Code highlighting with Pygments if `--pygments` is specified
  * Disable true LSI by default, enable with `--lsi`

### Minor Enhancements

  * Output informative message if RDiscount is not available (a contributor)
  * Bug Fixes
  * Prevent Jekyll from picking up the output directory as a source (a contributor)
  * Skip `related_posts` when there is only one post (a contributor)

## 0.1.4 / 2008-12-08

  * Bug Fixes
  * DATA does not work properly with rubygems

## 0.1.3 / 2008-12-06

  * Major Features
  * Markdown support (a contributor)
  * Mephisto and CSV converters (a contributor)
  * Code hilighting (a contributor)
  * Autobuild
  * Bug Fixes
  * Accept both `\r\n` and `\n` in YAML header (a contributor)

## 0.1.2 / 2008-11-22

  * Major Features
  * Add a real "related posts" implementation using Classifier
  * Command Line Changes
  * Allow cli to be called with 0, 1, or 2 args intuiting dir paths if they are omitted

## 0.1.1 / 2008-11-22

  * Minor Additions
  * Posts now support introspectional data e.g. `{{ page.url }}`

## 0.1.0 / 2008-11-05

  * First release
  * Converts posts written in Textile
  * Converts regular site pages
  * Simple copy of binary files

## 0.0.0 / 2008-10-19

  * Birthday!
