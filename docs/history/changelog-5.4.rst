.. _changelog-5.4:

================
 Change history
================

This document contains change notes for bugfix & new features
in the & 5.4.x series, please see :ref:`whatsnew-5.4` for
an overview of what's new in Celery 5.4.

5.4.0
=====

:release-date: 2024-04-17
:release-by: Tomer Nosrati

Celery v5.4.0 and v5.3.x have consistently focused on enhancing the overall QA, both internally and externally.
This effort led to the new pytest-celery v1.0.0 release, developed concurrently with v5.3.0 & v5.4.0.

This release introduces two significant QA enhancements:

- **Smoke Tests**: A new layer of automatic tests has been added to Celery's standard CI. These tests are designed to handle production scenarios and complex conditions efficiently. While new contributions will not be halted due to the lack of smoke tests, we will request smoke tests for advanced changes where appropriate.
- `Standalone Bug Report Script <https://docs.celeryq.dev/projects/pytest-celery/en/latest/userguide/celery-bug-report.html>`_: The new pytest-celery plugin now allows for encapsulating a complete Celery dockerized setup within a single pytest script. Incorporating these into new bug reports will enable us to reproduce reported bugs deterministically, potentially speeding up the resolution process.

Contrary to the positive developments above, there have been numerous reports about issues with the Redis broker malfunctioning
upon restarts and disconnections. Our initial attempts to resolve this were not successful ([ref]).
With our enhanced QA capabilities, we are now prepared to address the core issue with Redis (as a broker) again.

The rest of the changes for this release are grouped below, with the changes from the latest release candidate listed at the end.

Changes
-------
- Add a Task class specialised for Django ([ref])
- Add Google Cloud Storage (GCS) backend ([ref])
- Added documentation to the smoke tests infra ([ref])
- Added a checklist item for using pytest-celery in a bug report ([ref])
- Bugfix: Missing id on chain ([ref])
- Bugfix: Worker not consuming tasks after Redis broker restart ([ref])
- Catch UnicodeDecodeError when opening corrupt beat-schedule.db ([ref])
- chore(ci): Enhance CI with `workflow_dispatch` for targeted debugging and testing ([ref])
- Doc: Enhance "Testing with Celery" section ([ref])
- Docfix: pip install celery[sqs] -> pip install "celery[sqs]" ([ref])
- Enable efficient `chord` when using dynamicdb as backend store ([ref])
- feat(daemon): allows daemonization options to be fetched from app settings ([ref])
- Fix DeprecationWarning: datetime.datetime.utcnow() ([ref])
- Fix recursive result parents on group in middle of chain ([ref])
- Fix typos and grammar ([ref])
- Fixed version documentation tag from [ref] in configuration.rst ([ref])
- Hotfix: Smoke tests didn't allow customizing the worker's command arguments, now it does ([ref])
- Make custom remote control commands available in CLI ([ref])
- Print safe_say() to stdout for non-error flows ([ref])
- Support moto 5.0 ([ref])
- Update contributing guide to use ssh upstream url ([ref])
- Update optimizing.rst ([ref])
- Updated concurrency docs page. ([ref])

Dependencies Updates
--------------------
- Bump actions/setup-python from 4 to 5 ([ref])
- Bump codecov/codecov-action from 3 to 4 ([ref])
- Bump isort from 5.12.0 to 5.13.2 ([ref])
- Bump msgpack from 1.0.7 to 1.0.8 ([ref])
- Bump mypy from 1.8.0 to 1.9.0 ([ref])
- Bump pre-commit to 3.6.1 ([ref])
- Bump pre-commit/action from 3.0.0 to 3.0.1 ([ref])
- Bump pytest from 8.0.2 to 8.1.1 ([ref])
- Bump pytest-celery to v1.0.0 ([ref])
- Bump pytest-cov to 5.0.0 ([ref])
- Bump pytest-order from 1.2.0 to 1.2.1 ([ref])
- Bump pytest-subtests from 0.11.0 to 0.12.1 ([ref])
- Bump pytest-timeout from 2.2.0 to 2.3.1 ([ref])
- Bump python-memcached from 1.59 to 1.61 ([ref])
- Bump sphinx-click from 4.4.0 to 5.1.0 ([ref])
- Update cryptography to 42.0.5 ([ref])
- Update elastic-transport requirement from <=8.12.0 to <=8.13.0 ([ref])
- Update elasticsearch requirement from <=8.12.1 to <=8.13.0 ([ref])
- Upgraded Sphinx from v5.3.0 to v7.x.x ([ref])

Changes since 5.4.0rc2
----------------------
- Update elastic-transport requirement from <=8.12.0 to <=8.13.0 ([ref])
- Update elasticsearch requirement from <=8.12.1 to <=8.13.0 ([ref])
- Hotfix: Smoke tests didn't allow customizing the worker's command arguments, now it does ([ref])
- Bump pytest-celery to 1.0.0rc3 ([ref])
- Update optimizing.rst ([ref])
- Doc: Enhance "Testing with Celery" section ([ref])
- Bump pytest-celery to v1.0.0 ([ref])
- Bump pytest-order from 1.2.0 to 1.2.1 ([ref])
- Added documentation to the smoke tests infra ([ref])
- Added a checklist item for using pytest-celery in a bug report ([ref])
- Added changelog for v5.4.0 ([ref])
- Bump version: 5.4.0rc2 → 5.4.0 ([ref])

5.4.0rc2
========

:release-date: 2024-03-27
:release-by: Tomer Nosrati

