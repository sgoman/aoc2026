'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => input.split('\n').reduce((acc, line, i) => {
	let t
	switch(i) {
		case 2: t = line.match(/\d+/g).map(Number)[0];break
		case 1: t = line.match(/\d+/g).map(Number)[0];break
		case 0: t = line.split(' ')[1].trim()
	}
	acc[i] = t
	return acc
}, ['', 0, 0])

const calcIndex = (target, len) => {
	while (true) {
		if (target < len) return target

		let lo = -1, hi = 1e8
		while (hi - lo > 1) {
			const m = Math.floor((lo + hi) / 2)
			const limit = len + Math.floor(m * (m + 1) / 2) + m
			if (limit >= target) {
				hi = m
			} else {
				lo = m
			}
		}
		const a = len + Math.floor(hi * (hi + 1) / 2)
		target = 2 * hi + a - target
	}
}

const solve = (isPart2, input) => {
	let [seed, start, len] = parseInput(input)
	const l = seed.length

	if (isPart2) start += 100000000000000

	let p = ""
	for (let r = start - 1; r < start - 1 + len; r++) {
		p += seed[calcIndex(r, l)]
	}
	return p

	const L = start + len

	for (let N = 1; seed.length < L; N++) {
		seed += seed.substring(N - 1, N + N - 1).split('').reverse().join('')
		console.log({N, seed})
	}

	return seed.substring(start - 1, L - 1)
}

const part1 = input => {
    return solve(false, input)
}

const part2 = input => {
    return solve(true, input)
}

module.exports = { part1, part2 }
