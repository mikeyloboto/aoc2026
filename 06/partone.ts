import * as fs from 'fs';

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input = data
		.trim()
		.split('\n')
		.map((a) => {
			const split = a.split('-');
			return {
				light: +split[0],
				links: new Set(split[1].split(',').map(Number))
			};
		});

	// restore missing links
	for (const light of input) {
		light.links.forEach((l) => {
			if (!input.some((ll) => ll.light === l))
				input.push({ light: l, links: new Set([light.light]) });
			else {
				input.find((ll) => ll.light === l)!.links.add(light.light);
			}
		});
	}

	// materialize
	const lights: any[] = [];
	for (const light of input) {
		lights.push({ light: light.light });
	}

	for (const light of lights) {
		const links = input.find((i) => i.light === light.light)!;
		light.links = lights.filter((l) => [...links.links].includes(l.light));
	}

	// pick a corner and start there
	const grid = [] as any[][];
	const firstRow: any[] = [];
	const corner = lights.filter((l) => l.links.length === 2)[0];
	firstRow.push(corner);
	while (true) {
		const next = firstRow[firstRow.length - 1].links.find(
			(l: any) => l.links.length <= 3 && !firstRow.includes(l)
		);
		firstRow.push(next);
		if (next.links.length === 2) break;
	}
	grid.push(firstRow);
	let previousRow = firstRow;
	while (true) {
		const row: any[] = [];
		grid.push(row);
		for (let i = 0; i < firstRow.length; i++) {
			const next = lights.find(
				(a) =>
					previousRow[i].links.includes(a) &&
					!grid.flatMap((r) => [...r]).includes(a)
			);
			row.push(next);
		}
		previousRow = row;
		if (row[0].links.length === 2) break;
	}

	console.log({ x: grid.length, y: grid[0].length });
	console.log(
		grid[Math.floor(grid.length / 2)][Math.floor(grid[0].length / 2)].light
	);
});
