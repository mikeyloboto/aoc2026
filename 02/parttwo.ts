import * as fs from 'fs';

const pattern = 'roygbv';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input: string[] = data
		.trim()
		.split('')
		.sort((a, b) => {
			return (
				(pattern.indexOf(b) === 0 ? pattern.length : pattern.indexOf(b)) -
				(pattern.indexOf(a) === 0 ? pattern.length : pattern.indexOf(a))
			);
		});
	let dist =
		pattern.indexOf(input[0]) > 0 ? pattern.indexOf(input[0]) : pattern.length;

	for (let i = 1; i < input.length; i++) {
		if (pattern.indexOf(input[i]) > pattern.indexOf(input[i - 1])) {
			dist += pattern.indexOf(input[i]) - pattern.indexOf(input[i - 1]);
		} else {
			dist +=
				pattern.length -
				pattern.indexOf(input[i - 1]) +
				pattern.indexOf(input[i]);
		}
	}
	console.log(dist);
});
