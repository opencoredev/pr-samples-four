Scaleway Bridge
===============

Provides [Scaleway Transactional Email](https://www.scaleway.com/en/transactional-email-tem/) integration for Symfony Mailer.

Configuration example:

```env
# SMTP
MAILER_DSN=scaleway+smtp://PROJECT_ID:API_KEY@default

# API
MAILER_DSN=scaleway+api://PROJECT_ID:API_KEY@default
```

where:
 - `PROJECT_ID` is your Scaleway project ID
 - `API_KEY` is your Scaleway API secret key

Resources
---------

 * [Contributing](https://symfony.com/doc/current/contributing/index.html)
 * [Report issues]([ref]) and
   [send Pull Requests]([ref])
   in the [main Symfony repository](https://code.example.com/symfony/symfony)
