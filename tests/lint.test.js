const fs = require('fs');
const path = require('path');
const { parseKubeYaml } = require('../src/yaml_parser');

describe('YAML Parser Security', () => {
    it('should throw an error when attempting to parse a Secret', () => {
        // Create a temporary mock secret yaml
        const tmpPath = path.join(__dirname, 'mock_secret.yaml');
        fs.writeFileSync(tmpPath, 'apiVersion: v1\\nkind: Secret\\ndata:\\n  pass: cGFzcw==');

        expect(() => {
            parseKubeYaml(tmpPath);
        }).toThrow(/Security Abort/);
        
        // Cleanup
        fs.unlinkSync(tmpPath);
    });
});
