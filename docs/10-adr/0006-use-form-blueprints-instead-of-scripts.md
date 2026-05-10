# ADR 0006 — Use Form Blueprints Instead of Scripts

## Status

Accepted

## Date

TBD

## Context

KeyFlow is designed to help users create multilingual institutional forms from reusable blocks, stable field IDs, workflow rules, translation keys and publishing targets.

A core use case is AI-assisted form creation.

A user may ask ChatGPT or another AI assistant to help define a form, then copy the result into KeyFlow so that KeyFlow can generate the form.

The risky approach would be to let AI generate executable scripts, such as JavaScript, Apps Script, SQL or backend code, and then run those scripts inside KeyFlow.

That approach creates several problems:

- AI-generated code may be unsafe.
- AI-generated code may contain bugs.
- AI-generated code may bypass validation rules.
- AI-generated code may create inconsistent field IDs.
- AI-generated code may publish content before human approval.
- AI-generated code may modify official data without traceability.
- AI-generated code may directly depend on external systems such as Google Forms.
- AI-generated code may treat machine-generated translations as official content.

KeyFlow needs AI-assisted creation without giving AI direct execution authority.

## Decision

KeyFlow will use **Form Blueprints** instead of executable scripts.

A **KeyFlow Form Blueprint** is a declarative YAML or JSON document that describes what KeyFlow should create or update.

A Form Blueprint may define:

- form metadata;
- reusable blocks;
- fields;
- field options;
- translation keys;
- workflow statuses;
- validation requirements;
- publishing targets;
- AI-generation metadata.

Blueprints are not executable code.

They describe intent.

KeyFlow is responsible for parsing, validating, previewing, saving, versioning and publishing the resulting form.

## Core Rule

> AI may generate a Form Blueprint.  
> KeyFlow validates the Blueprint.  
> Humans approve sensitive content.  
> KeyFlow publishes the form.

## Non-Negotiable Rule

> KeyFlow must never execute arbitrary AI-generated code.

## Rationale

Form Blueprints provide a safe boundary between AI-generated suggestions and official system behavior.

They allow AI to assist with structure, wording and workflow design without granting it direct control over the system.

This protects:

- security;
- data integrity;
- translation quality;
- cultural validation;
- auditability;
- system consistency;
- publishing reliability.

The Blueprint model also keeps KeyFlow independent from any single publishing target.

Google Forms, PDF, web forms and portal forms are generated outputs. They are not the source of truth.

## Architecture Impact

The Blueprint import flow becomes part of the application layer.

```text
AI Assistant
  ↓
KeyFlow Form Blueprint
  ↓
Schema Validation
  ↓
Semantic Validation
  ↓
Security Review
  ↓
Preview / Diff
  ↓
Draft Form Version
  ↓
Human Validation
  ↓
Publication
````

The domain model remains independent from the Blueprint format.

```text
Blueprint Input
  ↓
Blueprint Parser
  ↓
Blueprint Validator
  ↓
Domain Commands
  ↓
Form Registry / Block Library / Field Dictionary / Lexicon / Workflow Engine
```

Blueprints are input documents.

They are not the internal source of truth.

## Accepted Format

KeyFlow should support YAML first.

JSON may be supported for API use.

Recommended public format:

```yaml
blueprint_version: "1.0"

form:
  id: "ADM-001"
  domain: "admissions"
  title_key: "form.ADM-001.title"
  description_key: "form.ADM-001.description"
  status: "draft"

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

  - id: "admission.program_choice"
    create_if_missing: true
    fields:
      - id: "requested_program"
        type: "select"
        required: true
        label_key: "field.requested_program.label"
        options:
          - key: "program.languages"
          - key: "program.education"
          - key: "program.governance"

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

ai:
  generated_by: "chatgpt"
  content_status: "machine_generated"
  requires_human_validation: true
```

## Validation Requirements

Every imported Blueprint must pass validation before it can create or update a draft.

Validation must include:

### 1. Schema Validation

Checks whether the YAML or JSON follows the expected structure.

Examples:

* required fields are present;
* field types are valid;
* language codes are valid;
* publishing targets are recognized;
* workflow statuses are valid.

### 2. Domain Validation

Checks whether the Blueprint makes sense in the KeyFlow domain.

Examples:

* form ID follows naming rules;
* field IDs are stable and valid;
* referenced blocks exist or may be created;
* reused blocks are compatible;
* workflow transitions are valid;
* publication targets are allowed.

### 3. Lexicon Validation

Checks whether translation keys are complete and consistent.

Examples:

* every field has a label key;
* every option has a translation key;
* missing translations are marked as missing;
* machine-generated translations are not marked as validated;
* Indigenous-language content requires human validation.

### 4. Security Validation

Checks whether the Blueprint contains sensitive or risky content.

Examples:

* sensitive fields are classified;
* personal data is not stored in field IDs;
* culturally sensitive fields are flagged;
* health, legal, financial or identity-related fields are marked correctly;
* publication is blocked if required validation is missing.

### 5. Publication Validation

Checks whether the form is ready for a target output.

Examples:

* Google Forms supports the required field types;
* PDF generation has required labels;
* web renderer supports required blocks;
* publication target is available;
* form version is valid.

## Import Result

After validation, KeyFlow should show an import report.

Example:

```text
Blueprint validation result

