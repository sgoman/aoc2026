'use strict'

const parseInput = input => input.split('\n').reduce((acc, line, i) => {
	switch(i) {
		case 2: acc[i] = line.match(/\d+/g).map(Number)[0];break
		case 1: acc[i] = line.match(/\d+/g).map(Number)[0];break
		case 0: acc[i] = line.split(' ')[1].trim()
	}

	return acc
}, ['', 0, 0])

const calcIndex = (target, len) => {
	while (true) {
		let lo = -1, hi = 1e8

		if (target < len) return target

		while (hi - lo > 1) {
			const m = Math.floor((lo + hi) / 2)
			const limit = len + Math.floor(m * (m + 1) / 2) + m
			if (limit >= target) {
				hi = m
			} else {
				lo = m
			}
		}

		target = 2 * hi + (len + Math.floor(hi * (hi + 1) / 2)) - target
	}
}

const solve = (isPart2, input) => {
	let [seed, start, len] = parseInput(input)

	if (isPart2) start += 100000000000000

	let p = "", l = seed.length, L = start - 1 + len

	for (let r = start - 1; r < L; r++) p += seed[calcIndex(r, l)]

	return p
}

const part1 = input => solve(false, input)

const part2 = input => solve(true, input)

module.exports = { part1, part2 }
