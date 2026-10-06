.. _whatsnew-4.1:

===========================================
 What's new in Celery 4.1 (latentcall)
===========================================
:Author: Omer Katz (``omer.drow at gmail.com``)

.. sidebar:: Change history

    What's new documents describe the changes in major versions,
    we also have a :ref:`changelog` that lists the changes in bugfix
    releases (0.0.x), while older series are archived under the :ref:`history`
    section.

Celery is a simple, flexible, and reliable distributed system to
process vast amounts of messages, while providing operations with
the tools required to maintain such a system.

It's a task queue with focus on real-time processing, while also
supporting task scheduling.

Celery has a large and diverse community of users and contributors,
you should come join us :ref:`on IRC <irc-channel>`
or :ref:`our mailing-list <mailing-list>`.

To read more about Celery you should go read the :ref:`introduction <intro>`.

While this version is backward compatible with previous versions
it's important that you read the following section.

This version is officially supported on CPython 2.7, 3.4, 3.5 & 3.6
and is also supported on PyPy.

.. _`website`: http://celeryproject.org/

.. topic:: Table of Contents

    Make sure you read the important notes before upgrading to this version.

.. contents::
    :local:
    :depth: 2

Preface
=======

The 4.1.0 release continues to improve our efforts to provide you with
the best task execution platform for Python.

This release is mainly a bug fix release, ironing out some issues and regressions
found in Celery 4.0.0.

We added official support for Python 3.6 and PyPy 5.8.0.

This is the first time we release without Ask Solem as an active contributor.
We'd like to thank him for his hard work in creating and maintaining Celery over the years.

Since Ask Solem was not involved there were a few kinks in the release process
which we promise to resolve in the next release.
This document was missing when we did release Celery 4.1.0.
Also, we did not update the release codename as we should have.
We apologize for the inconvenience.

For the time being, I, Omer Katz will be the release manager.

Thank you for your support!

*— Omer Katz*

Wall of Contributors
--------------------

