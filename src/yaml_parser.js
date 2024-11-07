const fs = require('fs');
const yaml = require('js-yaml');

function parseKubeYaml(filePath) {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    
    // K8s files can contain multiple documents separated by '---'
    const documents = yaml.loadAll(fileContents);
    
    const validManifests = [];

    for (const doc of documents) {
        if (!doc) continue;

        // Security / Edge Case: Prevent Secret Leaks
        if (doc.kind === 'Secret') {
            throw new Error(\`Security Abort: 'kind: Secret' detected in \${filePath}. Refusing to send secrets to external AI APIs.\`);
        }
        
        validManifests.push(doc);
    }

    return validManifests;
}

module.exports = { parseKubeYaml };
