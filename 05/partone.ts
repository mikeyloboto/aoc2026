import * as fs from 'fs';

const MAX_ITER = 3;
const results = new Set<number>();

function applyOp(value: number, op: string): number {
	if (op.match(/^[0-9]+$/)) {
		return +`${value}${op}`;
	}
	if (op.includes('->')) {
		const operands = op.split('->');
		return +`${value}`.replaceAll(operands[0], operands[1]);
	}
	if (value === 0) return 0;
	if (op.startsWith('/')) {
		return Math.floor(value / +op.replace(/\//, ''));
	}
	if (op.startsWith('*')) {
		return value * +op.replace(/\*/, '');
	}
	if (op === 'bksp') {
		return value >= 10 ? Math.floor(value / 10) : 0;
	}
	if (op === 'oct') {
		return +value.toString(8);
	}
	return 0;
}

function runIterations(initVal: number, iterCount: number, ops: string[]) {
	if (iterCount >= MAX_ITER) return;
	for (const op of ops) {
		const newVal = applyOp(initVal, op);
		results.add(newVal);
		runIterations(newVal, iterCount + 1, ops);
	}
}

fs.readFile('input', 'utf-8', (err, data) => {
	if (err) return;
	const input: string[] = data
		.trim()
		.split(' ')
		.map((a) => a.replaceAll(/[\[\]]/g, ''));

	runIterations(0, 0, input);
	const res = Array.from(results).reduce((a, v) => a + v, 0);
	console.log(res);
});