- feat(daemon): allows daemonization options to be fetched from app settings ([ref])
- Fixed version documentation tag from [ref] in configuration.rst ([ref])
- Upgraded Sphinx from v5.3.0 to v7.x.x ([ref])
- Update elasticsearch requirement from <=8.11.1 to <=8.12.0 ([ref])
- Update elastic-transport requirement from <=8.11.0 to <=8.12.0 ([ref])
- Update cryptography to 42.0.0 ([ref])
- Catch UnicodeDecodeError when opening corrupt beat-schedule.db ([ref])
- Update cryptography to 42.0.1 ([ref])
- Limit moto to <5.0.0 until the breaking issues are fixed ([ref])
- Enable efficient `chord` when using dynamicdb as backend store ([ref])
- Add a Task class specialised for Django ([ref])
- Sync kombu versions in requirements and setup.cfg ([ref])
- chore(ci): Enhance CI with `workflow_dispatch` for targeted debugging and testing ([ref])
- Update cryptography to 42.0.2 ([ref])
- Docfix: pip install celery[sqs] -> pip install "celery[sqs]" ([ref])
- Bump pre-commit/action from 3.0.0 to 3.0.1 ([ref])
- Support moto 5.0 ([ref])
- Another fix for `link_error` signatures being `dict`s instead of `Signature` s ([ref])
- Bump codecov/codecov-action from 3 to 4 ([ref])
- Upgrade from pytest-celery v1.0.0b1 -> v1.0.0b2 ([ref])
- Bump pytest from 7.4.4 to 8.0.0 ([ref])
- Update pre-commit to 3.6.1 ([ref])
- Update cryptography to 42.0.3 ([ref])
- Bump pytest from 8.0.0 to 8.0.1 ([ref])
- Update cryptography to 42.0.4 ([ref])
- Update pytest to 8.0.2 ([ref])
- Update cryptography to 42.0.5 ([ref])
- Update elasticsearch requirement from <=8.12.0 to <=8.12.1 ([ref])
- Eliminate consecutive chords generated by group | task upgrade ([ref])
- Make custom remote control commands available in CLI ([ref])
- Add Google Cloud Storage (GCS) backend ([ref])
- Bump msgpack from 1.0.7 to 1.0.8 ([ref])
- Update pytest to 8.1.0 ([ref])
- Bump pytest-timeout from 2.2.0 to 2.3.1 ([ref])
- Bump pytest-subtests from 0.11.0 to 0.12.1 ([ref])
- Bump mypy from 1.8.0 to 1.9.0 ([ref])
- Update pytest to 8.1.1 ([ref])
- Update contributing guide to use ssh upstream url ([ref])
- Fix recursive result parents on group in middle of chain ([ref])
- Bump pytest-celery to 1.0.0b4 ([ref])
- Adjusted smoke tests CI time limit ([ref])
- Update pytest-rerunfailures to 14.0 ([ref])
- Use the "all" extra for pytest-celery ([ref])
- Fix typos and grammar ([ref])
- Bump pytest-celery to 1.0.0rc1 ([ref])
- Print safe_say() to stdout for non-error flows ([ref])
- Update pytest-cov to 5.0.0 ([ref])
- Bump pytest-celery to 1.0.0rc2 ([ref])

5.4.0rc1
========

:release-date: 2024-01-17 7:00 P.M GMT+2
:release-by: Tomer Nosrati

Celery v5.4 continues our effort to provide improved stability in production
environments. The release candidate version is available for testing.
The official release is planned for March-April 2024.

- New Config: worker_enable_prefetch_count_reduction ([ref])
- Added "Serverless" section to Redis doc (redis.rst) ([ref])
- Upstash's Celery example repo link fix ([ref])
- Update mypy version ([ref])
- Update cryptography dependency to 41.0.7 ([ref])
- Add type annotations to celery/utils/nodenames.py ([ref])
- Issue 3426. Adding myself to the contributors. ([ref])
- Bump actions/setup-python from 4 to 5 ([ref])
- Fixed bug where chord.link_error() throws an exception on a dict type errback object ([ref])
- Bump github/codeql-action from 2 to 3 ([ref])
- Fixed multiprocessing integration tests not running on Mac ([ref])
- Added make docker-docs ([ref])
- Fix DeprecationWarning: datetime.datetime.utcnow() ([ref])
- Remove `new` adjective in docs ([ref])
- add type annotation to celery/utils/sysinfo.py ([ref])
- add type annotation to celery/utils/iso8601.py ([ref])
- Change type annotation to celery/utils/iso8601.py ([ref])
- Update test deps ([ref])
- Mark flaky: test_asyncresult_get_cancels_subscription() ([ref])
- change _read_as_base64 (b64encode returns bytes) on celery/utils/term.py ([ref])
- Replace string concatenation with fstring on celery/utils/term.py ([ref])
- Add type annotation to celery/utils/term.py ([ref])
- Skipping test_tasks::test_task_accepted ([ref])
- Updated concurrency docs page. ([ref])
- Changed pyup -> dependabot for updating dependencies ([ref])
- Bump isort from 5.12.0 to 5.13.2 ([ref])
- Update elasticsearch requirement from <=8.11.0 to <=8.11.1 ([ref])
- Bump sphinx-click from 4.4.0 to 5.1.0 ([ref])
- Bump python-memcached from 1.59 to 1.61 ([ref])
- Update elastic-transport requirement from <=8.10.0 to <=8.11.0 ([ref])
- python-memcached==1.61 -> python-memcached>=1.61 ([ref])
- Remove usage of utcnow ([ref])
- Smoke Tests ([ref])
- Moved smoke tests to their own workflow ([ref])
- Bugfix: Worker not consuming tasks after Redis broker restart ([ref])
- Bugfix: Missing id on chain ([ref])
