.. _changelog-5.1:

================
 Change history
================

This document contains change notes for bugfix & new features
in the & 5.1.x series, please see :ref:`whatsnew-5.1` for
an overview of what's new in Celery 5.1.

.. version-5.1.2:

5.1.2
=====
:release-date: 2021-06-28 16.15 P.M UTC+3:00
:release-by: Omer Katz

- When chords fail, correctly call errbacks. ([ref])

    We had a special case for calling errbacks when a chord failed which
    assumed they were old style. This change ensures that we call the proper
    errback dispatch method which understands new and old style errbacks,
    and adds test to confirm that things behave as one might expect now.
- Avoid using the ``Event.isSet()`` deprecated alias. ([ref])
- Reintroduce sys.argv default behaviour for ``Celery.start()``. ([ref])

.. version-5.1.1:

5.1.1
=====
:release-date: 2021-06-17 16.10 P.M UTC+3:00
:release-by: Omer Katz

- Fix ``--pool=threads`` support in command line options parsing. ([ref])
- Fix ``LoggingProxy.write()`` return type. ([ref])
- Couchdb key is now always coerced into a string. ([ref])
- grp is no longer imported unconditionally. ([ref])
    This fixes a regression in 5.1.0 when running Celery in non-unix systems.
- Ensure regen utility class gets marked as done when concertised. ([ref])
- Preserve call/errbacks of replaced tasks. ([ref])
- Use single-lookahead for regen consumption. ([ref])
- Revoked tasks are no longer incorrectly marked as retried. ([ref], [ref])

.. version-5.1.0:

5.1.0
=====
:release-date: 2021-05-23 19.20 P.M UTC+3:00
:release-by: Omer Katz

- ``celery -A app events -c camera`` now works as expected. ([ref])
- Bump minimum required Kombu version to 5.1.0.

.. _version-5.1.0rc1:

5.1.0rc1
========
:release-date: 2021-05-02 16.06 P.M UTC+3:00
:release-by: Omer Katz

- Celery Mailbox accept and serializer parameters are initialized from configuration. ([ref])
- Error propagation and errback calling for group-like signatures now works as expected. ([ref])
- Fix sanitization of passwords in sentinel URIs. ([ref])
- Add LOG_RECEIVED to customize logging. ([ref])

.. _version-5.1.0b2:

5.1.0b2
=======
:release-date: 2021-05-02 16.06 P.M UTC+3:00
:release-by: Omer Katz

- Fix the behavior of our json serialization which regressed in 5.0. ([ref])
- Add support for SQLAlchemy 1.4. ([ref])
- Safeguard against schedule entry without kwargs. ([ref])
- ``task.apply_async(ignore_result=True)`` now avoids persisting the results. ([ref])
- Update systemd tmpfiles path. ([ref])
- Ensure AMQPContext exposes an app attribute. ([ref])
- Inspect commands accept arguments again ([ref]).
- Chord counting of group children is now accurate. ([ref])
- Add a setting :setting:`worker_cancel_long_running_tasks_on_connection_loss`
  to terminate tasks with late acknowledgement on connection loss. ([ref])
- The ``task-revoked`` event and the ``task_revoked`` signal are not duplicated
  when ``Request.on_failure`` is called. ([ref])
- Restore pickling support for ``Retry``. ([ref])
- Add support in the redis result backend for authenticating with a username. ([ref])
- The :setting:`worker_pool` setting is now respected correctly. ([ref])

.. _version-5.1.0b1:

5.1.0b1
=======
:release-date: 2021-04-02 10.25 P.M UTC+6:00
:release-by: Asif Saif Uddin

- Add sentinel_kwargs to Redis Sentinel docs.
- Depend on the maintained python-consul2 library. ([ref]).
- Use result_chord_join_timeout instead of hardcoded default value.
- Upgrade AzureBlockBlob storage backend to use Azure blob storage library v12 ([ref]).
- Improved integration tests.
- pass_context for handle_preload_options decorator ([ref]).
- Makes regen less greedy ([ref]).
- Pytest worker shutdown timeout ([ref]).
- Exit celery with non zero exit value if failing ([ref]).
- Raise BackendStoreError when set value is too large for Redis.
- Trace task optimizations are now set via Celery app instance.
- Make trace_task_ret and fast_trace_task public.
- reset_worker_optimizations and create_request_cls has now app as optional parameter.
- Small refactor in exception handling of on_failure ([ref]).
- Fix for issue [ref] "Celery Result backend on Windows OS".
- Add store_eager_result setting so eager tasks can store result on the result backend ([ref]).
- Allow heartbeats to be sent in tests ([ref]).
- Fixed default visibility timeout note in sqs documentation.
- Support Redis Sentinel with SSL.
- Simulate more exhaustive delivery info in apply().
- Start chord header tasks as soon as possible ([ref]).
- Forward shadow option for retried tasks ([ref]).
- --quiet flag now actually makes celery avoid producing logs ([ref]).
- Update platforms.py "superuser privileges" check ([ref]).
- Remove unused property `autoregister` from the Task class ([ref]).
- fnmatch.translate() already translates globs for us. ([ref]).
- Upgrade some syntax to Python 3.6+.
- Add `azureblockblob_base_path` config ([ref]).
- Fix checking expiration of X.509 certificates ([ref]).
- Drop the lzma extra.
- Fix JSON decoding errors when using MongoDB as backend ([ref]).
- Allow configuration of RedisBackend's health_check_interval ([ref]).
- Safeguard against schedule entry without kwargs ([ref]).
- Docs only - SQS broker - add STS support ([ref]) through kombu.
- Drop fun_accepts_kwargs backport.
- Tasks can now have required kwargs at any order ([ref]).
- Min py-amqp 5.0.6.
- min billiard is now 3.6.4.0.
- Minimum kombu now is5.1.0b1.
- Numerous docs fixes.
- Moved CI to github action.
- Updated deployment scripts.
- Updated docker.
- Initial support of python 3.9 added.
