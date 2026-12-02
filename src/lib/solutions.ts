import { findPackage, formatPackagePrice } from '@/config/pricing'
import { isProductionDeploy } from '@/config/site'

/**
 * Data behind /solutions and /solutions/[slug]. Only facts already on the
 * site go in here: no invented numbers, clients or results. Prices come from
 * src/config/pricing.ts.
 */

export interface SolutionLink {
  href: string
  label: string
}

export interface Solution {
  slug: string
  /** Short name for cards, breadcrumbs and the "Sheet" label. */
  name: string
  /** Full <title>, 60 characters or fewer, includes "ESARC". */
  title: string
  /** Meta description, 155 characters or fewer. */
  metaDescription: string
  /** The single h1: answers the search intent. */
  h1: string
  /** Lead paragraph under the h1. */
  intro: string
  /** One sentence for the index card. */
  cardSummary: string
  serviceType: string
  whoFor: Array<string>
  problem: Array<string>
  build: Array<{ name: string; detail: string }>
  architecture: Array<{ title: string; body: string }>
  /** Pricing package ids shown in the engagement section. */
  packageIds: Array<string>
  engagementNote: string
  proof: { body: Array<string>; links: Array<SolutionLink> }
  faq: Array<{ q: string; a: string }>
  /** Slugs under /insights. */
  relatedArticles: Array<string>
  /** Slugs under /solutions. */
  relatedSolutions: Array<string>
}

function priceOf(id: string) {
  let pkg = findPackage(id)
  if (!pkg) throw new Error(`Unknown package: ${id}`)
  return formatPackagePrice(pkg.price, { production: isProductionDeploy }).label
}

const sprintPrices = `a ${priceOf(
  'pilot-sprint',
)} four-week pilot sprint or a ${priceOf('mvp-sprint')} six-week MVP sprint`

