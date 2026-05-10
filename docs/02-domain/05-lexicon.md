# Lexicon

## 1. Purpose

The **Lexicon** is the central multilingual dictionary used by KeyFlow.

It stores the official wording used across forms, blocks, fields, options, workflow statuses, help text, validation messages and publication outputs.

The Lexicon exists to prevent every form, service or publication target from inventing its own wording.

KeyFlow does not translate forms directly. KeyFlow translates **keys**.

```text
Form structure stays stable.
Translation keys stay stable.
Visible language changes through Lexicon entries.
```

---

## 2. Core Principle

> One concept, one canonical key, many validated language values.

A form should never store hardcoded labels such as:

```yaml
label: "Legal family name"
```

It should store a translation key:

```yaml
label_key: "field.legal_family_name.label"
```

The Lexicon resolves that key into the correct language at rendering or publishing time.

---

## 3. What the Lexicon Controls

The Lexicon may store language values for:

- form titles;
- form descriptions;
- block titles;
- field labels;
- field help text;
- option labels;
- workflow statuses;
- validation messages;
- confirmation messages;
- email templates;
- PDF labels;
- Google Forms labels;
- accessibility text;
- sensitive terminology notes;
- internal administrative terms.

---

## 4. What the Lexicon Does Not Control

The Lexicon does not define:

- the form structure;
- the field type;
- the workflow logic;
- the submission data;
- the publication target;
- the identity of the requester;
- the access control policy.

Those belong to other KeyFlow modules.

The Lexicon provides wording. It does not own business logic.

---

## 5. Relationship to Other Modules

```text
Form Registry
  uses form title and description keys

Block Library
  uses block title and help text keys

Field Dictionary
  uses field label, help and option keys

Workflow Engine
  uses status and transition label keys

Publishing Engine
  resolves Lexicon values when generating outputs

Validation Desk
  reviews and approves Lexicon entries

AI Import Flow
  may propose Lexicon drafts, never final approvals
```

---

## 6. Canonical Translation Key Format

Use stable, descriptive keys.

Recommended patterns:

```text
form.{form_id}.title
form.{form_id}.description
block.{block_id}.title
block.{block_id}.description
field.{field_id}.label
field.{field_id}.help
option.{option_id}.label
status.{status_id}.label
message.{message_id}
email.{template_id}.subject
email.{template_id}.body
pdf.{template_id}.{section_id}.label
```

Examples:

```text
form.ADM-001.title
form.ADM-001.description
block.identity.basic.title
field.legal_family_name.label
field.legal_family_name.help
field.date_of_birth.label
option.term.fall.label
status.submitted.label
message.required_field
email.submission_received.subject
```

---

## 7. Key Naming Rules

Translation keys must be:

- lowercase except official form codes;
- stable over time;
- descriptive;
- domain-neutral when reusable;
- not translated;
- not personally identifying;
- not culturally sensitive by themselves.

Good:

```text
field.legal_family_name.label
field.language_profile.help
status.in_validation.label
message.required_field
```

Avoid:

```text
question_1
name_final_v3
innu_student_label
fr_label_for_admission
field_for_women_applicants
```

---

## 8. Supported Language Fields

A Lexicon entry may include any supported language.

Initial documentation examples may use:

```text
fr
en
innu
atikamekw
cri
anishinaabemowin
miqmaq
inuktitut
mohawk
```

Rules:

- `fr` and `en` may be used for MVP examples.
- Indigenous-language values must be treated as requiring human validation unless explicitly marked as validated.
- Documentation examples must not invent official Indigenous-language translations.
- Use placeholders when a value is not validated.

Example placeholder:

```yaml
innu: null
status_innu: "missing"
```

---

## 9. Lexicon Entry Model

A Lexicon entry represents one translatable concept.

Example:

