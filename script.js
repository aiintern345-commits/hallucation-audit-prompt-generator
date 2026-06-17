/**
 * Switch views across dynamic SPA sections
 * @param {string} viewName - The identifier string for the selected tab
 */
function switchView(viewName) {
    // Hide all view panels and links
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active-view');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });

    // Mount active view and navigation styles
    document.getElementById('view-' + viewName).classList.add('active-view');
    document.getElementById('nav-' + viewName).classList.add('active');
    
    // Smooth navigation window scroll correction
    window.scrollTo({top: 0, behavior: 'smooth'});
}

/**
 * Builds and prints the exact structural QA framework from input values
 */
function generateAuditPrompt() {
    const content = document.getElementById('ai-content').value.trim();
    const domain = document.getElementById('domain').value;
    const risk = document.getElementById('risk-level').value;
    const depth = document.getElementById('depth').value;

    if (!content) {
        alert("Please paste the target AI response content to evaluate first!");
        return;
    }

    // Precise structured blueprint compiler
    const promptTemplate = `🧠 HALLUCINATION AUDIT PROMPT

Role:
You are an expert AI Quality Assurance Auditor.

Objective:
Analyze the provided AI-generated content and identify potential hallucinations, unsupported claims, fabricated facts, logical inconsistencies, and unverifiable statements.

Domain: ${domain}
Risk Level: ${risk}
Audit Depth: ${depth}

Instructions:
1. Extract all factual claims.
2. Classify each claim as:
   - Verified
   - Likely True
   - Uncertain
   - Hallucinated
   - Fabricated
3. Highlight:
   - Unsupported statements
   - Invented citations
   - Fake statistics
   - Incorrect references
   - Missing evidence
4. Provide:
   - Confidence Score (0-100)
   - Risk Assessment
   - Fact Verification Suggestions
   - Corrected Version
5. Return results in a structured table.

Content To Audit:
${content}

Expected Output Format:
| Claim | Status | Evidence | Confidence |
|--------|----------|------------|-------------|

Summary:
- Hallucination Risk:
- Reliability Score:
- Recommendations:`;

    document.getElementById('generated-output').value = promptTemplate;
}