export const solutions: Array<Solution> = [
  {
    slug: 'custom-software-development',
    name: 'Custom software development',
    title: 'Custom Software Development, Vancouver | ESARC',
    metaDescription:
      'Senior Vancouver engineers build custom web apps, APIs and internal tools. Agent-built, partner-reviewed, fixed-price sprints, and code you own.',
    h1: 'Custom software development for startups and small teams',
    intro:
      'ESARC builds web apps, APIs and internal tools from zero to production. AI agents write code in parallel, and a senior partner reviews every change before it ships. You get working software on staging twice a week and the code in your own repository.',
    cardSummary:
      'Web apps, APIs and internal tools built from zero to production, with fixed-price sprints.',
    serviceType: 'Custom software development',
    whoFor: [
      'Founders with a product idea who need a first version live in weeks, not quarters.',
      'Small teams whose spreadsheet, inbox or legacy tool has outgrown itself.',
      'Product teams that need a senior engineer to set architecture, not just add hands.',
    ],
    problem: [
      'Custom software goes wrong in predictable ways. The scope is vague, so the estimate is fiction. The first version is a prototype nobody dares extend. Or the build is split across so many services that a three-person team spends its time operating infrastructure.',
      'The fix is boring: a written spec before code, a simple architecture that fits the team, tests that run on every change, and a person who reads every diff.',
    ],
    build: [
      {
        name: 'Web applications',
        detail:
          'Authenticated, multi-user products with billing, roles and an admin surface where the business needs one.',
      },
      {
        name: 'APIs and backends',
        detail:
          'Typed APIs, background jobs and integrations with the third-party systems your business already runs on.',
      },
      {
        name: 'Internal tools',
        detail:
          'Back-office software that replaces manual spreadsheet and email workflows.',
      },
      {
        name: 'Migrations and rescues',
        detail:
          'Moving a fragile prototype or legacy system onto a structure the team can maintain.',
      },
    ],
    architecture: [
      {
        title: 'Modular monolith first',
        body: 'One deployable application with strict internal module boundaries. It is easier to run, test and change than a fleet of services, and a module can be extracted later if it earns it.',
      },
      {
        title: 'Boring, well-supported tools',
        body: 'A relational database as the system of record, a typed API contract, and managed hosting. We pick the stack that your future hires already know.',
      },
      {
        title: 'Tests and CI from day one',
        body: 'Every change runs through automated tests before a partner reads it. Agents write the first draft of code and tests; humans decide what merges.',
      },
      {
        title: 'Observability before launch',
        body: 'Structured logs, error tracking and a runbook ship with the first release, so problems show up on a dashboard before they show up in support.',
      },
    ],
    packageIds: ['discovery', 'mvp-sprint', 'build-partner'],
    engagementNote:
      'Most custom builds start with a discovery week that ends in a spec and a fixed quote, then move to a fixed-price sprint. If the product is live and needs weekly shipping, a monthly retainer covers it.',
    proof: {
      body: [
        'Wrangle is a consumer travel app that ESARC built from zero: an Expo and React Native app, a NestJS API and a Python AI photo pipeline. Springhouse is a multi-agent backend on Pydantic AI, FastAPI and Postgres.',
      ],
      links: [
        { href: '/work/wrangle', label: 'Wrangle case study' },
        { href: '/work/springhouse', label: 'Springhouse case study' },
      ],
    },
    faq: [
      {
        q: 'How much does custom software development cost?',
        a: `Cost follows scope, integrations and how much needs to be right the first time. Our published prices: a discovery week is ${priceOf(
          'discovery',
        )}, credited to your sprint; ${sprintPrices}, both fixed price agreed before we start.`,
      },
      {
        q: 'How long does a first version take?',
        a: 'A pilot sprint is four weeks and an MVP sprint is six. Discovery comes first and takes one week, so you know the scope before the clock starts.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. Work-for-hire terms are signed before the first pull request, and the code lives in your repositories from day one.',
      },
      {
        q: 'Do you use AI to write the code?',
        a: 'Yes. AI agents draft code, tests and checks in parallel, and a senior partner reviews every diff. Agents never hold production credentials.',
      },
      {
        q: 'Do you build with a modular monolith or microservices?',
        a: 'A modular monolith unless there is a concrete reason to split. See our field note on first-version architecture for the reasoning.',
      },
      {
        q: 'What happens after launch?',
        a: 'MVP sprints include 30 days of support. After that you can hand the code to your own team, or keep us on a month-to-month retainer.',
      },
    ],
    relatedArticles: [
      'modular-monolith-first-version-architecture',
      'how-much-does-custom-software-cost',
      'agent-built-partner-reviewed',
    ],
    relatedSolutions: [
      'mobile-app-development',
      'data-platforms',
      'ai-agents-and-voice-agents',
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    title: 'React Native, Android and iOS App Development | ESARC',
    metaDescription:
      'ESARC builds React Native, Android and iOS apps with the API behind them. Offline-first design, store releases and code you own. Book a free call.',
    h1: 'Mobile app development in React Native, Android and iOS',
    intro:
      'ESARC builds mobile apps and the backends behind them. We use React Native when one codebase fits the product, and we work on native Android and iOS when the platform demands it. Releases go to the stores with tests, crash reporting and a rollback plan.',
    cardSummary:
      'React Native, Android and iOS apps with the API behind them, built offline-first where it matters.',
    serviceType: 'Mobile app development',
    whoFor: [
      'Founders launching a consumer or field-worker app on both iOS and Android.',
      'Companies that need a companion app for a device, a service or an internal workflow.',
      'Teams with a web product who now need a mobile client that shares its API.',
    ],
    problem: [
      'Mobile apps fail at the edges: a patchy network, a backgrounded process, a store review that takes a week, or a bad release that cannot be pulled back. A demo works on office wifi; a product has to work on a train.',
      'The choices that matter come early: cross-platform or native, where state lives, how data syncs, and how releases are staged.',
    ],
    build: [
      {
        name: 'React Native apps',
        detail:
          'One TypeScript codebase for iOS and Android, with native modules where the platform needs them.',
      },
      {
        name: 'Native Android and iOS',
        detail:
          'Platform-native work when the product depends on deep OS integration, background work or hardware access.',
      },
      {
        name: 'The API and sync layer',
        detail:
          'The backend, auth and data synchronisation that the app depends on, designed together with the client.',
      },
      {
        name: 'Release engineering',
        detail:
          'Build pipelines, store submissions, staged rollouts, crash reporting and feature flags.',
      },
    ],
    architecture: [
      {
        title: 'Cross-platform by default, native by exception',
        body: 'React Native fits most products and halves the surface area to maintain. We drop to native code for the specific feature that needs it, not for the whole app.',
      },
      {
        title: 'Offline-first where users lose signal',
        body: 'A local database is the app’s source of truth. Writes queue locally and sync when the network returns, with explicit conflict rules decided up front.',
      },
      {
        title: 'Server state and client state kept apart',
        body: 'Data from the API is cached and revalidated; UI state stays local and small. That separation removes a large class of stale-screen bugs.',
      },
      {
        title: 'Staged releases',
        body: 'Builds go to internal testers first, then a small percentage of users, with a way to stop the rollout if crash reports rise.',
      },
    ],
    packageIds: ['discovery', 'mvp-sprint', 'build-partner'],
    engagementNote:
      'A first version of a mobile product usually fits an MVP sprint: app, backend, auth and billing live in six weeks. Discovery settles the platform choice and the sync design before any code is written.',
    proof: {
      body: [
        'Wrangle is a consumer mobile app that turns camera-roll photos into short travel guides. ESARC built it from zero: an Expo and React Native app, a NestJS API and a Python AI photo pipeline.',
      ],
      links: [{ href: '/work/wrangle', label: 'Wrangle case study' }],
    },
    faq: [
      {
        q: 'Should I build in React Native or native Android and iOS?',
        a: 'React Native for most products: one codebase, one team, shared logic with a web client. Native when the app depends on deep OS integration, demanding background work or specialised hardware access. We say which after discovery.',
      },
      {
        q: 'How much does a mobile app cost?',
        a: `A discovery week is ${priceOf(
          'discovery',
        )}, credited to your sprint. A six-week MVP sprint, which covers app, backend, auth and billing, is ${priceOf(
          'mvp-sprint',
        )} at a fixed price.`,
      },
      {
        q: 'Can the app work offline?',
        a: 'Yes. Offline-first means a local database, a write queue and explicit conflict rules. It adds design work up front, so we decide early whether your users need it.',
      },
      {
        q: 'Do you handle App Store and Google Play submission?',
        a: 'Yes. Release pipelines, store listings, staged rollouts and crash reporting are part of the build.',
      },
      {
        q: 'Can you build the backend too?',
        a: 'Yes. We build the API, auth and data layer with the app, because the sync design depends on both sides.',
      },
      {
        q: 'Can the app talk to hardware?',
        a: 'Yes. See our IoT and robotics software page for device-facing work such as remote control and monitoring.',
      },
    ],
    relatedArticles: [
      'mobile-app-architecture-offline-first',
      'modular-monolith-first-version-architecture',
      'how-much-does-custom-software-cost',
    ],
    relatedSolutions: [
      'custom-software-development',
      'iot-and-robotics-software',
      'ai-agents-and-voice-agents',
    ],
  },
  {
    slug: 'iot-and-robotics-software',
    name: 'IoT and robotics software',
    title: 'IoT and Robotics Software Development | ESARC',
    metaDescription:
      'IoT platforms, device telemetry, remote control and Modbus RS485 integration, built by engineers with an electrical engineering background. Talk to ESARC.',
    h1: 'IoT and robotics software development, from device to cloud',
    intro:
      'ESARC builds the software around devices: telemetry, remote control, fault handling, fleet monitoring and the cloud services behind them. Partner Bhimesh Chauhan studied electrical engineering and has led an IoT platform for hundreds of real-time smart kiosks.',
    cardSummary:
      'Device telemetry, remote control and fleet monitoring, including Modbus RS485 hardware integration.',
    serviceType: 'IoT and robotics software development',
    whoFor: [
      'Hardware companies that need cloud and app software around a device they already make.',
      'Teams running a fleet of machines who need telemetry, alerts and remote control.',
      'Founders who have a working prototype and need it turned into a monitored, supportable product.',
    ],
    problem: [
      'Devices break the assumptions of ordinary web software. Networks drop, power cycles, sensors return garbage and a fault on one unit has to be seen and handled without a site visit. A dashboard built for clean data fails on real fleets.',
      'The software has to buffer, retry, identify every device, tolerate duplicates and make faults visible, while real-time control stays safe when the cloud is unreachable.',
    ],
    build: [
      {
        name: 'Telemetry and control services',
        detail:
          'Backend services that collect device data, send commands and track state, including Modbus RS485 integration.',
      },
      {
        name: 'Fleet monitoring',
        detail:
          'Dashboards, alerting and fault handling so an operator sees a failing unit before the customer does.',
      },
      {
        name: 'Companion and control apps',
        detail:
          'Mobile apps to configure, monitor and remotely control devices.',
      },
      {
        name: 'Integrations',
        detail:
          'Payments and other business services connected to the device data.',
      },
    ],
    architecture: [
      {
        title: 'Real-time control stays on the device',
        body: 'Safety-relevant loops run locally. The cloud observes, configures and issues commands, and the device behaves safely when it cannot reach it.',
      },
      {
        title: 'Buffer at the edge, ingest idempotently',
        body: 'Gateways store readings during outages and replay them. The ingest API accepts duplicates safely, so retries cannot corrupt data.',
      },
      {
        title: 'Every device has an identity',
        body: 'Each unit authenticates with its own credential, so one compromised or misbehaving device can be revoked without touching the fleet.',
      },
      {
        title: 'Faults are first-class data',
        body: 'Fault codes, last-seen times and command outcomes are modelled and alerted on, not buried in logs.',
      },
    ],
    packageIds: ['discovery', 'pilot-sprint', 'mvp-sprint'],
    engagementNote:
      'Device projects benefit from a discovery week to map the hardware interfaces, failure modes and test approach before building. A pilot sprint can then prove one workflow, such as telemetry for one device type, with real hardware.',
    proof: {
      body: [
        'Bhimesh Chauhan studied electrical engineering. At KitchenMate / MicroMart he led an IoT and cloud platform for hundreds of real-time smart kiosks, with Modbus RS485 telemetry, control and fault handling, and PCI payment certification.',
        'Earlier, at Nebullam, he built an Android app to remotely control and monitor aeroponics firmware, with a plant-growth prediction model.',
      ],
      links: [{ href: '/about', label: 'Meet the partners' }],
    },
    faq: [
      {
        q: 'Do you build IoT and robotics software?',
        a: 'Yes: the software around devices, including telemetry, remote control, fault handling and fleet monitoring. We work on Modbus RS485 integrations and the cloud and app layers above them.',
      },
      {
        q: 'What is Modbus RS485 integration?',
        a: 'Modbus is a long-established protocol for talking to industrial and embedded hardware, and RS485 is a common serial link that carries it. Integration means reading registers, writing commands and handling the timeouts and errors that real lines produce.',
      },
      {
        q: 'Do you write firmware?',
        a: 'Our work centres on the services, apps and device-facing software around the hardware. We will tell you in discovery whether your project needs firmware work we are the right team for.',
      },
      {
        q: 'How do you handle devices that lose connectivity?',
        a: 'Devices or gateways buffer readings locally and replay them on reconnect, and the ingest API is idempotent so duplicates are harmless. See our field note on telemetry pipeline architecture.',
      },
      {
        q: 'How much does an IoT project cost?',
        a: `Start with a discovery week at ${priceOf(
          'discovery',
        )}, credited to your sprint. A pilot sprint is ${priceOf(
          'pilot-sprint',
        )} and an MVP sprint is ${priceOf('mvp-sprint')}, fixed price.`,
      },
      {
        q: 'Can you build the control app for our device?',
        a: 'Yes. We build mobile apps for configuring, monitoring and remotely controlling devices, and the backend behind them.',
      },
    ],
    relatedArticles: [
      'iot-telemetry-pipeline-architecture',
      'robotics-embedded-software-architecture',
      'mobile-app-architecture-offline-first',
    ],
    relatedSolutions: [
      'mobile-app-development',
      'data-platforms',
      'custom-software-development',
    ],
  },
  {
    slug: 'ai-agents-and-voice-agents',
    name: 'AI agents and voice agents',
    title: 'AI Agent and Voice Agent Development | ESARC',
    metaDescription:
      'ESARC builds AI agents and voice agents that use your tools to finish real tasks, with evals, tracing and cost limits. Fixed-price pilot sprints.',
    h1: 'AI agent and voice agent development for production',
    intro:
      'ESARC builds agents that use your tools to finish real tasks, and voice agents that answer the phone, qualify leads and book appointments. Every agent ships with evals, tracing and spending limits, so a model change cannot quietly break it.',
    cardSummary:
      'Agents that use your tools, and voice agents that answer calls, with evals and tracing from day one.',
    serviceType: 'AI agent and voice agent development',
    whoFor: [
      'Operators with a repetitive workflow that a person currently finishes by hand.',
      'Service businesses that miss calls or lose leads to slow follow-up.',
      'Teams with a working demo that is not reliable enough to put in front of customers.',
    ],
    problem: [
      'A demo agent works on the five examples its author tried. A production agent meets thousands of inputs nobody planned for, calls tools with the wrong arguments, and changes behaviour when the underlying model is updated.',
      'The difference is engineering around the model: narrow tools with validated inputs, evals that gate every release, traces for every run and a human fallback for what the agent should not decide.',
    ],
    build: [
      {
        name: 'Tool-using agents',
        detail:
          'Agents with typed tools for your systems, scoped permissions and a clear stop condition.',
      },
      {
        name: 'Voice agents',
        detail:
          'Phone agents for inbound calls: qualifying leads, answering questions and booking, built on platforms such as Vapi and ElevenLabs.',
      },
      {
        name: 'Evals and release gates',
        detail:
          'Regression suites that run in CI, so a prompt or model change is tested before it ships.',
      },
      {
        name: 'Monitoring and cost control',
        detail:
          'Tracing of every run, dashboards for failures and limits on spend per run and per day.',
      },
    ],
    architecture: [
      {
        title: 'Narrow tools, validated inputs',
        body: 'Each tool does one thing with a typed schema. The agent proposes; the code validates. Irreversible actions need a confirmation step or a human.',
      },
      {
        title: 'Evals gate the release',
        body: 'A regression set built from real failure modes runs on every change. Deterministic checks come first; model-graded checks are used where they add signal.',
      },
      {
        title: 'Models chosen per task',
        body: 'Claude, GPT and open-weight models are picked per job, and we tell you what we picked and why.',
      },
      {
        title: 'Traces and budgets',
        body: 'Every run is traced, and cost limits stop a looping agent before it becomes an invoice.',
      },
    ],
    packageIds: ['discovery', 'pilot-sprint', 'fractional-ai-lead'],
    engagementNote:
      'Most agent work fits a pilot sprint: one workflow in production with evals and tracing from day one. If you have a team already building, a fractional AI lead steers the design and reviews the AI pull requests.',
    proof: {
      body: [
        'Stuf Storage’s Sidney is a voice agent that handles inbound sales calls and books tours for self-storage operators. MyMethod runs multi-tenant voice agents on Vapi with an eval harness that gates releases. Meta Superintelligence Labs work covered tool calling, MCP integration and agent evaluation, details under NDA.',
      ],
      links: [
        { href: '/work/stuf-sidney-ai', label: 'Sidney voice agent' },
        { href: '/work/mymethod', label: 'MyMethod voice agents' },
        {
          href: '/work/meta-superintelligence',
          label: 'Agent evaluation work',
        },
      ],
    },
    faq: [
      {
        q: 'What is an AI agent, as opposed to a chatbot?',
        a: 'A chatbot answers. An agent uses tools, such as your calendar, CRM or database, to complete a task. That makes it more useful and means it needs permissions, validation and tests.',
      },
      {
        q: 'Can you build a voice agent that answers our phone?',
        a: 'Yes. We have shipped voice agents that answer inbound calls, qualify leads and book tours, using platforms such as Vapi and ElevenLabs.',
      },
      {
        q: 'How do you stop an agent from making mistakes?',
        a: 'Typed tools with validated inputs, confirmation for irreversible actions, evals that run before every release and tracing in production. No agent is mistake-free, so the design includes a human fallback.',
      },
      {
        q: 'How much does an AI agent cost to build?',
        a: `A discovery week is ${priceOf(
          'discovery',
        )}, credited to your sprint. A four-week pilot sprint is ${priceOf(
          'pilot-sprint',
        )} at a fixed price.`,
      },
      {
        q: 'Which models do you use?',
        a: 'Claude, GPT and open-weight models, picked per task. ElevenLabs and Vapi for voice.',
      },
      {
        q: 'Can you improve an agent we already built?',
        a: 'Yes. Adding evals, tracing and cost control to an existing agent is a common starting point.',
      },
    ],
    relatedArticles: [
      'agent-built-partner-reviewed',
      'rag-architecture-that-doesnt-hallucinate',
      'eval-harness-roi',
    ],
    relatedSolutions: [
      'rag-and-enterprise-search',
      'custom-software-development',
      'data-platforms',
    ],
  },
  {
    slug: 'data-platforms',
    name: 'Data platforms',
    title: 'Data Platform Development for Small Teams | ESARC',
    metaDescription:
      'ESARC designs and builds data platforms for small teams: ingest, storage, modelling and serving, with lineage and costs you can predict. Book a free call.',
    h1: 'Data platform development for small teams',
    intro:
      'ESARC builds data platforms that a small team can run: reliable ingest, a storage layer you can reason about, clean models and a way to serve data to apps, dashboards and AI features. We design for the team you have, not the one a hyperscaler blog assumes.',
    cardSummary:
      'Ingest, storage, modelling and serving for small teams, with lineage and costs you can predict.',
    serviceType: 'Data platform development',
    whoFor: [
      'Companies whose reporting lives in spreadsheets and one-off scripts.',
      'Product teams who need analytics or AI features on top of their own data.',
      'Founders about to buy a stack of data tools they may not need.',
    ],
    problem: [
      'Small teams usually fail on data in one of two ways. They do nothing until reporting is unreliable, or they adopt an enterprise stack that needs a team of its own. Both end with numbers nobody trusts.',
      'A good first platform is small: a handful of well-understood sources, one place where data lands, a modelled layer people query, and enough lineage to explain any number on a dashboard.',
    ],
    build: [
      {
        name: 'Ingest pipelines',
        detail:
          'Reliable, replayable loads from your product database, third-party tools and files.',
      },
      {
        name: 'Storage and modelling',
        detail:
          'A warehouse or relational store with a layered model: raw, cleaned and business-ready.',
      },
      {
        name: 'Serving layers',
        detail:
          'APIs, dashboards and feature tables that serve apps, analysts and AI systems.',
      },
      {
        name: 'Lineage and quality checks',
        detail:
          'Tests on freshness, volume and key fields, so a broken source is noticed before a board meeting.',
      },
    ],
    architecture: [
      {
        title: 'Land raw data first',
        body: 'Keep an untouched copy of each source so a modelling mistake can be fixed by replaying, not by re-extracting.',
      },
      {
        title: 'Model in layers',
        body: 'Raw, staged and business-ready layers, each with tests. Definitions such as "active customer" live in one place.',
      },
      {
        title: 'Start with the simplest storage that works',
        body: 'For many small teams a well-run Postgres is enough for a long time. We move to a warehouse when volume or query patterns justify it.',
      },
      {
        title: 'Watch the cost',
        body: 'Storage, compute and tool licences are tracked from the first month, so the bill is predictable.',
      },
    ],
    packageIds: ['discovery', 'pilot-sprint', 'mvp-sprint'],
    engagementNote:
      'Discovery maps your sources, questions and team skills and ends with a fixed quote. A pilot sprint can then deliver one end-to-end slice, from ingest to a trusted dashboard or feature.',
    proof: {
      body: [
        'ESARC’s Amazon case study covers services in Amazon’s shipping cost path: a data-map redesign, a price-prediction pipeline and a migration to native AWS. Partner Bhimesh Chauhan also led AI data pipelines at BenchSci.',
      ],
      links: [{ href: '/work/amazon-shipping-ai', label: 'Amazon case study' }],
    },
    faq: [
      {
        q: 'Do we need a data warehouse?',
        a: 'Not always. A well-run relational database often serves a small team for a long time. We recommend a warehouse when data volume, query patterns or the number of consumers justify the extra moving parts.',
      },
      {
        q: 'How do you keep a data platform cheap to run?',
        a: 'Fewer tools, simple storage, incremental loads and cost tracking from the first month. Cost is a design input, not a surprise.',
      },
      {
        q: 'What is data lineage and do we need it?',
        a: 'Lineage records where each number came from. You need enough of it to answer "why does this dashboard say that?" without detective work.',
      },
      {
        q: 'Can the platform feed AI features?',
        a: 'Yes. Clean, modelled data is the best input for retrieval, forecasting and agents. See our RAG and enterprise search page.',
      },
      {
        q: 'How much does it cost?',
        a: `A discovery week is ${priceOf(
          'discovery',
        )}, credited to your sprint, followed by a fixed-price pilot at ${priceOf(
          'pilot-sprint',
        )} or MVP sprint at ${priceOf('mvp-sprint')}.`,
      },
      {
        q: 'Who runs it after you finish?',
        a: 'Your team. Code, tests and a runbook live in your repository, and we walk your engineers through them. A monthly retainer is available if you want us to keep going.',
      },
    ],
    relatedArticles: [
      'data-platform-for-small-teams',
      'iot-telemetry-pipeline-architecture',
      'rag-architecture-that-doesnt-hallucinate',
    ],
    relatedSolutions: [
      'rag-and-enterprise-search',
      'iot-and-robotics-software',
      'custom-software-development',
    ],
  },
  {
    slug: 'rag-and-enterprise-search',
    name: 'RAG and enterprise search',
    title: 'RAG and Enterprise Search Development | ESARC',
    metaDescription:
      'ESARC builds retrieval-augmented generation and search over your documents and databases, with citations, reranking and evals that measure answer quality.',
    h1: 'RAG and enterprise search that answers with citations',
    intro:
      'ESARC builds search and question answering over your own documents and databases. Answers cite their sources, retrieval is measured rather than assumed, and the system says so when it does not know.',
    cardSummary:
      'Cited answers over your own documents and data, with retrieval measured by evals.',
    serviceType: 'RAG and enterprise search development',
    whoFor: [
      'Teams whose knowledge is scattered across documents, tickets, wikis and databases.',
      'Support, operations or compliance groups who need answers they can verify.',
      'Companies whose first RAG demo impressed and then failed on real questions.',
    ],
    problem: [
      'RAG demos are easy and RAG products are not. Wrong chunks get retrieved, the model fills the gap with a plausible guess, and nobody can tell which sources an answer came from.',
      'Reliable retrieval comes from the unglamorous parts: how documents are split and enriched, hybrid search, reranking, permission-aware filtering, citations tied to passages and an eval set that shows whether a change helped.',
    ],
    build: [
      {
        name: 'Ingestion and indexing',
        detail:
          'Pipelines that parse, chunk and index documents and keep them fresh as sources change.',
      },
      {
        name: 'Retrieval and reranking',
        detail:
          'Hybrid keyword and vector search with reranking, tuned against your real questions.',
      },
      {
        name: 'Answers with citations',
        detail:
          'Responses that quote and link their sources, and that refuse when the sources do not support an answer.',
      },
      {
        name: 'Evals and monitoring',
        detail:
          'Retrieval and answer-quality evals in CI, plus tracing of every query in production.',
      },
    ],
    architecture: [
      {
        title: 'Chunk by structure, not by character count',
        body: 'Split along headings, sections and records so each chunk is a coherent unit, and keep metadata such as title, source and date.',
      },
      {
        title: 'Hybrid retrieval plus reranking',
        body: 'Keyword and vector search catch different misses. A reranker orders the candidates before the model sees them.',
      },
      {
        title: 'Citations are a contract',
        body: 'The answer is generated from retrieved passages and must point back to them. No supporting passage means no answer.',
      },
      {
        title: 'Measure retrieval separately from generation',
        body: 'Evals check whether the right passage was found, then whether the answer used it. Otherwise you cannot tell which half is failing.',
      },
    ],
    packageIds: ['discovery', 'pilot-sprint', 'fractional-ai-lead'],
    engagementNote:
      'A pilot sprint typically covers one corpus and one user group, live with evals and tracing. Discovery produces the question set that everything is measured against.',
    proof: {
      body: [
        'Scrubs Co-Pilot records a clinical visit, transcribes it and produces a structured note a clinician reviews and signs. Partner Vaibhav Malhotra has built RAG over clinical notes. Our field note on when RAG or internal search produces ROI covers how to judge the business case.',
      ],
      links: [
        { href: '/work/scrubs-co-pilot', label: 'Scrubs Co-Pilot case study' },
        {
          href: '/insights/rag-internal-search-roi',
          label: 'When does RAG or internal search produce ROI?',
        },
      ],
    },
    faq: [
      {
        q: 'What is RAG?',
        a: 'Retrieval-augmented generation: the system finds relevant passages from your own data, then asks a language model to answer using only those passages.',
      },
      {
        q: 'How do you stop RAG from hallucinating?',
        a: 'Better retrieval, reranking, answers that must cite retrieved passages, and a refusal path when nothing relevant is found. Evals measure all of it. Hallucination is reduced, not eliminated, so high-stakes answers keep a human reviewer.',
      },
      {
        q: 'Can it respect document permissions?',
        a: 'It should, and we design for it from the start: retrieval filters by what the asking user may see, rather than filtering after the fact.',
      },
      {
        q: 'Do we need a vector database?',
        a: 'Not necessarily. For a modest corpus, search inside your existing Postgres can be enough. We choose based on volume, latency and your team.',
      },
      {
        q: 'How much does it cost to build?',
        a: `A discovery week is ${priceOf(
          'discovery',
        )}, credited to your sprint. A four-week pilot sprint is ${priceOf(
          'pilot-sprint',
        )}, fixed price.`,
      },
      {
        q: 'How do we know it works?',
        a: 'An eval set built from your real questions, run on every change. You see retrieval and answer-quality results before anything ships.',
      },
    ],
    relatedArticles: [
      'rag-architecture-that-doesnt-hallucinate',
      'data-platform-for-small-teams',
      'rag-internal-search-roi',
    ],
    relatedSolutions: [
      'ai-agents-and-voice-agents',
      'data-platforms',
      'custom-software-development',
    ],
  },
]

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((solution) => solution.slug === slug)
}
