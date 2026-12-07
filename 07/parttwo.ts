import * as fs from 'fs';

const points: {
	name: string;
	instruction?: any;
	location?: { x: number; y: number };
	involved: string[];
}[] = [];
const known = new Map<string, { x: number; y: number }>();
const allPoints = new Set<string>();

function materialize(point: string) {
	if (known.has(point)) return known.get(point);
	const instructions = points.filter((pt) => pt.involved.includes(point));
	// First try the inverted offset ones
	let results = false;
	for (const ins of instructions) {
		if (ins.instruction.type === 'offset') {
			if (+known.has(ins.name) + +known.has(ins.instruction.source) !== 1) {
				continue;
			}
			if (known.has(ins.name)) {
				const srcPt = known.get(ins.name)!;
				known.set(ins.instruction.source, {
					x: srcPt.x - ins.instruction.offset[0],
					y: srcPt.y - ins.instruction.offset[1]
				});
				console.log('inverse offset');
			} else if (known.has(ins.instruction.source)) {
				const srcPt = known.get(ins.instruction.source)!;
				known.set(ins.name, {
					x: srcPt.x + ins.instruction.offset[0],
					y: srcPt.y + ins.instruction.offset[1]
				});
				console.log('direct offset');
			}
		} else if (ins.instruction.type === 'between') {
			if (
				+known.has(ins.name) +
				+known.has(ins.instruction.points.first) +
				+known.has(ins.instruction.points.last) !==
				2
			) {
				continue;
			}
			const pt = ins.instruction.points;
			if (!known.get(ins.name)) {
				// do normal
				known.set(ins.name, {
					x: (known.get(pt.first)!.x + known.get(pt.last)!.x) / 2,
					y: (known.get(pt.first)!.y + known.get(pt.last)!.y) / 2
				});
				console.log('direct between');
				results = true;
			} else if (!known.get(pt.first)) {
				known.set(pt.first, {
					x: 2 * known.get(ins.name)!.x - known.get(pt.last)!.x,
					y: 2 * known.get(ins.name)!.y - known.get(pt.last)!.y
				});
				console.log('first inverse between');
				results = true;
			} else if (!known.get(pt.last)) {
				known.set(pt.last, {
					x: 2 * known.get(ins.name)!.x - known.get(pt.first)!.x,
					y: 2 * known.get(ins.name)!.y - known.get(pt.first)!.y
				});
				console.log('last inverse between');
				results = true;
			}
		} else if (ins.instruction.type === 'direct') {
			known.set(ins.name, {
				x: ins.instruction.coords[0],
				y: ins.instruction.coords[1]
			});
			console.log('direct');
		}
	}
}

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input = data.trim().split('\n');

	// Parse input
	input
		.filter((pt) => pt.includes(' is at '))
		.forEach((pt) => {
			const instructions = pt.split(' ');
			const coords = instructions[3].split(',').map(Number);
			points.push({
				name: pt.split(' is at ')[0],
				location: { x: +coords[0], y: +coords[1] },
				involved: [pt.split(' ')[0]],
				instruction: {
					type: 'direct',
					coords
				}
			});
			// 		known.set(instructions[0], { x: +coords[0], y: +coords[1] });
			allPoints.add(instructions[0]);
		});
	input
		.filter((pt) => pt.includes(' from '))
		.forEach((pt) => {
			const instructions = pt.split(' ');
			const instruction = {
				type: 'offset',
				source: instructions[4],
				offset: instructions[2].split(',').map(Number)
			};
			points.push({
				name: instructions[0],
				instruction,
				involved: [instructions[0], instructions[4]]
			});
			allPoints.add(instructions[0]);
			allPoints.add(instructions[4]);
		});
	input
		.filter((pt) => pt.includes(' is between '))
		.forEach((pt) => {
			const instructions = pt.split(' ');
			const instruction = {
				type: 'between',
				points: { first: instructions[3], last: instructions[5] }
			};
			points.push({
				name: instructions[0],
				instruction,
				involved: [instructions[0], instructions[3], instructions[5]]
			});
			allPoints.add(instructions[0]);
			allPoints.add(instructions[3]);
			allPoints.add(instructions[5]);
		});
	let prevRun = 0;
	while (true) {
		const unmatched = [...allPoints]
			.filter((pt) => ![...known.keys()].includes(pt))
			.toSorted((a, b) => a.localeCompare(b));

		if (unmatched.length === prevRun) break;
		if (unmatched.length === 0) {
			break;
		}
		// try first one
		for (const pt of [...allPoints]) {
			try {
				materialize(pt);
			} catch (err) { }
		}
		console.log(unmatched.length);
		prevRun = unmatched.length;
	}

	console.log(known.get('X'));
});
