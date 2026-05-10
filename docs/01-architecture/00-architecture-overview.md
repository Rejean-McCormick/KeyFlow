docs/01-architecture/00-architecture-overview.md
```

Based on the institutional form/workflow framework, AI validation model, multilingual lexicon strategy, and resilience architecture patterns.    

````md
# Architecture Overview

Status: Draft  
Owner: KeyFlow Architecture  
Last updated: TBD

---

## 1. Purpose

This document describes the high-level architecture of KeyFlow.

KeyFlow is a multilingual form and workflow engine. It builds official forms from reusable blocks, central translations and workflow rules. It publishes those forms to multiple targets, such as web forms, PDFs and Google Forms, while keeping one internal source of truth.

The purpose of this architecture is to make KeyFlow:

- reliable;
- auditable;
- multilingual;
- secure;
- extensible;
- AI-assisted but human-validated;
- independent from any single publishing tool.

---

## 2. Architecture Summary

KeyFlow uses a modular monolith with a hexagonal architecture.

The internal domain model is independent from external systems. Google Forms, PDF generators, web renderers, AI providers and notification services are connected through adapters.

KeyFlow treats external systems as outputs or integrations, not as the source of truth.

```text
KeyFlow Core
  ├─ Forms
  ├─ Blocks
  ├─ Fields
  ├─ Lexicon
  ├─ Workflows
  ├─ Submissions
  ├─ Validation
  ├─ Publishing
  └─ Audit

External adapters
  ├─ Google Forms
  ├─ PDF Generator
  ├─ Web Renderer
  ├─ AI Provider
  ├─ Email Provider
  └─ Storage Provider
````

---

## 3. Core Architectural Principle

The core architectural principle is:

> One canonical form structure, many languages, many outputs.

This means:

* the form is defined once;
* fields have stable IDs;
* translations are stored separately from form structure;
* reusable blocks can be shared across forms;
* workflows are explicit;
* publications are generated;
* responses are stored against stable field IDs;
* external outputs can be regenerated from the canonical model.

Google Forms, PDFs and web forms are not the source of truth.

The source of truth is the internal KeyFlow database and domain model.

---

## 4. What KeyFlow Is

KeyFlow is:

* a form registry;
* a reusable block library;
* a field dictionary;
* a multilingual lexicon;
* a form blueprint importer;
* a publishing engine;
* a workflow engine;
* a submission hub;
* a validation desk;
* an audit and traceability layer.

KeyFlow is not only a form builder.

It is an institutional workflow system where forms act as entry points into official processes.

---

## 5. What KeyFlow Is Not

KeyFlow is not:

* a collection of isolated Google Forms;
* a PDF generator only;
* a translation spreadsheet only;
* a no-code tool with arbitrary scripts;
* a system that executes AI-generated code;
* a system where AI validates official or sensitive language;
* a system where each language has its own independent form structure.

---

## 6. High-Level System View

```text
┌───────────────────────────────────────────────┐
│                  User Interfaces              │
│                                               │
│  Admin UI | Validation Desk | Public Forms    │
│  Agent UI | Reporting UI                      │
└───────────────────────┬───────────────────────┘
                        │
                        ▼
┌───────────────────────────────────────────────┐
│                 Application Layer             │
│                                               │
│  Form Builder                                 │
│  Blueprint Importer                           │
│  Block Composer                               │
│  Translation Manager                          │
│  Validation Manager                           │
│  Publishing Orchestrator                      │
│  Workflow Manager                             │
│  Submission Intake                            │
└───────────────────────┬───────────────────────┘
                        │
                        ▼
┌───────────────────────────────────────────────┐
│                   Domain Core                 │
│                                               │
│  FormDefinition                               │
│  FormVersion                                  │
│  Block                                        │
│  Field                                        │
│  TranslationKey                               │
│  Workflow                                     │
│  Submission                                   │
│  ValidationDecision                           │
│  PublicationJob                               │
└───────────────────────┬───────────────────────┘
                        │
                        ▼
┌───────────────────────────────────────────────┐
│                 Infrastructure                │
│                                               │
│  PostgreSQL                                   │
│  Object Storage                               │
│  Background Workers                           │
│  Queue                                        │
│  Audit Log                                    │
│  Transactional Outbox                         │
└───────────────────────┬───────────────────────┘
                        │
                        ▼
┌───────────────────────────────────────────────┐
│              External System Adapters         │
│                                               │
│  Google Forms                                 │
│  PDF Generator                                │
│  Web Renderer                                 │
│  AI Provider                                  │
│  Email Provider                               │
│  Archive Provider                             │
└───────────────────────────────────────────────┘
```

