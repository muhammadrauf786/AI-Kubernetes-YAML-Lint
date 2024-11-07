# Product Requirements Document (PRD)

**Project Title:** AI Kubernetes YAML Lint
**Category:** Full Stack Cloud & DevOps
**Target Audience:** DevOps Engineers, SREs.

## 1. Executive Summary & Objective
A single indentation error in Kubernetes YAML can bring down production. The "AI Kubernetes YAML Lint" is a Node.js CLI tool. It extends standard linting (like `kubeval`). It reads your `deployment.yaml`, parses it to JSON, and sends it to an LLM to check for "Soft Errors" that traditional linters miss: e.g., missing resource limits (`cpu`, `memory`), missing liveness probes, or using the `latest` image tag.

## 2. Core Features & Capabilities
- **YAML Parsing:** Uses `js-yaml` to safely parse and stringify local configuration files.
- **AI Policy Engine:** The LLM acts as an SRE reviewing the pod definitions against strict best practices (Security Contexts, Resource Quotas).
- **CLI Reporter:** Outputs a colorful terminal report using `chalk` and `cli-table3`, grading the YAML file on a scale of A to F.

## 3. Technical Specifications & Architecture
- **Language:** Node.js (JavaScript).
- **Paradigm:** CLI Tooling / Static Code Analysis.
- **Dependencies:** `js-yaml`, `openai`, `chalk`, `commander`.

### 3.1 Required Directory Structure
```text
AI_Kubernetes_YAML_Lint/
├── AI_Kubernetes_YAML_Lint_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── yaml_parser.js
│   ├── ai_auditor.js
│   └── reporter.js
└── tests/
    └── lint.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "K8s DevOps Tooling" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Kubernetes YAML Linter CLI`.
  - **Commit 2:** Message: `Add js-yaml parser and CLI argument handling`.
  - **Commit 3:** Message: `Integrate LLM SRE policy engine for soft-error detection`.

## 5. Security & Edge Cases
- **Secret Leaks:** A user might accidentally run the linter on a `secret.yaml` containing base64 encoded database passwords. The `yaml_parser.js` MUST explicitly check the `kind: Secret` and immediately abort the script with an error, preventing sensitive tokens from being sent to OpenAI.
