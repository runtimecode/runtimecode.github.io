const mustSolveSystemDesign = [
  {
    id: "design-url-shortener",
    title: "Design a URL Shortener",
    description:
      "Design a service that converts long URLs into short links, redirects users to the original URL, supports high read traffic, and allows optional expiration and analytics.",
    guidance:
      "Define read/write traffic and retention. Choose a short-code generation strategy, collision handling, and storage key. Draw cache, database, redirect flow, analytics isolation, abuse controls, deletion, and availability trade-offs.",
  },
  {
    id: "design-rate-limiter",
    title: "Design a Distributed Rate Limiter",
    description:
      "Limit how frequently a user, API key, or IP may perform an operation while serving requests across many application instances.",
    guidance:
      "Clarify the rule model, scope, latency, and failure behavior. Compare token bucket and fixed/sliding windows. Explain distributed counters, atomic updates, synchronization, headers, retries, hot keys, and fail-open versus fail-closed policy.",
  },
  {
    id: "design-chat-system",
    title: "Design a Chat / Messaging System",
    description:
      "Support one-to-one and group conversations with durable delivery, online and offline users, ordering, read receipts, media, and synchronization after reconnect.",
    guidance:
      "Separate connection, message, conversation, and delivery services. Explain acknowledgements, durable outbox, ordered sequences, fan-out, push notifications, offline queues, idempotency, encryption, and reconnect synchronization.",
  },
  {
    id: "design-news-feed",
    title: "Design a News Feed System",
    description:
      "Build a personalized feed that combines posts from followed accounts and ranks relevant items efficiently for active users.",
    guidance:
      "Clarify fan-out expectations and ranking freshness. Compare fan-out-on-write with fan-out-on-read, hybrid fan-out, feed caches, timelines, pagination, post creation, ranking, and handling celebrities or inactive users.",
  },
  {
    id: "design-search-autocomplete",
    title: "Design Search Autocomplete",
    description:
      "Return ranked query suggestions with low latency as a user types, while keeping suggestions relevant and handling unusual or unsafe text.",
    guidance:
      "Explain prefix indexing with tries or a search engine, popularity and freshness ranking, aggregation by geography and language, caching, batching updates, typo handling, filtering, and warm-cache strategy.",
  },
  {
    id: "design-ride-sharing",
    title: "Design a Ride-Sharing or Location Matching System",
    description:
      "Match riders with nearby drivers, track live locations, calculate routes and fares, and coordinate reliable trip state changes.",
    guidance:
      "Define location update and matching latency. Explain geospatial indexing, proximity search, matching constraints, state machines, ETA/routing, payments, idempotency, partitioning, and handling slow or disconnected clients.",
  },
  {
    id: "design-twitter",
    title: "Design Twitter / a Social Post Timeline",
    description:
      "Support creating posts, following users, timelines, likes, replies, searches, and high fan-out at global scale.",
    guidance:
      "Separate write, timeline, and read paths. Explain follower and post storage, fan-out strategies, hot accounts, timeline caches, pagination, media storage, search indexing, consistency, and rate limiting.",
  },
  {
    id: "design-file-storage",
    title: "Design a File Storage and Sync System",
    description:
      "Store files and synchronize them across devices with deduplication, metadata, sharing, uploads, offline changes, and conflict handling.",
    guidance:
      "Separate metadata from object data. Explain chunking, checksums, object storage, metadata database, upload/download grants, change feeds, cursors, deduplication, version history, conflict resolution, and sharing permissions.",
  },
  {
    id: "design-video-streaming",
    title: "Design a Video Streaming Platform",
    description:
      "Upload, process, store, search, and stream videos globally with adaptive playback and near-real-time delivery.",
    guidance:
      "Draw upload, transcoding, metadata, object storage, CDN, and playback flows. Explain chunked uploads, multiple renditions, resumable jobs, signed playback URLs, CDN cache behavior, recommendations, and observability.",
  },
  {
    id: "design-notification-system",
    title: "Design a Notification System",
    description:
      "Deliver push, SMS, and email notifications reliably, respecting user preferences, deduplication, retries, templates, and delivery providers.",
    guidance:
      "Define notification ownership and delivery guarantees. Explain event ingestion, preference checks, templating, priority queues, provider adapters, idempotency, deduplication, rate limits, retries, dead-letter handling, and delivery tracking.",
  },
];

export default mustSolveSystemDesign;
