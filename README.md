# AI Kubernetes YAML Lint

A CLI tool that extends standard YAML syntax checking. While tools like `kubeval` ensure your YAML is valid Kubernetes API, this AI Linter acts as an SRE. It checks for "Soft Errors" like missing CPU/Memory limits, missing liveness probes, lack of security contexts, and the usage of the `latest` image tag.

## Features
- **YAML Parsing:** Uses `js-yaml` to load multi-document Kubernetes files.
- **AI Policy Engine:** Analyzes configurations against SRE best practices.
- **Security Check:** Strictly refuses to process `kind: Secret` files to prevent leaking passwords to the LLM.
- **Terminal Reporter:** Outputs colorful grades and specific actionable advice.

## Installation
\`\`\`bash
npm install -g .
\`\`\`

## Usage
Set your `OPENAI_API_KEY` in your environment, then run:
\`\`\`bash
ai-kube-lint ./deployment.yaml
\`\`\`

**Author:** Muhammad Rauf