```json
{
  "key": "field.legal_family_name.label",
  "concept": "Legal family name",
  "domain": "identity",
  "usage_context": "Displayed as a field label in identity blocks and admission forms.",
  "fr": "Nom légal de famille",
  "en": "Legal family name",
  "innu": null,
  "atikamekw": null,
  "cri": null,
  "status_fr": "validated",
  "status_en": "validated",
  "status_innu": "missing",
  "sensitivity": "normal",
  "owner": "field_dictionary",
  "notes": null
}
```

---

## 10. Recommended Database Tables

### `translation_keys`

Stores the stable key and concept metadata.

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Internal identifier. |
| `key` | text | Stable unique key. |
| `concept` | text | Short concept name. |
| `domain` | text | Domain or module. |
| `usage_context` | text | Where the key is used. |
| `sensitivity` | text | Sensitivity classification. |
| `owner_module` | text | Module that owns the key. |
| `created_at` | timestamp | Creation time. |
| `updated_at` | timestamp | Last update time. |
| `deprecated_at` | timestamp | Optional deprecation time. |

### `translation_entries`

Stores language-specific values.

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Internal identifier. |
| `translation_key_id` | UUID | FK to `translation_keys`. |
| `language_code` | text | Example: `fr`, `en`, `innu`. |
| `value` | text | Visible text. |
| `status` | text | Translation lifecycle status. |
| `source` | text | Human, AI, imported, legacy, etc. |
| `reviewed_by` | UUID | Optional reviewer. |
| `validated_by` | UUID | Optional validator. |
| `validated_at` | timestamp | Validation timestamp. |
| `notes` | text | Optional notes. |
| `created_at` | timestamp | Creation time. |
| `updated_at` | timestamp | Last update time. |

### `translation_reviews`

Stores review decisions and comments.

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Internal identifier. |
| `translation_entry_id` | UUID | FK to `translation_entries`. |
| `reviewer_id` | UUID | Reviewer or validator. |
| `decision` | text | approve, reject, request_changes. |
| `comment` | text | Review comment. |
| `created_at` | timestamp | Review time. |

### `sensitive_terms`

Stores terms requiring special review.

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Internal identifier. |
| `term` | text | Term or expression. |
| `language_code` | text | Language of the term. |
| `category` | text | Cultural, legal, health, identity, etc. |
| `recommended_status` | text | sensitive, do_not_use, validated, etc. |
| `replacement_key` | text | Optional preferred key. |
| `notes` | text | Explanation. |

---

## 11. Translation Statuses

Use the canonical translation statuses defined in the documentation variables file.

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

| Status | Meaning |
|---|---|
| `missing` | No translation exists yet. |
| `draft` | A draft exists but has not been reviewed. |
| `machine_generated` | Generated by AI or machine translation. |
| `human_reviewed` | Reviewed by a human but not officially validated. |
| `validated` | Approved for official use. |
| `sensitive` | Requires cultural, legal or institutional review. |
| `deprecated` | Previously used but no longer recommended. |
| `do_not_use` | Explicitly blocked from official use. |

---

## 12. Translation Lifecycle

```text
missing
  ↓
machine_generated or draft
  ↓
human_reviewed
  ↓
validated
```

Alternative paths:

```text
draft → sensitive → human_reviewed → validated
```

```text
validated → deprecated → do_not_use
```

```text
machine_generated → rejected → missing
```

Publication requires `validated` for official languages required by the form.

Sensitive content may require extra validation before publication.

---

## 13. Sensitivity Levels

Recommended sensitivity values:

```text
normal
administrative
legal
privacy
health
identity
indigenous_identity
language_profile
cultural_protocol
sensitive_knowledge
child_or_minor
emergency
```

Examples:

| Key | Sensitivity |
|---|---|
| `field.legal_family_name.label` | `personal_identity` |
| `field.nation_community.label` | `indigenous_identity` |
| `field.language_first.label` | `language_profile` |
| `field.health_disclosure.label` | `health` |
| `field.cultural_protocol.label` | `cultural_protocol` |
| `message.consent_research_data` | `legal` |

---

