# Product Vision

Status: Draft  
Owner: KeyFlow Architecture  
Path: `docs/00-overview/01-product-vision.md`

---

## 1. Summary

KeyFlow is a multilingual form and workflow engine.

It helps institutions create official forms from reusable blocks, manage labels and translations through a central lexicon, publish forms to multiple targets, and track submissions, validation, versions and audit history from a single source of truth.

KeyFlow is not just a form builder.

It turns forms into clear institutional workflows.

---

## 2. Product Statement

KeyFlow exists to solve a common institutional problem: forms are usually scattered across PDFs, spreadsheets, email threads, Google Forms, copied documents and informal procedures.

This creates confusion for requesters, duplicated work for staff, inconsistent translations, weak traceability and unclear process ownership.

KeyFlow replaces scattered forms with a structured system where every form has:

- a stable identifier;
- a defined owner;
- a version;
- reusable blocks;
- stable field IDs;
- multilingual translation keys;
- validation rules;
- workflow statuses;
- publication targets;
- audit history.

---

## 3. Core Idea

The core idea of KeyFlow is:

> One canonical form structure, many languages, many outputs.

A form should not be manually recreated in every language and every format.

Instead, KeyFlow stores the structure once, separates content from translations, and generates the required outputs from the same source.

---

## 4. Why Forms Matter

A form is not just a page to fill.

In KeyFlow, a form is an entry point into a process.

A form may open:

- an admission process;
- a registration request;
- a consent record;
- a funding request;
- an accommodation request;
- a territory activity authorization;
- a document review;
- a language support process;
- a cultural protocol validation;
- an institutional archive.

The value of a form is not the form itself.

The value is the workflow it unlocks.

---

## 5. Product Promise

KeyFlow promises to make institutional forms:

- easier to create;
- easier to translate;
- easier to validate;
- easier to publish;
- easier to track;
- easier to reuse;
- easier to audit;
- easier to maintain over time.

For requesters, KeyFlow should make forms feel less like administrative friction and more like a clear next step.

For institutions, KeyFlow should create a reliable administrative backbone.

---

## 6. Taglines

Human-facing tagline:

> Forms that lead somewhere.

Technical tagline:

> One source, every form, every language.

Product sentence:

> KeyFlow turns forms into clear institutional workflows.

---

## 7. Target Users

KeyFlow is designed for several user groups.

### Requesters

People who complete forms.

They need:

- clear instructions;
- accessible forms;
- language choice;
- progress visibility;
- confirmation after submission;
- understandable next steps.

### Form Owners

People responsible for official forms.

They need:

- form versioning;
- reusable blocks;
- approval workflows;
- publication controls;
- traceability;
- safe updates.

### Translators

People who draft or revise translations.

They need:

- translation keys;
- context;
- status tracking;
- comparison across languages;
- review workflows;
- protection from seeing unnecessary personal data.

### Language Validators

People who approve official terms in a language.

They need:

- review queues;
- validation status;
- term history;
- context of use;
- ability to flag sensitive or incorrect terms.

### Cultural Validators

People or committees responsible for culturally sensitive content.

They need:

- clear review authority;
- sensitive-term detection;
- publication gates;
- decision history;
- ability to block inappropriate content.

### Submission Agents

People who process requests.

They need:

- clean submission data;
- workflow status;
- attachments;
- decision tools;
- audit history;
- notifications.

### System Administrators

People who manage the system.

They need:

- roles and permissions;
- configuration;
- integrations;
- publication targets;
- monitoring;
- backup and recovery tools.

---

## 8. Main Capabilities

KeyFlow should provide the following core capabilities.

### Form Registry

A central registry of official forms, including form codes, owners, domains, versions, statuses and publication targets.

### Block Library

A library of reusable form blocks such as identity, contact information, language profile, document upload, consent and final review.

### Field Dictionary

A stable dictionary of fields with machine-readable field IDs.

Field IDs are never translated.

### Lexicon

A central multilingual dictionary for labels, descriptions, help text, option labels, messages and workflow statuses.

### Form Blueprints

A declarative YAML or JSON format that describes what KeyFlow should build.

Blueprints do not execute code.

They describe forms, blocks, fields, translation keys, workflows and publishing targets.

### Validation Desk

A human review space for translations, sensitive terms, cultural content, consent language and publication readiness.

### Publishing Engine

A publishing system that generates outputs such as web forms, PDFs, Google Forms, printable HTML and JSON schemas.

### Workflow Engine

A status and transition system that connects each submitted form to a clear institutional process.

### Response Hub

A submission management space where responses are stored, tracked, processed and audited.

### Audit Log

An append-only trace of important changes, validations, submissions, publication events and decisions.

---

## 9. AI Integration Vision

KeyFlow uses AI as an authoring assistant, not as an authority.

AI can help generate:

- Form Blueprints;
- draft form structures;
- reusable block suggestions;
- field suggestions;
- translation keys;
- draft labels;
- draft help text;
- draft workflow statuses;
- draft translations;
- documentation;
- implementation scaffolding.

AI must not independently approve:

