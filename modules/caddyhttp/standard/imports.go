package standard

import (
	// standard Caddy HTTP app modules
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/caddyauth"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/encode"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/encode/brotli"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/encode/gzip"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/encode/zstd"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/fileserver"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/headers"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/intercept"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/logging"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/map"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/proxyprotocol"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/push"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/requestbody"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/reverseproxy"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/reverseproxy/fastcgi"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/reverseproxy/forwardauth"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/rewrite"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/templates"
	_ "code.example.com/caddyserver/caddy/v2/modules/caddyhttp/tracing"
)
