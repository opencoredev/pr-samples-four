.. _changelog-5.3:

================
 Change history
================

This document contains change notes for bugfix & new features
in the & 5.3.x series, please see :ref:`whatsnew-5.3` for
an overview of what's new in Celery 5.3.

5.3.6
=====

:release-date: 2023-11-22  9:15 P.M GMT+6
:release-by: Asif Saif Uddin

This release is focused mainly to fix AWS SQS new feature comatibility issue and old regressions. 
The code changes are mostly fix for regressions. More details can be found below.

- Increased docker-build CI job timeout from 30m -> 60m ([ref])
- Incredibly minor spelling fix. ([ref])
- Fix non-zero exit code when receiving remote shutdown ([ref])
- Update task.py get_custom_headers missing 'compression' key ([ref])
- Update kombu>=5.3.4 to fix SQS request compatibility with boto JSON serializer ([ref])
- test requirements version update ([ref])
- Update elasticsearch version ([ref])
- Propagates more ImportErrors during autodiscovery ([ref])

5.3.5
=====

:release-date: 2023-11-10  7:15 P.M GMT+6
:release-by: Asif Saif Uddin

- Update test.txt versions ([ref])
- fix os.getcwd() FileNotFoundError ([ref])
- Fix typo in CONTRIBUTING.rst ([ref])
- typo(doc): configuration.rst ([ref])
- assert before raise ([ref])
- Update GHA checkout version ([ref])
- Fixed replaced_task_nesting ([ref])
- Fix code indentation for route_task() example ([ref])
- support redis 5.x ([ref])
- Fix typos in test_canvas.py ([ref])
- Marked flaky tests ([ref])
- Fix typos in calling.rst ([ref])
- Added support for replaced_task_nesting in chains ([ref])
- Fix typos in canvas.rst ([ref])
- Patch Version Release Checklist ([ref])
- Added Python 3.11 support to Dockerfile ([ref])
- Dependabot (Celery) ([ref])
- Bump actions/checkout from 3 to 4 ([ref])
- Update ETA example to include timezone ([ref])
- Replaces datetime.fromisoformat with the more lenient dateutil parser ([ref])
- Fixed indentation in Dockerfile for Python 3.11 ([ref])
- Fix git bug in Dockerfile ([ref])
- Tox lint upgrade from Python 3.9 to Python 3.11 ([ref])
- Document gevent concurrency ([ref])
- Update test.txt ([ref])
- Celery Docker Upgrades ([ref])
- pyupgrade upgrade v3.11.0 -> v3.13.0 ([ref])
- Update msgpack.txt ([ref])
- Update auth.txt ([ref])
- Update msgpack.txt to fix build issues ([ref])
- Basic ElasticSearch / ElasticClient 8.x Support ([ref])
- Fix eager tasks does not populate name field ([ref])
- Fix typo in celery.app.control ([ref])
- Update solar.txt ephem ([ref])
- Update test.txt pytest-timeout ([ref])
- Correct some mypy errors ([ref])
- Update elasticsearch.txt ([ref])
- Update test.txt deps ([ref])
- Update test.txt ([ref])
- Improved the "Next steps" documentation ([ref]). ([ref])
- Disabled couchbase tests due to broken package breaking main ([ref])
- Update elasticsearch deps ([ref])
- Update cryptography==41.0.5 ([ref])
- Update pytest==7.4.3 ([ref])
- test initial support of python 3.12.x ([ref])
- updated new versions to fix CI ([ref])
- Update zstd.txt ([ref])
- Fixed CI Support with Python 3.12 ([ref])
- updated CI, docs and classifier for next release ([ref])
- updated dockerfile to add python 3.12 ([ref])
- lint,mypy,docker-unit-tests -> Python 3.12 ([ref])
- Correct type of `request` in `task_revoked` documentation ([ref])
- update docs docker image ([ref])
- Fixed RecursionError caused by giving `config_from_object` nested mod… ([ref])
- Fix: serialization error when gossip working ([ref])
- [documentation] broker_connection_max_retries of 0 does not mean "retry forever" ([ref])
- added 2 debian package for better stability in Docker ([ref])