## 14. AI-Generated Lexicon Entries

AI may generate draft Lexicon entries.

When AI generates a value, KeyFlow must store:

```json
{
  "source": "ai",
  "status": "machine_generated",
  "requires_human_validation": true
}
```

AI-generated entries must not be published as official text until reviewed and validated.

This is especially important for:

- Indigenous-language values;
- culturally sensitive concepts;
- consent language;
- legal obligations;
- health, accessibility or accommodation language;
- identity and community affiliation language;
- terms related to territory, protocols, Elders, knowledge keepers or sensitive knowledge.

Canonical rule:

> AI can draft Lexicon entries. AI cannot validate institutional language.

---

## 15. Human Validation Rules

A Lexicon value may be marked `validated` only by an authorized validator.

Recommended validation roles:

```text
language_validator
cultural_validator
legal_validator
privacy_validator
form_owner
```

Rules:

- French and English administrative wording may be validated by authorized institutional staff.
- Indigenous-language wording must be validated by competent speakers or designated validators.
- Culturally sensitive terms must be reviewed by the appropriate cultural validator or committee.
- Consent and legal wording must be reviewed by the appropriate institutional authority.
- A translator may propose wording but should not automatically publish it.

---

## 16. Term Variants and Terms to Avoid

The Lexicon should support official terms, synonyms and blocked variants.

Example:

```json
{
  "key": "status.submitted.label",
  "concept": "Request officially submitted",
  "official_fr": "Soumis",
  "avoid_fr": ["envoyé", "déposé", "complété"],
  "notes": "Use 'Soumis' when the request has been transmitted officially to the institution."
}
```

Term variants may be stored in a dedicated table:

### `term_variants`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Internal identifier. |
| `translation_key_id` | UUID | FK to `translation_keys`. |
| `language_code` | text | Language code. |
| `variant` | text | Variant or synonym. |
| `variant_type` | text | synonym, avoid, deprecated, informal. |
| `notes` | text | Explanation. |

---

## 17. Rendering Rules

When rendering a form, KeyFlow resolves visible text in this order:

```text
1. requested language value if validated or allowed for preview
2. fallback language value
3. source language value
4. translation key shown as developer fallback
```

Example:

```text
requested language: innu
value status: missing
fallback language: fr
rendered label: Nom légal de famille
warning: Missing innu translation for field.legal_family_name.label
```

In public published forms, missing values should not silently display broken or misleading text.

In admin preview, missing values may be shown with warnings.

---

## 18. Fallback Policy

Fallbacks must be explicit.

Recommended default:

```yaml
fallback_policy:
  public_forms:
    allow_fallback: true
    fallback_order: ["fr", "en"]
    show_missing_warning_to_public: false

  admin_preview:
    allow_fallback: true
    fallback_order: ["fr", "en"]
    show_missing_warning_to_admin: true

  official_pdf:
    allow_fallback: false
    require_validated_translations: true
```

---

## 19. Blueprint Integration

A KeyFlow Form Blueprint may define new translation keys.

Example:

```yaml
translations:
  - key: "form.ADM-001.title"
    concept: "General admission application title"
    values:
      fr:
        value: "Demande d’admission générale"
        status: "draft"
      en:
        value: "General Admission Application"
        status: "machine_generated"
      innu:
        value: null
        status: "missing"
```

When importing a Blueprint, KeyFlow must:

1. validate the key format;
2. check for existing keys;
3. detect duplicates;
4. detect sensitive terms;
5. assign statuses;
6. create review tasks when needed;
7. refuse publication if required values are missing or unvalidated.

---

## 20. API Examples

### Create a translation key

```http
POST /translation-keys
```

```json
{
  "key": "field.preferred_name.label",
  "concept": "Preferred name",
  "domain": "identity",
  "usage_context": "Displayed as a field label in identity blocks.",
  "sensitivity": "personal_identity"
}
```

### Add a language value

```http
POST /translation-entries
```

