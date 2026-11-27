const awsContent = [
  {
    slug: "aws-core-services",
    type: "AWS architecture handbook",
    title: "AWS Core Services: purpose, cost, and alternatives",
    summary:
      "A practical catalog of core AWS building blocks for system design. Each card explains what a service does, why you might choose it, its main cost drivers, and where similar services differ.",
    updatedAt: "2026-11-27",
    visible: true,
    componentCatalogTitle: "Core AWS service catalog",
    componentCatalogDescription:
      "Pricing is explained by driver, not fixed dollar amounts. Prices vary by region, usage, options, and date; use the linked AWS pricing page for current us-east-1 rates. These services are alternatives and complements, not a checklist to deploy all at once.",
    overviewDiagram: {
      title: "A common AWS web application shape",
      code: `flowchart LR
  users["Users"] --> dns["Route 53"]
  dns --> cdn["CloudFront and optional WAF"]
  cdn --> entry{"API entry"}
  entry -->|HTTP API| api["API Gateway"]
  entry -->|Web application| alb["Application Load Balancer"]
  api --> app["Lambda or application service"]
  alb --> app
  app --> db[("RDS, DynamoDB, or cache")]
  app --> object[("S3 objects")]
  app --> async["SQS, SNS, or EventBridge"]
  security["IAM, KMS, Secrets Manager"] -.-> app
  observe["CloudWatch and CloudTrail"] -.-> app
  observe -.-> entry`,
    },
    componentGroups: [
      {
        title: "Compute and application hosting",
        components: [
          {
            name: "Amazon EC2",
            description:
              "Resizable virtual machines for applications that need operating-system or instance-level control.",
            why:
              "Run legacy software, custom agents, specialized compute, or workloads with predictable utilization and host-level needs.",
            cost:
              "Instance type and runtime/commitment model, attached EBS, public IPv4 where applicable, data transfer, and licenses.",
            overlap:
              "Compared with ECS/EKS, EC2 gives more host control but more fleet operations. Compared with Lambda, it suits long-running or host-dependent processes.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html" },
              { label: "Pricing", url: "https://aws.amazon.com/ec2/pricing/" },
            ],
          },
          {
            name: "Amazon ECS",
            description:
              "AWS container orchestrator for deploying and managing containerized services and tasks.",
            why:
              "Run containers with AWS-native integrations and less control-plane overhead than operating Kubernetes.",
            cost:
              "ECS control plane has no additional charge for the EC2 launch type; pay for EC2 capacity or Fargate, storage, and transfer.",
            overlap:
              "Choose ECS for AWS-integrated orchestration with simpler operations. Choose EKS when Kubernetes APIs/ecosystem or workload portability are requirements.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/ecs/pricing/" },
            ],
          },
          {
            name: "Amazon EKS",
            description:
              "Managed Kubernetes control plane for running Kubernetes workloads on AWS.",
            why:
              "Use Kubernetes APIs, ecosystem tooling, or consistent Kubernetes operations across environments.",
            cost:
              "Per-cluster control-plane fee, worker compute (EC2 or Fargate), storage, networking, load balancers, and observability.",
            overlap:
              "EKS is not automatically cheaper or more portable operationally than ECS; Kubernetes expertise and add-ons have real costs. Compare total platform ownership.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html" },
              { label: "Pricing", url: "https://aws.amazon.com/eks/pricing/" },
            ],
          },
          {
            name: "AWS Lambda",
            description:
              "Runs event-driven functions without managing application servers.",
            why:
              "Fit short-lived, event-triggered handlers, automation, and workloads with variable or intermittent demand.",
            cost:
              "Invocation count, execution duration and memory, architecture, ephemeral storage, provisioned concurrency, and data transfer.",
            overlap:
              "Compared with containers, Lambda reduces host management but has runtime, duration, concurrency, and packaging constraints. Check current quotas and cold-start needs.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/lambda/pricing/" },
            ],
          },
          {
            name: "AWS Fargate",
            description:
              "Serverless compute capacity for containers used with ECS or EKS.",
            why:
              "Run containers without provisioning or patching the underlying EC2 worker fleet.",
            cost:
              "Requested vCPU and memory over task/pod runtime, ephemeral storage above included amounts, and data transfer.",
            overlap:
              "Fargate is a compute option, not an orchestrator: pair it with ECS or EKS. Compare with EC2 for steady high utilization, special host needs, and control.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonECS/latest/userguide/AWS_Fargate.html" },
              { label: "Pricing", url: "https://aws.amazon.com/fargate/pricing/" },
            ],
          },
        ],
      },
      {
        title: "Networking and API entry",
        components: [
          {
            name: "Amazon VPC",
            description:
              "Logically isolated network with subnets, routes, security groups, and connectivity controls.",
            why:
              "Define workload network boundaries, address ranges, public/private placement, and paths to other networks.",
            cost:
              "The VPC construct itself is generally not the main charge; NAT Gateways, endpoints, public IPv4, VPN/Direct Connect, and transfer drive spend.",
            overlap:
              "Security groups are stateful workload-level controls; network ACLs are stateless subnet controls. Neither replaces IAM or application authorization.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html" },
              { label: "Pricing", url: "https://aws.amazon.com/vpc/pricing/" },
            ],
          },
          {
            name: "Elastic Load Balancing (ALB / NLB)",
            description:
              "Managed load balancing: ALB handles HTTP-aware routing; NLB handles high-performance Layer 4 traffic and static IP use cases.",
            why:
              "Distribute traffic across healthy targets and provide a stable entry point to application fleets.",
            cost:
              "Load balancer runtime, capacity units (LCU/NLCU) based on traffic characteristics, and data transfer.",
            overlap:
              "ALB is suited to HTTP host/path routing; NLB to Layer 4 protocols and connection patterns. API Gateway adds API-specific policies; it is not simply another load balancer.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html" },
              { label: "Pricing", url: "https://aws.amazon.com/elasticloadbalancing/pricing/" },
            ],
          },
          {
            name: "Amazon API Gateway",
            description:
              "Managed HTTP, REST, and WebSocket API front door with routing, authorization integration, and API policies.",
            why:
              "Expose managed APIs with features such as request controls, throttling, client integration, and serverless integrations.",
            cost:
              "API type and request volume, payload/data transfer, optional cache capacity, and related integrations.",
            overlap:
              "Compared with ALB, API Gateway offers API-management features but has different quotas, latency, and pricing. Choose REST vs HTTP APIs by required features, not name alone.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/api-gateway/pricing/" },
            ],
          },
          {
            name: "Amazon CloudFront",
            description:
              "Content delivery network that caches and serves content from edge locations.",
            why:
              "Improve global delivery latency, offload origins, and provide an edge integration point for web applications and APIs.",
            cost:
              "Data transfer out, HTTP/HTTPS requests by region, invalidations or optional features depending on plan and configuration.",
            overlap:
              "CloudFront caches and delivers content; it is not an authoritative database or replacement for API authorization. Pair with WAF when web threat filtering is needed.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html" },
              { label: "Pricing", url: "https://aws.amazon.com/cloudfront/pricing/" },
            ],
          },
          {
            name: "Amazon Route 53",
            description:
              "DNS, domain registration, health checks, and DNS-based routing service.",
            why:
              "Resolve public or private names and direct users to appropriate endpoints or regions.",
            cost:
              "Hosted zones, DNS queries, health checks, and domain registration/renewal.",
            overlap:
              "Route 53 directs names and traffic at DNS level; CloudFront delivers cached content and load balancers distribute live application requests.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/route53/pricing/" },
            ],
          },
        ],
      },
      {
        title: "Storage and databases",
        components: [
          {
            name: "Amazon S3",
            description:
              "Durable object storage for files, media, backups, logs, and data-lake objects.",
            why:
              "Store large objects independently from compute and serve them directly or through CDN and time-limited access.",
            cost:
              "Stored GB by class, requests, retrieval and transition operations, replication, data transfer, and optional features.",
            overlap:
              "S3 stores objects, not block devices or relational rows. Use EBS for a VM disk and EFS for shared POSIX-style file access.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/s3/pricing/" },
            ],
          },
          {
            name: "Amazon EBS",
            description:
              "Persistent block storage volumes attached to EC2 instances.",
            why:
              "Provide low-latency block devices for boot volumes, databases, and applications that need a filesystem on a server.",
            cost:
              "Provisioned GB-month, volume type, provisioned IOPS/throughput where applicable, snapshots, and archive usage.",
            overlap:
              "EBS is block storage generally attached to an instance; EFS is shared file storage and S3 is object storage. Select by access semantics.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html" },
              { label: "Pricing", url: "https://aws.amazon.com/ebs/pricing/" },
            ],
          },
          {
            name: "Amazon EFS",
            description:
              "Managed elastic shared file system for Linux workloads.",
            why:
              "Share a filesystem across multiple instances or containers when file semantics are required.",
            cost:
              "Stored data by storage class, throughput mode, requests, lifecycle tiering, and backup/transfer options.",
            overlap:
              "EFS supports shared file access; EBS is per-volume block storage, while S3 is object-based and often cheaper for durable unstructured data.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html" },
              { label: "Pricing", url: "https://aws.amazon.com/efs/pricing/" },
            ],
          },
          {
            name: "Amazon RDS",
            description:
              "Managed relational databases for supported database engines.",
            why:
              "Use SQL, relational constraints, and transactional workloads while AWS manages common database operations.",
            cost:
              "Instance class/runtime, storage, provisioned IOPS, backups beyond included allowance, data transfer, and deployment options.",
            overlap:
              "RDS is the managed relational family. Compare Aurora where its engine compatibility and scaling model help; compare DynamoDB for key-oriented NoSQL access patterns.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/rds/pricing/" },
            ],
          },
          {
            name: "Amazon Aurora",
            description:
              "AWS-designed relational database compatible with MySQL or PostgreSQL interfaces.",
            why:
              "Consider for managed relational workloads that benefit from Aurora's storage architecture, availability options, or serverless capacity model.",
            cost:
              "Provisioned instance hours or Serverless v2 capacity, storage, I/O depending on configuration, backup beyond allowance, and transfer.",
            overlap:
              "Aurora is part of the RDS family but has a distinct architecture and pricing. Compare with standard RDS using measured workload, not generic performance claims.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/rds/aurora/pricing/" },
            ],
          },
          {
            name: "Amazon DynamoDB",
            description:
              "Managed key-value and document database designed around partitioned access patterns.",
            why:
              "Use predictable key-based reads/writes, managed scaling options, and low operational overhead when the data model fits.",
            cost:
              "On-demand requests or provisioned capacity, storage, backups/point-in-time recovery, streams, exports, and data transfer.",
            overlap:
              "DynamoDB is not a drop-in relational database: joins and ad hoc queries differ. Use RDS/Aurora when relational queries and transactions across entities are central.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html" },
              { label: "Pricing", url: "https://aws.amazon.com/dynamodb/pricing/" },
            ],
          },
          {
            name: "Amazon ElastiCache",
            description:
              "Managed in-memory caching and data stores, including Redis OSS-compatible and Memcached options, subject to current service offerings.",
            why:
              "Reduce repeated database work or support low-latency ephemeral state when the workload justifies an in-memory tier.",
            cost:
              "Node/runtime capacity or serverless usage model, stored data, backups, data transfer, and cross-AZ/region design.",
            overlap:
              "A cache is usually disposable derived state, not the source of truth. Compare Redis-style data structures and persistence needs with simpler Memcached caching.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html" },
              { label: "Pricing", url: "https://aws.amazon.com/elasticache/pricing/" },
            ],
          },
        ],
      },
      {
        title: "Messaging and event integration",
        components: [
          {
            name: "Amazon SQS",
            description:
              "Managed message queues that buffer work for independently scaling consumers.",
            why:
              "Decouple request acceptance from background processing and absorb temporary consumer slowdowns.",
            cost:
              "Requests and payload chunks, FIFO features where used, data transfer, and optional encryption/monitoring integrations.",
            overlap:
              "SQS is point-to-point work distribution; SNS broadcasts notifications; EventBridge routes domain events. SQS delivery is at-least-once, so consumers should be idempotent.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/sqs/pricing/" },
            ],
          },
          {
            name: "Amazon SNS",
            description:
              "Managed pub/sub messaging for fan-out to subscribed endpoints and services.",
            why:
              "Notify multiple subscribers from one publisher without coupling publisher code to each consumer.",
            cost:
              "Publish and delivery requests, protocol/destination type, data transfer, and optional message filtering or delivery features.",
            overlap:
              "SNS is useful for push fan-out; pair SNS with SQS when each consumer needs its own durable buffer. EventBridge adds event pattern routing and AWS service integrations.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/sns/latest/dg/welcome.html" },
              { label: "Pricing", url: "https://aws.amazon.com/sns/pricing/" },
            ],
          },
          {
            name: "Amazon EventBridge",
            description:
              "Event bus for routing events by content to AWS services, SaaS partners, and custom targets.",
            why:
              "Connect producers and consumers through event rules without direct point-to-point wiring.",
            cost:
              "Events published/ingested by bus type, schema discovery, archive/replay, and downstream target services.",
            overlap:
              "EventBridge suits event filtering and integration; SQS is a work queue; Kinesis is a retained ordered stream for high-volume record processing.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html" },
              { label: "Pricing", url: "https://aws.amazon.com/eventbridge/pricing/" },
            ],
          },
          {
            name: "Amazon Kinesis Data Streams",
            description:
              "Managed streaming service for ordered records distributed across shards/partitions and retained for consumers.",
            why:
              "Use when multiple consumers need continuous event ingestion, ordering by key, and replay within a retention window.",
            cost:
              "Provisioned shard hours or on-demand throughput, data ingestion/retrieval, retention, enhanced fan-out, and transfer.",
            overlap:
              "Kinesis is a stream with partition ordering and replay; SQS distributes discrete work; EventBridge routes events with less stream-processing control.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/streams/latest/dev/introduction.html" },
              { label: "Pricing", url: "https://aws.amazon.com/kinesis/data-streams/pricing/" },
            ],
          },
        ],
      },
      {
        title: "Security and operations",
        components: [
          {
            name: "AWS IAM",
            description:
              "Identity and policy system for controlling access to AWS resources and APIs.",
            why:
              "Grant people and workloads only the actions and resources they need, using roles and short-lived credentials where possible.",
            cost:
              "Core IAM features are generally available without a direct per-request charge; related identity products and services can have separate pricing.",
            overlap:
              "IAM governs AWS resource access; Cognito or an external identity provider typically handles application end-user identity. Avoid long-lived access keys where roles work.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html" },
              { label: "Pricing", url: "https://aws.amazon.com/iam/pricing/" },
            ],
          },
          {
            name: "AWS Key Management Service (KMS)",
            description:
              "Managed cryptographic keys and APIs used to encrypt data and control key usage.",
            why:
              "Centralize key policy, auditing, and integration with AWS services that support KMS encryption.",
            cost:
              "Customer-managed key-months, API requests, multi-Region key configuration, and imported/external key options.",
            overlap:
              "KMS manages keys and cryptographic operations; Secrets Manager stores and rotates secrets. Encryption at rest does not replace access control.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html" },
              { label: "Pricing", url: "https://aws.amazon.com/kms/pricing/" },
            ],
          },
          {
            name: "AWS Secrets Manager",
            description:
              "Managed storage and lifecycle support for database credentials, API tokens, and other secrets.",
            why:
              "Avoid embedding credentials in code or static configuration and support controlled access and rotation workflows.",
            cost:
              "Number of stored secrets over time, API calls, replication, and any rotation resources such as Lambda.",
            overlap:
              "Secrets Manager is designed for managed secret lifecycle/rotation; Parameter Store can suit configuration and some simpler secret use cases. Compare current tier and requirements.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html" },
              { label: "Pricing", url: "https://aws.amazon.com/secrets-manager/pricing/" },
            ],
          },
          {
            name: "Amazon CloudWatch",
            description:
              "Metrics, logs, alarms, dashboards, and operational telemetry for AWS workloads and applications.",
            why:
              "Observe service health and trigger alerts or automation when user-impacting signals degrade.",
            cost:
              "Log ingestion and retention, custom metrics, alarms, dashboards, queries/insights, traces, and data transfer.",
            overlap:
              "CloudWatch is AWS's native observability suite; OpenTelemetry and third-party platforms can complement or export telemetry. Instrument application behavior, not just infrastructure.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html" },
              { label: "Pricing", url: "https://aws.amazon.com/cloudwatch/pricing/" },
            ],
          },
          {
            name: "AWS CloudTrail",
            description:
              "Records AWS account activity and API events for audit, governance, and investigation.",
            why:
              "Answer who changed or accessed AWS resources and support security investigations and compliance evidence.",
            cost:
              "Trail/event selection and delivery choices, data events, Insights, CloudTrail Lake ingestion/retention, plus S3 storage and analysis.",
            overlap:
              "CloudTrail is an account/API audit trail, not application request logging. CloudWatch focuses on operational telemetry; use both for distinct questions.",
            links: [
              { label: "Docs", url: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html" },
              { label: "Pricing", url: "https://aws.amazon.com/cloudtrail/pricing/" },
            ],
          },
        ],
      },
    ],
    sections: [
      {
        heading: "How to use this catalog",
        body:
          "This is a core system-design selection, not an exhaustive inventory of every AWS product. It covers common compute, networking, storage, database, integration, security, and operations choices. Select a service only when its capability solves a stated requirement; adding a managed service still adds configuration, limits, failure modes, permissions, and cost.\n\nThe pricing notes describe billing dimensions, not current quotes. Pricing pages change and rates vary by region, usage tier, architecture, and options. The selected reference region is us-east-1; confirm the region selector and the exact configuration before estimating or deploying. Check AWS Free Tier eligibility separately and never treat it as a steady-state production estimate.",
      },
      {
        heading: "Cost estimation: what to include",
        body:
          "Model the whole request path, not only the headline compute service. For each workload estimate: request or compute volume; average and peak duration; memory/CPU; data stored and retained; reads/writes and request sizes; inter-AZ and internet transfer; backups and replicas; logs, metrics, and traces; idle/non-production environments; and support or license charges where applicable.\n\nA useful monthly model is: fixed capacity + usage-based requests/compute + storage and retention + network transfer + observability/security features + backup/replication + operational headroom. Use AWS Pricing Calculator for a scenario, then validate with Cost Explorer and billing alarms after deployment. Allocate tags, budgets, and cost ownership before the bill becomes difficult to explain.",
      },
      {
        heading: "Overlapping choices: quick decision guide",
        body:
          "EC2 vs ECS/EKS vs Lambda: choose a VM for host control, containers for packaged long-running services, Kubernetes when its APIs/ecosystem are valuable, and Lambda for suitable event-driven functions. ECS/EKS are orchestration choices; Fargate/EC2 are compute capacity options underneath.\n\nALB vs API Gateway vs CloudFront: ALB distributes application traffic, API Gateway manages API entry and policies, and CloudFront delivers/caches at the edge. They can be layered, but each hop adds latency, complexity, and cost. Use only layers that solve distinct requirements.\n\nS3 vs EBS vs EFS: object, block, and shared-file access are different storage semantics. RDS/Aurora vs DynamoDB: relational queries and constraints versus access-pattern-led key/document lookups. SQS vs SNS vs EventBridge vs Kinesis: queue work, fan-out notification, event routing, and retained stream processing respectively.",
      },
      {
        heading: "Security and operations baseline",
        body:
          "Prefer IAM roles and least-privilege policies; separate production and non-production accounts; encrypt sensitive data in transit and at rest; use KMS and Secrets Manager where their lifecycle capabilities are needed; and keep databases and internal services off public networks unless there is a specific justified path. Log administrative activity with CloudTrail and service/application behavior with appropriately redacted observability data.\n\nSet service quotas and budgets, instrument user-facing SLOs, alert on actionable symptoms, and test deployment rollback, backups, and recovery. A multi-AZ setting, replica, or managed service does not by itself prove the application meets availability or recovery targets.",
      },
      {
        heading: "Design checklist",
        body:
          "Before choosing AWS services, define users and requirements; choose a deployment region and data residency constraints; estimate peak workload and retention; select data ownership and consistency model; map the trust boundary and permissions; compare alternatives by operational effort, availability, latency, and total cost; check quotas and service limits; create an estimate with the AWS Pricing Calculator; and define dashboards, budgets, backup/restore, and failure testing.\n\nFor interviews, explain the capability first, then the AWS service choice and alternative. State cost drivers rather than inventing a monthly price without workload assumptions. For production design, validate current AWS documentation and service pricing before making a commitment.",
      },
    ],
  },
];

export default awsContent;
