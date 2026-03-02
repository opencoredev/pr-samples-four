Postmark Bridge
===============

Provides Postmark integration for Symfony Mailer.

Configuration example:

```env
# SMTP
MAILER_DSN=postmark+smtp://ID@default

# API
MAILER_DSN=postmark+api://KEY@default
```

where:
 - `ID` is your Postmark Server Token
 - `KEY` is your Postmark Server Token

Resources
---------

 * [Contributing](https://symfony.com/doc/current/contributing/index.html)
 * [Report issues]([ref]) and
   [send Pull Requests]([ref])
   in the [main Symfony repository](https://code.example.com/symfony/symfony)
