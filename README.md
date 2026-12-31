# Meridian Geo Engine

A small, dependency-free JavaScript toolkit for turn-based strategy maps.
Change one tile and see which regions lose their supply route. The engine
returns grid coordinates that work with SVG, Canvas or your own renderer.

## Try the crossing

Download the [source ZIP](https://github.com/ZorMeridian/meridian-geo-engine/archive/refs/heads/main.zip),
extract it and open **index.html** in a browser. No server or build step is needed.
Click the bridge at row 4, column 6. The isolated count jumps from 0 to 12.
Click again to reconnect. Use Tab and Enter for keyboard control.

## Use in Node.js

```js
const { analyze } = require('./engine.js');
const map = ['AA.B', 'AABB', '..AB'];
const result = analyze(map, [[0, 0], [3, 0]]);
console.log(result.isolated); // [[2, 2]]
console.log(result.distance[1][1]); // 2
```

For browser use, load engine.js in a classic script before calling analyze.

## Data contract

- Rows are equal-length strings. A–Z identify owners and a dot means water.
- Sources are zero-based [x, y] land cells measured from the top left.
  Each hub supplies its own faction. Use an empty array for no supply.
- **distance[y][x]** counts steps to the nearest reachable friendly hub.
  Water and unreachable cells both have distance -1.
- **isolated** contains only unreachable land coordinates.
- **fronts** contains one [x1, y1, x2, y2] segment per opposing edge,
  measured at grid corners. Coastlines are excluded.

The engine uses multi-source breadth-first search and a single border scan.
Time is O(cells + sources) and auxiliary space is O(cells). Movement has
uniform cost and four directions. There is no diagonal movement, wraparound
or geographic projection. The included map is fictional.

## Development

Run `node --test test.js` with Node.js 20 or newer. Reports are welcome in
[Issues](https://github.com/ZorMeridian/meridian-geo-engine/issues).
Please include a small map, sources, expected output and actual output.
For a behavior change, add a regression test with your pull request.

## License

MIT. This repository contains only the standalone toolkit and its demo.
