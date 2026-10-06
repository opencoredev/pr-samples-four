.. _changelog-4.1:

================
 Change history
================

This document contains change notes for bugfix releases in
the 4.1.x series, please see :ref:`whatsnew-4.2` for
an overview of what's new in Celery 4.2.

.. _version-4.1.1:

4.1.1
=====
:release-date: 2018-05-21 12:48 PM PST
:release-by: Omer Katz

.. important::

	Please upgrade as soon as possible or pin Kombu to 4.1.0.

- **Breaking Change**: The module `async` in Kombu changed to `asynchronous`.

Contributed by **Omer Katz & Asif Saifuddin Auvi**

.. _version-4.1.0:

4.1.0
=====
:release-date: 2017-07-25 00:00 PM PST
:release-by: Omer Katz


- **Configuration**: CELERY_SEND_EVENTS instead of CELERYD_SEND_EVENTS for 3.1.x compatibility ([ref])

 Contributed by **abhinav nilaratna**.

- **App**: Restore behavior so Broadcast queues work. ([ref])

 Contributed by **Patrick Cloke**.

- **Sphinx**: Make appstr use standard format ([ref]) ([ref])

 Contributed by **Preston Moore**.

- **App**: Make id, name always accessible from logging.Formatter via extra ([ref])

 Contributed by **Yoichi NAKAYAMA**.

- **Worker**: Add worker_shutting_down signal ([ref])

 Contributed by **Daniel Huang**.

- **PyPy**: Support PyPy version 5.8.0 ([ref])

 Contributed by **Omer Katz**.

- **Results**: Elasticsearch: Fix serializing keys ([ref])

 Contributed by :github_user:`staticfox`.

- **Canvas**: Deserialize all tasks in a chain ([ref])

 Contributed by :github_user:`fcoelho`.

- **Systemd**: Recover loglevel for ExecStart in systemd config ([ref])

 Contributed by **Yoichi NAKAYAMA**.

- **Sphinx**: Use the Sphinx add_directive_to_domain API. ([ref])

 Contributed by **Patrick Cloke**.

- **App**: Pass properties to before_task_publish signal ([ref])

 Contributed by **Javier Domingo Cansino**.

- **Results**: Add SSL option for Redis backends ([ref])

 Contributed by **Chris Kuehl**.

- **Beat**: celery.schedule.crontab: fix reduce ([ref]) ([ref])

 Contributed by **Taylor C. Richberger**.

- **State**: Fix celery issues when using flower REST API

 Contributed by **Thierry RAMORASOAVINA**.

- **Results**: Elasticsearch: Fix serializing document id.

 Contributed by **Acey9**.

- **Beat**: Make shallow copy of schedules dictionary

 Contributed by **Brian May**.

- **Beat**: Populate heap when periodic tasks are changed

 Contributed by **Wojciech Żywno**.

- **Task**: Allow class methods to define tasks ([ref])

 Contributed by **georgepsarakis**.

- **Platforms**: Always return boolean value when checking if signal is supported ([ref]).

 Contributed by **Jian Yu**.

- **Canvas**: Avoid duplicating chains in chords ([ref])

 Contributed by **Ryan Hiebert**.

- **Canvas**: Lookup task only if list has items ([ref])

 Contributed by **Marc Gibbons**.

- **Results**: Allow unicode message for exception raised in task ([ref])

 Contributed by **George Psarakis**.

- **Python3**: Support for Python 3.6 ([ref], [ref], [ref])

 Contributed by **Jon Dufresne**, **George Psarakis**, **Asif Saifuddin Auvi**, **Omer Katz**.

- **App**: Fix retried tasks with expirations ([ref])

 Contributed by **Brendan MacDonell**.

- * Fixes items format route in docs ([ref])

 Contributed by **Slam**.

- **Utils**: Fix maybe_make_aware ([ref])

 Contributed by **Taylor C. Richberger**.

- **Task**: Fix task ETA issues when timezone is defined in configuration ([ref])

 Contributed by **George Psarakis**.

- **Concurrency**: Consumer does not shutdown properly when embedded in gevent application ([ref])

 Contributed by **Arcadiy Ivanov**.

- **Canvas**: Fix [ref]: Task replaced with group does not complete ([ref])

 Contributed by **Morgan Doocy**.

- **Task**: Correct order in chains with replaced tasks ([ref])

 Contributed by **Morgan Doocy**.

- **Result**: Enable synchronous execution of sub-tasks ([ref])

 Contributed by **shalev67**.

- **Task**: Fix request context for blocking task apply (added hostname) ([ref])

 Contributed by **Marat Sharafutdinov**.

- **Utils**: Fix task argument handling ([ref]) ([ref])

 Contributed by **Roman Sichny**.

- **Beat**: Provide a transparent method to update the Scheduler heap ([ref])

 Contributed by **Alejandro Pernin**.

- **Beat**: Specify default value for pidfile option of celery beat. ([ref])

 Contributed by **Arnaud Rocher**.

- **Results**: Elasticsearch: Stop generating a new field every time when a new result is being put ([ref])

 Contributed by **Mike Chen**.

