---
title: "Nodes, addresses, ports and domains"
lang: en
version: development
reviewed: 2026-12-13
---

# Nodes, addresses, ports and domains

Use Infrastructure for locations, nodes and Network. A node's Agent tab concerns transport and credentials. Its service list shows assigned services; network views concern connection endpoints and allocations.

Public addresses are not the agent's private listening address. Use a valid hostname without scheme, path or port for a public hostname field. Use the explicit local-address mode for localhost/loopback tests; do not invent a public domain.

An administrator manages address records, port pools, individual ports, exclusions and service assignments. Allocated resources cannot be silently removed from an active service. TCP/UDP requirements come from the Egg; Valheim and Minecraft have different network contracts.

Service users can select allowed subdomains and manage permitted domain requests. They cannot change allocated ports or addresses, including through Minecraft configuration or software changes. The panel allocation remains authoritative.

DNS automation, including Cloudflare, requires a configured domain/zone and protected provider credentials. Adding a display alias is not proof of working DNS, NAT, firewall access or TLS. Bot services need public inbound allocations only when their actual workload requires them.
