import * as fs from 'fs';

const points: {
	name: string;
	known?: boolean;
	instruction?: any;
	location?: { x: number; y: number };
}[] = [];

function getPointsCoordinates(point: string): { x: number; y: number } {
	const pt = points.find((p) => p.name === point)!;
	console.log({ point, pt });
	if (pt.known) {
		return pt.location!;
	}
	if (pt.instruction.type === 'offset') {
		const sourceLoc = getPointsCoordinates(pt.instruction.source);
		pt.location = {
			x: sourceLoc.x + pt.instruction.offset[0],
			y: sourceLoc.y + pt.instruction.offset[1]
		};
		pt.known = true;
		return pt.location;
	}
	if (pt.instruction.type === 'between') {
		const firstLoc = getPointsCoordinates(pt.instruction.points.first);
		const secondLoc = getPointsCoordinates(pt.instruction.points.last);
		pt.location = {
			x: Math.floor((firstLoc.x + secondLoc.x) / 2),
			y: Math.floor((firstLoc.y + secondLoc.y) / 2)
		};
		pt.known = true;
		return pt.location;
	}
	return { x: 0, y: 0 };
}

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input = data.trim().split('\n');

	// Parse input
	input
		.filter((pt) => pt.includes(' is at '))
		.forEach((pt) => {
			const coords = pt.split(' is at ')[1].split(',');
			points.push({
				name: pt.split(' is at ')[0],
				known: true,
				location: { x: +coords[0], y: +coords[1] }
			});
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
			points.push({ name: instructions[0], known: false, instruction });
		});
	input
		.filter((pt) => pt.includes(' is between '))
		.forEach((pt) => {
			const instructions = pt.split(' ');
			const instruction = {
				type: 'between',
				points: { first: instructions[3], last: instructions[5] }
			};
			points.push({ name: instructions[0], known: false, instruction });
		});
	console.log(getPointsCoordinates('SHOVEL'));
});