Acey <developer@example.com>
Acey9 <developer@example.com>
Alan Hamlett <developer@example.com>
Alan Justino da Silva <developer@example.com>
Alejandro Pernin <developer@example.com>
Alli <developer@example.com>
Andreas Pelme <developer@example.com>
Andrew de Quincey <developer@example.com>
Anthony Lukach <developer@example.com>
Arcadiy Ivanov <developer@example.com>
Arnaud Rocher <developer@example.com>
Arthur Vigil <developer@example.com>
Asif Saifuddin Auvi <developer@example.com>
Ask Solem <developer@example.com>
BLAGA Razvan-Paul <developer@example.com>
Brendan MacDonell <developer@example.com>
Brian Luan <developer@example.com>
Brian May <developer@example.com>
Bruno Alla <developer@example.com>
Chris Kuehl <developer@example.com>
Christian <developer@example.com>
Christopher Hoskin <developer@example.com>
Daniel Hahler <developer@example.com>
Daniel Huang <developer@example.com>
Derek Harland <developer@example.com>
Dmytro Petruk <developer@example.com>
Ed Morley <developer@example.com>
Eric Poelke <developer@example.com>
Felipe <developer@example.com>
François Voron <developer@example.com>
GDR! <developer@example.com>
George Psarakis <developer@example.com>
J Alan Brogan <developer@example.com>
James Michael DuPont <developer@example.com>
Jamie Alessio <developer@example.com>
Javier Domingo Cansino <developer@example.com>
Jay McGrath <developer@example.com>
Jian Yu <developer@example.com>
Joey Wilhelm <developer@example.com>
Jon Dufresne <developer@example.com>
Kalle Bronsen <developer@example.com>
Kirill Romanov <developer@example.com>
Laurent Peuch <developer@example.com>
Luke Plant <developer@example.com>
Marat Sharafutdinov <developer@example.com>
Marc Gibbons <developer@example.com>
Marc Hörsken <developer@example.com>
Michael <developer@example.com>
Michael Howitz <developer@example.com>
Michal Kuffa <developer@example.com>
Mike Chen <developer@example.com>
Mike Helmick <developer@example.com>
Morgan Doocy <developer@example.com>
Moussa Taifi <developer@example.com>
Omer Katz <developer@example.com>
Patrick Cloke <developer@example.com>
Peter Bittner <developer@example.com>
Preston Moore <developer@example.com>
Primož Kerin <developer@example.com>
Pysaoke <developer@example.com>
Rick Wargo <developer@example.com>
Rico Moorman <developer@example.com>
Roman Sichny <developer@example.com>
Ross Patterson <developer@example.com>
Ryan Hiebert <developer@example.com>
Rémi Marenco <developer@example.com>
Salvatore Rinchiera <developer@example.com>
Samuel Dion-Girardeau <developer@example.com>
Sergey Fursov <developer@example.com>
Simon Legner <developer@example.com>
Simon Schmidt <developer@example.com>
Slam <developer@example.com>
Static <developer@example.com>
Steffen Allner <developer@example.com>
Steven <developer@example.com>
Steven Johns <developer@example.com>
Tamer Sherif <developer@example.com>
Tao Qingyun <developer@example.com>
Tayfun Sen <developer@example.com>
Taylor C. Richberger <developer@example.com>
Thierry RAMORASOAVINA <developer@example.com>
Tom 'Biwaa' Riat <developer@example.com>
Viktor Holmqvist <developer@example.com>
Viraj <developer@example.com>
Vivek Anand <developer@example.com>
Will <developer@example.com>
Wojciech Żywno <developer@example.com>
Yoichi NAKAYAMA <developer@example.com>
YuLun Shih <developer@example.com>
Yuhannaa <developer@example.com>
abhinav nilaratna <developer@example.com>
aydin <developer@example.com>
csfeathers <developer@example.com>
georgepsarakis <developer@example.com>
orf <developer@example.com>
shalev67 <developer@example.com>
sww <developer@example.com>
tnir <developer@example.com>
何翔宇(Sean Ho) <developer@example.com>

.. note::

    This wall was automatically generated from git history,
    so sadly it doesn't not include the people who help with more important
    things like answering mailing-list questions.


.. _v410-important:

Important Notes
===============

Added support for Python 3.6 & PyPy 5.8.0
-----------------------------------------

We now run our unit test suite and integration test suite on Python 3.6.x
and PyPy 5.8.0.

We expect newer versions of PyPy to work but unfortunately we do not have the
resources to test PyPy with those versions.

The supported Python Versions are:

- CPython 2.7
- CPython 3.4
- CPython 3.5
- CPython 3.6
- PyPy 5.8 (``pypy2``)

.. _v410-news:

News
====

Result Backends
---------------

New DynamoDB Results Backend
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

We added a new results backend for those of you who are using DynamoDB.

If you are interested in using this results backend, refer to :ref:`conf-dynamodb-result-backend` for more information.

Elasticsearch
~~~~~~~~~~~~~

The Elasticsearch results backend is now more robust and configurable.

See :ref:`conf-elasticsearch-result-backend` for more information
about the new configuration options.

Redis
~~~~~

The Redis results backend can now use TLS to encrypt the communication with the
Redis database server.

See :ref:`conf-redis-result-backend`.

MongoDB
~~~~~~~

The MongoDB results backend can now handle binary-encoded task results.

This was a regression from 4.0.0 which resulted in a problem using serializers
such as MsgPack or Pickle in conjunction with the MongoDB results backend.

Periodic Tasks
--------------

The task schedule now updates automatically when new tasks are added.
Now if you use the Django database scheduler, you can add and remove tasks from the schedule without restarting Celery beat.

Tasks
-----

The ``disable_sync_subtasks`` argument was added to allow users to override disabling
synchronous subtasks.

See :ref:`task-synchronous-subtasks`

Canvas
------

Multiple bugs were resolved resulting in a much smoother experience when using Canvas.