- **Requirements**

    - Now depends on :ref:`Kombu 4.1.0 <kombu:version-4.1.0>`.

- **Results**: Elasticsearch now reuses fields when new results are added.

    Contributed by **Mike Chen**.

- **Results**: Fixed MongoDB integration when using binary encodings
  (Issue [ref]).

    Contributed by **Andrew de Quincey**.

- **Worker**: Making missing ``*args`` and ``**kwargs`` in Task protocol 1
  return empty value in protocol 2 (Issue [ref]).

    Contributed by **Roman Sichny**.

- **App**: Fixed :exc:`TypeError` in AMQP when using deprecated signal
  (Issue [ref]).

    Contributed by :github_user:`michael-k`.

- **Beat**: Added a transparent method to update the scheduler heap.

    Contributed by **Alejandro Pernin**.

- **Task**: Fixed handling of tasks with keyword arguments on Python 3
  (Issue [ref]).

    Contributed by **Roman Sichny**.

- **Task**: Fixed request context for blocking task apply by adding missing
  hostname attribute.

    Contributed by **Marat Sharafutdinov**.

- **Task**: Added option to run subtasks synchronously with
  ``disable_sync_subtasks`` argument.

    Contributed by :github_user:`shalev67`.

- **App**: Fixed chaining of replaced tasks (Issue [ref]).

    Contributed by **Morgan Doocy**.

- **Canvas**: Fixed bug where replaced tasks with groups were not completing
  (Issue [ref]).

    Contributed by **Morgan Doocy**.

- **Worker**: Fixed problem where consumer does not shutdown properly when
  embedded in a gevent application (Issue [ref]).

    Contributed by **Arcadiy Ivanov**.

- **Results**: Added support for using AWS DynamoDB as a result backend ([ref]).

    Contributed by **George Psarakis**.

- **Testing**: Added caching on pip installs.

    Contributed by :github_user:`orf`.

- **Worker**: Prevent consuming queue before ready on startup (Issue [ref]).

    Contributed by **Alan Hamlett**.

- **App**: Fixed task ETA issues when timezone is defined in configuration
  (Issue [ref]).

    Contributed by **George Psarakis**.

- **Utils**: ``maybe_make_aware`` should not modify datetime when it is
  already timezone-aware (Issue [ref]).

    Contributed by **Taylor C. Richberger**.

- **App**: Fixed retrying tasks with expirations (Issue [ref]).

    Contributed by **Brendan MacDonell**.

- **Results**: Allow unicode message for exceptions raised in task
  (Issue [ref]).

    Contributed by :github_user:`staticfox`.

- **Canvas**: Fixed :exc:`IndexError` raised when chord has an empty header.

    Contributed by **Marc Gibbons**.

- **Canvas**: Avoid duplicating chains in chords (Issue [ref]).

    Contributed by **Ryan Hiebert** and **George Psarakis**.

- **Utils**: Allow class methods to define tasks (Issue [ref]).

    Contributed by **George Psarakis**.

- **Beat**: Populate heap when periodic tasks are changed.

    Contributed by :github_user:`wzywno` and **Brian May**.

- **Results**: Added support for Elasticsearch backend options settings.

    Contributed by :github_user:`Acey9`.

- **Events**: Ensure ``Task.as_dict()`` works when not all information about
  task is available.

    Contributed by :github_user:`tramora`.

- **Schedules**: Fixed pickled crontab schedules to restore properly (Issue [ref]).

    Contributed by **Taylor C. Richberger**.

- **Results**: Added SSL option for redis backends (Issue [ref]).

    Contributed by **Chris Kuehl**.

- Documentation and examples improvements by:

    - **Bruno Alla**
    - **Jamie Alessio**
    - **Vivek Anand**
    - **Peter Bittner**
    - **Kalle Bronsen**
    - **Jon Dufresne**
    - **James Michael DuPont**
    - **Sergey Fursov**
    - **Samuel Dion-Girardeau**
    - **Daniel Hahler**
    - **Mike Helmick**
    - **Marc Hörsken**
    - **Christopher Hoskin**
    - **Daniel Huang**
    - **Primož Kerin**
    - **Michal Kuffa**
    - **Simon Legner**
    - **Anthony Lukach**
    - **Ed Morley**
    - **Jay McGrath**
    - **Rico Moorman**
    - **Viraj Navkal**
    - **Ross Patterson**
    - **Dmytro Petruk**
    - **Luke Plant**
    - **Eric Poelke**
    - **Salvatore Rinchiera**
    - **Arnaud Rocher**
    - **Kirill Romanov**
    - **Simon Schmidt**
    - **Tamer Sherif**
    - **YuLun Shih**
    - **Ask Solem**
    - **Tom 'Biwaa' Riat**
    - **Arthur Vigil**
    - **Joey Wilhelm**
    - **Jian Yu**
    - **YuLun Shih**
    - **Arthur Vigil**
    - **Joey Wilhelm**
    - :github_user:`baixuexue123`
    - :github_user:`bronsen`
    - :github_user:`michael-k`
    - :github_user:`orf`
    - :github_user:`3lnc`