- Indigenous-language translations;
- culturally sensitive terms;
- consent language;
- legal commitments;
- official institutional policy;
- data sensitivity classifications;
- publication readiness.

The standard AI principle is:

> AI drafts. KeyFlow structures. Humans validate. KeyFlow publishes.

---

## 10. Blueprint-Based Authoring

KeyFlow should support a workflow where a user can ask an AI assistant to create a KeyFlow Form Blueprint.

The user can then copy the generated YAML or JSON into KeyFlow.

KeyFlow must then:

1. parse the Blueprint;
2. validate the schema;
3. detect missing fields;
4. detect duplicate fields;
5. detect sensitive content;
6. show a preview;
7. create a draft;
8. require human validation before publication.

KeyFlow must never execute arbitrary AI-generated code.

---

## 11. Publication Philosophy

Google Forms, PDFs and web forms are outputs.

They are not the source of truth.

The source of truth is the KeyFlow domain model and database.

This allows KeyFlow to publish the same form definition to multiple targets without duplicating the institutional logic.

Canonical publication targets include:

- `web_form`;
- `google_forms`;
- `pdf`;
- `printable_html`;
- `json_schema`;
- `portal_form`;
- `api_package`.

---

## 12. Multilingual Philosophy

KeyFlow does not treat multilingual support as a layer added after the form is built.

Multilingual support is part of the core model.

Every visible text should be represented by a translation key.

Examples:

```text
form.ADM-001.title
form.ADM-001.description
block.identity.basic.title
field.legal_family_name.label
field.legal_family_name.help
option.term.fall.label
status.submitted.label
message.required_field
````

Each translation can have a status:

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

No sensitive or Indigenous-language translation should be published only because it was machine-generated.

---

## 13. What KeyFlow Is

KeyFlow is:

* a form engine;
* a workflow engine;
* a translation-aware content system;
* a form publication system;
* a validation system;
* a submission tracking system;
* an institutional source of truth for official forms.

---

## 14. What KeyFlow Is Not

KeyFlow is not:

* just a Google Forms generator;
* just a translation tool;
* just a PDF generator;
* just an AI wrapper;
* just a survey builder;
* a free-form script execution system;
* a replacement for human validation;
* a place where sensitive language is approved automatically.

---

## 15. Product Principles

### 1. Structure First

Forms should be structured before they are published.

### 2. Reuse Before Duplication

Reusable blocks should prevent the same fields from being recreated in many forms.

### 3. Stable IDs Over Labels

Labels can change. Field IDs must remain stable.

### 4. Translation Keys Over Hardcoded Text

Text should be managed through the Lexicon, not hardcoded into individual forms.

### 5. Draft Before Publication

AI-generated or imported content must become a draft before it can become official.

### 6. Human Validation for Sensitive Content

Sensitive language, cultural protocol, consent language and Indigenous-language content require human validation.

### 7. Outputs Are Replaceable

Google Forms, PDFs and web renderers are adapters, not the core system.

### 8. Audit Everything Official

Official changes must be traceable.

---

## 16. Success Criteria

KeyFlow is successful if it can:

* create forms faster without losing governance;
* reduce duplicated fields;
* reuse common blocks across many forms;
* maintain consistent terminology across languages;
* publish forms to multiple targets from one source;
* show what changed between versions;
* preserve the language used by each requester;
* track every submission through a workflow;
* prevent accidental publication of unvalidated sensitive content;
* make form maintenance easier over time.

---

## 17. MVP Scope

The first version of KeyFlow should focus on proving the core model.

MVP capabilities:

* create a form record;
* create reusable blocks;
* create stable fields;
* define translation keys;
* import a Form Blueprint;
* validate a Form Blueprint;
* generate a web form preview;
* support French and English;
* mark other languages as requiring validation;
* create a basic submission;
* track a simple submission status;
* export a form definition as JSON.

The MVP should avoid building too many integrations too early.

The first goal is not to generate every possible output.

The first goal is to prove that one canonical form definition can produce consistent multilingual form outputs.

---

## 18. Future Scope

Future versions may add:

* Google Forms publishing;
* PDF generation;
* portal integration;
* authentication;
* role-based access control;
* advanced workflows;
* attachments;
* validation queues;
* audit dashboards;
* translation memory;
* AI-assisted comparison of form versions;
* archival packages;
* analytics;
* external APIs.

---

## 19. North Star

The North Star for KeyFlow is:

> A person should be able to start a request in the right language, understand what happens next, and trust that the institution can process, validate, track and archive the request without losing context.

For builders and administrators, the North Star is:

> A form should be created once, translated safely, published many ways, and maintained from one source of truth.

---

## 20. Standard Summary

KeyFlow is a multilingual form and workflow engine. It builds official forms from reusable blocks, manages translations through a central lexicon, publishes to web, PDF or Google Forms, and tracks submissions, validation, versions and audit history from a single source of truth.

```

Sources used for alignment: institutional need for a unified form/workflow system, master form domains, AI-assisted generation with human validation, and multilingual lexicon principles. :contentReference[oaicite:0]{index=0} :contentReference[oaicite:1]{index=1} :contentReference[oaicite:2]{index=2} :contentReference[oaicite:3]{index=3}
```
