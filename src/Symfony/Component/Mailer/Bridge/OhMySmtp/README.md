OhMySMTP Bridge
===============

# Deprecation Notice

This package has been deprecated in favor of the symfony/mail-pace-mailer since OhMySMTP has been re-branded as MailPace.

Provides [OhMySMTP](https://ohmysmtp.com) integration for Symfony Mailer.

Configuration example:

```env
# SMTP
MAILER_DSN=ohmysmtp+smtp://API_TOKEN@default

# API
MAILER_DSN=ohmysmtp+api://API_TOKEN@default
```

where:
 - `API_TOKEN` is your OhMySMTP API Token

Resources
---------

 * [Contributing](https://symfony.com/doc/current/contributing/index.html)
 * [Report issues]([ref]) and
   [send Pull Requests]([ref])
   in the [main Symfony repository](https://code.example.com/symfony/symfony)
