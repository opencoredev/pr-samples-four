Fake SMS Notifier
=================

Provides Fake SMS (as email or log during development) integration for Symfony Notifier.

#### DSN example for email

```
FAKE_SMS_DSN=fakesms+email://default?to=TO&from=FROM
```

where:
 - `TO` is email who receive SMS during development
 - `FROM` is email who send SMS during development

To use a custom mailer transport:

```
FAKE_SMS_DSN=fakesms+email://mailchimp?to=TO&from=FROM
```

#### DSN example for logger

```
FAKE_SMS_DSN=fakesms+logger://default
```

Resources
---------

 * [Contributing](https://symfony.com/doc/current/contributing/index.html)
 * [Report issues]([ref]) and
   [send Pull Requests]([ref])
   in the [main Symfony repository](https://code.example.com/symfony/symfony)
