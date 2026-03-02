Mailchimp Mailer
================

Provides Mandrill integration for Symfony Mailer.

Configuration example:

```env
# SMTP
MAILER_DSN=mandrill+smtp://USERNAME:PASSWORD@default

# HTTP
MAILER_DSN=mandrill+https://KEY@default

# API
MAILER_DSN=mandrill+api://KEY@default
```

where:
 - `KEY` is your Mailchimp API key

Resources
---------

 * [Contributing](https://symfony.com/doc/current/contributing/index.html)
 * [Report issues]([ref]) and
   [send Pull Requests]([ref])
   in the [main Symfony repository](https://code.example.com/symfony/symfony)
