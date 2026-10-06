.. _changelog-5.6:

================
 Change history
================

This document contains change notes for bugfix & new features
in the main branch & 5.6.x series, please see :ref:`whatsnew-5.6` for
an overview of what's new in Celery 5.6.

.. _version-5.6.2:

5.6.2
=====

:release-date: 2026-01-04
:release-by: Tomer Nosrati

What's Changed
~~~~~~~~~~~~~~

- Fix recursive WorkController instantiation in DjangoWorkerFixup + AttributeError when pool_cls is a string (#10045)
- Bugfix: Revoked tasks now immediately update backend status to REVOKED (#9869)
- Prepare for release: v5.6.2 (#10049)

.. _version-5.6.1:

5.6.1
=====

:release-date: 2025-12-29
:release-by: Tomer Nosrati

What's Changed
~~~~~~~~~~~~~~

- Fix Redis Sentinel ACL authentication support ([ref])
- Fix: Broker heartbeats not sent during graceful shutdown ([ref])
- docs [ref] -- Document confirm_publish broker transport option ([ref])
- close DB pools only in prefork mode ([ref])
- Fix: Avoid unnecessary Django database connection creation during cleanup ([ref])
- reliable prefork detection ([ref])
- better coverage ([ref])
- Docs: clarify `result_extended` vs periodic task metadata and show `headers["periodic_task_name"]` example ([ref])
- Stop importing pytest_subtests ([ref])
- Only use exceptiongroup backport for Python < 3.11 ([ref])
- Prepare for release: v5.6.1 ([ref])

.. _version-5.6.0:

5.6.0
=====

:release-date: 2025-11-30
:release-by: Tomer Nosrati

Celery v5.6.0 is now available.

Key Highlights
~~~~~~~~~~~~~~

See :ref:`whatsnew-5.6` for a complete overview or read the main highlights below.

Python 3.9 Minimum Version
--------------------------

Celery 5.6.0 drops support for Python 3.8 (EOL). The minimum required Python
version is now 3.9. Users still on Python 3.8 must upgrade their Python version
before upgrading to Celery 5.6.0.

Additionally, this release includes initial support for Python 3.14.

SQS: Reverted to ``pycurl`` from ``urllib3``
--------------------------------------------

The switch from ``pycurl`` to ``urllib3`` for the SQS transport (introduced in
Celery 5.5.0 via Kombu) has been reverted due to critical issues affecting SQS
users:

- Processing throughput dropped from ~100 tasks/sec to ~3/sec in some environments
- ``UnknownOperationException`` errors causing container crash loops
- Silent message processing failures with no error logs

Users of the SQS transport must ensure ``pycurl`` is installed. If you removed
``pycurl`` after upgrading to Celery 5.5.0, you will need to reinstall it.

Contributed by a contributor in
`#9620 <https://code.example.com/ref>`_.

Security Fix: Broker Credential Leak Prevention
------------------------------------------------

Fixed a security issue where broker URLs containing passwords were being logged
in plaintext by the delayed delivery mechanism. Broker credentials are now
properly sanitized in all log output.

Contributed by a contributor in
`#9997 <https://code.example.com/ref>`_.

Memory Leak Fixes
-----------------

Two significant memory leaks have been fixed in this release:

**Exception Handling Memory Leak**: Fixed a critical memory leak in task exception
handling that was particularly severe on Python 3.11+ due to enhanced traceback
data. The fix properly breaks reference cycles in tracebacks to allow garbage
collection.

Contributed by a contributor in
`#9799 <https://code.example.com/ref>`_.

**Pending Result Memory Leak**: Fixed a memory leak where ``AsyncResult``
subscriptions were not being cleaned up when results were forgotten.

Contributed by a contributor in
`#9806 <https://code.example.com/ref>`_.

ETA Task Memory Limit
---------------------

New configuration option :setting:`worker_eta_task_limit` to prevent out-of-memory
crashes when workers fetch large numbers of ETA or countdown tasks. Previously,
workers could exhaust available memory when the broker contained many scheduled tasks.

Example usage:

.. code-block:: python

    app.conf.worker_eta_task_limit = 1000

Contributed by a contributor in
`#9853 <https://code.example.com/ref>`_.

Queue Type Selection for Auto-created Queues
--------------------------------------------

New configuration options allow specifying the queue type and exchange type when
Celery auto-creates missing queues. This is particularly useful for RabbitMQ users
who want to use quorum queues with auto-created queues.

Configuration options:

- :setting:`task_create_missing_queue_type`: Sets the queue type for auto-created
  queues (e.g., ``quorum``, ``classic``)
- :setting:`task_create_missing_queue_exchange_type`: Sets the exchange type for
  auto-created queues

Example usage:

.. code-block:: python

    app.conf.task_create_missing_queue_type = 'quorum'

Contributed by a contributor in
`#9815 <https://code.example.com/ref>`_.

What's Changed
~~~~~~~~~~~~~~

- Prepare for release: v5.6.0 ([ref])

.. _version-5.6.0rc2:

5.6.0rc2
========

:release-date: 2025-11-22
:release-by: Tomer Nosrati

Celery v5.6.0 Release Candidate 2 is now available for testing.
Please help us test this version and report any issues.

What's Changed
~~~~~~~~~~~~~~

- Remove Python 4.0 version condition for pytest dependencies (#9993)
- Sanitize broker URL in delayed delivery logs (avoid leaking credentials) (#9997)
- Don't fail task on timeout during cold shutdown (#9678)
- Add Py39-314t to CI (#9999)
- asynpool: Don't return from inside a finally block (#10000)
- Prepare for (pre) release: v5.6.0rc2 (#10005)

.. _version-5.6.0rc1:

5.6.0rc1
========

:release-date: 2025-11-02
:release-by: Tomer Nosrati

Celery v5.6.0 Release Candidate 1 is now available for testing.
Please help us test this version and report any issues.

What's Changed
~~~~~~~~~~~~~~

- Add support for Django Connection pool ([ref])
- Pin tblib to ==3.1.0 ([ref])
- fix(worker): continue to attempt to bind other queues after a native delayed delivery binding failure has occurred ([ref])
- Handle UnpicklingError in persistent scheduler initialization ([ref])
- Bug Fix: Nested Chords Fail When Using django-celery-results with a Redis Backend ([ref])
- Add support pymongo  4.12 ([ref])
- Make tests compatible with pymongo >= 4.14 ([ref])
- tblib updated from 3.1.0 to 3.2.0 ([ref])
- Fix remaining function typing and docstring ([ref])
- Fix regex pattern in version parsing and remove duplicate entry in __all__ ([ref])
- Bump Kombu to v5.6.0 and removed <5.7 limit on kombu ([ref])
- Prepare for (pre) release: v5.6.0rc1 ([ref])

.. _version-5.6.0b2:

5.6.0b2
=======

:release-date: 2025-10-20
:release-by: Tomer Nosrati

Celery v5.6.0 Beta 2 is now available for testing.
Please help us test this version and report any issues.

What's Changed
~~~~~~~~~~~~~~

- GitHub Actions: Test on Python 3.14 release candidate 2 (#9891)
- Update pypy to python 3.11 (#9896)
- Feature: Add support credential_provider to Redis Backend (#9879)
- Celery.timezone: try tzlocal.get_localzone() before using LocalTimezone (#9862)
- Run integration tests on Python 3.14 (#9903)
- Fix arithmetic overflow for MSSQL result backend (#9904)
- Add documentation for task_id param for apply_async function (#9906)
- Support redis client name (#9900)
- Bump Kombu to v5.6.0rc1 (#9918)
- Fix broker connection retry attempt counter in the error log (#9911)
- fix: restrict disable-prefetch feature to Redis brokers only (#9919)
- fix(): preserve group order in replaced signature (#9910)
- Remove Python 3.8 from CI workflow (#9930)
- Update default Python versions in integration tests (#9931)
- Update tox.ini to remove Python 3.8 (#9932)
- Remove Python 3.8 from Dockerfile (#9933)
- Update Python version requirement to 3.9 (#9935)
- Update pypy version from 3.10 to 3.11 in Dockerfile (#9934)
- Flake8 fixes (#9955)
- Remove test-pypy3.txt from Dockerfile dependencies (#9939)
- Remove backports.zoneinfo for Python 3.9 compatibility (#9956)
- Update pytest-cov version for Python compatibility (#9957)
- Update pytest-rerunfailures and pre-commit versions (#9958)
- Prepare for (pre) release: v5.6.0b2 (#9938)

.. _version-5.6.0b1:

5.6.0b1
=======

:release-date: 2025-09-15
:release-by: Tomer Nosrati

Celery v5.6.0 Beta 1 is now available for testing.
Please help us test this version and report any issues.

What's Changed
~~~~~~~~~~~~~~

- docs: mention of json serializer recursive reference message size blowup ([ref]) ([ref])
- docs: typo in canvas.rst ([ref])
- Makes _on_retry return a float as required to be used as errback on retry_over_time ([ref])
- Update canvas.rst doc calculation order for callback ([ref])
- Updated Blacksmith logo ([ref])
- Made the Sponsors logos link to their website ([ref])
- add missing cloudamqp logo ([ref])
- Improve sponsor visibility ([ref])
- fix: ([ref]) task_id must not be empty with chain as body of a chord ([ref])
- Update setup.py to fix deprecation warning ([ref])
- Adds integration test for chord_unlock bug when routed to quorum/topic queue ([ref])
- Add xfail test for default queue/exchange fallback ignoring task_default_* settings ([ref])
- Add xfail test for RabbitMQ quorum queue global QoS race condition ([ref])
- fix: ([ref]) time out when chord header fails with group body ([ref])
- Fix [ref] : Add root_id and parent_id to .apply() ([ref])
- Replace DelayedDelivery connection creation to use context manger ([ref])
- Fix [ref]: Pydantic integration fails with __future__.annotations. ([ref])
- add go and rust implementation in docs ([ref])
- Fix memory leak in exception handling (Issue [ref]) ([ref])
- Fix handlers docs (Issue [ref]) ([ref])
- Remove importlib_metadata leftovers ([ref])
- Update timeout minutes for smoke tests CI ([ref])
- Revert "Remove dependency on `pycurl`" ([ref])
- Add Blacksmith Docker layer caching to all Docker builds ([ref])
- Bump Kombu to v5.6.0b1 ([ref])
- Disable pytest-xdist for smoke tests and increase retries (CI ONLY) ([ref])
- Fix Python 3.13 compatibility in events dumper ([ref])
- Dockerfile Build Optimizations ([ref])
- Migrated from useblacksmith/build-push-action@v1 to useblacksmith/setup-docker-builder@v1 in the CI ([ref])
- Remove incorrect example ([ref])
- Revert "Use Django DB max age connection setting" ([ref])
- Fix pending_result memory leak ([ref])
- Update python-package.yml ([ref])
- Bump Kombu to v5.6.0b2 ([ref])
- Refactor integration and smoke tests CI ([ref])
- Fix `AsyncResult.forget()` with couchdb backend method raises `TypeError: a bytes-like object is required, not 'str'` ([ref])
- Improve Docs for SQS Authentication ([ref])
- Added `.github/copilot-instructions.md` for GitHub Copilot ([ref])
- misc: credit removal ([ref])
- Choose queue type and exchange type when creating missing queues (fix [ref]) ([ref])
- fix: prevent celery from hanging due to spawned greenlet errors in greenlet drainers ([ref])
- Feature/disable prefetch fixes ([ref])
- Add worker_eta_task_limit configuration to manage ETA task memory usage ([ref])
- Update runner version in Docker workflow ([ref])
- Prepare for (pre) release: v5.6.0b1 ([ref])
