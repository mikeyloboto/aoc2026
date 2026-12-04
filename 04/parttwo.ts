import * as fs from 'fs';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const row: string[] = data
		.trim()
		.split('\n')
		.flatMap((row) => row.split(''));

	let totalLen = 0;

	let found = false;
	for (let i = 1; i < row.length; i++) {
		const repeats = [];
		let failure = false;
		for (let j = 0; j < i; j++) {
			const set = new Set(
				row.filter((a, ind) => ind % i === j).filter((a) => a !== '?')
			);
			if (set.size > 1) {
				failure = true;
				break;
			}
		}
		if (failure) continue;
		totalLen += i;
		found = true;
		break;
	}
	if (!found) totalLen += row.length;

	console.log(totalLen);
});
