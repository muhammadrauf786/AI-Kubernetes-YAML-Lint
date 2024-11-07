#!/usr/bin/env node
const { program } = require('commander');
const { parseKubeYaml } = require('./yaml_parser');
const { auditManifests } = require('./ai_auditor');
const { printReport } = require('./reporter');
const fs = require('fs');

program
    .version('1.0.0')
    .argument('<file>', 'Path to Kubernetes YAML file')
    .action(async (file) => {
        try {
            if (!fs.existsSync(file)) {
                throw new Error(\`File not found: \${file}\`);
            }

            // 1. Parse YAML safely
            const manifests = parseKubeYaml(file);
            
            // 2. Audit with AI
            const report = await auditManifests(manifests);
            
            // 3. Output results
            printReport(file, report);
            
        } catch (error) {
            console.error("\\n❌ Fatal Error:", error.message, "\\n");
            process.exit(1);
        }
    });

program.parse(process.argv);
