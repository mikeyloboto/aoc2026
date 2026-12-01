import * as fs from "fs";

fs.readFile("input", "utf-8", (err, data) => {
	if (err) return;
	const input: number[] = data
		.trim()
		.split(/\n/g)
		.map((a) => +a);
	const res: { num: number; cnt: number }[] = [];
	for (const val of input) {
		const fnd = res.find((r) => r.num === val);
		if (fnd) fnd.cnt += 1;
		else res.push({ num: val, cnt: 1 });
	}
	console.log(
		res
			.sort((a, b) => b.cnt - a.cnt)
			.slice(0, 3)
			.reduce((a, v) => a * v.num, 1),
	);
});