5.3.4
=====

:release-date: 2023-09-03 10:10 P.M GMT+2
:release-by: Tomer Nosrati

.. warning::
   This version has reverted the breaking changes introduced in 5.3.2 and 5.3.3:

   - Revert "store children with database backend" ([ref])
   - Revert "Fix eager tasks does not populate name field" ([ref])

- Bugfix: Removed unecessary stamping code from _chord.run() ([ref])
- User guide fix (hotfix for [ref]) ([ref])
- store children with database backend ([ref])
- Stamping bugfix with group/chord header errback linking ([ref])
- Use argsrepr and kwargsrepr in LOG_RECEIVED ([ref])
- Fixing minor typo in code example in calling.rst ([ref])
- add documents for timeout settings ([ref])
- fix: copyright year ([ref])
- setup.py: enable include_package_data ([ref])
- Fix eager tasks does not populate name field ([ref])
- Update test.txt dependencies ([ref])
- Update auth.txt deps ([ref])
- Fix backend.get_task_meta ignores the result_extended config parameter in mongodb backend ([ref])
- Support preload options for shell and purge commands ([ref])
- Implement safer ArangoDB queries ([ref])
- integration test: cleanup worker after test case ([ref])
- Added "Tomer Nosrati" to CONTRIBUTORS.txt ([ref])
- Update README.rst ([ref])
- Update README.rst ([ref])
- fix(canvas): add group index when unrolling tasks ([ref])
- fix(beat): debug statement should only log AsyncResult.id if it exists ([ref])
- Lint fixes & pre-commit autoupdate ([ref])
- Update auth.txt ([ref])
- Update mypy on test.txt ([ref])
- added missing kwargs arguments in some cli cmd ([ref])
- Fix [ref]: Set format_date to False when calling _get_result_meta on mongo backend ([ref])
- Docs: rewrite out-of-date code ([ref])
- Limit redis client to 4.x since 5.x fails the test suite ([ref])
- Limit tox to < 4.9 ([ref])
- Fixed issue: Flags broker_connection_retry_on_startup & broker_connection_retry aren’t reliable ([ref])
- doc update from [ref] ([ref])
- Remove tox version limit ([ref])
- Fixed AttributeError: 'str' object has no attribute ([ref])
- Upgraded Kombu from 5.3.1 -> 5.3.2 ([ref])
- Document need for CELERY_ prefix on CLI env vars ([ref])
- Use string value for CELERY_SKIP_CHECKS envvar ([ref])
- Revert "store children with database backend" ([ref])
- Revert "Fix eager tasks does not populate name field" ([ref])
- Update Changelog ([ref])
- Remove as it seems to be buggy. ([ref])
- Revert "Add Semgrep to CI" ([ref])
- Revert "Revert "Add Semgrep to CI"" ([ref])

5.3.3 (Yanked)
==============

:release-date: 2023-08-31 1:47 P.M GMT+2
:release-by: Tomer Nosrati

.. warning::
   This version has been yanked due to breaking API changes. The breaking changes include:

   - Store children with database backend ([ref])
   - Fix eager tasks does not populate name field ([ref])

- Fixed changelog for 5.3.2 release docs.

5.3.2 (Yanked)
==============

:release-date: 2023-08-31 1:30 P.M GMT+2
:release-by: Tomer Nosrati

.. warning::
   This version has been yanked due to breaking API changes. The breaking changes include:

   - Store children with database backend ([ref])
   - Fix eager tasks does not populate name field ([ref])

