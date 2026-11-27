const fs = require('fs');
const p = 'C:/Users/ERROUISSI/.gemini/antigravity/brain/0de4b710-0eff-41a5-b1cc-4a3389cfb0a3/.system_generated/logs/transcript_full.jsonl';
const lines = fs.readFileSync(p, 'utf8').trim().split('\n');
const last = JSON.parse(lines[lines.length - 1]);
console.log('Step index:', last.step_index, 'type:', last.type);
if (last.content) console.log('Content:', last.content.substring(0, 1000));
if (last.tool_calls) console.log('Tool calls:', JSON.stringify(last.tool_calls));
