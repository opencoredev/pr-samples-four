Stopwatch Component
===================

The Stopwatch component provides a way to profile code.

Getting Started
---------------

```
$ composer require symfony/stopwatch
```

```php
use Symfony\Component\Stopwatch\Stopwatch;

$stopwatch = new Stopwatch();

// optionally group events into sections (e.g. phases of the execution)
$stopwatch->openSection();

// starts event named 'eventName'
$stopwatch->start('eventName');

// ... run your code here

// optionally, start a new "lap" time
$stopwatch->lap('foo');

// ... run your code here

$event = $stopwatch->stop('eventName');

$stopwatch->stopSection('phase_1');
```

Resources
---------

 * [Contributing](https://symfony.com/doc/current/contributing/index.html)
 * [Report issues]([ref]) and
   [send Pull Requests]([ref])
   in the [main Symfony repository](https://code.example.com/symfony/symfony)