---

## 7. Architectural Style

### 7.1 Modular Monolith

KeyFlow starts as a modular monolith.

This avoids the complexity of distributed microservices while still enforcing clear module boundaries.

A modular monolith is appropriate because:

* the domain is complex;
* workflows and data models need strong consistency;
* the product is early-stage;
* modules must evolve quickly;
* deployment should remain simple;
* future service extraction should remain possible.

Modules should be internally isolated even if they run in the same application.

---

### 7.2 Hexagonal Architecture

KeyFlow uses a hexagonal architecture.

The domain core does not depend on external systems.

Instead, the application defines ports, and adapters implement those ports.

Examples:

```text
PublishingPort
  ├─ GoogleFormsAdapter
  ├─ PdfAdapter
  ├─ WebFormAdapter
  └─ JsonSchemaAdapter

AiDraftingPort
  ├─ OpenAIAdapter
  └─ MockAiAdapter

StoragePort
  ├─ S3Adapter
  └─ LocalStorageAdapter
```

This allows KeyFlow to replace or add external systems without changing the core domain model.

---

## 8. Main Modules

### 8.1 Form Registry

The Form Registry stores the official list of forms.

Responsibilities:

* form IDs;
* form names;
* domains;
* owners;
* versions;
* statuses;
* confidentiality levels;
* workflow links;
* retention rules.

Example objects:

```text
Form
FormVersion
FormMetadata
FormStatus
```

---

### 8.2 Form Blueprint Importer

The Blueprint Importer receives declarative YAML or JSON Form Blueprints.

A Form Blueprint tells KeyFlow what to build.

It does not execute code.

Responsibilities:

* parse blueprint files;
* validate blueprint schema;
* detect missing fields;
* detect duplicate field IDs;
* detect sensitive fields;
* generate preview diffs;
* create draft forms;
* reject unsafe or invalid instructions.

---

### 8.3 Block Library

The Block Library stores reusable form sections.

Examples:

```text
identity.basic
contact.main
language.profile
nation.community
documents.upload
consent.general
review.submit
```

Responsibilities:

* define reusable blocks;
* version blocks;
* compose forms from blocks;
* prevent duplicated structures;
* allow shared improvements across multiple forms.

---

### 8.4 Field Dictionary

The Field Dictionary stores canonical field definitions.

Every field must have a stable field ID.

Responsibilities:

* field IDs;
* field types;
* validation rules;
* sensitivity classification;
* option lists;
* help text keys;
* label keys.

Field IDs are never translated.

Example:

```text
legal_family_name
legal_given_name
preferred_name
date_of_birth
student_id
email_primary
program_code
consent_given
```

---

### 8.5 Lexicon

The Lexicon stores translation keys and multilingual content.

Responsibilities:

* labels;
* descriptions;
* help text;
* option labels;
* workflow status labels;
* validation messages;
* language-specific status;
* sensitive term flags.

Translation status examples:

```text
missing
draft
machine_generated
human_reviewed
validated
sensitive
deprecated
do_not_use
```

---

### 8.6 Validation Desk

The Validation Desk manages human review.

Responsibilities:

* translation review;
* cultural validation;
* sensitive content review;
* publication approval;
* validation history;
* reviewer assignment.

AI-generated content always starts as draft content.

Human validation is required before publication when the content involves Indigenous languages, cultural protocols, consent language, sensitive terms or official institutional terminology.

---

### 8.7 Publishing Engine

The Publishing Engine generates external outputs.

Supported publication targets:

```text
web_form
google_forms
pdf
printable_html
json_schema
portal_form
api_package
```

Responsibilities:

* compile form definitions;
* resolve translations;
* apply target-specific rules;
* generate output;
* track publication jobs;
* handle retries;
* store publication results.

---

### 8.8 Workflow Engine

The Workflow Engine manages statuses and transitions.

Responsibilities:

* define workflow states;
* validate transitions;
* enforce permissions;
* trigger events;
* track submission progress;
* support institutional processing.

Example submission lifecycle:

```text
draft
→ submitted
→ received
→ in_review
→ in_validation
→ approved
→ executed
→ closed
→ archived
```

---

### 8.9 Response Hub

The Response Hub stores submissions.

Responsibilities:

* submission metadata;
* submitted values;
* attachments;
* language used;
* form version used;
* workflow status;
* audit events;
* correction history.

Submissions must be stored against stable field IDs, not translated labels.

---

### 8.10 Audit Log

The Audit Log records official changes.

Responsibilities:

* form changes;
* publication events;
* translation validation;
* sensitive data access;
* workflow transitions;
* submission status changes;
* administrative actions.

