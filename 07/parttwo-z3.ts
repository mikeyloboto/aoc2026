// Ok, I give on on a real solution for now, so Z3 just for the star. Will get back to real solution later
import * as fs from 'fs';

import { init } from 'z3-solver';

const points: {
	name: string;
	instruction: any;
	location?: { x: number; y: number };
}[] = [];

fs.readFile('input', 'utf-8', async (err, data) => {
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
				instruction: {
					type: 'direct',
					coords
				}
			});
			// 		known.set(instructions[0], { x: +coords[0], y: +coords[1] });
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
				instruction
			});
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
				instruction
			});
		});

	const { Context } = await init();
	const { Solver, Optimize, Int, Real, And } = new Context('main');

	const vars = [];

	const solver = new Solver();

	// set up vars

	// go through conditions
	for (const instruction of points) {
		switch (instruction.instruction.type) {
			case 'direct':
				solver.add(
					Real.const(`${instruction.name}_X`).eq(
						instruction.instruction.coords[0]
					)
				);
				solver.add(
					Real.const(`${instruction.name}_Y`).eq(
						instruction.instruction.coords[1]
					)
				);
				break;
			case 'offset':
				solver.add(
					Real.const(`${instruction.name}_X`).eq(
						Real.const(`${instruction.instruction.source}_X`).add(
							instruction.instruction.offset[0]
						)
					)
				);
				solver.add(
					Real.const(`${instruction.name}_Y`).eq(
						Real.const(`${instruction.instruction.source}_Y`).add(
							instruction.instruction.offset[1]
						)
					)
				);
				break;
			case 'between':
				solver.add(
					Real.const(`${instruction.name}_X`)
						.mul(2.0)
						.eq(
							Real.const(`${instruction.instruction.points.first}_X`).add(
								Real.const(`${instruction.instruction.points.last}_X`)
							)
						)
				);
				solver.add(
					Real.const(`${instruction.name}_Y`)
						.mul(2.0)
						.eq(
							Real.const(`${instruction.instruction.points.first}_Y`).add(
								Real.const(`${instruction.instruction.points.last}_Y`)
							)
						)
				);
				break;
		}
	}
	// console.log(await solver.check());
	await solver.check();
	const targetVar = 'X';
	console.log(
		await solver
			.model()
			.eval(Real.const(`${targetVar}_X`))
			.toString()
	);
	console.log(
		await solver
			.model()
			.eval(Real.const(`${targetVar}_Y`))
			.toString()
	);
});
