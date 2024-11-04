package standard

import (
	// standard Caddy modules
	_ "code.example.com/caddyserver/caddy/v2/caddyconfig/caddyfile"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyevents"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyevents/eventsconfig"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyfs"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/standard"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddypki"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddypki/acmeserver"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddytls"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddytls/distributedstek"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddytls/standardstek"
	_ "code.example.com/caddyserver/caddy/v2/modules/filestorage"
	_ "code.example.com/caddyserver/caddy/v2/modules/logging"
	_ "code.example.com/caddyserver/caddy/v2/modules/metrics"
)
