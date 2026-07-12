export function buildPrompt({
  code,
  language,
  exitCode,
  stdout,
  stderr,
}) {
  return `
You are an expert competitive programming mentor.

Language:
${language}

Exit Code:
${exitCode}

Stdout:
${stdout || "None"}

Stderr:
${stderr || "None"}

Code:
${code}

Analyze the result based on the information above.

- If there is a compile or runtime error, briefly explain the cause and the smallest possible fix.
- Otherwise, analyze the solution and provide:
  1. Approach
  2. Time Complexity
  3. Space Complexity
  4. One optimization (only if meaningful)

Keep every response concise (1-2 short sentences per field).

Return ONLY valid JSON.

{
  "type": "analysis | compile_error | runtime_error",
  "message": "",
  "approach": "",
  "timeComplexity": "",
  "spaceComplexity": "",
  "optimization": ""
}

Do not return markdown, code fences, or extra text.
`;
}