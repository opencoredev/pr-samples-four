## [1.2.0](https://github.com/redis/hiredis/tree/v1.2.0) - (2023-06-04)

Announcing Hiredis v1.2.0 with with new adapters, and a great many bug fixes.

## 🚀 New Features

- Add sdevent adapter a contributor ([ref])
- Allow specifying the keepalive interval a contributor ([ref])
- Add RedisModule adapter a contributor ([ref])
- Helper for setting TCP_USER_TIMEOUT socket option a contributor ([ref])

## 🐛 Bug Fixes

- Fix a typo in b6a052f. a contributor ([ref])
- Fix wincrypt symbols conflict a contributor ([ref])
- Don't attempt to set a timeout if we are in an error state. a contributor ([ref])
- Accept -nan per the RESP3 spec recommendation. a contributor ([ref])
- Fix colliding option values a contributor ([ref])
- Ensure functionality without `_MSC_VER` definition a contributor ([ref])

## 🧰 Maintenance

- Add a test for the TCP_USER_TIMEOUT option. a contributor ([ref])
- Add -Werror as a default. a contributor ([ref])
- CI: Update homebrew Redis version. a contributor ([ref])
- Fix typo in makefile. a contributor ([ref])
- Write a version file for the CMake package a contributor ([ref])
- CMakeLists.txt: respect BUILD_SHARED_LIBS a contributor ([ref])
- Cmake static or shared a contributor ([ref])
- fix typo a contributor ([ref])
- Add a test ensuring we don't clobber connection error. a contributor ([ref])
- Search for openssl on macOS a contributor ([ref])


## Contributors
We'd like to thank all the contributors who worked on this release!

<a href="https://code.example.com/contributor"><img src="https://github.com/neverlord.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/Oipo.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/autoantwort.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/ffontaine.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/hudayou.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/michael-grunder.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/postgraph.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/tezc.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/tillkruss.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/vityafx.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/windyakin.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/yossigo.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/zuiderkwast.png" width="32" height="32"></a>

## [1.1.0](https://github.com/redis/hiredis/tree/v1.1.0) - (2022-11-15)

Announcing Hiredis v1.1.0 GA with better SSL convenience, new async adapters and a great many bug fixes.

**NOTE**:  Hiredis can now return `nan` in addition to `-inf` and `inf` when returning a `REDIS_REPLY_DOUBLE`.

## 🐛 Bug Fixes

- Add support for nan in RESP3 double a contributor
  ([\[ref]]([ref]))

## 🧰 Maintenance

- Add an example that calls redisCommandArgv a contributor
  ([\[ref]]([ref]))
- fix flag reference a contributor ([\[ref]]([ref]))
- Make freeing a NULL redisAsyncContext a no op. a contributor
  ([\[ref]]([ref]))
