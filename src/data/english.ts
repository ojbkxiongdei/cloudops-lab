import type { Course } from "./courses";

export const english: Course[] = [
  {
    id: "sre",
    name: "SRE fundamentals",
    description: "Measure reliability, calculate an error budget and decide when to pause a release.",
    lessons: [
      {
        title: "Define an SLI from a user's perspective",
        intro:
          "The servers are up, but customers cannot place orders. A service level indicator (SLI) for checkout can capture what customers experience by counting the fraction of valid requests that succeed.",
        steps: [
          "Count valid checkout attempts over seven days. Exclude health probes and count each request once.",
          "Define success as creating an order and responding within two seconds. Include timeouts and server errors in the denominator.",
          "Use gateway logs to count outcomes. Of 10,000 valid requests, 15 timed out and five others failed. That leaves 9,980 successes.",
        ],
        example: "SLI = 9,980 ÷ 10,000 × 100% = 99.8%",
        question: "Another 100 health probes succeeded. What is the checkout SLI now?",
        options: ["100%", "99.8%", "99.802%"],
        answer: 1,
        why: "The probes do not place orders. Exclude them from both parts of the ratio.",
      },
      {
        title: "Calculate the error budget",
        intro:
          "A service level objective (SLO) combines an indicator, a threshold and a window. Our checkout team wants at least 99.9% of valid requests to succeed over 28 days.",
        steps: [
          "Subtract the target from 100%. The allowed failure rate is 0.1%.",
          "Multiply 200,000 valid requests in this window by 0.1%. The service can miss the success criteria 200 times.",
          "If 150 requests have failed, 50 remain in the budget. Recalculate as requests enter and leave the rolling window.",
        ],
        example: "200,000 × (1 − 0.999) ≈ 200\n(200 − 150) ÷ 200 = 25%",
        question: "At the same target, how many failures are allowed for 500,000 requests?",
        options: ["50", "5,000", "500"],
        answer: 2,
        why: "500,000 × 0.001 = 500. This budget counts failed requests. It does not measure minutes of downtime.",
      },
      {
        title: "Interpret an error budget alert",
        intro:
          "After a release, checkout failures hit 1% for ten minutes. How fast are we spending the budget for a 99.9% success target?",
        steps: [
          "Divide the observed failure rate by the allowed rate. At 1% divided by 0.1%, the burn rate is 10 times the sustainable rate.",
          "Check the sample size and a longer window. One failure in 100 requests gives the same ratio as 1,000 in 100,000, with much less evidence.",
          "At constant volume and burn rate, a full 28-day budget lasts about 2.8 days. If the problem persists on the new version, pause the rollout and check the rollback plan.",
        ],
        example: "burn rate = 0.01 ÷ 0.001 = 10\n28 d ÷ 10 = 2.8 d",
        question: "The failure rate falls to 0.2%. What is the new burn rate?",
        options: ["2×", "0.2×", "20×"],
        answer: 0,
        why: "0.2% divided by 0.1% is 2. Reliability improved, but the budget is still draining too quickly.",
      },
    ],
  },
  {
    id: "aws",
    name: "AWS architecture",
    description:
      "Serve a static site from a private S3 origin with CloudFront and diagnose access errors.",
    lessons: [
      {
        title: "Trace a static site request",
        intro:
          "A product page serves visitors around the world. Store its files in Amazon S3 and use CloudFront to provide a single entry point with edge caching.",
        steps: [
          "List the objects. The homepage is index.html and the cover is images/cover.webp. Keys include the path and are case-sensitive.",
          "Choose the regular S3 bucket endpoint as the CloudFront origin. Set index.html as the default root object. The next lesson covers private access.",
          "An edge cache can serve a valid cached response. On a miss, the request travels upstream to fetch the object and populate the cache according to policy.",
        ],
        example: "GET /  →  CloudFront  →  index.html\nGET /images/cover.webp  →  images/cover.webp",
        question: "The page loads but the cover fails. What should you check first?",
        options: [
          "Move the site to a different region",
          "Compare the requested path and case with the uploaded key",
          "Delete every object",
        ],
        answer: 1,
        why: "The homepage proves the main route works. Check the exact file path, then its read permissions.",
      },
      {
        title: "Give CloudFront private origin access",
        intro:
          "Visitors should reach the files through the CDN while the bucket stays private. Origin access control (OAC) lets CloudFront sign requests to S3.",
        steps: [
          "Use a regular S3 bucket origin. Website endpoints act as custom origins and do not support OAC. Keep S3 Block Public Access enabled.",
          "Attach an OAC and select always sign. Allow the CloudFront service principal to perform s3:GetObject on the required objects, scoped to this distribution with AWS:SourceArn.",
          "Once deployed, request a new, uncached test object through CloudFront. It should load. An anonymous request directly to S3 should fail.",
        ],
        example: "CloudFront → /test-v2.txt  200 OK\nS3 (anonymous) → /test-v2.txt  403 Forbidden",
        question: "The origin is an S3 website endpoint. What change enables OAC?",
        options: [
          "Make the bucket public",
          "Increase cache lifetime",
          "Use a bucket origin, signing and a scoped read policy",
        ],
        answer: 2,
        why: "OAC needs a regular S3 origin. Check the root object and directory paths after switching.",
      },
      {
        title: "Diagnose a 403 after deployment",
        intro:
          "The old stylesheet loads, but a new one returns 403. Separate cached responses from origin requests before investigating keys and permissions.",
        steps: [
          "Record the exact path, status and response headers. A cache hit for an old file tells you little about the current origin policy.",
          "Compare build output with the uploaded keys. If the requester lacks listing permission, a missing object can also produce a 403.",
          "If the file exists, check the origin path, OAC and distribution ARN in the policy. After a fix, wait for the error cache to expire or invalidate the affected path, then retest.",
        ],
        example:
          "GET /old.css  →  200  Hit from cloudfront\nGET /new.css  →  403  Error from cloudfront",
        question: "What does this 403 alone establish?",
        options: [
          "The request was denied. Path and policy both need checking.",
          "The object definitely exists.",
          "Public access is required.",
        ],
        answer: 0,
        why: "Keep the origin private. Verify the key and authorization separately.",
      },
    ],
  },
  {
    id: "gcp",
    name: "Google Cloud",
    description: "Manage Cloud Run revisions, test a gradual rollout and route traffic back to safety.",
    lessons: [
      {
        title: "Separate a service from its revisions",
        intro:
          "A product API can keep one stable URL while running several versions. A Cloud Run revision captures a particular container and runtime configuration.",
        steps: [
          "Think of the service as the entrance and each revision as an immutable configuration behind it. A new image creates a new revision.",
          "Record the current stable revision r1. Deploy r2 without immediately moving regular traffic to it.",
          "Tag r2 for testing. Use an authorized identity to check its tagged URL, version identifier and business response.",
        ],
        example: "catalog → r1  100%\n        → r2    0%  [candidate]",
        question: "With r2 at 0%, where do requests to the regular service URL go?",
        options: ["All to r2", "Still to r1", "Half to each"],
        answer: 1,
        why: "Deploying a revision and routing traffic to it are separate operations. The tagged URL allows isolated testing.",
      },
      {
        title: "Plan a 5% rollout",
        intro:
          "The candidate passes the smoke test. Define what you will measure and when you will stop before sending it a share of real traffic.",
        steps: [
          "Set a target of 95% for r1 and 5% for r2. Once the change propagates, observe requests by revision.",
          "Out of 20,000 requests, expect roughly 1,000 on r2. The exact count will vary.",
          "Compare failure rates and tail latency per revision. Twenty failures in 1,000 requests on r2 means 2%. An aggregate chart can hide this regression.",
        ],
        example: "r1   19 / 19,000 = 0.1%\nr2   20 /  1,000 = 2.0%",
        question: "The failure rate on r2 is 20 times higher. What should you do?",
        options: [
          "Pause the rollout and examine r2 errors",
          "Promote r2 to 100%",
          "Only check total request count",
        ],
        answer: 0,
        why: "The split reveals a clear regression. Limit its impact and compare error logs and dependencies.",
      },
      {
        title: "Route requests back to stable",
        intro:
          "The candidate continues to fail. If the previous version is healthy, restore service by adjusting traffic and preserve the candidate for diagnosis.",
        steps: [
          "Confirm r1 still works with the current schema and dependencies. A routing change cannot undo database writes.",
          "Set the target to 100% for r1 and 0% for r2. After propagation, verify where new requests to the regular URL land.",
          "Compare error rates and latency before and after the change. Record the timeline. In-flight requests can still finish, and tagged URLs can receive tests.",
        ],
        example: "r1   95% → 100%\nr2    5% →   0%",
        question: "What needs separate attention after the rollback?",
        options: [
          "The name of r1",
          "Historical metric units",
          "Incompatible data already written by r2",
        ],
        answer: 2,
        why: "Routing affects new requests. Existing side effects need a separate repair or recovery plan.",
      },
    ],
  },
  {
    id: "azure",
    name: "Microsoft Azure",
    description: "Validate a release in an App Service slot, check settings and rehearse a swap.",
    lessons: [
      {
        title: "Add a staging slot",
        intro:
          "Try a new version in a live environment before exposing it to customers. Azure App Service deployment slots give an app separate running endpoints.",
        steps: [
          "Check that the App Service plan supports extra slots, such as an eligible Standard or higher tier. Draw separate production and staging endpoints.",
          "Leave v1 in production. Deploy v2 to staging, double-check the deployment target and inspect the version at the staging URL.",
          "Check the homepage, health endpoint and a read-only query on staging. Inspect the response contents as well as the HTTP status.",
        ],
        example: "production  →  v1  /health  200\nstaging     →  v2  /health  200",
        question: "Production still shows v1 after deploying to staging. Why?",
        options: [
          "Deployment must have failed",
          "No swap has happened yet",
          "Production needs deleting",
        ],
        answer: 1,
        why: "Each slot has an endpoint. Staging lets you test a deployment before moving it into production.",
      },
      {
        title: "Keep settings with their environment",
        intro:
          "Staging uses test data and production uses live data. Identify which settings should stay with each environment before swapping slots.",
        steps: [
          "Inventory app settings and connection strings. Record their purpose without copying secret values.",
          "Mark environment-specific connection strings as deployment slot settings and set the appropriate value on each slot. Review how other settings behave during swaps.",
          "Consider warm-up. The source app can see target slot settings before traffic switches. Make startup safe to repeat and avoid automatic writes to business data.",
        ],
        example: "production  →  DB_PROD  [slot setting]\nstaging     →  DB_TEST  [slot setting]",
        question: "Which setting should usually remain with the environment?",
        options: ["A version label", "A build number", "The environment's database connection string"],
        answer: 2,
        why: "Environment resources have a different lifecycle from a code release. Keep their configuration tied to the slot and verify startup behavior.",
      },
      {
        title: "Rehearse a swap and rollback",
        intro:
          "Your staging tests passed. Prepare a short checklist to promote v2 and recover if the release goes wrong.",
        steps: [
          "Record both versions, health checks and baseline failure rates. Verify backward compatibility and pause new deployments to staging.",
          "Use staging as the source and production as the target. Once swapped, verify the production URL, version, key requests and error rate.",
          "If failures persist and v1 is compatible, confirm staging still holds v1 and swap the slots again. Retest the production URL and deal with data changes separately.",
        ],
        example:
          "              production   staging\nbefore swap       v1         v2\nafter swap        v2         v1\nswap back         v1         v2",
        question: "Why avoid overwriting staging with v3 immediately after a swap?",
        options: [
          "Keep v1 ready to swap back",
          "Staging only accepts one deployment",
          "Production would use the staging URL",
        ],
        answer: 0,
        why: "Staging now holds the previous production version. Retaining it during observation keeps the rollback option available.",
      },
    ],
  },
];
