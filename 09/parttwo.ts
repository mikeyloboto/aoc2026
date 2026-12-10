import * as fs from 'fs';
import { start } from 'repl';

function printMap(pmap: string[][]) {
	console.log(pmap.map((row) => row.join('')).join('\n'));
}

const traceAlpha = '|-F7LJ';
const traceTime = [2, 3, 5, 7, 11, 13];

function completeMap(tmap: string[][]) {
	while (true) {
		const oldMap = tmap.map((row) => row.join('')).join('');
		fillMap(tmap);
		if (oldMap === tmap.map((row) => row.join('')).join('')) break;
	}
}

function fillMap(tmap: string[][]) {
	tmap.forEach((row, i) => {
		row.forEach((cell, j) => {
			if (cell !== '.') return;
			const blockKey =
				+(j === 0 || '|J7#'.includes(row[j - 1])) * 1 +
				+(j === row.length - 1 || '|FL#'.includes(row[j + 1])) * 2 +
				+(i === 0 || '-JL#'.includes(tmap[i - 1][j])) * 4 +
				+(i === tmap.length - 1 || '-F7#'.includes(tmap[i + 1][j])) * 8;
			const connKey =
				+(j > 0 && '-FL'.includes(row[j - 1])) * 1 +
				+(j < row.length - 1 && '-J7'.includes(row[j + 1])) * 2 +
				+(i > 0 && '|F7'.includes(tmap[i - 1][j])) * 4 +
				+(i < tmap.length - 1 && '|LJ'.includes(tmap[i + 1][j])) * 8;
			if (
				+(j === 0 || '|J7#'.includes(row[j - 1])) +
				+(j === row.length - 1 || '|FL#'.includes(row[j + 1])) +
				+(i === 0 || '-JL#'.includes(tmap[i - 1][j])) +
				+(i === tmap.length - 1 || '-F7#'.includes(tmap[i + 1][j])) ===
				2
			) {
				switch (blockKey) {
					case 3:
						tmap[i][j] = '|';
						break;
					case 5:
						tmap[i][j] = 'F';
						break;
					case 9:
						tmap[i][j] = 'L';
						break;
					case 6:
						tmap[i][j] = '7';
						break;
					case 10:
						tmap[i][j] = 'J';
						break;
					case 12:
						tmap[i][j] = '-';
						break;
				}
			} else if (
				i > 0 &&
				i < tmap.length - 1 &&
				'|7F'.includes(tmap[i - 1][j]) &&
				'|LJ'.includes(tmap[i + 1][j])
			) {
				tmap[i][j] = '|';
			} else if (
				j > 0 &&
				j < row.length - 1 &&
				'-LF'.includes(row[j - 1]) &&
				'-7J'.includes(row[j + 1])
			) {
				tmap[i][j] = '-';
			} else if (blockKey === 15) {
				tmap[i][j] = '#';
			} else if ([3, 5, 9, 6, 10, 12].includes(connKey)) {
				switch (connKey) {
					case 3:
						tmap[i][j] = '-';
						break;
					case 5:
						tmap[i][j] = 'J';
						break;
					case 9:
						tmap[i][j] = '7';
						break;
					case 6:
						tmap[i][j] = 'L';
						break;
					case 10:
						tmap[i][j] = 'F';
						break;
					case 12:
						tmap[i][j] = '|';
						break;
				}
			}
		});
	});
}

let firstFuse = true;

