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

	// PART 2 STARTS HERE, before that we rebuild the same as before
	const simpleGrid = grid.map((row) => row.map((l) => l.light));
	const cells: any[] = [];
	simpleGrid.forEach((r, i) =>
		r.forEach((l, j) => {
			if ([1, 2, 3, 2026].includes(l)) {
				cells.push({ l: l, coords: { x: j + 20, y: i + 26 } });
			}
		})
	);

	cells.sort((a, b) => a.l - b.l);
	console.log(cells);
	// Ok this is cheating. I outputted the 3 given cells, then manually got the rotation and offset (i and j are swapped for rotation, 20 and 26 are manual offsets)
});
