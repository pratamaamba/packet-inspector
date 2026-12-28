import fs from 'node:fs';
const packet=JSON.parse(fs.readFileSync(new URL('../fixtures/packet.json',import.meta.url),'utf8'));
for(const item of packet.items) console.log(`${item.key} v${item.revision} ${item.mediaType} ${item.state}`);