Valid: yes
Form: ADM-001
New blocks: 1
Reused blocks: 2
New fields: 1
New translation keys: 14
Missing translations: 8
Sensitive fields detected: 2
Human validation required: yes
Ready to publish: no
```

Possible actions:

```text
- Save as draft
- View preview
- Review changes
- Send to translation review
- Send to cultural validation
- Reject import
```

## Required Status Behavior

AI-generated content must start with this status:

```text
machine_generated
```

It may later move through:

```text
human_reviewed
validated
```

Machine-generated sensitive content must not be published directly.

Sensitive content includes:

* Indigenous-language translations;
* cultural protocol language;
* consent language;
* legal language;
* health-related fields;
* accessibility and accommodation fields;
* financial information;
* identity and community affiliation fields;
* sensitive knowledge or territorial knowledge.

## Consequences

### Positive Consequences

* AI can help users create forms quickly.
* KeyFlow remains safe and deterministic.
* Official data is protected from arbitrary code execution.
* Form structure stays consistent.
* Field IDs remain stable.
* Translations remain separate from form structure.
* Human validation can be enforced.
* Publishing remains controlled by KeyFlow.
* Google Forms, PDF and web forms remain outputs, not sources of truth.
* The system becomes easier to audit.

### Negative Consequences

* Blueprints require a formal schema.
* Users cannot paste arbitrary scripts.
* Some advanced custom behavior must be modeled explicitly.
* KeyFlow must maintain Blueprint version compatibility.
* The import process requires validation and preview screens.
* AI output may still require cleanup before import.

## Alternatives Considered

### Alternative 1 — Execute AI-Generated Scripts

Rejected.

This would allow AI to produce JavaScript, Apps Script, SQL or backend code that KeyFlow executes.

Reasons for rejection:

* unsafe;
* hard to audit;
* difficult to validate;
* likely to bypass domain rules;
* too dependent on external systems;
* incompatible with institutional governance;
* inappropriate for sensitive multilingual content.

### Alternative 2 — Manual Form Builder Only

Rejected.

A manual-only builder would be safer but slower.

Reasons for rejection:

* too much repetitive work;
* harder to scale to many forms;
* harder to support multilingual generation;
* does not take advantage of AI-assisted drafting;
* less efficient for converting existing forms.

### Alternative 3 — AI Directly Creates Forms Through API

Rejected for initial versions.

This may become possible later, but only after the Blueprint model, validation rules, permissions and audit system are mature.

Reasons for rejection:

* higher risk;
* harder to review before changes;
* harder to prevent publication mistakes;
* requires stronger identity and permission controls.

### Alternative 4 — Use JSON Schema Only

Partially accepted.

JSON Schema may be used internally for validation.

However, YAML should be the preferred human-facing format because it is easier to read, write and copy from an AI assistant.

## Implementation Notes

KeyFlow should implement Blueprint import in phases.

### Phase 1 — Manual Copy-Paste Import

User asks ChatGPT to generate a Form Blueprint.

User copies the YAML into KeyFlow.

KeyFlow validates and creates a draft.

### Phase 2 — Prompt Template Support

KeyFlow provides prompt templates that users can copy into ChatGPT.

The templates instruct AI to return only valid YAML and to avoid inventing sensitive translations.

### Phase 3 — Integrated AI Assistant

KeyFlow may later call an AI provider directly.

Even then, the AI output must still be a Blueprint and must still go through validation.

## Security Requirements

Blueprint import must follow these rules:

```text
Never execute Blueprint content as code.
Never allow publication directly from an AI-generated Blueprint.
Never treat machine-generated translation as validated.
Never allow field IDs to contain personal or sensitive meaning.
Never allow unknown publishing targets.
Never bypass the audit log.
Never create official form versions without validation.
```

## Audit Requirements

Every Blueprint import must create audit events.

Recommended events:

```text
BlueprintImported
BlueprintValidated
BlueprintRejected
BlueprintSavedAsDraft
BlueprintGeneratedFormVersion
BlueprintSentToValidation
BlueprintPublicationBlocked
```

Audit records should include:

* user ID;
* timestamp;
* Blueprint hash;
* validation result;
* affected form ID;
* affected version;
* number of new fields;
* number of new translation keys;
* warnings;
* blocking errors.

## Blueprint Versioning

Blueprints must include a version.

Example:

```yaml
blueprint_version: "1.0"
```

KeyFlow should reject unsupported versions.

KeyFlow may support migration from older Blueprint versions when safe.

## Idempotency

Blueprint import should be idempotent when possible.

If the same Blueprint is imported twice, KeyFlow should not create duplicate fields, duplicate blocks or duplicate translation keys.

Recommended behavior:

```text
same field_id → update draft or report existing field
same block_id → reuse existing block unless create_new_version is requested
same translation_key → reuse existing key unless explicitly updated
same form_id + version → block duplicate version creation
```

## Publication Rule

A Blueprint can create a draft.

A Blueprint cannot publish directly.

Publication requires:

* valid form version;
* required translations;
* required human validation;
* allowed publishing target;
* authorized user;
* audit event.

## Relationship to Other ADRs

This ADR depends on:

* ADR 0001 — Use Modular Monolith
* ADR 0002 — Use PostgreSQL as Source of Truth
* ADR 0003 — Use Hexagonal Architecture
* ADR 0004 — Use Stable Field IDs
* ADR 0005 — Separate Translations from Form Structure

This ADR supports:

* ADR 0007 — Use Adapters for Publishing Targets
* ADR 0008 — Require Human Validation for Sensitive Content
* ADR 0009 — Use Audit Log for Official Changes
* ADR 0010 — Use Transactional Outbox for Reliable Events

## Final Decision

KeyFlow will use declarative **Form Blueprints** as the AI-assisted input format.

Blueprints describe what KeyFlow should build.

They do not execute code.

KeyFlow validates, previews, saves, versions and publishes through its own controlled domain model.

AI may draft.

KeyFlow structures.

Humans validate.

KeyFlow publishes.