- Bugfix: Removed unecessary stamping code from _chord.run() ([ref])
- User guide fix (hotfix for [ref]) ([ref])
- Store children with database backend ([ref])
- Stamping bugfix with group/chord header errback linking ([ref])
- Use argsrepr and kwargsrepr in LOG_RECEIVED ([ref])
- Fixing minor typo in code example in calling.rst ([ref])
- Add documents for timeout settings ([ref])
- Fix: copyright year ([ref])
- Setup.py: enable include_package_data ([ref])
- Fix eager tasks does not populate name field ([ref])
- Update test.txt dependencies ([ref])
- Update auth.txt deps ([ref])
- Fix backend.get_task_meta ignores the result_extended config parameter in mongodb backend ([ref])
- Support preload options for shell and purge commands ([ref])
- Implement safer ArangoDB queries ([ref])
- Integration test: cleanup worker after test case ([ref])
- Added "Tomer Nosrati" to CONTRIBUTORS.txt ([ref])
- Update README.rst ([ref])
- Update README.rst ([ref])
- Fix(canvas): add group index when unrolling tasks ([ref])
- Fix(beat): debug statement should only log AsyncResult.id if it exists ([ref])
- Lint fixes & pre-commit autoupdate ([ref])
- Update auth.txt ([ref])
- Update mypy on test.txt ([ref])
- Added missing kwargs arguments in some cli cmd ([ref])
- Fix [ref]: Set format_date to False when calling _get_result_meta on mongo backend ([ref])
- Docs: rewrite out-of-date code ([ref])
- Limit redis client to 4.x since 5.x fails the test suite ([ref])
- Limit tox to < 4.9 ([ref])
- Fixed issue: Flags broker_connection_retry_on_startup & broker_connection_retry aren’t reliable ([ref])
- Doc update from [ref] ([ref])
- Remove tox version limit ([ref])
- Fixed AttributeError: 'str' object has no attribute ([ref])
- Upgraded Kombu from 5.3.1 -> 5.3.2 ([ref])

5.3.1
=====

:release-date: 2023-06-18  8:15 P.M GMT+6
:release-by: Asif Saif Uddin

- Upgrade to latest pycurl release ([ref]).
- Limit librabbitmq>=2.0.0; python_version < '3.11' ([ref]).
- Added initial support for python 3.11 ([ref]).
- ChainMap observers fix ([ref]).
- Revert optimization CLI flag behaviour back to original.
- Restrict redis 4.5.5 as it has severe bugs ([ref]).
- Tested pypy 3.10 version in CI ([ref]).
- Bump new version of kombu to 5.3.1 ([ref]).
- Fixed a small float value of retry_backoff ([ref]).
- Limit pyro4 up to python 3.10 only as it is ([ref]).

5.3.0
=====

:release-date: 2023-06-06 12:00 P.M GMT+6
:release-by: Asif Saif Uddin

- Test kombu 5.3.0 & minor doc update ([ref]).
- Update librabbitmq.txt > 2.0.0 ([ref]).
- Upgrade syntax to py3.8 ([ref]).

5.3.0rc2
========

:release-date: 2023-05-31 9:00 P.M GMT+6
:release-by: Asif Saif Uddin

- Add missing dependency.
- Fix exc_type being the exception instance rather.
- Fixed revoking tasks by stamped headers ([ref]).
- Support sqlalchemy 2.0 in tests ([ref]).
- Fix docker ([ref]).
- Update redis.txt to 4.5 ([ref]).
- Update kombu>=5.3.0rc2.

5.3.0rc1
========

:release-date: 2023-05-11 4:24 P.M GMT+2
:release-by: Tomer Nosrati

