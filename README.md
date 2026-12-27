# AI Kubernetes YAML Lint: Manifest Grade Sketch

Node.js CLI sketch that parses multi document Kubernetes YAML, refuses top level Secret documents, and asks a model to grade soft errors such as missing limits, probes, latest tags, and security contexts.

Full write-up: https://muhammadrauf.com/kubernetes-yaml-linter-ai-best-practice-checks/

## Honest scope, read first

Checked on 2026-12-27 by static trace. The entry point, auditor, and reporter contain escaped template literals and cannot load as committed. The test uses Jest style globals, Jest is not declared, and the package test script runs it directly with Node instead of Jest. There is no lockfile or declared Node engine. Dependencies, the model, and tests were not run.

The parser uses js-yaml loadAll and throws only for a top level kind Secret. A Secret nested in a List, plain env values, ConfigMap data, annotations, and tokens can still be sent to an external model in live mode, with no redaction or prompt injection boundary. There is no schema validation, Helm or Kustomize rendering, deterministic rule engine, finding location, severity, suppression, JSON or SARIF output, or CI fail threshold. Mock mode returns the same unlabelled grade C, score 65, and three issues for every file, including an empty one. Live model output is parsed with no schema, so grade, score, and issues are unvalidated, and the reporter trusts their shape. The process succeeds even for grade F. Only one file argument is accepted.

## What exists

- Multi document YAML parser with top level Secret refusal
- Fixed mock grade C report
- Live model soft error audit prompt
- Coloured terminal grade reporter
- Jest style parser security test

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Kubernetes-YAML-Lint.git
cd AI-Kubernetes-YAML-Lint
npm install
npm start -- ./deployment.yaml
```

The documented start command will fail until module syntax, test runner, and lockfile are repaired. Do not point live mode at real manifests until recursive redaction exists.

## Safer workflow

1. Repair syntax, declare Node engine, add a lockfile, run Jest through the test script, and label mock output.
2. Render Helm and Kustomize first. Validate rendered manifests against the target Kubernetes version with strict schema checks.
3. Walk List items recursively. Redact Secret data, env values, ConfigMap data, annotations, and tokens before any external call.
4. Implement deterministic rules with ids and severities: requests and limits, probes, image pinning, security context, service account token, host access, replicas, disruption budget, NetworkPolicy.
5. Report resource, container, file, and line. Add JSON and SARIF, suppressions, baselines, and a fail threshold exit code.
6. Use the model only to explain deterministic findings and draft fixes, with validated reply schema.

## Testing

Needed coverage: clean startup, correct Jest runner, hardened manifest, List with nested Secret, empty file, non object documents, malformed model replies, and grade F exit behaviour.

## Limitations

- Entry point, auditor, and reporter cannot load; wrong test runner; no lockfile
- Secret guard is top level kind only, no redaction
- No schema validation, rendering, deterministic rules, locations, or severities
- Fixed unlabelled mock grade C for every file
- Live grade, score, and issues unvalidated
- Report cannot fail CI, single file only, no JSON or SARIF

## Contributing

See CONTRIBUTING.md. Synthetic manifests only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
