**DO NOT READ THIS FILE ON GITHUB, GUIDES ARE PUBLISHED ON https://guides.rubyonrails.org.**

Ruby on Rails 5.1 Release Notes
===============================

Highlights in Rails 5.1:

* Yarn Support
* Optional Webpack support
* jQuery no longer a default dependency
* System tests
* Encrypted secrets
* Parameterized mailers
* Direct & resolved routes
* Unification of form_for and form_tag into form_with

These release notes cover only the major changes. To learn about various bug
fixes and changes, please refer to the changelogs or check out the [list of
commits]([ref]) in the main Rails
repository on GitHub.

--------------------------------------------------------------------------------

Upgrading to Rails 5.1
----------------------

If you're upgrading an existing application, it's a great idea to have good test
coverage before going in. You should also first upgrade to Rails 5.0 in case you
haven't and make sure your application still runs as expected before attempting
an update to Rails 5.1. A list of things to watch out for when upgrading is
available in the
[Upgrading Ruby on Rails](upgrading_ruby_on_rails.html#upgrading-from-rails-5-0-to-rails-5-1)
guide.


Major Features
--------------

### Yarn Support

[Pull Request]([ref])

Rails 5.1 allows managing JavaScript dependencies
from npm via Yarn. This will make it easy to use libraries like React, VueJS
or any other library from npm world. The Yarn support is integrated with
the asset pipeline so that all dependencies will work seamlessly with the
Rails 5.1 app.

### Optional Webpack support

[Pull Request]([ref])

Rails apps can integrate with [Webpack](https://webpack.js.org/), a JavaScript
asset bundler, more easily using the new [Webpacker](https://github.com/rails/webpacker)
gem. Use the `--webpack` flag when generating new applications to enable Webpack
integration.

This is fully compatible with the asset pipeline, which you can continue to use for
images, fonts, sounds, and other assets. You can even have some JavaScript code
managed by the asset pipeline, and other code processed via Webpack. All of this is managed
by Yarn, which is enabled by default.

### jQuery no longer a default dependency

[Pull Request]([ref])

jQuery was required by default in earlier versions of Rails to provide features
like `data-remote`, `data-confirm` and other parts of Rails' Unobtrusive JavaScript
offerings. It is no longer required, as the UJS has been rewritten to use plain,
vanilla JavaScript. This code now ships inside of Action View as
`rails-ujs`.

You can still use jQuery if needed, but it is no longer required by default.

### System tests

[Pull Request]([ref])

Rails 5.1 has baked-in support for writing Capybara tests, in the form of
System tests. You no longer need to worry about configuring Capybara and
database cleaning strategies for such tests. Rails 5.1 provides a wrapper
for running tests in Chrome with additional features such as failure
screenshots.

### Encrypted secrets

[Pull Request]([ref])

Rails now allows management of application secrets in a secure way,
inspired by the [sekrets](https://github.com/ahoward/sekrets) gem.

Run `bin/rails secrets:setup` to set up a new encrypted secrets file. This will
also generate a master key, which must be stored outside of the repository. The
secrets themselves can then be safely checked into the revision control system,
in an encrypted form.

Secrets will be decrypted in production, using a key stored either in the
`RAILS_MASTER_KEY` environment variable, or in a key file.

### Parameterized mailers

[Pull Request]([ref])

Allows specifying common parameters used for all methods in a mailer class in
order to share instance variables, headers, and other common setup.

```ruby
class InvitationsMailer < ApplicationMailer
  before_action { @inviter, @invitee = params[:inviter], params[:invitee] }
  before_action { @account = params[:inviter].account }

  def account_invitation
    mail subject: "#{@inviter.name} invited you to their Basecamp (#{@account.name})"
  end
end
```

```ruby
InvitationsMailer.with(inviter: person_a, invitee: person_b)
                 .account_invitation.deliver_later
```

### Direct & resolved routes

[Pull Request]([ref])

Rails 5.1 adds two new methods, `resolve` and `direct`, to the routing
DSL. The `resolve` method allows customizing polymorphic mapping of models.

```ruby
resource :basket

resolve("Basket") { [:basket] }
```

```erb
<%= form_for @basket do |form| %>
  <!-- basket form -->
<% end %>
```

This will generate the singular URL `/basket` instead of the usual `/baskets/:id`.

The `direct` method allows creation of custom URL helpers.

```ruby
direct(:homepage) { "https://rubyonrails.org" }

homepage_url # => "https://rubyonrails.org"
```

The return value of the block must be a valid argument for the `url_for`
method. So, you can pass a valid string URL, Hash, Array, an
Active Model instance, or an Active Model class.

```ruby
direct :commentable do |model|
  [ model, anchor: model.dom_id ]
end

direct :main do
  { controller: 'pages', action: 'index', subdomain: 'www' }
end
```

### Unification of form_for and form_tag into form_with

[Pull Request]([ref])

Before Rails 5.1, there were two interfaces for handling HTML forms:
`form_for` for model instances and `form_tag` for custom URLs.

Rails 5.1 combines both of these interfaces with `form_with`, and
can generate form tags based on URLs, scopes, or models.

Using just a URL:

```erb
<%= form_with url: posts_path do |form| %>
  <%= form.text_field :title %>
<% end %>

<%# Will generate %>

<form action="/posts" method="post" data-remote="true">
  <input type="text" name="title">
</form>
```

Adding a scope prefixes the input field names:

```erb
<%= form_with scope: :post, url: posts_path do |form| %>
  <%= form.text_field :title %>
<% end %>

<%# Will generate %>

<form action="/posts" method="post" data-remote="true">
  <input type="text" name="post[title]">
</form>
```

Using a model infers both the URL and scope:

```erb
<%= form_with model: Post.new do |form| %>
  <%= form.text_field :title %>
<% end %>

<%# Will generate %>

<form action="/posts" method="post" data-remote="true">
  <input type="text" name="post[title]">
</form>
```

An existing model makes an update form and fills out field values:

```erb
<%= form_with model: Post.first do |form| %>
  <%= form.text_field :title %>
<% end %>

<%# Will generate %>

<form action="/posts/1" method="post" data-remote="true">
  <input type="hidden" name="_method" value="patch">
  <input type="text" name="post[title]" value="<the title of the post>">
</form>
```

Incompatibilities
-----------------

The following changes may require immediate action upon upgrade.

### Transactional tests with multiple connections

Transactional tests now wrap all Active Record connections in database
transactions.

When a test spawns additional threads, and those threads obtain database
connections, those connections are now handled specially:

The threads will share a single connection, which is inside the managed
transaction. This ensures all threads see the database in the same
state, ignoring the outermost transaction. Previously, such additional
connections were unable to see the fixture rows, for example.

When a thread enters a nested transaction, it will temporarily obtain
exclusive use of the connection, to maintain isolation.

If your tests currently rely on obtaining a separate,
outside-of-transaction, connection in a spawned thread, you'll need to
switch to more explicit connection management.

If your tests spawn threads and those threads interact while also using
explicit database transactions, this change may introduce a deadlock.

The easy way to opt-out of this new behavior is to disable transactional
tests on any test cases it affects.

Railties
--------

Please refer to the [Changelog][railties] for detailed changes.

### Removals

*   Remove deprecated `config.static_cache_control`.
    ([commit]([ref]))

*   Remove deprecated `config.serve_static_files`.
    ([commit]([ref]))

*   Remove deprecated file `rails/rack/debugger`.
    ([commit]([ref]))

*   Remove deprecated tasks: `rails:update`, `rails:template`, `rails:template:copy`,
    `rails:update:configs` and `rails:update:bin`.
    ([commit]([ref]))

*   Remove deprecated `CONTROLLER` environment variable for `routes` task.
    ([commit]([ref]))

*   Remove -j (--javascript) option from `rails new` command.
    ([Pull Request]([ref]))

### Notable changes

*   Added a shared section to `config/secrets.yml` that will be loaded for all
    environments.
    ([commit]([ref]))

*   The config file `config/secrets.yml` is now loaded in with all keys as symbols.
    ([Pull Request]([ref]))

*   Removed jquery-rails from default stack. rails-ujs, which is shipped
    with Action View, is included as default UJS adapter.
    ([Pull Request]([ref]))

*   Add Yarn support in new apps with a yarn binstub and package.json.
    ([Pull Request]([ref]))

*   Add Webpack support in new apps via the `--webpack` option, which will delegate
    to the rails/webpacker gem.
    ([Pull Request]([ref]))

*   Initialize Git repo when generating new app, if option `--skip-git` is not
    provided.
    ([Pull Request]([ref]))

*   Add encrypted secrets in `config/secrets.yml.enc`.
    ([Pull Request]([ref]))

*   Display railtie class name in `rails initializers`.
    ([Pull Request]([ref]))

Action Cable
-----------

Please refer to the [Changelog][action-cable] for detailed changes.

### Notable changes

*   Added support for `channel_prefix` to Redis and evented Redis adapters
    in `cable.yml` to avoid name collisions when using the same Redis server
    with multiple applications.
    ([Pull Request]([ref]))

*   Add `ActiveSupport::Notifications` hook for broadcasting data.
    ([Pull Request]([ref]))

Action Pack
-----------

Please refer to the [Changelog][action-pack] for detailed changes.

### Removals

*   Removed support for non-keyword arguments in `#process`, `#get`, `#post`,
    `#patch`, `#put`, `#delete`, and `#head` for the `ActionDispatch::IntegrationTest`
    and `ActionController::TestCase` classes.
    ([Commit]([ref]),
    [Commit]([ref]))

*   Removed deprecated `ActionDispatch::Callbacks.to_prepare` and
    `ActionDispatch::Callbacks.to_cleanup`.
    ([Commit]([ref]))

*   Removed deprecated methods related to controller filters.
    ([Commit]([ref]))

*   Removed deprecated support to `:text` and `:nothing` in `render`.
    ([Commit]([ref]),
    [Commit]([ref]))

*   Removed deprecated support for calling `HashWithIndifferentAccess` methods on `ActionController::Parameters`.
    ([Commit]([ref]))

### Deprecations

*   Deprecated `config.action_controller.raise_on_unfiltered_parameters`.
    It doesn't have any effect in Rails 5.1.
    ([Commit]([ref]))

### Notable changes

*   Added the `direct` and `resolve` methods to the routing DSL.
    ([Pull Request]([ref]))

*   Added a new `ActionDispatch::SystemTestCase` class to write system tests in
    your applications.
    ([Pull Request]([ref]))

Action View
-------------

Please refer to the [Changelog][action-view] for detailed changes.

### Removals

*   Removed deprecated `#original_exception` in `ActionView::Template::Error`.
    ([commit]([ref]))

*   Remove the option `encode_special_chars` misnomer from `strip_tags`.
    ([Pull Request]([ref]))

### Deprecations

*   Deprecated Erubis ERB handler in favor of Erubi.
    ([Pull Request]([ref]))

### Notable changes

*   Raw template handler (the default template handler in Rails 5) now outputs
    HTML-safe strings.
    ([commit]([ref]))

*   Change `datetime_field` and `datetime_field_tag` to generate `datetime-local`
    fields.
    ([Pull Request]([ref]))

*   New Builder-style syntax for HTML tags (`tag.div`, `tag.br`, etc.)
    ([Pull Request]([ref]))

*   Add `form_with` to unify `form_tag` and `form_for` usage.
    ([Pull Request]([ref]))

*   Add `check_parameters` option to `current_page?`.
    ([Pull Request]([ref]))

Action Mailer
-------------

Please refer to the [Changelog][action-mailer] for detailed changes.

### Notable changes

*   Allowed setting custom content type when attachments are included
    and body is set inline.
    ([Pull Request]([ref]))

*   Allowed passing lambdas as values to the `default` method.
    ([Commit]([ref]))

*   Added support for parameterized invocation of mailers to share before filters and defaults
    between different mailer actions.
    ([Commit]([ref]))

*   Passed the incoming arguments to the mailer action to `process.action_mailer` event under
    an `args` key.
    ([Pull Request]([ref]))

Active Record
-------------

Please refer to the [Changelog][active-record] for detailed changes.

### Removals

*   Removed support for passing arguments and block at the same time to
    `ActiveRecord::QueryMethods#select`.
    ([Commit]([ref]))

*   Removed deprecated `activerecord.errors.messages.restrict_dependent_destroy.one` and
    `activerecord.errors.messages.restrict_dependent_destroy.many` i18n scopes.
    ([Commit]([ref]))

*   Removed deprecated force-reload argument in singular and collection association readers.
    ([Commit]([ref]))

*   Removed deprecated support for passing a column to `#quote`.
    ([Commit]([ref]))

*   Removed deprecated `name` arguments from `#tables`.
    ([Commit]([ref]))

*   Removed deprecated behavior of `#tables` and `#table_exists?` to return tables and views
    to return only tables and not views.
    ([Commit]([ref]))

*   Removed deprecated `original_exception` argument in `ActiveRecord::StatementInvalid#initialize`
    and `ActiveRecord::StatementInvalid#original_exception`.
    ([Commit]([ref]))

*   Removed deprecated support of passing a class as a value in a query.
    ([Commit]([ref]))

*   Removed deprecated support to query using commas on LIMIT.
    ([Commit]([ref]))

*   Removed deprecated `conditions` parameter from `#destroy_all`.
    ([Commit]([ref]))

*   Removed deprecated `conditions` parameter from `#delete_all`.
    ([Commit]([ref]))

*   Removed deprecated method `#load_schema_for` in favor of `#load_schema`.
    ([Commit]([ref]))

*   Removed deprecated `#raise_in_transactional_callbacks` configuration.
    ([Commit]([ref]))

*   Removed deprecated `#use_transactional_fixtures` configuration.
    ([Commit]([ref]))

### Deprecations

*   Deprecated `error_on_ignored_order_or_limit` flag in favor of
    `error_on_ignored_order`.
    ([Commit]([ref]))

*   Deprecated `sanitize_conditions` in favor of `sanitize_sql`.
    ([Pull Request]([ref]))

*   Deprecated `supports_migrations?` on connection adapters.
    ([Pull Request]([ref]))

*   Deprecated `Migrator.schema_migrations_table_name`, use `SchemaMigration.table_name` instead.
    ([Pull Request]([ref]))

*   Deprecated using `#quoted_id` in quoting and type casting.
    ([Pull Request]([ref]))

*   Deprecated passing `default` argument to `#index_name_exists?`.
    ([Pull Request]([ref]))

### Notable changes

*   Change Default Primary Keys to BIGINT.
    ([Pull Request]([ref]))

*   Virtual/generated column support for MySQL 5.7.5+ and MariaDB 5.2.0+.
    ([Commit]([ref]))

*   Added support for limits in batch processing.
    ([Commit]([ref]))

*   Transactional tests now wrap all Active Record connections in database
    transactions.
    ([Pull Request]([ref]))

*   Skipped comments in the output of `mysqldump` command by default.
    ([Pull Request]([ref]))

*   Fixed `ActiveRecord::Relation#count` to use Ruby's `Enumerable#count` for counting
    records when a block is passed as argument instead of silently ignoring the
    passed block.
    ([Pull Request]([ref]))

*   Pass `"-v ON_ERROR_STOP=1"` flag with `psql` command to not suppress SQL errors.
    ([Pull Request]([ref]))

*   Add `ActiveRecord::Base.connection_pool.stat`.
    ([Pull Request]([ref]))

*   Inheriting directly from `ActiveRecord::Migration` raises an error.
    Specify the Rails version for which the migration was written for.
    ([Commit]([ref]))

*   An error is raised when `through` association has ambiguous reflection name.
    ([Commit]([ref]))

Active Model
------------

Please refer to the [Changelog][active-model] for detailed changes.

### Removals

*   Removed deprecated methods in `ActiveModel::Errors`.
    ([commit]([ref]))

*   Removed deprecated `:tokenizer` option in the length validator.
    ([commit]([ref]))

*   Remove deprecated behavior that halts callbacks when the return value is false.
    ([commit]([ref]))

### Notable changes

*   The original string assigned to a model attribute is no longer incorrectly
    frozen.
    ([Pull Request]([ref]))

Active Job
-----------

Please refer to the [Changelog][active-job] for detailed changes.

### Removals

*   Removed deprecated support to passing the adapter class to `.queue_adapter`.
    ([commit]([ref]))

*   Removed deprecated `#original_exception` in `ActiveJob::DeserializationError`.
    ([commit]([ref]))

### Notable changes

*   Added declarative exception handling via `ActiveJob::Base.retry_on` and `ActiveJob::Base.discard_on`.
    ([Pull Request]([ref]))

*   Yield the job instance so you have access to things like `job.arguments` on
    the custom logic after retries fail.
    ([commit]([ref]))

Active Support
--------------

Please refer to the [Changelog][active-support] for detailed changes.

### Removals

*   Removed the `ActiveSupport::Concurrency::Latch` class.
    ([Commit]([ref]))

*   Removed `halt_callback_chains_on_return_false`.
    ([Commit]([ref]))

*   Removed deprecated behavior that halts callbacks when the return is false.
    ([Commit]([ref]))

### Deprecations

*   The top level `HashWithIndifferentAccess` class has been softly deprecated
    in favor of the `ActiveSupport::HashWithIndifferentAccess` one.
    ([Pull Request]([ref]))

*   Deprecated passing string to `:if` and `:unless` conditional options on `set_callback` and `skip_callback`.
    ([Commit]([ref]))

### Notable changes

*   Fixed duration parsing and traveling to make it consistent across DST changes.
    ([Commit]([ref]),
    [Pull Request]([ref]))

*   Updated Unicode to version 9.0.0.
    ([Pull Request]([ref]))

*   Add Duration#before and #after as aliases for #ago and #since.
    ([Pull Request]([ref]))

*   Added `Module#delegate_missing_to` to delegate method calls not
    defined for the current object to a proxy object.
    ([Pull Request]([ref]))

*   Added `Date#all_day` which returns a range representing the whole day
    of the current date & time.
    ([Pull Request]([ref]))

*   Introduced the `assert_changes` and `assert_no_changes` methods for tests.
    ([Pull Request]([ref]))

*   The `travel` and `travel_to` methods now raise on nested calls.
    ([Pull Request]([ref]))

*   Update `DateTime#change` to support usec and nsec.
    ([Pull Request]([ref]))

Credits
-------

See the
[full list of contributors to Rails](https://contributors.rubyonrails.org/) for
the many people who spent many hours making Rails, the stable and robust
framework it is. Kudos to all of them.

[railties]:       https://code.example.com/rails/rails/blob/5-1-stable/railties/CHANGELOG.md
[action-pack]:    https://code.example.com/rails/rails/blob/5-1-stable/actionpack/CHANGELOG.md
[action-view]:    https://code.example.com/rails/rails/blob/5-1-stable/actionview/CHANGELOG.md
[action-mailer]:  https://code.example.com/rails/rails/blob/5-1-stable/actionmailer/CHANGELOG.md
[action-cable]:   https://code.example.com/rails/rails/blob/5-1-stable/actioncable/CHANGELOG.md
[active-record]:  https://code.example.com/rails/rails/blob/5-1-stable/activerecord/CHANGELOG.md
[active-model]:   https://code.example.com/rails/rails/blob/5-1-stable/activemodel/CHANGELOG.md
[active-support]: https://code.example.com/rails/rails/blob/5-1-stable/activesupport/CHANGELOG.md
[active-job]:     https://code.example.com/rails/rails/blob/5-1-stable/activejob/CHANGELOG.md