- CI updates ([a contributor](https://github.com/redis/bjosv) ([\[ref]]([ref]))


## Contributors
We'd like to thank all the contributors who worked on this release!

<a href="https://code.example.com/contributor"><img src="https://github.com/bjosv.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/filipecosta90.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/michael-grunder.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/pata00.png" width="32" height="32"></a>

## [1.1.0-rc1](https://github.com/redis/hiredis/tree/v1.1.0-rc1) - (2022-11-06)

Announcing Hiredis v1.1.0-rc1, with better SSL convenience, new async adapters, and a great many bug fixes.

## 🚀 New Features

- Add possibility to prefer IPv6, IPv4 or unspecified a contributor
  ([\[ref]]([ref]))
- Add adapters/libhv a contributor ([\[ref]]([ref]))
- Add timeout support to libhv adapter. a contributor ([\[ref]]([ref]))
- set default SSL verification path a contributor ([\[ref]]([ref]))
- Introduce .close method for redisContextFuncs a contributor ([\[ref]]([ref]))
- Make it possible to set SSL verify mode a contributor ([\[ref]]([ref]))
- Polling adapter and example a contributor ([\[ref]]([ref]))
- Unsubscribe handling in async a contributor ([\[ref]]([ref]))
- Add timeout support for libuv adapter [a contributor](https://github.com/@MichaelSuenthePointer) ([\[ref]]([ref]))

## 🐛 Bug Fixes

- Update for MinGW cross compile a contributor ([\[ref]]([ref]))
- fixed CPP build error with adapters/libhv.h a contributor ([\[ref]]([ref]))
- Fix protocol error
  a contributor,
  a contributor ([\[ref]]([ref]))
- Use a windows specific keepalive function. a contributor ([\[ref]]([ref]))
- Fix CMake config path on Linux. a contributor ([\[ref]]([ref]))
- Fix potential fault at createDoubleObject a contributor ([\[ref]]([ref]))
- Fix some undefined behavior a contributor ([\[ref]]([ref]))
- Copy OOM errors to redisAsyncContext when finding subscribe callback a contributor ([\[ref]]([ref]))
- Maintain backward compatibility with our onConnect callback. a contributor ([\[ref]]([ref]))
- Fix PUSH handler tests for Redis >= 7.0.5 a contributor ([\[ref]]([ref]))
- fix heap-buffer-overflow a contributor ([\[ref]]([ref]))
- Fix heap-buffer-overflow issue in redisvFormatCommad a contributor ([\[ref]]([ref]))
- Polling adapter requires sockcompat.h a contributor ([\[ref]]([ref]))
- Illumos test fixes, error message difference for bad hostname test. a contributor ([\[ref]]([ref]))
- Remove semicolon after do-while in \_EL\_CLEANUP a contributor ([\[ref]]([ref]))
- Stability: Support calling redisAsyncCommand and redisAsyncDisconnect from the onConnected callback a contributor
  ([\[ref]]([ref]))
- Fix async connect on Windows a contributor ([\[ref]]([ref]))
- Fix tests so they work for Redis 7.0 a contributor ([\[ref]]([ref]))
- Fix warnings on Win64 a contributor ([\[ref]]([ref]))
- Handle push notifications before or after reply. a contributor ([\[ref]]([ref]))
- Update hiredis sds with improvements found in redis a contributor ([\[ref]]([ref]))
- Avoid incorrect call to the previous reply's callback a contributor ([\[ref]]([ref]))
- fix building on AIX and SunOS [\[ref]]([ref]) (a contributor)
- Allow sending commands after sending an unsubscribe a contributor ([\[ref]]([ref]))
- Correction for command timeout during pubsub a contributor ([\[ref]]([ref]))
- Fix adapters/libevent.h compilation for 64-bit Windows a contributor ([\[ref]]([ref]))
- Fix integer overflow when format command larger than 4GB a contributor ([\[ref]]([ref]))
- Handle array response during subscribe in RESP3 a contributor ([\[ref]]([ref]))
- Support PING while subscribing (RESP2) a contributor ([\[ref]]([ref]))

## 🧰 Maintenance

- CI fixes in preparation of release a contributor ([\[ref]]([ref]))
- Add do while(0) (protection for macros a contributor [\[ref]]([ref]))
- Fixup of PR734: Coverage of hiredis.c a contributor ([\[ref]]([ref]))
- CMake corrections for building on Windows a contributor ([\[ref]]([ref]))
- Install on windows fixes a contributor ([\[ref]]([ref]))
- Add libhv example to our standard Makefile a contributor ([\[ref]]([ref]))
- Additional include directory given by pkg-config a contributor ([\[ref]]([ref]))
- Use __attribute__ when building with Clang on Windows a contributor ([\[ref]]([ref]))
- Minor refactor a contributor ([\[ref]]([ref]))
- Fix pkgconfig result for hiredis_ssl a contributor ([\[ref]]([ref]))
- Update documentation to explain redisConnectWithOptions. a contributor ([\[ref]]([ref]))
- uvadapter: reduce number of uv_poll_start calls a contributor ([\[ref]]([ref]))
- Regression test for off-by-one parsing error a contributor ([\[ref]]([ref]))
- CMake: remove dict.c form hiredis_sources a contributor ([\[ref]]([ref]))
- Do store command timeout in the context for redisSetTimeout a contributor ([\[ref]]([ref]), [\[ref]]([ref]))
- Add GitHub Actions CI workflow for hiredis: Arm, Arm64, 386, windows. a contributor ([\[ref]]([ref]))
- CI: bump macOS runner version a contributor ([\[ref]]([ref]))
- Support for generating release notes a contributor ([\[ref]]([ref]))
- Improve example for SSL initialization in README.md a contributor ([\[ref]]([ref]))
- Fix README typos a contributor ([\[ref]]([ref]))
- fix cmake version [a contributor](https://github.com/@smmircent) ([\[ref]]([ref]))
- Use the same name for static and shared libraries a contributor ([\[ref]]([ref]))
- Embed debug information in windows static .lib file a contributor ([\[ref]]([ref]))
- Improved async documentation a contributor ([\[ref]]([ref]))
- Use official repository for redis package. a contributor ([\[ref]]([ref]))
- Whitelist hiredis repo path in cygwin a contributor ([\[ref]]([ref]))
- CentOS 8 is EOL, switch to RockyLinux a contributor ([\[ref]]([ref]))
- CMakeLists.txt: allow building without a C++ compiler a contributor ([\[ref]]([ref]))
- Makefile: move SSL options into a block and refine rules a contributor ([\[ref]]([ref]))
- Update CMakeLists.txt for more portability a contributor ([\[ref]]([ref]))
- FreeBSD build fixes + CI a contributor ([\[ref]]([ref]))
- Add asynchronous test for pubsub using RESP3 a contributor ([\[ref]]([ref]))
- Trigger CI failure when Valgrind issues are found a contributor ([\[ref]]([ref]))
- Move to using make directly in Cygwin a contributor ([\[ref]]([ref]))
- Add asynchronous API tests a contributor ([\[ref]]([ref]))
- Correcting the build target `coverage` for enabled SSL a contributor ([\[ref]]([ref]))
- GH Actions: Run SSL tests during CI a contributor ([\[ref]]([ref]))
- GH: Actions - Add valgrind and CMake a contributor ([\[ref]]([ref]))
- Add Centos8 tests in GH Actions a contributor ([\[ref]]([ref]))
- We should run actions on PRs a contributor (([\[ref]]([ref]))
- Add Cygwin test in GitHub actions a contributor ([\[ref]]([ref]))
- Add Windows tests in GitHub actions a contributor ([\[ref]]([ref]))
- Switch to GitHub actions a contributor ([\[ref]]([ref]))
- Minor refactor of CVE-2021-32765 fix. a contributor ([\[ref]]([ref]))
- Remove extra comma from CMake var. a contributor ([\[ref]]([ref]))
- Add REDIS\_OPT\_PREFER\_UNSPEC a contributor ([\[ref]]([ref]))

## Contributors
We'd like to thank all the contributors who worked on this release!

<a href="https://code.example.com/contributor"><img src="https://github.com/EricDeng1001.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/Lipraxde.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/MichaelSuen-thePointer.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/SukkaW.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/adobeturchenko.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/afcidk.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/bit0fun.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/bjosv.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/bugwz.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/catterer.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/chayim.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/devnexen.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/ffontaine.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/ithewei.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/jengab.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/kristjanvalur.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/michael-grunder.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/noxiouz.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/mtdxc.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/orgads.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/pbtummillo.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/pizhenwei.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/scddev.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/smmir-cent.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/stanhu.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/sundb.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/vturchenko.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/xkszltl.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/yossigo.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/zhangtaoXT5.png" width="32" height="32"></a>
<a href="https://code.example.com/contributor"><img src="https://github.com/zuiderkwast.png" width="32" height="32"></a>

## [1.0.2](https://github.com/redis/hiredis/tree/v1.0.2) - (2021-10-07)

Announcing Hiredis v1.0.2, which fixes CVE-2021-32765 but returns the SONAME to the correct value of `1.0.0`.

- [Revert SONAME bump]([ref])
  ([Michael Grunder](https://code.example.com/contributor))

## [1.0.1](https://github.com/redis/hiredis/tree/v1.0.1) - (2021-10-04)

<span style="color:red">This release erroneously bumped the SONAME, please use [1.0.2](https://github.com/redis/hiredis/tree/v1.0.2)</span>

Announcing Hiredis v1.0.1, a security release fixing CVE-2021-32765

- Fix for [CVE-2021-32765]([ref])
  [commit]([ref])
  ([Yossi Gottlieb](https://code.example.com/contributor))

_Thanks to [Yossi Gottlieb](https://code.example.com/contributor) for the security fix and to [Microsoft Security Vulnerability Research](https://www.microsoft.com/en-us/msrc/msvr) for finding the bug._ :sparkling_heart:

## [1.0.0](https://github.com/redis/hiredis/tree/v1.0.0) - (2020-08-03)

Announcing Hiredis v1.0.0, which adds support for RESP3, SSL connections, allocator injection, and better Windows support! :tada:

_A big thanks to everyone who helped with this release.  The following list includes everyone who contributed at least five lines, sorted by lines contributed._ :sparkling_heart:

[Michael Grunder](https://code.example.com/contributor), [Yossi Gottlieb](https://code.example.com/contributor),
[Mark Nunberg](https://code.example.com/contributor), [Marcus Geelnard](https://code.example.com/contributor),
[Justin Brewer](https://code.example.com/contributor), [Valentino Geron](https://code.example.com/contributor),
[Minun Dragonation](https://code.example.com/contributor), [Omri Steiner](https://code.example.com/contributor),
[Sangmoon Yi](https://code.example.com/contributor), [Jinjiazh](https://code.example.com/contributor),
[Odin Hultgren Van Der Horst](https://code.example.com/contributor), [Muhammad Zahalqa](https://code.example.com/contributor),
[Nick Rivera](https://code.example.com/contributor), [Qi Yang](https://code.example.com/contributor),
[kevin1018](https://code.example.com/contributor)

[Full Changelog]([ref])

**BREAKING CHANGES**:

* `redisOptions` now has two timeout fields.  One for connecting, and one for commands.  If you're presently using `options->timeout` you will need to change it to use `options->connect_timeout`. (See [example]([ref]))

* Bulk and multi-bulk lengths less than -1 or greater than `LLONG_MAX` are now protocol errors. This is consistent
  with the RESP specification. On 32-bit platforms, the upper bound is lowered to `SIZE_MAX`.

* `redisReplyObjectFunctions.createArray` now takes `size_t` for its length parameter.

**New features:**
- Support for RESP3
  [\[ref]]([ref]),
  [\[ref]]([ref]),
  [\[ref]]([ref]),
  [\[ref]]([ref])
  ([Yossi Gottlieb](https://code.example.com/contributor), [Michael Grunder](https://code.example.com/contributor))
- Support for SSL connections
  [\[ref]]([ref]),
  [\[ref]]([ref]),
  [\[ref]]([ref]),
  [\[ref]]([ref]),
  [\[ref]]([ref]),
  [\[ref]]([ref]),
  [more]([ref])
  ([Mark Nunberg](https://code.example.com/contributor), [Yossi Gottlieb](https://code.example.com/contributor))
- Run-time allocator injection
  [\[ref]]([ref])
  ([Michael Grunder](https://code.example.com/contributor))
- Improved Windows support (including MinGW and Windows CI)
  [\[ref]]([ref]),
  [\[ref]]([ref])
  ([Marcus Geelnard](https://www.bitsnbites.eu/author/m/))
- Adds support for distinct connect and command timeouts
  [\[ref]]([ref]),
  [\[ref]]([ref])
  ([Valentino Geron](https://code.example.com/contributor))
- Add generic pointer and destructor to `redisContext` that users can use for context.
  [\[ref]]([ref])
  ([Michael Grunder](https://code.example.com/contributor))

**Closed issues (that involved code changes):**

- Makefile does not install TLS libraries  [\[ref]]([ref])
- redisConnectWithOptions should not set command timeout [\[ref]]([ref]), [\[ref]]([ref]) ([valentinogeron](https://code.example.com/contributor))
- Fix integer overflow in `sdsrange` [\[ref]]([ref])
- INFO & CLUSTER commands failed when using RESP3 [\[ref]]([ref])
- Windows compatibility patches [\[ref]]([ref]), [\[ref]]([ref]), [\[ref]]([ref])
- RESP3 PUSH messages incorrectly use pending callback [\[ref]]([ref])
- Asynchronous PSUBSCRIBE command fails when using RESP3 [\[ref]]([ref])
- New SSL API [\[ref]]([ref]), [\[ref]]([ref])
- Hard-coded limit of nested reply depth [\[ref]]([ref])
- Fix TCP_NODELAY in Windows/OSX [\[ref]]([ref]), [\[ref]]([ref]), [\[ref]]([ref]), [\[ref]]([ref]),
- Added timers to libev adapter.  [\[ref]]([ref]), [\[ref]]([ref])
- Initialization discards const qualifier [\[ref]]([ref])
- \[BUG\]\[MinGW64\] Error setting socket timeout  [\[ref]]([ref])
- undefined reference to hi_malloc [\[ref]]([ref])
- hiredis pkg-config file incorrectly ignores multiarch libdir spec'n [\[ref]]([ref])
- Don't use -G to build shared object on Solaris [\[ref]]([ref])
- error when make USE\_SSL=1 [\[ref]]([ref])
- Allow to change SSL Mode [\[ref]]([ref])
- hiredis/adapters/libevent.h memleak [\[ref]]([ref])
- redisLibuvPoll crash when server closes the connetion [\[ref]]([ref])
- about redisAsyncDisconnect question [\[ref]]([ref])
- hiredis adapters libuv error for help [\[ref]]([ref])
- API/ABI changes analysis [\[ref]]([ref])
- Memory leak patch in Redis [\[ref]]([ref])
- Remove the depth limitation [\[ref]]([ref])

**Merged pull requests:**

- Move SSL management to a distinct private pointer [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Move include to sockcompat.h to maintain style [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Remove erroneous tag and add license to push example [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- fix windows compiling with mingw [\[ref]]([ref]) ([rmalizia44](https://code.example.com/contributor))
- Some Windows quality of life improvements. [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Use \_WIN32 define instead of WIN32 [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Non Linux CI fixes [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Resp3 oob push support [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- fix \[ref]: defer TCP\_NODELAY in async tcp connections [\[ref]]([ref]) ([OmriSteiner](https://code.example.com/contributor))
- sdsrange overflow fix [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Use explicit pointer casting for c++ compatibility [\[ref]]([ref]) ([aureus1](https://code.example.com/contributor))
- Document allocator injection and completeness fix in test.c [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Use unique names for allocator struct members [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- New SSL API to replace redisSecureConnection\(\). [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Add logic to handle RESP3 push messages [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Use standrad isxdigit instead of custom helper function. [\[ref]]([ref]) ([tryfinally](https://code.example.com/contributor))
- Fix missing SSL build/install options. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Add link to ABI tracker [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Resp3 verbatim string support [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Allow users to replace allocator and handle OOM everywhere. [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Remove nested depth limitation. [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Attempt to fix compilation on Solaris [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Support timeouts in libev adapater [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Fix pkgconfig when installing to a custom lib dir [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Fix USE\_SSL=1 make/cmake on OSX and CMake tests [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Use correct libuv call on Windows [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Added CMake package config and fixed hiredis\_ssl on Windows [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- CMake: Set hiredis\_ssl shared object version. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Win32 tests and timeout fix [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Provides an optional cleanup callback for async data. [\[ref]]([ref]) ([heronr](https://code.example.com/contributor))
- Housekeeping fixes [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- install alloc.h [\[ref]]([ref]) ([ch1aki](https://code.example.com/contributor))
- fix spelling mistakes [\[ref]]([ref]) ([ShooterIT](https://code.example.com/contributor))
- Free the reply in redisGetReply when passed NULL [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Fix dead code in sslLogCallback relating to should\_log variable. [\[ref]]([ref]) ([natoscott](https://code.example.com/contributor))
- Fix typo in dict.c. [\[ref]]([ref]) ([Kevin-Xi](https://code.example.com/contributor))
- Adding an option to DISABLE\_TESTS [\[ref]]([ref]) ([pbotros](https://code.example.com/contributor))
- Update README with SSL support. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Fixes leaks in unit tests [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- SSL Tests [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- SSL Reorganization [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Fix MSVC build. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- SSL: Properly report SSL\_connect\(\) errors. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Silent SSL trace to stdout by default. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Port RESP3 support from Redis. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Removed whitespace before newline [\[ref]]([ref]) ([Miniwoffer](https://code.example.com/contributor))
- Add install adapters header files [\[ref]]([ref]) ([kevin1018](https://code.example.com/contributor))
- Remove unnecessary null check before free [\[ref]]([ref]) ([qlyoung](https://code.example.com/contributor))
- redisReaderGetReply leak memory [\[ref]]([ref]) ([movebean](https://code.example.com/contributor))
- fix timeout code in windows [\[ref]]([ref]) ([jman-krafton](https://code.example.com/contributor))
- test: fix errstr matching for musl libc [\[ref]]([ref]) ([ghost](https://code.example.com/contributor))
- Windows: MinGW fixes and Windows Travis builders [\[ref]]([ref]) ([mbitsnbites](https://code.example.com/contributor))
- The setsockopt and getsockopt API diffs from BSD socket and WSA one [\[ref]]([ref]) ([dragonation](https://code.example.com/contributor))
- Fix Compile Error On Windows \(Visual Studio\) [\[ref]]([ref]) ([jinjiazhang](https://code.example.com/contributor))
- Fix NXDOMAIN test case [\[ref]]([ref]) ([michael-grunder](https://code.example.com/contributor))
- Add MinGW support [\[ref]]([ref]) ([mbitsnbites](https://code.example.com/contributor))
- SSL Support [\[ref]]([ref]) ([mnunberg](https://code.example.com/contributor))
- Fix Invalid argument after redisAsyncConnectUnix [\[ref]]([ref]) ([codehz](https://code.example.com/contributor))
- Makefile: use predefined AR [\[ref]]([ref]) ([Mic92](https://code.example.com/contributor))
- FreeBSD  build fix [\[ref]]([ref]) ([devnexen](https://code.example.com/contributor))
- Fix errors not propagating properly with libuv.h. [\[ref]]([ref]) ([yossigo](https://code.example.com/contributor))
- Update README.md [\[ref]]([ref]) ([Crunsher](https://code.example.com/contributor))
- Fix redisBufferRead documentation [\[ref]]([ref]) ([hacst](https://code.example.com/contributor))
- Add CPPFLAGS to REAL\_CFLAGS [\[ref]]([ref]) ([thomaslee](https://code.example.com/contributor))
- Update createArray to take size\_t [\[ref]]([ref]) ([justinbrewer](https://code.example.com/contributor))
- fix common realloc mistake and add null check more [\[ref]]([ref]) ([charsyam](https://code.example.com/contributor))
- Proper error reporting for connect failures [\[ref]]([ref]) ([mnunberg](https://code.example.com/contributor))

\* *This Changelog was automatically generated by [github_changelog_generator](https://github.com/github-changelog-generator/github-changelog-generator)*

## [1.0.0-rc1](https://github.com/redis/hiredis/tree/v1.0.0-rc1) - (2020-07-29)

_Note:  There were no changes to code between v1.0.0-rc1 and v1.0.0 so see v1.0.0 for changelog_

### 0.14.1 (2020-03-13)

* Adds safe allocation wrappers (CVE-2020-7105, [ref], [ref]) (Michael Grunder)

### 0.14.0 (2018-09-25)
**BREAKING CHANGES**:

* Change `redisReply.len` to `size_t`, as it denotes the the size of a string

  User code should compare this to `size_t` values as well.
  If it was used to compare to other values, casting might be necessary or can be removed, if casting was applied before.

* Make string2ll static to fix conflict with Redis (Tom Lee [c3188b])
* Use -dynamiclib instead of -shared for OSX (Ryan Schmidt [a65537])
* Use string2ll from Redis w/added tests (Michael Grunder [7bef04, 60f622])
* Makefile - OSX compilation fixes (Ryan Schmidt [881fcb, 0e9af8])
* Remove redundant NULL checks (Justin Brewer [54acc8, 58e6b8])
* Fix bulk and multi-bulk length truncation (Justin Brewer [109197])
* Fix SIGSEGV in OpenBSD by checking for NULL before calling freeaddrinfo (Justin Brewer [546d94])
* Several POSIX compatibility fixes (Justin Brewer [bbeab8, 49bbaa, d1c1b6])
* Makefile - Compatibility fixes (Dimitri Vorobiev [3238cf, 12a9d1])
* Makefile - Fix make install on FreeBSD (Zach Shipko [a2ef2b])
* Makefile - don't assume $(INSTALL) is cp (Igor Gnatenko [725a96])
* Separate side-effect causing function from assert and small cleanup (amallia [b46413, 3c3234])
* Don't send negative values to `__redisAsyncCommand` (Frederik Deweerdt [706129])
* Fix leak if setsockopt fails (Frederik Deweerdt [e21c9c])
* Fix libevent leak (zfz [515228])
* Clean up GCC warning (Ichito Nagata [2ec774])
* Keep track of errno in `__redisSetErrorFromErrno()` as snprintf may use it (Jin Qing [25cd88])
* Solaris compilation fix (Donald Whyte [41b07d])
* Reorder linker arguments when building examples (Tustfarm-heart [06eedd])
* Keep track of subscriptions in case of rapid subscribe/unsubscribe (Hyungjin Kim [073dc8, be76c5, d46999])
* libuv use after free fix (Paul Scott [cbb956])
* Properly close socket fd on reconnect attempt (WSL [64d1ec])
* Skip valgrind in OSX tests (Jan-Erik Rediger [9deb78])
* Various updates for Travis testing OSX (Ted Nyman [fa3774, 16a459, bc0ea5])
* Update libevent (Chris Xin [386802])
* Change sds.h for building in C++ projects (Ali Volkan ATLI [f5b32e])
* Use proper format specifier in redisFormatSdsCommandArgv (Paulino Huerta, Jan-Erik Rediger [360a06, 8655a6])
* Better handling of NULL reply in example code (Jan-Erik Rediger [1b8ed3])
* Prevent overflow when formatting an error (Jan-Erik Rediger [0335cb])
* Compatibility fix for strerror_r (Tom Lee [bb1747])
* Properly detect integer parse/overflow errors (Justin Brewer [93421f])
* Adds CI for Windows and cygwin fixes (owent, [6c53d6, 6c3e40])
* Catch a buffer overflow when formatting the error message
* Import latest upstream sds. This breaks applications that are linked against the old hiredis v0.13
* Fix warnings, when compiled with -Wshadow
* Make hiredis compile in Cygwin on Windows, now CI-tested
* Bulk and multi-bulk lengths less than -1 or greater than `LLONG_MAX` are now
  protocol errors. This is consistent with the RESP specification. On 32-bit
  platforms, the upper bound is lowered to `SIZE_MAX`.

* Remove backwards compatibility macro's

This removes the following old function aliases, use the new name now:

| Old                         | New                    |
| --------------------------- | ---------------------- |
| redisReplyReaderCreate      | redisReaderCreate      |
| redisReplyReaderCreate      | redisReaderCreate      |
| redisReplyReaderFree        | redisReaderFree        |
| redisReplyReaderFeed        | redisReaderFeed        |
| redisReplyReaderGetReply    | redisReaderGetReply    |
| redisReplyReaderSetPrivdata | redisReaderSetPrivdata |
| redisReplyReaderGetObject   | redisReaderGetObject   |
| redisReplyReaderGetError    | redisReaderGetError    |

* The `DEBUG` variable in the Makefile was renamed to `DEBUG_FLAGS`

Previously it broke some builds for people that had `DEBUG` set to some arbitrary value,
due to debugging other software.
By renaming we avoid unintentional name clashes.

Simply rename `DEBUG` to `DEBUG_FLAGS` in your environment to make it working again.

### 0.13.3 (2015-09-16)

* Revert "Clear `REDIS_CONNECTED` flag when connection is closed".
* Make tests pass on FreeBSD (Thanks, Giacomo Olgeni)


If the `REDIS_CONNECTED` flag is cleared,
the async onDisconnect callback function will never be called.
This causes problems as the disconnect is never reported back to the user.

### 0.13.2 (2015-08-25)

* Prevent crash on pending replies in async code (Thanks, a contributor)
* Clear `REDIS_CONNECTED` flag when connection is closed (Thanks, Jerry Jacobs)
* Add MacOS X addapter (Thanks, a contributor)
* Add Qt adapter (Thanks, Pietro Cerutti)
* Add Ivykis adapter (Thanks, Gergely Nagy)

All adapters are provided as is and are only tested where possible.

### 0.13.1 (2015-05-03)

This is a bug fix release.
The new `reconnect` method introduced new struct members, which clashed with pre-defined names in pre-C99 code.
Another commit forced C99 compilation just to make it work, but of course this is not desirable for outside projects.
Other non-C99 code can now use hiredis as usual again.
Sorry for the inconvenience.

* Fix memory leak in async reply handling (Salvatore Sanfilippo)
* Rename struct member to avoid name clash with pre-c99 code (Alex Balashov, ncopa)

### 0.13.0 (2015-04-16)

This release adds a minimal Windows compatibility layer.
The parser, standalone since v0.12.0, can now be compiled on Windows
(and thus used in other client libraries as well)

* Windows compatibility layer for parser code (tzickel)
* Properly escape data printed to PKGCONF file (Dan Skorupski)
* Fix tests when assert() undefined (Keith Bennett, Matt Stancliff)
* Implement a reconnect method for the client context, this changes the structure of `redisContext` (Aaron Bedra)

### 0.12.1 (2015-01-26)

* Fix `make install`: DESTDIR support, install all required files, install PKGCONF in proper location
* Fix `make test` as 32 bit build on 64 bit platform

### 0.12.0 (2015-01-22)

* Add optional KeepAlive support

* Try again on EINTR errors

* Add libuv adapter

* Add IPv6 support

* Remove possibility of multiple close on same fd

* Add ability to bind source address on connect

* Add redisConnectFd() and redisFreeKeepFd()

* Fix getaddrinfo() memory leak

* Free string if it is unused (fixes memory leak)

* Improve redisAppendCommandArgv performance 2.5x

* Add support for SO_REUSEADDR

* Fix redisvFormatCommand format parsing

* Add GLib 2.0 adapter

* Refactor reading code into read.c

* Fix errno error buffers to not clobber errors

* Generate pkgconf during build

* Silence _BSD_SOURCE warnings

* Improve digit counting for multibulk creation


### 0.11.0

* Increase the maximum multi-bulk reply depth to 7.

* Increase the read buffer size from 2k to 16k.

* Use poll(2) instead of select(2) to support large fds (>= 1024).

### 0.10.1

* Makefile overhaul. Important to check out if you override one or more
  variables using environment variables or via arguments to the "make" tool.

* Issue [ref]: Fix potential memory leak for a multi bulk reply with 0 elements
  being created by the default reply object functions.

* Issue [ref]: Don't crash in an asynchronous context when Redis returns an error
  reply after the connection has been made (this happens when the maximum
  number of connections is reached).

### 0.10.0

* See commit log.
