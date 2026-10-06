================
 Change history
================

This document contains change notes for bugfix & new features
in the 5.0.x , please see :ref:`whatsnew-5.0` for
an overview of what's new in Celery 5.0.

.. _version-5.0.6:

5.0.6
=====
:release-date: 2021-06-28 3.00 P.M UTC+3:00
:release-by: Omer Katz

- Inspect commands accept arguments again ([ref]).
- The :setting:`worker_pool` setting is now respected correctly ([ref]).
- Ensure AMQPContext exposes an app attribute ([ref]).
- Exit celery with non zero exit value if failing ([ref]).
- --quiet flag now actually makes celery avoid producing logs ([ref]).
- pass_context for handle_preload_options decorator ([ref]).
- Fix --pool=threads support in command line options parsing ([ref]).
- Fix the behavior of our json serialization which regressed in 5.0 ([ref]).
- celery -A app events -c camera now works as expected ([ref]).

.. _version-5.0.5:

5.0.5
=====
:release-date: 2020-12-16 5.35 P.M UTC+2:00
:release-by: Omer Katz

- Ensure keys are strings when deleting results from S3 ([ref]).
- Fix a regression breaking `celery --help` and `celery events` ([ref]).

.. _version-5.0.4:

5.0.4
=====
:release-date: 2020-12-08 2.40 P.M UTC+2:00
:release-by: Omer Katz

-  DummyClient of cache+memory:// backend now shares state between threads ([ref]).

   This fixes a problem when using our pytest integration with the in memory
   result backend.
   Because the state wasn't shared between threads, [ref] results in test suites
   hanging on `result.get()`.

.. _version-5.0.3:

5.0.3
=====
:release-date: 2020-12-03 6.30 P.M UTC+2:00
:release-by: Omer Katz

- Make `--workdir` eager for early handling ([ref]).
- When using the MongoDB backend, don't cleanup if result_expires is 0 or None ([ref]).
- Fix passing queues into purge command ([ref]).
- Restore `app.start()` and `app.worker_main()` ([ref]).
- Detaching no longer creates an extra log file ([ref]).
- Result backend instances are now thread local to ensure thread safety ([ref]).
- Don't upgrade click to 8.x since click-repl doesn't support it yet.
- Restore preload options ([ref]).

.. _version-5.0.2:

5.0.2
=====
:release-date: 2020-11-02 8.00 P.M UTC+2:00
:release-by: Omer Katz

- Fix _autodiscover_tasks_from_fixups ([ref]).
- Flush worker prints, notably the banner ([ref]).
- **Breaking Change**: Remove `ha_policy` from queue definition. ([ref])

    This argument has no effect since RabbitMQ 3.0.
    Therefore, We feel comfortable dropping it in a patch release.

- Python 3.9 support ([ref]).
- **Regression**: When using the prefork pool, pick the fair scheduling strategy by default ([ref]).
- Preserve callbacks when replacing a task with a chain ([ref]).
- Fix max_retries override on `self.retry()` ([ref]).
- Raise proper error when replacing with an empty chain ([ref])

.. _version-5.0.1:

5.0.1
=====
:release-date: 2020-10-18 1.00 P.M UTC+3:00
:release-by: Omer Katz

- Specify UTF-8 as the encoding for log files ([ref]).
- Custom headers now propagate when using the protocol 1 hybrid messages ([ref]).
- Retry creating the database schema for the database results backend
  in case of a race condition ([ref]).
- When using the Redis results backend, awaiting for a chord no longer hangs
  when setting :setting:`result_expires` to 0 ([ref]).
- When a user tries to specify the app as an option for the subcommand,
  a custom error message is displayed ([ref]).
- Fix the `--without-gossip`, `--without-mingle`, and `--without-heartbeat`
  options which now work as expected. ([ref])
- Provide a clearer error message when the application cannot be loaded.
- Avoid printing deprecation warnings for settings when they are loaded from
  Django settings ([ref]).
- Allow lowercase log levels for the `--loglevel` option ([ref]).
- Detaching now works as expected ([ref]).
- Restore broadcasting messages from `celery control` ([ref]).
- Pass back real result for single task chains ([ref]).
- Ensure group tasks a deeply serialized ([ref]).
- Fix chord element counting ([ref]).
- Restore the `celery shell` command ([ref]).

.. _version-5.0.0:

5.0.0
=====
:release-date: 2020-09-24 6.00 P.M UTC+3:00
:release-by: Omer Katz

- **Breaking Change** Remove AMQP result backend ([ref]).
- Warn when deprecated settings are used ([ref]).
- Expose retry_policy for Redis result backend ([ref]).
- Prepare Celery to support the yet to be released Python 3.9 ([ref]).

5.0.0rc3
========
:release-date: 2020-09-07 4.00 P.M UTC+3:00
:release-by: Omer Katz

- More cleanups of leftover Python 2 support ([ref]).

5.0.0rc2
========
:release-date: 2020-09-01 6.30 P.M UTC+3:00
:release-by: Omer Katz

- Bump minimum required eventlet version to 0.26.1.
- Update Couchbase Result backend to use SDK V3.
- Restore monkeypatching when gevent or eventlet are used.

5.0.0rc1
========
:release-date: 2020-08-24 9.00 P.M UTC+3:00
:release-by: Omer Katz

- Allow to opt out of ordered group results when using the Redis result backend ([ref]).
- **Breaking Change** Remove the deprecated celery.utils.encoding module.

5.0.0b1
=======
:release-date: 2020-08-19 8.30 P.M UTC+3:00
:release-by: Omer Katz

- **Breaking Change** Drop support for the Riak result backend ([ref]).
- **Breaking Change** pytest plugin is no longer enabled by default ([ref]).
  Install pytest-celery to enable it.
- **Breaking Change** Brand new CLI based on Click ([ref]).

5.0.0a2
=======
:release-date: 2020-08-05 7.15 P.M UTC+3:00
:release-by: Omer Katz

- Bump Kombu version to 5.0 ([ref]).

5.0.0a1
=======
:release-date: 2020-08-02 9.30 P.M UTC+3:00
:release-by: Omer Katz

- Removed most of the compatibility code that supports Python 2 ([ref]).
- Modernized code to work on Python 3.6 and above ([ref]).
