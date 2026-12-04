import * as fs from 'fs';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input: string[][] = data
		.trim()
		.split('\n')
		.map((row) => row.split(''));

	let totalLen = 0;

	for (const row of input) {
		// All question marks - move on
		if (!row.some((v) => v !== '?')) {
			totalLen += 1;
			continue;
		}
		let found = false;
		for (let i = 1; i < row.length; i++) {
			const repeats = [];
			for (let j = 0; j < i; j++) {
				repeats.push(row.filter((a, ind) => ind % i === j));
			}
			const cleanRepeats = repeats
				.map((r) => r.filter((v) => v !== '?'))
				.filter((a) => a.length > 0)
				.map((r) => r.sort((a, b) => a.localeCompare(b)))
				.filter((a) => a[0] !== a[a.length - 1]);
			if (cleanRepeats.length === 0) {
				totalLen += i;
				found = true;
				break;
			}
		}
		if (!found) totalLen += row.length;
	}

	console.log(totalLen);
});
