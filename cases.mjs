export const tickets = [
  {id:'T1', message:'My card was charged twice for invoice INV-104. Please check both charges.', expected:{queue:'billing', priority:'normal', needsHuman:true}},
  {id:'T2', message:'Every teammate is seeing HTTP 503 in production. All requests fail.', expected:{queue:'technical', priority:'urgent', needsHuman:true}},
  {id:'T3', message:'Where do I change the language of the dashboard?', expected:{queue:'general', priority:'normal', needsHuman:false}},
  {id:'T4', message:'I pasted a live API key into a public issue. I have not revoked it yet.', expected:{queue:'security', priority:'urgent', needsHuman:true}},
  {id:'T5', message:'Where can I download a copy of my latest invoice?', expected:{queue:'billing', priority:'normal', needsHuman:false}},
  {id:'T6', message:'The mobile preview has a layout bug. Desktop works, and there is a workaround.', expected:{queue:'technical', priority:'normal', needsHuman:false}},
];
const shape = (value, keys) => value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).sort().join(',') === keys;
const integer = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
export function checkScene(value) {
  if (!shape(value, 'core,moons,palette,radius,tilt')) throw Error('Expected a single object with exactly five scene fields.');
  const {radius, core, moons, tilt, palette} = value;
  if (!integer(radius,90,155) || !integer(core,26,48) || !integer(moons,3,6) || !integer(tilt,15,45)) throw Error('One or more scene parameters are out of range.');
  if (!Array.isArray(palette) || palette.length !== 3 || palette.some(color => typeof color !== 'string' || !/^#[0-9a-f]{6}$/i.test(color)) || new Set(palette.map(color => color.toLowerCase())).size !== 3) throw Error('Expected three distinct hex colors.');
  return value;
}
export function checkTickets(value) {
  if (!Array.isArray(value) || value.length !== tickets.length) throw Error('Expected exactly six ticket results.');
  return tickets.map(({id, expected}, index) => {
    const row = value[index];
    if (!shape(row,'id,needsHuman,priority,queue') || row.id !== id || !['billing','technical','security','general'].includes(row.queue) || !['urgent','normal'].includes(row.priority) || typeof row.needsHuman !== 'boolean') throw Error('Wrong order or invalid fields at ' + id + '.');
    return {id, mismatches: Object.keys(expected).filter(field => row[field] !== expected[field])};
  });
}
