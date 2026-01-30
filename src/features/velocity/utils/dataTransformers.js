export const mockBuildData = [
  {
    appName: "jpmc-bpctl",
    services: [
      { serviceName: "bpctl-onboarding", builds: { pass: 663, fail: 672 } },
      { serviceName: "bpctl-auth", builds: { pass: 543, fail: 87 } },
      { serviceName: "bpctl-api-gateway", builds: { pass: 721, fail: 129 } },
      { serviceName: "bpctl-user-management", builds: { pass: 612, fail: 98 } }
    ]
  },
  {
    appName: "airtel-payment",
    services: [
      { serviceName: "payment-processor", builds: { pass: 892, fail: 156 } },
      { serviceName: "payment-validation", builds: { pass: 756, fail: 134 } },
      { serviceName: "payment-reconciliation", builds: { pass: 634, fail: 89 } },
      { serviceName: "payment-gateway", builds: { pass: 823, fail: 167 } },
      { serviceName: "payment-notification", builds: { pass: 691, fail: 112 } }
    ]
  },
  {
    appName: "lt-juno",
    services: [
      { serviceName: "juno-payment-gateway", builds: { pass: 534, fail: 78 } },
      { serviceName: "juno-settlement", builds: { pass: 612, fail: 94 } },
      { serviceName: "juno-merchant-portal", builds: { pass: 478, fail: 65 } },
      { serviceName: "juno-analytics", builds: { pass: 523, fail: 71 } }
    ]
  },
  {
    appName: "test-app",
    services: [
      { serviceName: "ot-ms-transaction", builds: { pass: 445, fail: 82 } },
      { serviceName: "ot-ms-reporting", builds: { pass: 389, fail: 67 } },
      { serviceName: "ot-ms-integration", builds: { pass: 512, fail: 91 } }
    ]
  },
  {
    appName: "att-app",
    services: [
      { serviceName: "ot-ms-attendance", builds: { pass: 734, fail: 123 } },
      { serviceName: "ot-ms-leave-management", builds: { pass: 612, fail: 89 } },
      { serviceName: "ot-ms-timesheet", builds: { pass: 567, fail: 102 } },
      { serviceName: "ot-ms-roster", builds: { pass: 645, fail: 115 } }
    ]
  },
  {
    appName: "jpmc-olly",
    services: [
      { serviceName: "jpmc-grafana", builds: { pass: 823, fail: 145 } },
      { serviceName: "jpmc-loki", builds: { pass: 756, fail: 134 } },
      { serviceName: "jpmc-opentelemetry-collector", builds: { pass: 891, fail: 156 } },
      { serviceName: "jpmc-otel-collector-operator", builds: { pass: 634, fail: 98 } },
      { serviceName: "jpmc-otel-crds", builds: { pass: 567, fail: 87 } },
      { serviceName: "jpmc-tempo", builds: { pass: 712, fail: 123 } },
      { serviceName: "jpmc-victoriametrics", builds: { pass: 845, fail: 167 } },
      { serviceName: "jpmc-vm-crd", builds: { pass: 698, fail: 112 } },
      { serviceName: "jpmc-prometheus", builds: { pass: 923, fail: 178 } },
      { serviceName: "jpmc-alertmanager", builds: { pass: 789, fail: 145 } }
    ]
  },
  {
    appName: "jpmc-db-middleware",
    services: [
      { serviceName: "elasticsearch", builds: { pass: 1280, fail: 290 } },
      { serviceName: "mongo-db", builds: { pass: 1450, fail: 310 } },
      { serviceName: "redis", builds: { pass: 1374, fail: 302 } },
      { serviceName: "postgresql", builds: { pass: 1256, fail: 278 } },
      { serviceName: "cassandra", builds: { pass: 1123, fail: 245 } },
      { serviceName: "kafka", builds: { pass: 1534, fail: 334 } }
    ]
  },
  {
    appName: "jpmc-infra",
    services: [
      { serviceName: "aws-network", builds: { pass: 960, fail: 180 } },
      { serviceName: "ecr", builds: { pass: 830, fail: 140 } },
      { serviceName: "eks", builds: { pass: 1210, fail: 220 } },
      { serviceName: "eks-node-group", builds: { pass: 920, fail: 150 } },
      { serviceName: "elasticache", builds: { pass: 840, fail: 160 } },
      { serviceName: "rds", builds: { pass: 1049, fail: 148 } },
      { serviceName: "s3-buckets", builds: { pass: 1156, fail: 187 } },
      { serviceName: "cloudfront", builds: { pass: 987, fail: 165 } },
      { serviceName: "route53", builds: { pass: 876, fail: 142 } }
    ]
  },
  {
    appName: "e-commerce-platform",
    services: [
      { serviceName: "product-catalog", builds: { pass: 1534, fail: 267 } },
      { serviceName: "cart-service", builds: { pass: 1423, fail: 245 } },
      { serviceName: "checkout-service", builds: { pass: 1312, fail: 298 } },
      { serviceName: "order-management", builds: { pass: 1245, fail: 256 } },
      { serviceName: "inventory-service", builds: { pass: 1389, fail: 231 } },
      { serviceName: "pricing-engine", builds: { pass: 1167, fail: 213 } },
      { serviceName: "recommendation-engine", builds: { pass: 978, fail: 189 } },
      { serviceName: "search-service", builds: { pass: 1456, fail: 278 } }
    ]
  },
  {
    appName: "mobile-banking",
    services: [
      { serviceName: "mobile-auth", builds: { pass: 2134, fail: 312 } },
      { serviceName: "account-service", builds: { pass: 1978, fail: 289 } },
      { serviceName: "transaction-service", builds: { pass: 2245, fail: 334 } },
      { serviceName: "bill-payment", builds: { pass: 1867, fail: 267 } },
      { serviceName: "fund-transfer", builds: { pass: 2089, fail: 298 } },
      { serviceName: "card-management", builds: { pass: 1756, fail: 245 } },
      { serviceName: "loan-application", builds: { pass: 1534, fail: 223 } },
      { serviceName: "mobile-notification", builds: { pass: 1923, fail: 287 } }
    ]
  },
  {
    appName: "analytics-platform",
    services: [
      { serviceName: "data-ingestion", builds: { pass: 1634, fail: 245 } },
      { serviceName: "data-processing", builds: { pass: 1789, fail: 289 } },
      { serviceName: "reporting-engine", builds: { pass: 1498, fail: 252 } },
      { serviceName: "metrics-collector", builds: { pass: 1867, fail: 233 } },
      { serviceName: "dashboard-api", builds: { pass: 1567, fail: 267 } },
      { serviceName: "ml-pipeline", builds: { pass: 1234, fail: 298 } },
      { serviceName: "data-warehouse", builds: { pass: 1456, fail: 312 } }
    ]
  },
  {
    appName: "hr-management",
    services: [
      { serviceName: "employee-directory", builds: { pass: 967, fail: 134 } },
      { serviceName: "payroll-service", builds: { pass: 1123, fail: 178 } },
      { serviceName: "benefits-management", builds: { pass: 845, fail: 145 } },
      { serviceName: "performance-review", builds: { pass: 756, fail: 123 } },
      { serviceName: "recruitment-portal", builds: { pass: 934, fail: 167 } },
      { serviceName: "onboarding-service", builds: { pass: 812, fail: 142 } }
    ]
  },
  {
    appName: "iot-platform",
    services: [
      { serviceName: "device-registry", builds: { pass: 1345, fail: 234 } },
      { serviceName: "telemetry-ingestion", builds: { pass: 1567, fail: 289 } },
      { serviceName: "command-control", builds: { pass: 1234, fail: 256 } },
      { serviceName: "firmware-update", builds: { pass: 1089, fail: 198 } },
      { serviceName: "analytics-engine", builds: { pass: 1423, fail: 267 } },
      { serviceName: "alert-manager", builds: { pass: 1178, fail: 223 } }
    ]
  },
  {
    appName: "customer-support",
    services: [
      { serviceName: "ticket-management", builds: { pass: 1456, fail: 245 } },
      { serviceName: "chat-service", builds: { pass: 1678, fail: 289 } },
      { serviceName: "knowledge-base", builds: { pass: 1234, fail: 212 } },
      { serviceName: "email-service", builds: { pass: 1534, fail: 267 } },
      { serviceName: "feedback-system", builds: { pass: 1089, fail: 189 } },
      { serviceName: "sla-monitoring", builds: { pass: 967, fail: 167 } }
    ]
  },
  {
    appName: "supply-chain",
    services: [
      { serviceName: "warehouse-management", builds: { pass: 1789, fail: 312 } },
      { serviceName: "procurement-service", builds: { pass: 1634, fail: 289 } },
      { serviceName: "logistics-tracking", builds: { pass: 1923, fail: 334 } },
      { serviceName: "vendor-management", builds: { pass: 1456, fail: 267 } },
      { serviceName: "demand-forecasting", builds: { pass: 1234, fail: 245 } },
      { serviceName: "inventory-optimization", builds: { pass: 1567, fail: 298 } },
      { serviceName: "shipment-tracking", builds: { pass: 1712, fail: 278 } }
    ]
  }
];

