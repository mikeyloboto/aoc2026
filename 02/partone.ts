import * as fs from 'fs';

fs.readFile('testinput', 'utf-8', (err, data) => {
	if (err) return;
	const input: number[] = data
		.trim()
		.split(/\n/g)
		.map((a) => +a);
});
