import { X509Certificate } from 'crypto';
import * as fs from 'fs';

function printMap(pmap: string[][]) {
	console.log(pmap.map((row) => row.join('')).join('\n'));
}

const traceAlpha = '|-F7LJ';
const traceTime = [2, 3, 5, 7, 11, 13];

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

function getTime(trace: string): number {
	if (!traceAlpha.includes(trace)) return 0;
	return traceTime[traceAlpha.indexOf(trace)];
}

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const traces: string[][] = data
		.trim()
		.split('\n')
		.map((row) => row.split(''));
	// printMap(traces);
	while (true) {
		const oldMap = traces.map((row) => row.join('')).join('');
		fillMap(traces);
		if (oldMap === traces.map((row) => row.join('')).join('')) break;
	}
	// printMap(traces);
	// Calc

	let timeSum = 0;

	traces.forEach((row, i) => {
		row.forEach((cell, j) => {
			timeSum += getTime(cell) * (1 + i + 1000 * j);
		});
	});

	console.log(timeSum);
});
