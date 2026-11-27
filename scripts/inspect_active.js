const fs = require('fs');

function inspectSubagent(id) {
  const p = `C:/Users/ERROUISSI/.gemini/antigravity/brain/${id}/.system_generated/logs/transcript.jsonl`;
  if (!fs.existsSync(p)) return console.log(`${id}: does not exist`);
  const lines = fs.readFileSync(p, 'utf8').trim().split('\n');
  console.log(`\n========================================`);
  console.log(`SUBAGENT ${id} (total ${lines.length} lines)`);
  console.log(`========================================`);

  for (let i = lines.length - 1; i >= 0; i--) {
    try {
      const obj = JSON.parse(lines[i]);
      if (obj.tool_calls) {
        for (const tc of obj.tool_calls) {
          if (tc.name === 'send_message' || tc.name === 'default_api:send_message') {
            console.log('FINAL SEND_MESSAGE:\n', tc.args.Message);
            return;
          }
        }
      }
    } catch(e){}
  }

  // If no send_message yet, print the last 2 actions
  for (let i = Math.max(0, lines.length - 4); i < lines.length; i++) {
    try {
      const obj = JSON.parse(lines[i]);
      if (obj.tool_calls) {
        console.log(`Step ${obj.step_index} tool:`, obj.tool_calls.map(t => t.name + ' - ' + (t.args.intention || t.args.toolSummary || '')));
      }
    } catch(e){}
  }
}

inspectSubagent('037d984c-2b27-4eab-a2e0-3a876669af2c');
inspectSubagent('c5346cf0-33e1-448f-a6bf-7df7315caeaf');
inspectSubagent('501e9236-9856-4e55-b5cd-afd1ed02c153');
inspectSubagent('e518ad25-5e49-4157-b56a-602e5088c356');
