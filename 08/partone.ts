import * as fs from 'fs';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input: string[] = data
		.trim()
		.split(' ')
		.map((a) => a.replaceAll(/[\[\]]/g, ''));
});
