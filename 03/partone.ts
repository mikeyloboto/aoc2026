import * as fs from 'fs';

fs.readFile('testinput', 'utf-8', (err, data) => {
	if (err) return;
	const input: string[] = data.trim().split('');
});