The audit log should be append-only.

---

## 9. Data Architecture

KeyFlow uses PostgreSQL as the primary source of truth.

Core data groups:

```text
forms
form_versions
blocks
block_versions
fields
field_options
translations
translation_reviews
workflows
workflow_steps
workflow_transitions
submissions
submission_values
submission_events
publication_jobs
publication_targets
audit_log
attachments
users
roles
permissions
```

Sensitive data should be separated from general submission data when needed.

Examples of sensitive categories:

```text
indigenous_identity
community_affiliation
language_profile
health_information
accessibility_accommodation
financial_information
legal_information
cultural_protocol
sensitive_knowledge
minor_information
emergency_contact
```

---

## 10. AI Architecture

AI is used as an authoring assistant, not as an authority.

AI may generate:

* Form Blueprints;
* field suggestions;
* block suggestions;
* translation keys;
* draft labels;
* draft help text;
* draft workflow proposals;
* draft translations.

AI must not independently validate:

* Indigenous-language translations;
* culturally sensitive terms;
* consent language;
* legal commitments;
* institutional policy;
* publication readiness.

The standard AI pipeline is:

```text
User prompt
  ↓
AI-generated Form Blueprint
  ↓
KeyFlow schema validation
  ↓
KeyFlow preview
  ↓
Draft form
  ↓
Human validation
  ↓
Publication
```

Rule:

> KeyFlow never executes AI-generated code.

AI-generated output must be declarative.

---

## 11. Form Blueprint Architecture

A Form Blueprint is a declarative YAML or JSON document.

It describes:

* form metadata;
* reusable blocks;
* fields;
* translation keys;
* workflows;
* validations;
* publication targets.

A blueprint is not executable code.

Example:

```yaml
blueprint_version: "1.0"

form:
  id: "ADM-001"
  domain: "admissions"
  status: "draft"
  title_key: "form.ADM-001.title"
  description_key: "form.ADM-001.description"

languages:
  source: "fr"
  targets:
    - "en"
    - "innu"
    - "atikamekw"
    - "cri"

blocks:
  - id: "identity.basic"
    reuse_existing: true

  - id: "contact.main"
    reuse_existing: true

workflow:
  id: "WF-ADM-001"
  initial_status: "draft"
  statuses:
    - "draft"
    - "submitted"
    - "received"
    - "in_review"
    - "approved"
    - "refused"
    - "archived"

publishing:
  targets:
    - "web_form"
    - "google_forms"
    - "pdf"
```

---

## 12. Publishing Architecture

Publishing is handled as an asynchronous job.

A publication request should not block the main user interface.

Example:

```text
User requests publication
  ↓
PublicationJob created
  ↓
Job added to queue
  ↓
Worker compiles form
  ↓
Worker resolves translations
  ↓
Worker sends to adapter
  ↓
Publication result saved
  ↓
Audit event recorded
```

Publication to multiple targets should be treated as a long-running process.

Example:

```text
Publish ADM-001 v1.0
  ├─ web_form: published
  ├─ pdf: published
  └─ google_forms: failed_retryable
```

A partial failure should not invalidate successful outputs.

---

## 13. Reliability and Resilience

KeyFlow must remain usable when non-critical dependencies fail.

Reliability principles:

* fail fast when external systems are unavailable;
* retry transient failures with backoff and jitter;
* isolate heavy jobs from public traffic;
* degrade gracefully when optional services fail;
* never lose accepted submissions;
* never publish without audit history.

Examples:

```text
If the AI provider fails:
  manual editing continues.

If Google Forms fails:
  web form publishing continues.

If PDF generation fails:
  the form can still be published as web.

If email delivery fails:
  the event remains in the outbox.

If analytics fails:
  submission intake continues.
```

Recommended resilience patterns:

```text
Circuit breaker
Bulkhead isolation
Exponential backoff with jitter
Graceful degradation
Rate limiting
Timeout budgets
Transactional outbox
```

---

## 14. Event and Outbox Architecture

KeyFlow should record important domain events.

Examples:

```text
FormCreated
FormVersionPublished
BlueprintImported
TranslationGenerated
TranslationValidated
FormPublished
SubmissionReceived
SubmissionMarkedIncomplete
SubmissionApproved
SubmissionArchived
```

KeyFlow should use a transactional outbox for reliable event delivery.

When a business action happens, the system writes both the state change and the event in the same database transaction.

Example:

```text
Create submission
  ↓
Insert submission
  ↓
Insert submission values
  ↓
Insert outbox event: SubmissionReceived
  ↓
Commit
  ↓
Worker publishes event
```

