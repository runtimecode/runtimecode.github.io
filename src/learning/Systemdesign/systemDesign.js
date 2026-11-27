const systemDesignContent = [
  {
    slug: "system-design-blueprint",
    type: "System design handbook",
    title: "System Design Blueprint: requirements and building blocks",
    summary:
      "A practical starting point for turning product needs into a high-level architecture. Use the component map as a toolbox: select only the building blocks justified by requirements, scale, risk, and operating constraints.",
    updatedAt: "2026-11-27",
    visible: true,
    overviewDiagram: {
      title: "From requirements to an operable system",
      code: `flowchart LR
  requirements["Goals, users,<br/>scope and constraints"] --> quantify["Traffic, data,<br/>latency and SLOs"]
  quantify --> edge["Clients and edge<br/>DNS · CDN · WAF · API"]
  edge --> services["Application services<br/>monolith · services · functions"]
  services --> data["State and integration<br/>databases · cache · events"]
  data --> operate["Deploy and operate<br/>security · observability · recovery"]
  security["Security and privacy"] -.-> edge
  security -.-> services
  security -.-> data
  reliability["Reliability and failure handling"] -.-> edge
  reliability -.-> services
  reliability -.-> data`,
    },
    componentGroups: [
      {
        title: "1. Clients and edge",
        components: [
          {
            name: "Web, mobile, partner clients",
            description:
              "User interfaces or external systems that consume the product API.",
            decision:
              "Identify client types, network conditions, authentication, and compatibility needs.",
          },
          {
            name: "DNS and CDN",
            description:
              "Resolve service names; cache and deliver suitable static or cacheable content near users.",
            decision:
              "Use a CDN for global delivery or origin offload; define cache keys and invalidation carefully.",
          },
          {
            name: "WAF and DDoS controls",
            description:
              "Filter common malicious web traffic and help absorb abusive or volumetric requests.",
            decision:
              "Tune rules to the threat model; these controls do not replace application authorization.",
          },
          {
            name: "API gateway",
            description:
              "Expose routes and apply shared API policies such as auth integration, quotas, and request controls.",
            decision:
              "Useful for managed API policies or multiple clients; not mandatory for every service.",
          },
          {
            name: "Load balancer and ingress",
            description:
              "Distribute connections or HTTP requests across healthy application instances.",
            decision:
              "Choose by protocol and routing needs; health checks must represent useful backend readiness.",
          },
          {
            name: "Backend-for-frontend",
            description:
              "Shape or aggregate API responses for a specific client experience.",
            decision:
              "Add when clients need materially different composition; account for another service to operate.",
          },
        ],
      },
      {
        title: "2. Compute and application structure",
        components: [
          {
            name: "Modular monolith or services",
            description:
              "Application units that implement business capabilities and own their rules.",
            decision:
              "Start with clear domain boundaries; split deployments when independent scale or ownership justifies it.",
          },
          {
            name: "Containers or virtual machines",
            description:
              "Package and run long-lived application processes in managed or self-managed environments.",
            decision:
              "Select for runtime control, workload shape, portability, and the team's operations capacity.",
          },
          {
            name: "Functions / serverless",
            description:
              "Run event-triggered or short-lived code without directly managing host fleets.",
            decision:
              "Good for suitable bursty or event workloads; check duration, concurrency, cold-start, and vendor limits.",
          },
          {
            name: "Orchestration and autoscaling",
            description:
              "Schedule workloads, replace unhealthy instances, and adjust capacity against demand.",
            decision:
              "Scale on meaningful signals and ensure downstream dependencies can handle the added concurrency.",
          },
          {
            name: "Configuration and service discovery",
            description:
              "Provide runtime settings and locate service endpoints as instances change.",
            decision:
              "Separate config from code, protect secrets separately, and plan for stale or unavailable discovery data.",
          },
        ],
      },
      {
        title: "3. Communication and workflows",
        components: [
          {
            name: "HTTP / REST",
            description:
              "Synchronous request-response APIs with broad tooling and client support.",
            decision:
              "Use for resource-oriented interactions; set deadlines and design version-compatible contracts.",
          },
          {
            name: "gRPC / RPC",
            description:
              "Typed remote procedure calls, often suited to efficient service-to-service communication.",
            decision:
              "Useful for controlled clients and streaming needs; consider browser support and operational tooling.",
          },
          {
            name: "Queue",
            description:
              "Buffer work for asynchronous consumers and decouple producer availability from processing.",
            decision:
              "Choose when buffering and independent retries matter; plan for duplicates, ordering, and poison messages.",
          },
          {
            name: "Pub/sub and event bus",
            description:
              "Route events to multiple interested consumers without direct producer-to-consumer coupling.",
            decision:
              "Define event ownership, schema evolution, delivery guarantees, and replay expectations.",
          },
          {
            name: "Stream platform",
            description:
              "Retain and process ordered records for high-volume event or change-data flows.",
            decision:
              "Use when partitioned replay and sustained throughput are needed; choose keys to avoid hot partitions.",
          },
          {
            name: "Workflow / saga",
            description:
              "Coordinate long-running steps across services, including compensations for partial failure.",
            decision:
              "Prefer explicit durable workflow state over fragile chains of synchronous calls.",
          },
        ],
      },
      {
        title: "4. Data and state",
        components: [
          {
            name: "Relational database",
            description:
              "Store structured data with indexes, constraints, and transactional operations.",
            decision:
              "A strong default when relationships and invariants matter; design transactions and indexes from access patterns.",
          },
          {
            name: "Key-value / document database",
            description:
              "Store records around known lookup keys or flexible document shapes.",
            decision:
              "Choose when access patterns fit the data model; understand consistency, query, and partition limits.",
          },
          {
            name: "Cache",
            description:
              "Keep reusable or derived data in faster storage to reduce latency or load on a source.",
            decision:
              "Define TTL, invalidation, stampede protection, and behavior on cache loss; cache is not the source of truth.",
          },
          {
            name: "Object storage",
            description:
              "Store large unstructured objects such as uploads, media, backups, or data files.",
            decision:
              "Use direct upload/download flows for large payloads; define access grants, retention, and lifecycle policies.",
          },
          {
            name: "Search index",
            description:
              "Support text search and specialized retrieval over indexed data.",
            decision:
              "Treat it as a rebuildable projection unless its durability guarantees explicitly meet the product need.",
          },
          {
            name: "Warehouse / lake",
            description:
              "Support analytics, reporting, and large-scale historical data processing.",
            decision:
              "Separate analytical workloads from transactional paths and govern sensitive data and lineage.",
          },
        ],
      },
      {
        title: "5. Security, reliability, and operations",
        components: [
          {
            name: "Identity and access control",
            description:
              "Authenticate people and workloads; authorize actions at the resource-owning service.",
            decision:
              "Use least privilege; edge authentication does not replace domain-level authorization.",
          },
          {
            name: "Secrets, keys, and encryption",
            description:
              "Manage credentials and cryptographic keys; protect data in transit and at rest.",
            decision:
              "Rotate and audit access; minimize secret copies and avoid logging credentials or sensitive payloads.",
          },
          {
            name: "Network boundaries",
            description:
              "Control public/private exposure and connectivity among workloads and data stores.",
            decision:
              "Expose only necessary paths; private networking alone is not an authorization system.",
          },
          {
            name: "Timeouts, retries, and circuit breakers",
            description:
              "Bound waiting, recover from transient faults, and limit calls to unhealthy dependencies.",
            decision:
              "Use deadlines and bounded retries with jitter; retries need idempotent operations and a single clear owner.",
          },
          {
            name: "Replication, backup, and disaster recovery",
            description:
              "Recover service or data after instance, zone, region, or operator failures.",
            decision:
              "Set RPO/RTO from business impact and test restore/failover; replicas do not replace backups.",
          },
          {
            name: "Idempotency, DLQ, and backpressure",
            description:
              "Make repeated work safe, isolate repeatedly failing messages, and protect overloaded consumers.",
            decision:
              "Define deduplication scope and DLQ replay ownership; never retry indefinitely without a capacity plan.",
          },
          {
            name: "Metrics, logs, traces, and alerts",
            description:
              "Show system health, explain individual requests, and notify responders of user-impacting symptoms.",
            decision:
              "Correlate signals with request/trace IDs; alert on actionable SLO impact and control sensitive log data.",
          },
          {
            name: "CI/CD and infrastructure as code",
            description:
              "Build, test, review, and release application and infrastructure changes repeatably.",
            decision:
              "Use staged rollout and rollback; keep production configuration versioned and auditable.",
          },
        ],
      },
    ],
    sections: [
      {
        heading: "1. Clarify the problem before drawing boxes",
        body:
          "Start with the users, business outcome, core user journeys, and system boundary. Write down functional requirements (what it must do), exclusions (what is out of scope), assumptions, dependencies, and constraints such as cloud, compliance, budget, team skills, or delivery timeline. Resolve ambiguous terms such as 'real time', 'high availability', or 'large scale' with measurable targets.",
      },
      {
        heading: "2. Turn quality goals into measurable requirements",
        body:
          "Specify latency percentiles (for example p95 and p99), availability objective, peak throughput, data durability, consistency expectations, recovery point objective (RPO), recovery time objective (RTO), retention, privacy, and cost envelope. These are trade-offs, not checkboxes: stronger consistency, lower latency, higher availability, and lower cost can conflict. Identify which user journeys need each target.",
      },
      {
        heading: "3. Estimate scale before selecting technology",
        body:
          "Estimate active users, requests per user, average and peak requests per second, read/write mix, payload sizes, concurrency, data growth, and retention. Useful first approximations: average RPS = daily requests ÷ 86,400; peak RPS = average RPS × an explicit peak factor; raw storage = records/day × average record size × retention days. Add indexes, replicas, metadata, retries, and growth headroom separately. Treat estimates as hypotheses to validate with load tests and real telemetry.",
      },
      {
        heading: "4. Define APIs, data ownership, and consistency",
        body:
          "List the important API operations and their request, response, error, pagination, authentication, and idempotency behavior. Model core entities and access patterns before choosing a database. Assign each piece of authoritative data to an owner; define transaction boundaries, uniqueness/invariants, consistency needs, partition keys, retention/deletion, and migration strategy. Use asynchronous events when independent work can happen after the user-facing transaction, and document duplicate delivery and eventual consistency.",
      },
      {
        heading: "5. Assemble the smallest suitable architecture",
        body:
          "Follow the visual request path from client through edge and application to state or asynchronous work. Add only the components that satisfy a stated requirement. A small product may need one application and one relational database; global delivery, high write volume, independent teams, complex workflows, or analytics may justify additional components. Every new component adds failure modes, cost, security configuration, and operational work.",
      },
      {
        heading: "6. Design security, failure, and operations together",
        body:
          "Map trust boundaries and data sensitivity. Decide identity, authorization, encryption, key/secret handling, network exposure, audit needs, and abuse controls. For each dependency, specify timeout, retry policy, overload behavior, health checks, and recovery owner. Plan backups, restore tests, deployment rollback, dashboards, alerts, and on-call diagnostics. Design for partial failure: one dependency being slow must not consume all threads, connections, or capacity.",
      },
      {
        heading: "7. A reusable system-design interview sequence",
        body:
          "1) Clarify requirements and scope. 2) State assumptions and measurable quality goals. 3) Estimate traffic, storage, and peak load. 4) Sketch APIs and core data model. 5) Draw a simple end-to-end architecture. 6) Deep-dive the highest-risk path or bottleneck. 7) Explain partitioning, consistency, caching, and asynchronous work only where justified. 8) Cover security, failure handling, observability, and deployment. 9) State trade-offs, alternatives, and what you would validate next. Keep tying each box back to a requirement.",
      },
      {
        heading: "Architecture review checklist",
        body:
          "Before finalizing, ask: Are requirements and SLOs measurable? What is the peak load and dominant access pattern? Who owns each datum and invariant? What happens when each dependency times out, overloads, or becomes unavailable? Can writes be safely retried? How are secrets and personal data protected? How will operators detect, diagnose, restore, and roll back? What is the projected cost at normal and peak traffic? Which components are essential now, and which can wait until evidence justifies them?",
      },
    ],
  },
  {
    slug: "whatsapp-messaging",
    type: "System design",
    title: "Design a WhatsApp-style instant messaging platform",
    summary:
      "Explore conversations, durable message delivery, offline synchronization, and end-to-end encryption.",
    updatedAt: "2026-10-18",
    visible: true,
    sections: [
      {
        heading: "Scope and assumptions",
        body:
          "Design one-to-one messaging first, then show how groups extend it. Users register a device, establish conversations, send text messages, receive delivery/read receipts, and synchronize messages after reconnecting. Media upload, voice/video calling, public channels, and multi-device key backup are outside the first scope.\n\nIllustrative sizing assumptions for the exercise (not product telemetry): 100 million daily active users, 40 messages sent per user per day, a 5× peak-to-average factor, and 1 KB average persisted message envelope. Real sizing must be recalculated from measured traffic and retention policy.",
      },
      {
        heading: "Requirements",
        body:
          "Functional: authenticate devices; resolve recipients; accept, persist, and deliver messages; support offline recipients; provide sent/delivered/read state; maintain per-conversation order; support groups; and synchronize missed messages on reconnect.\n\nNon-functional: low interactive latency, no acknowledged message loss, horizontal scale, regional resilience, privacy through end-to-end encryption, abuse controls, and explicit retention/deletion behavior. Availability targets and retention are product decisions, not assumptions to hide in the implementation.",
      },
      {
        heading: "Back-of-the-envelope estimates",
        body:
          "100M DAU × 40 messages/day = 4B messages/day. Average ingress is about 46K messages/second (4B ÷ 86,400); a 5× peak gives about 231K/second. At 1 KB per message envelope, raw message payload is roughly 4 TB/day before indexes, replication, metadata, media, and protocol overhead. A 30-day hot-retention window would be about 120 TB raw under these assumptions. Capacity for fan-out, receipts, retries, and group membership can be comparable or larger and needs separate measurement.",
      },
      {
        heading: "High-level architecture",
        body:
          "Clients maintain authenticated, long-lived connections to a regional connection gateway. The gateway validates the device session and forwards send commands to a message service. A conversation service authorizes membership and assigns a monotonically increasing sequence within the conversation. The message service durably commits the encrypted envelope and an outbox record before acknowledging acceptance.\n\nAn asynchronous delivery pipeline reads the outbox, routes to online recipient connections, or records pending delivery for offline devices. A push-notification adapter sends a generic wake-up notification without exposing message plaintext. History synchronization reads authorized messages after a device cursor. Receipts are separate idempotent events. Media travels directly to object storage through short-lived upload/download grants; chat messages contain encrypted media references.",
      },
      {
        heading: "API sketch",
        body:
          "POST /v1/conversations/{conversationId}/messages — clientMessageId, ciphertext, key metadata; returns messageId, conversationSequence, acceptedAt. The clientMessageId is idempotent per sender device.\n\nGET /v1/conversations/{conversationId}/messages?afterSequence={n}&limit={k} — returns the next authorized page and a continuation cursor.\n\nPOST /v1/messages/{messageId}/receipts — receipt type (delivered/read) and device cursor. The server validates that the caller is a recipient and deduplicates repeated receipt events.\n\nA production API would also define pagination limits, rate limits, error codes, key lifecycle, and device synchronization semantics.",
      },
      {
        heading: "Data model and ordering",
        body:
          "Conversation(conversation_id, kind, created_at); ConversationMember(conversation_id, user_id, role, joined_at, left_at); Message(conversation_id, sequence, message_id, sender_device_id, client_message_id, ciphertext, created_at, expires_at); DeviceCursor(user_id, device_id, conversation_id, delivered_sequence, read_sequence); Outbox(event_id, conversation_id, sequence, event_type, created_at, processed_at).\n\nPartition message storage by conversation_id and sequence range. A conversation-scoped sequencer provides order without requiring a global ordering service. For very large groups, partitioning fan-out by recipient/device avoids one hot delivery queue. Sequence allocation and database writes must be coordinated so retries cannot create gaps or duplicate logical messages.",
      },
      {
        heading: "Delivery, retries, and failure handling",
        body:
          "Persist-before-ack makes acceptance durable. Outbox publication is at-least-once; consumers use messageId/eventId idempotency. The client also retries with the same clientMessageId after timeouts. Online delivery is best effort and repeated until the recipient cursor advances; reconnect synchronization is the source of truth, not push delivery. Backpressure protects storage and connection gateways during spikes. A regional failover policy must decide whether writes pause briefly or accept a bounded consistency trade-off.",
      },
      {
        heading: "Security and trade-offs",
        body:
          "End-to-end encryption means services route ciphertext and cannot inspect content. Devices verify identity/key changes, and key distribution is an explicit subsystem. Encrypt metadata where feasible, minimize logs, protect backups, rate-limit account and message operations, and use generic push payloads. Abuse reporting may require a user-initiated client-side report flow because the service cannot routinely scan plaintext.\n\nA per-conversation ordering key simplifies client experience but can become hot for huge groups. Fan-out-on-write is fast for small groups; fan-out-on-read or hybrid delivery can control write amplification for large groups. Choose based on group-size distribution and latency goals.",
      },
    ],
    codeSamples: [
      {
        title: "High-level component interaction",
        language: "mermaid",
        code: `flowchart TB
  subgraph clients["Clients"]
    direction LR
    sender["Sender client"]
    recipient["Recipient client"]
  end

  subgraph edge["Connection layer"]
    direction LR
    gateway["Connection gateway"]
    auth["Device authentication"]
  end

  subgraph services["Messaging services"]
    direction LR
    conversation["Conversation service"]
    message["Message service"]
    history["History sync service"]
    receipt["Receipt processor"]
  end

  subgraph persistence["Durable storage"]
    direction LR
    store[("Message store")]
    outbox[("Transactional outbox")]
  end

  subgraph delivery["Asynchronous delivery"]
    direction LR
    worker["Delivery workers"]
    pending[("Offline delivery queue")]
    push["Push notification adapter"]
  end

  subgraph mediaLayer["Media"]
    media[("Object storage")]
  end

  sender -->|encrypted message| gateway
  gateway --> auth
  auth --> conversation
  conversation -->|authorize and sequence| message
  message -->|transaction| store
  message --> outbox
  outbox --> worker
  worker -->|online recipient| gateway
  worker -->|offline recipient| pending
  pending -->|reconnect sync| gateway
  worker --> push
  push -->|generic wake-up| recipient
  gateway -->|live encrypted payload| recipient
  recipient -->|delivered/read receipt| gateway
  gateway --> receipt
  receipt --> store
  sender -->|history sync by cursor| history
  history --> store
  sender -->|encrypted media upload| media
  media -->|short-lived download grant| recipient`,
      },
    ],
  },
  {
    slug: "api-gateway",
    type: "System design building block",
    title: "API Gateway: purpose, design, and trade-offs",
    summary:
      "Understand where an API gateway belongs, what it should own, how to make it secure and resilient, and when a load balancer or backend-for-frontend is a better fit.",
    updatedAt: "2026-11-27",
    visible: true,
    overviewDiagram: {
      title: "API Gateway at a glance",
      code: `flowchart TB
  client["Client"] --> gateway["API Gateway"]
  gateway --> service["Backend service"]
  service --> data[("Service data")]

  gateway --> edge["Gateway owns<br/>Routing · auth integration<br/>Throttling · edge policies"]
  service --> domain["Service owns<br/>Resource authorization<br/>Business rules · transactions"]
  gateway -.-> observe["Observe<br/>Latency · errors · quotas"]
  gateway -.-> decision["Use when shared API policies justify<br/>the extra hop; otherwise consider<br/>a load balancer or reverse proxy"]`,
    },
    sections: [
      {
        heading: "Component identification",
        body:
          "Category: API management and edge routing. An API gateway is a managed service or self-hosted proxy that provides a controlled entry point for API clients and routes requests to backend services. Examples include Amazon API Gateway, Apigee, Kong, Azure API Management, and self-managed Envoy or NGINX-based gateways.\n\nIts common responsibilities are route matching, protocol or format translation, authentication integration, request and response policy enforcement, throttling, and access logging. It usually sits between clients and application services. A gateway is an architectural role, not one particular product; capabilities, limits, and pricing differ by vendor and API type.",
      },
      {
        heading: "Business problem, purpose, and boundaries",
        body:
          "Without a shared entry point, clients may need to know many service addresses and each service may independently implement cross-cutting concerns such as TLS termination, authentication checks, traffic limits, and API version routing. That can lead to duplicated policy, inconsistent controls, and tightly coupled clients. A gateway centralizes selected edge policies and gives clients a stable API surface while backend services evolve.\n\nExample: a retail mobile app calls catalog, pricing, and order services. A gateway can validate the caller's access token, apply client-specific limits, route each path, and provide a consistent error envelope. It does not make those services one transaction, guarantee they are available, or decide whether a user is allowed to buy a particular item; business authorization and invariants still belong in the relevant service.\n\nA gateway is useful when there are multiple APIs or clients, shared edge controls, protocol mediation, or a need to shield internal service topology. It may be unnecessary for a small application with one service and simple routing. It is not automatically required just because an architecture uses microservices.",
      },
      {
        heading: "Request lifecycle and architecture",
        body:
          "A typical request resolves the hostname and TLS connection, passes optional CDN/WAF controls, matches a route and method, checks configured authentication or identity, applies request policies such as quotas and validation, transforms or forwards the request, waits for the integration, then applies response headers or transformations and writes logs and metrics. The gateway may call a service directly or hand off to a load balancer, function, or service mesh ingress.\n\nKeep the synchronous path short. A gateway is a poor place for long-running business workflows, large data processing, orchestration with many downstream calls, or domain-specific decision logic. Those behaviors are harder to test and can make every request depend on the gateway's limits and availability.",
      },
      {
        heading: "API contract and practical design",
        body:
          "Define stable resource paths, methods, schemas, authentication requirements, error semantics, and compatibility rules in an API contract such as OpenAPI. Use explicit versioning only when clients need incompatible behavior; additive, backward-compatible changes are usually simpler. Validate inputs at the edge for fast feedback, but validate again in the service because internal callers can bypass the gateway and business rules must be enforced at the source of truth.\n\nExample contract: POST /v1/orders accepts an idempotency key and an order request, then returns an order identifier and an explicit state such as accepted or pending. A gateway can enforce a payload-size limit and route the request, but the order service must persist and interpret the idempotency key. A timeout does not prove that the order was not created.",
      },
      {
        heading: "Configuration and implementation choices",
        body:
          "Choose the gateway mode based on required protocols and features: request/response HTTP APIs, WebSocket APIs, or gRPC-aware proxies have different routing and connection semantics. Configure custom domains and TLS, explicit routes and methods, authentication, request-size and timeout policies, per-client or per-route throttles, access logs, deployment stages, and backend connectivity. Apply infrastructure as code and promote reviewed configuration through environments; a gateway configuration change can expose routes or break all clients.\n\nAWS-specific note: Amazon API Gateway offers REST APIs, HTTP APIs, and WebSocket APIs. REST and HTTP APIs differ in features, integration options, and pricing; compare the current service feature matrix rather than assuming one is universally better. HTTP APIs often suit straightforward HTTP proxying with JWT or Lambda authorizers, while REST APIs may be chosen for features available only there. WebSocket APIs are for persistent two-way connections, not a substitute for ordinary REST routes. AWS quotas and integration timeouts vary by API type and region and can change, so verify current service quotas during design and load testing.\n\nAuthentication options depend on the product: for example, JWT/OIDC authorizers, IAM/SigV4 for AWS-oriented callers, or a custom authorizer. API keys and usage plans can identify or meter some clients, but an API key is not a user authentication mechanism and should not be treated as a secret authorization boundary. For private backends, use private connectivity and narrowly scoped integration permissions.",
      },
      {
        heading: "Capacity, latency, and cost",
        body:
          "Estimate peak requests per second, burst shape, concurrent long-running requests, payload sizes, connection patterns, and the number of downstream calls. Average requests per second alone hides bursts. The gateway may impose account, route, integration, payload, or timeout quotas; check the provider's current quotas and request increases early where applicable. A downstream service can be the true bottleneck even when the gateway accepts the traffic.\n\nGateway work adds a network hop and policy-processing latency. Measure end-to-end p50, p95, and p99 latency, and separate gateway time from integration time. Avoid needless transformations, synchronous fan-out, and retries at multiple layers. For high-volume APIs, compare per-request pricing with self-managed proxy compute and operations costs. Caching can reduce backend load for safe, cacheable reads, but define cache keys carefully and avoid caching personalized or sensitive responses across users.",
      },
      {
        heading: "Failure scenarios and resilience",
        body:
          "Common failures include 401/403 from identity or policy configuration, 429 from a quota or throttle, gateway 5xx during provider or configuration issues, integration timeouts when a backend is slow, network or DNS failures, and backend saturation. Symptoms should be mapped to the request ID and separated into gateway-side versus integration-side latency and status metrics. A deployment mistake can also route traffic to the wrong service or expose an unintended route.\n\nSet explicit backend timeouts within the gateway's supported limits and keep them aligned with client deadlines. Retry only when the operation is safe to repeat; use idempotency keys for writes and be cautious when a timeout leaves the outcome unknown. Avoid retry amplification across client, gateway, and service layers. Use bounded exponential backoff with jitter at the layer that owns retry semantics, plus rate limiting and backpressure. Return a clear overload response rather than queueing unbounded work.\n\nDeploy configuration changes progressively where supported, test rollback, and keep a known-good version. Design backend services to remain correct if the gateway is bypassed by trusted internal traffic. For critical paths, document the provider-region failure strategy and test its DNS, data, identity, and client behavior; multi-region gateways do not automatically make application data active-active or consistent.",
      },
      {
        heading: "Security and observability",
        body:
          "Use TLS for client and backend connections, authenticate callers with a suitable identity mechanism, and enforce authorization in the service that owns the resource. Apply least-privilege gateway-to-backend permissions and restrict private integrations to intended networks. Add WAF protections where appropriate, request validation, payload and rate limits, and audit trails. CORS is a browser access policy, not authentication. Do not log bearer tokens, API keys, payment data, or unnecessary personal information; redact sensitive headers and bodies and define retention access controls.\n\nMonitor request count, latency (especially p95/p99), 4xx/5xx rates, throttles, integration errors, timeouts, and backend saturation. Correlate gateway request IDs with propagated trace context and service logs. Alert on user impact and sustained error/latency changes rather than one universal static threshold. In AWS, combine API Gateway metrics and access logs with CloudWatch alarms and distributed tracing where enabled; instrument downstream services too, since gateway metrics alone cannot explain business failures.",
      },
      {
        heading: "Alternatives and architecture decisions",
        body:
          "A layer-7 load balancer is often a better fit for distributing traffic among a set of application instances, especially when advanced API consumer management is not needed. A reverse proxy such as NGINX or Envoy offers control and portability but requires capacity planning, upgrades, high availability, and policy operations. A service mesh handles service-to-service traffic and workload identity inside a system; it is not automatically a replacement for a public client-facing API gateway. A backend-for-frontend (BFF) shapes APIs for a particular client experience and may sit behind a gateway; it should own client-specific composition rather than duplicate generic edge policy.\n\n| Option | Best fit | Main trade-off |\n| --- | --- | --- |\n| Managed API gateway | Managed API policies, client-facing routes, auth integration, and metering | Provider limits, cost model, and potential vendor coupling |\n| Layer-7 load balancer | Distributing HTTP traffic to services or instances | Fewer API product and consumer-management features |\n| Self-managed proxy | Fine-grained control, portability, or specialized routing | Your team owns scaling, upgrades, security, and availability |\n| Service mesh ingress | Consistent ingress connected to mesh-managed service traffic | Mesh operational complexity; not necessarily a full API product |\n| BFF | Client-specific aggregation and response shaping | More services to maintain; should not become a policy monolith |\n\nDecide from requirements: who are the clients, which protocols are needed, where should identity and rate limits be enforced, what latency and throughput are required, how private are the backends, what operational team owns the edge, and what is the cost at expected traffic? Choose the smallest set of components that meets these requirements.",
      },
      {
        heading: "Real-world patterns and interview walkthrough",
        body:
          "E-commerce: a public gateway routes catalog and order APIs, applies bot and rate controls, and validates identity tokens; order authorization, inventory reservation, and payment orchestration stay in domain services. Banking: an external API management layer may add client registration, consent, strong authentication integration, and audit controls, while payment limits and ledger invariants remain in payment and account services. Internal microservices: a service mesh or internal load balancer may be more appropriate than sending every call through the public gateway.\n\nInterview approach: first clarify clients, API types, traffic, latency and availability goals, authentication, and whether streaming or long-lived connections are needed. Draw the gateway at the trust boundary, then show route-to-service flows. State what belongs at the gateway (routing, coarse edge protections, shared protocol policies) and what does not (domain authorization, durable workflows, database transactions). Discuss quotas, downstream bottlenecks, retries and idempotency, observability, deployment rollback, and alternatives. Finish by explaining why the gateway is justified for this problem rather than treating it as mandatory.",
      },
      {
        heading: "Final design checklist",
        body:
          "Use it when a stable API entry point and shared edge policies solve a real problem; avoid adding it when it only adds a hop and operational coupling. Key dependencies include identity, DNS/TLS, backend discovery or integration configuration, network connectivity, logging, and deployment automation. Confirm service-specific routes, auth, limits, timeouts, and quotas before release.\n\nFailure priorities: backend timeout or overload, misconfigured identity or routing, throttling, and provider or regional disruption. Mitigate with bounded deadlines, safe retries and idempotency, backpressure, tested configuration rollback, and an explicit regional recovery plan. Security checklist: TLS, least privilege, service-side authorization, appropriate WAF and rate controls, secret/PII redaction, and audit access. Monitoring checklist: status codes, latency percentiles, throttles, integration errors, saturation, correlated request IDs, and actionable alarms. Cost checklist: per-request charges, data transfer, logging, caching, and the cost of operating a self-managed alternative.\n\nFive takeaways: (1) A gateway is an edge policy and routing point, not a business-logic service. (2) Authentication at the edge does not replace resource authorization. (3) Timeouts make write outcomes ambiguous; idempotency is essential for safe retries. (4) Measure downstream latency and limits, not just gateway throughput. (5) Choose a managed gateway, proxy, load balancer, mesh ingress, or BFF from explicit requirements and operational trade-offs.",
      },
    ],
    codeSamples: [
      {
        title: "Gateway in a typical request path",
        language: "mermaid",
        code: `flowchart LR
  client["Web or mobile client"] --> edge["Optional CDN and WAF"]
  edge --> gateway["API Gateway"]
  gateway --> auth["JWT, IAM, or authorizer"]
  auth --> route{"Route and policy"}
  route -->|HTTP request| service["Backend service"]
  service --> data[("Service-owned data")]
  service --> outbox["Outbox or event publisher"]
  outbox --> queue[["Queue or event bus"]]
  gateway -.-> telemetry["Logs, metrics, and traces"]
  service -.-> telemetry
  route -->|Optional private integration| internal["Load balancer or service mesh ingress"]
  internal --> service`,
      },
      {
        title: "Small OpenAPI contract example",
        language: "yaml",
        code: `openapi: 3.0.3
info:
  title: Orders API
  version: v1
paths:
  /v1/orders:
    post:
      operationId: createOrder
      security:
        - bearerAuth: []
      parameters:
        - in: header
          name: Idempotency-Key
          required: true
          schema:
            type: string
            minLength: 1
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [items]
              properties:
                items:
                  type: array
                  items:
                    type: object
                    required: [sku, quantity]
                    properties:
                      sku:
                        type: string
                      quantity:
                        type: integer
                        minimum: 1
      responses:
        "202":
          description: Order accepted for processing
        "400":
          description: Invalid request
        "401":
          description: Missing or invalid identity
        "429":
          description: Caller or route is throttled
        "5XX":
          description: Gateway or service failure; outcome may be unknown
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT`,
      },
    ],
  },
];

export default systemDesignContent;
