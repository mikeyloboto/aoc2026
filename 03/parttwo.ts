import * as fs from 'fs';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input: boolean[][] = data
		.trim()
		.split('\n')
		.map((r) => r.split('').map((c) => c === '#'));

	const [w, h] = [input[0].length, input.length];

	let count = 0;

	for (let j = 0; j < h - 1; j++) {
		for (let i = 0; i < w - 1; i++) {
			if (input[j][i]) {
				// start checking
				for (let joff = 0; joff < h - j; joff++) {
					for (let ioff = 1; ioff < w - i; ioff++) {
						if (input[j + joff][i + ioff]) {
							// Check square
							if (i - joff < 0 || j + ioff >= h) continue;
							if (i + ioff - joff >= w || j + ioff + joff >= h) continue;
							if (
								input[j + ioff][i - joff] &&
								input[j + ioff + joff][i + ioff - joff]
							)
								count++;
						}
					}
				}
			}
		}
	}

	console.log(count);
});
