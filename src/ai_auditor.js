const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function auditManifests(manifests) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return {
            grade: "C",
            issues: [
                "Missing resource limits (CPU/Memory). Pods could consume all node resources.",
                "Using 'latest' image tag. This breaks reproducibility.",
                "Missing livenessProbe. Kubernetes cannot detect if the app hangs."
            ],
            score: 65
        };
    }

    const systemPrompt = \`You are a Senior Kubernetes SRE. 
    Analyze the provided Kubernetes JSON configurations.
    Look for "Soft Errors" and missing best practices:
    - Missing CPU/Memory requests and limits.
    - Missing Liveness/Readiness probes.
    - Usage of the 'latest' image tag.
    - Missing Security Contexts (e.g., runAsNonRoot).
    
    Return ONLY a strict JSON object:
    {
      "grade": "A|B|C|D|F",
      "score": 0-100,
      "issues": ["Issue 1", "Issue 2"]
    }\`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: JSON.stringify(manifests) }
            ],
            temperature: 0,
        });

        const content = response.choices[0].message.content || "{}";
        return JSON.parse(content);
    } catch (error) {
        throw new Error(\`AI Audit Failed: \${error.message}\`);
    }
}

module.exports = { auditManifests };
