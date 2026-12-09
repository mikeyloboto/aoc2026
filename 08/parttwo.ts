import * as fs from 'fs';

const iterationMap: {
	len: number;
	copylen: number;
	origin: { start: number; end: number };
	copy: { start: number; end: number };
}[] = [];

function findOrigin(sourceString: string, targetIndex: number): number {
	if (targetIndex < sourceString.length) return targetIndex;

	const ri = iterationMap.find(
		(a) => targetIndex <= a.copy.end && targetIndex >= a.copy.start
	);
	const rotatedOffset = ri!.copy.end - targetIndex + ri!.origin.start;
	if (rotatedOffset < sourceString.length) return rotatedOffset;
	else return findOrigin(sourceString, rotatedOffset);
}

fs.readFile('input', 'utf-8', (err, data) => {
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
	let sum = seed.length;

	while (true) {
		sum += preoffset;
		iterationMap.push({
			len: sum,
			copylen: preoffset,
			origin: { start: preoffset - 1, end: preoffset * 2 - 2 },
			copy: { start: sum - preoffset, end: sum - 1 }
		});
		if (sum > start + len) {
			break;
		} else preoffset += 1;
	}

	const newTarget = sum - start + preoffset;

	const finStr: string[] = [];

	for (let i = start; i < start + len; i++) {
		const newIndex = findOrigin(seed, i);
		finStr.push(seed[newIndex]);
	}

	console.log(finStr.join(''));
});
