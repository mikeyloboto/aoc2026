import * as fs from 'fs';

fs.readFile('testinput', 'utf-8', (err, data) => {
	if (err) return;
	const reallen = 100000000000000;
	const input: string[] = data.trim().split('\n');
	const [seed, start, len] = [
		input[0].split(': ')[1],
		+input[1].split(': ')[1] + reallen - 1,
		+input[2].split(': ')[1]
	];
	let pool = seed.split('');
	let preoffset = 1;
	let offset = 1;
	let sum = 0;

	while (true) {
		sum += preoffset;
		if (sum > start + len) {
			console.log({ sum, preoffset });
			break;
		} else preoffset += 1;
	}

	const newTarget = sum - start + preoffset;
	console.log({ newTarget });

	let testLen = seed.length;
	let testIter = 1;
	while (true) {
		testLen += testIter;
		testIter += 1;

		console.log({
			testLen,
			testIter,
			test: seed.length + (testIter * (testIter - 1)) / 2
		});

		if (testIter > 10) break;
	}

	console.log(sum - start + len);
});
