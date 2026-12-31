// Orthogonal, non-wrapping grid. Coordinates are zero-based [x,y].
function analyze(rows, sources) {
  const w = rows?.[0]?.length, h = rows?.length;
  if (!Array.isArray(rows) || !w || rows.some(r =>
    typeof r !== 'string' || r.length !== w || !/^[A-Z.]+$/.test(r)))
    throw new TypeError('Expected rectangular rows of A-Z and .');
  const distance = rows.map(r => Array(w).fill(-1));
  const queue = [], fronts = [];
  for (const [x,y] of sources) {
    if (!Number.isInteger(x) || !Number.isInteger(y) ||
        !rows[y]?.[x] || rows[y][x] === '.') throw new RangeError('Invalid source');
    if (distance[y][x] === 0) continue;
    distance[y][x] = 0;
    queue.push([x,y]);
  }
  for (let i=0; i<queue.length; i++) {
    const [x,y] = queue[i];
    for (const [a,b] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]) {
      if (rows[b]?.[a] !== rows[y][x] || distance[b][a] !== -1) continue;
      distance[b][a] = distance[y][x]+1;
      queue.push([a,b]);
    }
  }
  const isolated = [];
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const owner = rows[y][x];
    if (owner === '.') continue;
    if (distance[y][x] < 0) isolated.push([x,y]);
    // Emit each shared border once, as a segment between grid corners.
    const enemy = c => c && c !== '.' && c !== owner;
    if (enemy(rows[y][x+1])) fronts.push([x+1,y,x+1,y+1]);
    if (enemy(rows[y+1]?.[x])) fronts.push([x,y+1,x+1,y+1]);
  }
  return {distance, isolated, fronts};
}
if (typeof module !== 'undefined') module.exports = {analyze};