- fix functiom name by a contributor in [ref]
- Update CELERY_TASK_EAGER setting in user guide by a contributor in [ref]
- Stamping documentation fixes & cleanups by a contributor in [ref]
- switch to maintained pyro5 by a contributor in [ref]
- udate dependencies of tests by a contributor in [ref]
- cryptography==39.0.1 by a contributor in [ref]
- Annotate celery/security/certificate.py by a contributor in [ref]
- Deprecate parse_iso8601 in favor of fromisoformat by a contributor in [ref]
- pytest==7.2.2 by a contributor in [ref]
- Type annotations for celery/utils/text.py by a contributor in [ref]
- Update web framework URLs by a contributor in [ref]
- Fix contribution URL by a contributor in [ref]
- Trying to clarify CERT_REQUIRED by a contributor in [ref]
- Fix potential AttributeError on 'stamps' by a contributor in [ref]
- Type annotations for celery/apps/beat.py by a contributor in [ref]
- Fixed bug where retrying a task loses its stamps by a contributor in [ref]
- Type hints for celery/schedules.py by a contributor in [ref]
- Reference Gopher Celery in README by a contributor in [ref]
- Update sqlalchemy.txt by a contributor in [ref]
- azure-storage-blob 12.15.0 by a contributor in [ref]
- test kombu 5.3.0b3 by a contributor in [ref]
- fix: add expire string parse. by a contributor in [ref]
- Fix worker crash on un-pickleable exceptions by a contributor in [ref]
- CLI help output: avoid text rewrapping by click by a contributor in [ref]
- Warn when an unnamed periodic task override another one. by a contributor in [ref]
- Fix Task.handle_ignore not wrapping exceptions properly by a contributor in [ref]
- Hotfix for ([ref]) - Stamping bug with retry by a contributor in [ref]
- Fix integration test by a contributor in [ref]
- Fixed bug in revoke_by_stamped_headers where impl did not match doc by a contributor in [ref]
- Align revoke and revoke_by_stamped_headers return values (terminate=True) by a contributor in [ref]
- Update & simplify GHA pip caching by a contributor in [ref]
- Update auth.txt by a contributor in [ref]
- Update test.txt versions by a contributor in [ref]
- remove extra = from test.txt by a contributor in [ref]
- Update sqs.txt kombu[sqs]>=5.3.0b3 by a contributor in [ref]
- Added signal triggered before fork by a contributor in [ref]
- Update documentation on SQLAlchemy by a contributor in [ref]
- Deprecate pytz and use zoneinfo by a contributor in [ref]
- Update dev.txt by a contributor in [ref]
- Update test.txt by a contributor in [ref]
- Update test-integration.txt by a contributor in [ref]
- Update zstd.txt by a contributor in [ref]
- Update s3.txt by a contributor in [ref]
- Update msgpack.txt by a contributor in [ref]
- Update solar.txt by a contributor in [ref]
- Add Semgrep to CI by a contributor in [ref]
- Added semgrep to README.rst by a contributor in [ref]
- Update django.txt by a contributor in [ref]
- Update redis.txt 4.3.6 by a contributor in [ref]
- start removing codecov from pypi by a contributor in [ref]
- Update test.txt dependencies by a contributor in [ref]
- Improved doc for: worker_deduplicate_successful_tasks by a contributor in [ref]
- Renamed revoked_headers to revoked_stamps by a contributor in [ref]
- Ensure argument for map is JSON serializable by a contributor in [ref]

5.3.0b2
=======

:release-date: 2023-02-19 1:47 P.M GMT+2
:release-by: Asif Saif Uddin