export const mockEnvData = [
  {
    masterEnv: "dev",
    subEnvs: [
      { name: "dev1", builds: { pass: 450, fail: 50 } },
      { name: "dev2", builds: { pass: 420, fail: 80 } },
      { name: "dev-integration", builds: { pass: 380, fail: 70 } }
    ]
  },
  {
    masterEnv: "qa",
    subEnvs: [
      { name: "pre-qa", builds: { pass: 560, fail: 90 } },
      { name: "qa1", builds: { pass: 520, fail: 80 } },
      { name: "qa2", builds: { pass: 490, fail: 110 } },
      { name: "qa3", builds: { pass: 510, fail: 90 } },
      { name: "qa-regression", builds: { pass: 470, fail: 130 } }
    ]
  },
  {
    masterEnv: "uat",
    subEnvs: [
      { name: "uat1", builds: { pass: 680, fail: 120 } },
      { name: "uat2", builds: { pass: 650, fail: 150 } },
      { name: "uat-perf", builds: { pass: 620, fail: 80 } }
    ]
  },
  {
    masterEnv: "staging",
    subEnvs: [
      { name: "staging-us", builds: { pass: 890, fail: 110 } },
      { name: "staging-eu", builds: { pass: 870, fail: 130 } },
      { name: "staging-apac", builds: { pass: 850, fail: 150 } }
    ]
  },
  {
    masterEnv: "prod",
    subEnvs: [
      { name: "prod-us-east", builds: { pass: 1250, fail: 50 } },
      { name: "prod-us-west", builds: { pass: 1200, fail: 80 } },
      { name: "prod-eu", builds: { pass: 1180, fail: 70 } },
      { name: "prod-apac", builds: { pass: 1150, fail: 90 } }
    ]
  }
];
export const mockBuildTrendsData = {
    timePeriods: [
        "Week 1", "Week 2", "Week 3", "Week 4",
        "Week 5", "Week 6", "Week 7", "Week 8"
    ],
    applications: [
        {
            name: "jpmc-bpctl",
            passed: [120, 135, 145, 150, 160, 155, 165, 170],
            failed: [30, 25, 20, 18, 15, 20, 18, 15]
        },
        {
            name: "airtel-payment",
            passed: [200, 210, 215, 220, 230, 225, 235, 240],
            failed: [45, 40, 38, 35, 30, 35, 32, 28]
        },
        {
            name: "mobile-banking",
            passed: [180, 190, 195, 200, 210, 205, 215, 220],
            failed: [50, 45, 42, 40, 35, 38, 35, 32]
        },
        {
            name: "jpmc-olly",
            passed: [150, 160, 165, 170, 175, 172, 180, 185],
            failed: [35, 32, 30, 28, 25, 28, 26, 23]
        }
    ]
};