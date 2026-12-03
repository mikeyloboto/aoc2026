import * as fs from 'fs';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input: string[][] = data
		.trim()
		.split('\n')
		.map((r) => r.split(''));

	const [w, h] = [input[0].length, input.length];

	let count = 0;

	for (let j = 0; j < h - 1; j++) {
		for (let i = 0; i < w - 1; i++) {
			if (input[j][i] === '#') {
				for (let ix = i + 1; ix < w; ix++) {
					if (input[j][ix] === '#') {
						// Check square
						if (j - i + ix >= h) continue;
						if (input[j - i + ix][i] === '#' && input[j - i + ix][ix] === '#')
							count++;
					}
				}
			}
		}
	}

	console.log(count);
});