- BLM-2: Adding unit tests to chord clone by a contributor in [ref]
- Fix unknown task error typo by a contributor in [ref]
- rename redis integration test class so that tests are executed by a contributor in [ref]
- Check certificate/private key type when loading them by a contributor in [ref]
- Added integration test_chord_header_id_duplicated_on_rabbitmq_msg_duplication() by a contributor in [ref]
- New feature flag: allow_error_cb_on_chord_header - allowing setting an error callback on chord header by a contributor in [ref]
- Update README.rst sorting Python/Celery versions by a contributor in [ref]
- Fixed a bug where stamping a chord body would not use the correct stamping method by a contributor in [ref]
- Fixed doc duplication typo for Signature.stamp() by a contributor in [ref]
- Fix issue 7726: variable used in finally block may not be instantiated by a contributor in [ref]
- Fixed bug in chord stamping with another chord as a body + unit test by a contributor in [ref]
- Use "describe_table" not "create_table" to check for existence of DynamoDB table by a contributor in [ref]
- Enhancements for task_allow_error_cb_on_chord_header tests and docs by a contributor in [ref]
- Improved custom stamping visitor documentation by a contributor in [ref]
- Improved the coverage of test_chord_stamping_body_chord() by a contributor in [ref]
- billiard >= 3.6.3.0,<5.0 for rpm by a contributor in [ref]
- Fixed memory leak with ETA tasks at connection error when worker_cancel_long_running_tasks_on_connection_loss is enabled by a contributor in [ref]
- Fixed bug where a chord with header of type tuple was not supported in the link_error flow for task_allow_error_cb_on_chord_header flag by a contributor in [ref]
- Scheduled weekly dependency update for week 38 by a contributor in [ref]
- recreate_module: set spec to the new module by a contributor in [ref]
- Override integration test config using integration-tests-config.json by a contributor in [ref]
- Fixed error handling bugs due to upgrade to a newer version of billiard by a contributor in [ref]
- Do not recommend using easy_install anymore by a contributor in [ref]
- GitHub Workflows security hardening by a contributor in [ref]
- Update ambiguous acks_late doc by a contributor in [ref]
- billiard >=4.0.2,<5.0 by a contributor in [ref]
- importlib_metadata remove deprecated entry point interfaces by a contributor in [ref]
- Scheduled weekly dependency update for week 41 by a contributor in [ref]
- pyzmq>=22.3.0 by a contributor in [ref]
- Remove amqp from the BACKEND_ALISES list by a contributor in [ref]
- Replace print by logger.debug by a contributor in [ref]
- Ignore coverage on except ImportError by a contributor in [ref]
- Add mongodb dependencies to test.txt by a contributor in [ref]
- Fix grammar typos on the whole project by a contributor in [ref]
- Remove isatty wrapper function by a contributor in [ref]
- Remove unused variable _range by a contributor in [ref]
- Add type annotation on concurrency/threads.py by a contributor in [ref]
- Fix linter workflow by a contributor in [ref]
- Scheduled weekly dependency update for week 42 by a contributor in [ref]
- Remove .cookiecutterrc by a contributor in [ref]
- Remove .coveragerc file by a contributor in [ref]
- kombu>=5.3.0b2 by a contributor in [ref]
- Fix readthedocs build failure by a contributor in [ref]
- Fixed bug in group, chord, chain stamp() method, where the visitor overrides the previously stamps in tasks of these objects by a contributor in [ref]
- Stabilized test_mutable_errback_called_by_chord_from_group_fail_multiple by a contributor in [ref]
- Use SPDX license expression in project metadata by a contributor in [ref]
- New control command revoke_by_stamped_headers by a contributor in [ref]
- Clarify wording in Redis priority docs by a contributor in [ref]
- Fix non working example of using celery_worker pytest fixture by a contributor in [ref]
- Removed the mandatory requirement to include stamped_headers key when implementing on_signature() by a contributor in [ref]
- Update serializer docs by a contributor in [ref]
- Remove reference to old Python version by a contributor in [ref]
- Added on_replace() to Task to allow manipulating the replaced sig with custom changes at the end of the task.replace() by a contributor in [ref]
- Add clarifying information to completed_count documentation by a contributor in [ref]
- Stabilized test_revoked_by_headers_complex_canvas by a contributor in [ref]
- StampingVisitor will visit the callbacks and errbacks of the signature by a contributor in [ref]
- Fix "rm: no operand" error in clean-pyc script by a contributor in [ref]
- Add --skip-checks flag to bypass django core checks by a contributor in [ref]
- Scheduled weekly dependency update for week 44 by a contributor in [ref]
- Added two new unit tests to callback stamping by a contributor in [ref]
- Sphinx extension: use inspect.signature to make it Python 3.11 compatible by a contributor in [ref]
- cryptography==38.0.3 by a contributor in [ref]
- Canvas.py doc enhancement by a contributor in [ref]
- Fix typo by a contributor in [ref]
- fix typos in optional tests by a contributor in [ref]
- Canvas.py doc enhancement by a contributor in [ref]
- Fix revoke by headers tests stability by a contributor in [ref]
- feat: add global keyprefix for backend result keys by a contributor in [ref]
- Canvas.py doc enhancement by a contributor in [ref]
- fix(sec): upgrade sqlalchemy to 1.2.18 by a contributor in [ref]
- Canvas.py doc enhancement by a contributor in [ref]
- Fix test warnings by a contributor in [ref]
- Support for out-of-tree worker pool implementations by a contributor in [ref]
- Canvas.py doc enhancement by a contributor in [ref]
- Use bound task in base task example. Closes [ref] by a contributor in [ref]
- Allow the stamping visitor itself to set the stamp value type instead of casting it to a list by a contributor in [ref]
- Stamping a task left the task properties dirty by a contributor in [ref]
- Fixed bug when chaining a chord with a group by a contributor in [ref]
- Fixed bug in the stamping visitor mechanism where the request was lacking the stamps in the 'stamps' property by a contributor in [ref]
- Fixed bug in task_accepted() where the request was not added to the requests but only to the active_requests by a contributor in [ref]
- Fix bug in TraceInfo._log_error() where the real exception obj was hiding behind 'ExceptionWithTraceback' by a contributor in [ref]
- Added integration test: test_all_tasks_of_canvas_are_stamped() by a contributor in [ref]
- Added new example for the stamping mechanism: examples/stamping by a contributor in [ref]
- Fixed a bug where replacing a stamped task and stamping it again by a contributor in [ref]
- Bugfix for nested group stamping on task replace by a contributor in [ref]
- Added integration test test_stamping_example_canvas() by a contributor in [ref]
- Fixed a bug in losing chain links when unchaining an inner chain with links by a contributor in [ref]
- Removing as not mandatory by a contributor in [ref]
- Housekeeping for Canvas.py by a contributor in [ref]
- Scheduled weekly dependency update for week 50 by a contributor in [ref]
- try pypy 3.9 in CI by a contributor in [ref]
- sqlalchemy==1.4.45 by a contributor in [ref]
- billiard>=4.1.0,<5.0 by a contributor in [ref]
- feat(typecheck): allow changing type check behavior on the app level; by a contributor in [ref]
- Add broker_channel_error_retry option by a contributor in [ref]
- Add beat_cron_starting_deadline_seconds to prevent unwanted cron runs by a contributor in [ref]
- Scheduled weekly dependency update for week 51 by a contributor in [ref]
- Added doc to "retry_errors" newly supported field of "publish_retry_policy" of the task namespace by a contributor in [ref]
- Renamed from master to main in the docs and the CI workflows by a contributor in [ref]
- Fix docs for the exchange to use with worker_direct by a contributor in [ref]
- Pin redis==4.3.4 by a contributor in [ref]
- return list of nodes to make sphinx extension compatible with Sphinx 6.0 by a contributor in [ref]
- use version range redis>=4.2.2,<4.4.0 by a contributor in [ref]
- Scheduled weekly dependency update for week 01 by a contributor in [ref]
- Add annotations to minimise differences with celery-aio-pool's tracer.py. by a contributor in [ref]
- Fixed bug where linking a stamped task did not add the stamp to the link's options by a contributor in [ref]
- sqlalchemy==1.4.46 by a contributor in [ref]
- pytz by a contributor in [ref]
- Fix few typos, provide configuration + workflow for codespell to catch any new by a contributor in [ref]
- RabbitMQ links update by a contributor in [ref]
- Ignore files generated by tests by a contributor in [ref]
- Revert "sqlalchemy==1.4.46 ([ref])" by a contributor in [ref]
- Fixed bug with replacing a stamped task with a chain or a group (inc. links/errlinks) by a contributor in [ref]
- Fixed formatting in setup.cfg that caused flake8 to misbehave by a contributor in [ref]
- Removed duplicated import Iterable by a contributor in [ref]
- Fix docs by a contributor in [ref]
- Document --logfile default by a contributor in [ref]
- Stamping Mechanism Refactoring by a contributor in [ref]
- result_backend_thread_safe config shares backend across threads by a contributor in [ref]
- Fix cronjob that use day of month and negative UTC timezone by a contributor in [ref]
- Stamping Mechanism Examples Refactoring by a contributor in [ref]
- Fixed bug in Task.on_stamp_replaced() by a contributor in [ref]
- Stamping Mechanism Refactoring 2 by a contributor in [ref]
- Changed default append_stamps from True to False (meaning duplicates … by a contributor in [ref]
- typo in comment: mailicious => malicious by a contributor in [ref]
- Fix command for starting flower with specified broker URL by a contributor in [ref]
- Improve documentation on ETA/countdown tasks ([ref]) by a contributor in [ref]

5.3.0b1
=======

:release-date: 2022-08-01 5:15 P.M UTC+6:00
:release-by: Asif Saif Uddin

- Canvas Header Stamping ([ref]).
- async chords should pass it's kwargs to the group/body.
- beat: Suppress banner output with the quiet option ([ref]).
- Fix honor Django's TIME_ZONE setting.
- Don't warn about DEBUG=True for Django.
- Fixed the on_after_finalize cannot access tasks due to deadlock.
- Bump kombu>=5.3.0b1,<6.0.
- Make default worker state limits configurable ([ref]).
- Only clear the cache if there are no active writers.
- Billiard 4.0.1

5.3.0a1
=======

:release-date: 2022-06-29 5:15 P.M UTC+6:00
:release-by: Asif Saif Uddin

- Remove Python 3.4 compatibility code.
- call ping to set connection attr for avoiding redis parse_response error.
- Use importlib instead of deprecated pkg_resources.
- fix [ref] uid duplicated in command params.
- Fix subscribed_to maybe empty ([ref]).
- Fix: Celery beat sleeps 300 seconds sometimes even when it should run a task within a few seconds (e.g. 13 seconds) [ref].
- Add security_key_password option ([ref]).
- Limit elasticsearch support to below version 8.0.
- try new major release of pytest 7 ([ref]).
- broker_connection_retry should no longer apply on startup ([ref]).
- Remove __ne__ methods ([ref]).
- fix [ref] uid and gid.
- Remove exception-throwing from the signal handler.
- Add mypy to the pipeline ([ref]).
- Expose more debugging information when receiving unknown tasks. ([ref])
- Avoid importing buf_t from billiard's compat module as it was removed.
- Avoid negating a constant in a loop. ([ref])
- Ensure expiration is of float type when migrating tasks ([ref]).
- load_extension_class_names - correct module_name ([ref])
- Bump pymongo[srv]>=4.0.2.
- Use inspect.getgeneratorstate in asynpool.gen_not_started ([ref]).
- Fix test with missing .get() ([ref]).
- azure-storage-blob>=12.11.0
- Make start_worker, setup_default_app reusable outside of pytest.
- Ensure a proper error message is raised when id for key is empty ([ref]).
- Crontab string representation does not match UNIX crontab expression.
- Worker should exit with ctx.exit to get the right exitcode for non-zero.
- Fix expiration check ([ref]).
- Use callable built-in.
- Include dont_autoretry_for option in tasks. ([ref])
- fix: Syntax error in arango query.
- Fix custom headers propagation on task retries ([ref]).
- Silence backend warning when eager results are stored.
- Reduce prefetch count on restart and gradually restore it ([ref]).
- Improve workflow primitive subclassing ([ref]).
- test kombu>=5.3.0a1,<6.0 ([ref]).
- Canvas Header Stamping ([ref]).
