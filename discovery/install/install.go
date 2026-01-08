// Copyright The Prometheus Authors
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
// http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// Package install has the side-effect of registering all builtin
// service discovery config types.
package install

import (
	_ "code.example.com/prometheus/prometheus/discovery/aws"          // register aws
	_ "code.example.com/prometheus/prometheus/discovery/azure"        // register azure
	_ "code.example.com/prometheus/prometheus/discovery/consul"       // register consul
	_ "code.example.com/prometheus/prometheus/discovery/digitalocean" // register digitalocean
	_ "code.example.com/prometheus/prometheus/discovery/dns"          // register dns
	_ "code.example.com/prometheus/prometheus/discovery/eureka"       // register eureka
	_ "code.example.com/prometheus/prometheus/discovery/file"         // register file
	_ "code.example.com/prometheus/prometheus/discovery/gce"          // register gce
	_ "code.example.com/prometheus/prometheus/discovery/hetzner"      // register hetzner
	_ "code.example.com/prometheus/prometheus/discovery/http"         // register http
	_ "code.example.com/prometheus/prometheus/discovery/ionos"        // register ionos
	_ "code.example.com/prometheus/prometheus/discovery/kubernetes"   // register kubernetes
	_ "code.example.com/prometheus/prometheus/discovery/linode"       // register linode
	_ "code.example.com/prometheus/prometheus/discovery/marathon"     // register marathon
	_ "code.example.com/prometheus/prometheus/discovery/moby"         // register moby
	_ "code.example.com/prometheus/prometheus/discovery/nomad"        // register nomad
	_ "code.example.com/prometheus/prometheus/discovery/openstack"    // register openstack
	_ "code.example.com/prometheus/prometheus/discovery/ovhcloud"     // register ovhcloud
	_ "code.example.com/prometheus/prometheus/discovery/puppetdb"     // register puppetdb
	_ "code.example.com/prometheus/prometheus/discovery/scaleway"     // register scaleway
	_ "code.example.com/prometheus/prometheus/discovery/stackit"      // register stackit
	_ "code.example.com/prometheus/prometheus/discovery/triton"       // register triton
	_ "code.example.com/prometheus/prometheus/discovery/uyuni"        // register uyuni
	_ "code.example.com/prometheus/prometheus/discovery/vultr"        // register vultr
	_ "code.example.com/prometheus/prometheus/discovery/xds"          // register xds
	_ "code.example.com/prometheus/prometheus/discovery/zookeeper"    // register zookeeper
)