function checkGraph(
	map: string[][],
	depth: number,
	pos: [number, number],
	prevPos: [number, number],
	startPos: [number, number],
	untraceable: number
): string[][] | undefined {
	const targetDep = map.length * map[0].length + 1 - untraceable;
	// Early loop term
	if (pos[0] === startPos[0] && pos[1] === startPos[1] && depth < targetDep)
		return undefined;
	// Hit loop
	if (depth > map.length * map[0].length) return undefined;
	// Went out of bounds
	if (
		pos[0] < 0 ||
		pos[1] < 0 ||
		pos[0] >= map.length ||
		pos[1] >= map[0].length
	)
		return undefined;
	// Hit damaged
	if (map[pos[0]][pos[1]] === '#') return undefined;

	if (
		pos[0] === startPos[0] &&
		pos[1] === startPos[1] &&
		countUnfilled(map) === 0 &&
		depth === targetDep
	) {
		return map;
	}
	if ('-|LJF7'.includes(map[pos[0]][pos[1]])) {
		// move to next one
		switch (map[pos[0]][pos[1]]) {
			case '|':
				if (pos[0] - 1 === prevPos[0]) {
					return checkGraph(
						map,
						depth + 1,
						[pos[0] + 1, pos[1]],
						pos,
						startPos,
						untraceable
					);
				} else {
					return checkGraph(
						map,
						depth + 1,
						[pos[0] - 1, pos[1]],
						pos,
						startPos,
						untraceable
					);
				}
			case '-':
				if (pos[1] - 1 === prevPos[1]) {
					return checkGraph(
						map,
						depth + 1,
						[pos[0], pos[1] + 1],
						pos,
						startPos,
						untraceable
					);
				} else {
					return checkGraph(
						map,
						depth + 1,
						[pos[0], pos[1] - 1],
						pos,
						startPos,
						untraceable
					);
				}
			case 'L':
				if (pos[0] - 1 === prevPos[0]) {
					return checkGraph(
						map,
						depth + 1,
						[pos[0], pos[1] + 1],
						pos,
						startPos,
						untraceable
					);
				} else {
					return checkGraph(
						map,
						depth + 1,
						[pos[0] - 1, pos[1]],
						pos,
						startPos,
						untraceable
					);
				}
			case 'J':
				if (pos[0] - 1 === prevPos[0]) {
					return checkGraph(
						map,
						depth + 1,
						[pos[0], pos[1] - 1],
						pos,
						startPos,
						untraceable
					);
				} else {
					return checkGraph(
						map,
						depth + 1,
						[pos[0] - 1, pos[1]],
						pos,
						startPos,
						untraceable
					);
				}
			case 'F':
				if (pos[0] + 1 === prevPos[0]) {
					return checkGraph(
						map,
						depth + 1,
						[pos[0], pos[1] + 1],
						pos,
						startPos,
						untraceable
					);
				} else {
					return checkGraph(
						map,
						depth + 1,
						[pos[0] + 1, pos[1]],
						pos,
						startPos,
						untraceable
					);
				}
			case '7':
				if (pos[0] + 1 === prevPos[0]) {
					return checkGraph(
						map,
						depth + 1,
						[pos[0], pos[1] - 1],
						pos,
						startPos,
						untraceable
					);
				} else {
					return checkGraph(
						map,
						depth + 1,
						[pos[0] + 1, pos[1]],
						pos,
						startPos,
						untraceable
					);
				}
		}
	} else {
		// build candidates
		const block = [
			pos[1] === 0 || '|J7#'.includes(map[pos[0]][pos[1] - 1]),
			pos[1] === map[0].length - 1 || '|FL#'.includes(map[pos[0]][pos[1] + 1]),
			pos[0] === 0 || '-JL#'.includes(map[pos[0] - 1][pos[1]]),
			pos[0] === map.length - 1 || '-7F#'.includes(map[pos[0] + 1][pos[1]])
		];
		const conn = [
			pos[1] > 0 && '-FL'.includes(map[pos[0]][pos[1] - 1]),
			pos[1] < map[0].length - 1 && '-J7'.includes(map[pos[0]][pos[1] + 1]),
			pos[0] > 0 && '|F7'.includes(map[pos[0] - 1][pos[1]]),
			pos[0] < map.length - 1 && '|JL'.includes(map[pos[0] + 1][pos[1]])
		];

		let options: string[] = [];
		const sumConn = +conn[0] + +conn[1] + +conn[2] + +conn[3];
		if (sumConn > 2) return undefined;
		if (sumConn === 2) {
			if (conn[0] && conn[1]) {
				options.push('-');
			} else if (conn[0] && conn[2]) {
				options.push('J');
			} else if (conn[0] && conn[3]) {
				options.push('7');
			} else if (conn[1] && conn[2]) {
				options.push('L');
			} else if (conn[1] && conn[3]) {
				options.push('F');
			} else if (conn[2] && conn[3]) {
				options.push('|');
			}
		} else if (sumConn === 1) {
			if (conn[0]) {
				options.push('-', 'J', '7');
			}
			if (conn[1]) {
				options.push('-', 'L', 'F');
			}
			if (conn[2]) {
				options.push('|', 'J', 'L');
			}
			if (conn[3]) {
				options.push('|', '7', 'F');
			}
		} else {
			options.push('-', '|', 'J', '7', 'L', 'F');
		}
		if (block[0]) {
			options = options.filter((op) => !'-J7'.includes(op));
		}
		if (block[1]) {
			options = options.filter((op) => !'-LF'.includes(op));
		}
		if (block[2]) {
			options = options.filter((op) => !'|JL'.includes(op));
		}
		if (block[3]) {
			options = options.filter((op) => !'|7F'.includes(op));
		}

		for (const opt of options) {
			const newMap = copyTraces(map);
			newMap[pos[0]][pos[1]] = opt;
			//completeMap(newMap);
			const test = checkGraph(
				newMap,
				depth,
				pos,
				prevPos,
				startPos,
				untraceable
			);
			if (test) return test;
		}
	}
	return undefined;
}

function getTime(trace: string): number {
	if (!traceAlpha.includes(trace)) return 0;
	return traceTime[traceAlpha.indexOf(trace)];
}

function copyTraces(traces: string[][]): string[][] {
	return traces
		.map((row) => row.join(''))
		.join('\n')
		.split('\n')
		.map((row) => row.split(''));
}

function countUnfilled(traces: string[][]) {
	let unfilled = 0;
	traces.forEach((row, i) => {
		row.forEach((cell, j) => {
			if (cell === '.') unfilled += 1;
		});
	});
	return unfilled;
}
function countUntraceable(traces: string[][]) {
	let untraceable = 0;
	traces.forEach((row, i) => {
		row.forEach((cell, j) => {
			if (cell === '#') untraceable += 1;
		});
	});
	return untraceable;
}

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const traces: string[][] = data
		.trim()
		.split('\n')
		.map((row) => row.split(''));
	//printMap(traces);
	while (true) {
		const oldMap = traces.map((row) => row.join('')).join('');
		fillMap(traces);
		if (oldMap === traces.map((row) => row.join('')).join('')) break;
	}
	//printMap(traces);
	// Calc

	let timeSum = 0;

	traces.forEach((row, i) => {
		row.forEach((cell, j) => {
			timeSum += getTime(cell) * (1 + i + 1000 * j);
		});
	});

	let unfilled = countUnfilled(traces);
	const untraceable = countUntraceable(traces);
	console.log('Unfilled: ', unfilled);
	printMap(traces);
	console.time('fill');
	const solution = checkGraph(traces, 2, [0, 1], [0, 0], [0, 0], untraceable);
	console.timeEnd('fill');
	if (solution) {
		//printMap(solution);
		let solSum = 0;
		solution.forEach((row, i) => {
			row.forEach((cell, j) => {
				solSum += getTime(cell) * (1 + i + 1000 * j);
			});
		});
		console.log('Solution: ', solSum);
	}
});