```json
{
  "key": "field.preferred_name.label",
  "language_code": "fr",
  "value": "Nom ou prénom d’usage",
  "status": "draft",
  "source": "human"
}
```

### Validate a language value

```http
POST /translation-entries/{id}/validate
```

```json
{
  "decision": "approve",
  "status": "validated",
  "comment": "Approved for official use."
}
```

---

## 21. Example Lexicon Entries

### Field label

```json
{
  "key": "field.date_of_birth.label",
  "concept": "Date of birth",
  "domain": "identity",
  "fr": "Date de naissance",
  "en": "Date of birth",
  "status_fr": "validated",
  "status_en": "validated",
  "sensitivity": "personal_identity"
}
```

### Workflow status

```json
{
  "key": "status.in_validation.label",
  "concept": "In validation",
  "domain": "workflow",
  "fr": "En validation",
  "en": "In validation",
  "status_fr": "validated",
  "status_en": "validated",
  "sensitivity": "administrative"
}
```

### Required field message

```json
{
  "key": "message.required_field",
  "concept": "Required field validation message",
  "domain": "validation",
  "fr": "Ce champ est obligatoire.",
  "en": "This field is required.",
  "status_fr": "validated",
  "status_en": "validated",
  "sensitivity": "normal"
}
```

---

## 22. Publication Requirements

A form can be published in a language only if:

- all required keys for that form have language values;
- required values are validated or explicitly allowed by policy;
- sensitive values have the appropriate approval;
- no value is marked `do_not_use`;
- fallback behavior is compatible with the publication target;
- the publication job records the Lexicon version used.

Publication output should include metadata:

```json
{
  "form_id": "ADM-001",
  "form_version": "1.0",
  "language": "fr",
  "lexicon_snapshot_id": "LEX-SNAP-2026-0001",
  "published_at": "2026-05-09T14:30:00Z"
}
```

---

## 23. Versioning and Snapshots

The Lexicon changes over time.

A published form must remain traceable to the wording used at publication time.

Recommended approach:

```text
Current Lexicon
  used for drafts and future publications

Lexicon Snapshot
  frozen record of wording used for a published form version
```

A submission should record:

```text
form_id
form_version
language
lexicon_snapshot_id
submitted_at
```

This allows KeyFlow to answer:

- What wording did the requester see?
- Which language version was used?
- Which translation status existed at publication time?
- Who approved the wording?

---

## 24. Audit Requirements

The following actions must create audit events:

- translation key created;
- translation key renamed or deprecated;
- language value added;
- language value changed;
- value marked sensitive;
- value validated;
- value rejected;
- value deprecated;
- value marked `do_not_use`;
- form published using a Lexicon snapshot.

Example audit event:

```json
{
  "event_type": "TranslationEntryValidated",
  "key": "field.legal_family_name.label",
  "language_code": "fr",
  "validated_by": "user_123",
  "validated_at": "2026-05-09T14:30:00Z"
}
```

---

## 25. Non-Negotiable Rules

```text
Never hardcode official labels in form definitions.
Never translate field IDs.
Never publish machine-generated sensitive language without validation.
Never let Google Forms become the source of translation truth.
Never treat AI output as validated institutional language.
Never silently replace culturally sensitive language with generic fallback text.
Never publish official PDFs without a Lexicon snapshot.
```

---

## 26. Open Questions

- Which languages are required for MVP publication?
- Which roles can validate French and English administrative language?
- Which roles can validate each Indigenous language?
- Should public forms allow fallback language display?
- Should sensitive terms require committee-level approval?
- How often should Lexicon snapshots be generated?
- Should older submissions preserve rendered labels or only snapshot references?

---

## 27. Summary

The Lexicon is the language authority of KeyFlow.

It separates wording from structure, supports multilingual publication, records validation status, protects sensitive terminology and ensures that every form output can be traced back to a validated source.

KeyFlow does not translate forms as documents.

KeyFlow translates structured keys through a governed Lexicon.