This avoids losing events when external systems fail after the database transaction succeeds.

---

## 15. Security Architecture

KeyFlow must use secure defaults.

Security principles:

```text
deny_by_default
least_privilege
audit_sensitive_access
separate_translation_from_submission_data
separate_sensitive_data_from_general_submission_data
encrypt_attachments
version_official_forms
require_human_validation_for_sensitive_content
```

Role examples:

```text
system_admin
form_owner
block_manager
field_manager
translator
language_validator
cultural_validator
workflow_manager
submission_agent
auditor
requester
```

Access rules:

* translators can view labels and translation keys;
* translators should not view personal submissions by default;
* cultural validators can review assigned sensitive content;
* agents can process submissions for their domain only;
* auditors can review history without changing records;
* sensitive data access must be logged.

---

## 16. Deployment View

A practical MVP deployment can use:

```text
Frontend:
  Next.js

Backend:
  NestJS or FastAPI

Database:
  PostgreSQL

Queue:
  Redis Queue or BullMQ

Object storage:
  S3-compatible storage

Authentication:
  Keycloak, Auth.js or institutional SSO

Background workers:
  publishing
  PDF generation
  AI draft generation
  email notifications
  archive jobs

Adapters:
  Google Forms
  PDF
  AI provider
  email provider
  storage provider
```

This stack can evolve without changing the domain architecture.

---

## 17. Runtime Flow: AI-Assisted Form Creation

```text
1. User asks ChatGPT to generate a KeyFlow Form Blueprint.
2. ChatGPT returns YAML or JSON.
3. User pastes the blueprint into KeyFlow.
4. KeyFlow validates the blueprint schema.
5. KeyFlow detects missing fields, duplicate IDs and sensitive content.
6. KeyFlow shows a preview.
7. User confirms import.
8. KeyFlow creates a draft form.
9. Translations and sensitive content go to validation.
10. Validated form versions become publishable.
```

---

## 18. Runtime Flow: Publication

```text
1. Form owner selects a validated form version.
2. User selects one or more publication targets.
3. KeyFlow creates publication jobs.
4. Workers compile the form.
5. Workers resolve translations.
6. Target adapters generate outputs.
7. Results are stored.
8. Audit events are recorded.
9. Users are notified.
```

---

## 19. Runtime Flow: Submission

```text
1. Requester opens a published form.
2. KeyFlow renders the form in the selected language.
3. Requester submits the form.
4. KeyFlow stores the submission against stable field IDs.
5. Workflow status becomes submitted.
6. SubmissionReceived event is recorded.
7. Agents process the request.
8. Workflow transitions are audited.
9. The request is closed and archived.
```

---

## 20. Design Constraints

KeyFlow must obey these constraints:

```text
Never execute AI-generated code.
Never publish machine-generated sensitive language without validation.
Never use Google Forms as the source of truth.
Never translate field IDs.
Never store sensitive meaning inside visible IDs.
Never create a form without a version.
Never treat a submission as complete without a lifecycle status.
Never bypass the audit log for official changes.
```

---

## 21. Architecture Decisions

The following decisions should be documented as ADRs:

```text
ADR 0001 — Use a Modular Monolith
ADR 0002 — Use PostgreSQL as Source of Truth
ADR 0003 — Use Hexagonal Architecture
ADR 0004 — Use Stable Field IDs
ADR 0005 — Separate Translations from Form Structure
ADR 0006 — Use Form Blueprints Instead of Scripts
ADR 0007 — Use Adapters for Publishing Targets
ADR 0008 — Require Human Validation for Sensitive Content
ADR 0009 — Use Audit Log for Official Changes
ADR 0010 — Use Transactional Outbox for Reliable Events
```

---

## 22. Future Evolution

KeyFlow may later evolve toward separate services if operational scale requires it.

Possible future extractions:

```text
Publishing Service
AI Drafting Service
Submission Processing Service
Notification Service
Analytics Service
Archive Service
```

However, the initial architecture should remain a modular monolith until there is a clear operational need to extract services.

Premature microservices would add deployment, consistency and observability complexity before the domain model is stable.

---

## 23. Summary

KeyFlow is designed as a modular, multilingual, AI-assisted and human-validated form workflow engine.

Its architecture is based on:

* a canonical internal form model;
* reusable blocks;
* stable field IDs;
* a central lexicon;
* explicit workflows;
* human validation;
* generated publication targets;
* adapter-based integrations;
* PostgreSQL as source of truth;
* background jobs for publishing;
* audit logging for traceability;
* resilience patterns for external dependencies.

The result is a system where forms are not isolated documents.

They are structured entry points into clear institutional workflows.

```
```
