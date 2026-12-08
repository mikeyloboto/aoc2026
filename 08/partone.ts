import * as fs from 'fs';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input: string[] = data.trim().split('\n');
	const [seed, start, len] = [
		input[0].split(': ')[1],
		+input[1].split(': ')[1],
		+input[2].split(': ')[1]
	];
	let pool = `${seed}`;
	let index = 1;
	while (true) {
		pool = `${pool}${pool
			.substring(index - 1, index * 2 - 1)
			.split('')
			.reverse()
			.join('')}`;
		index += 1;
		if (pool.length > start + len) break;
	}
	console.log(pool.substring(start - 1, start + len - 1));
});
