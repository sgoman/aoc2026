'use strict'

const pattern = "roygbv"

const parseInput = input => input.trim().split('')

const part1 = input => {
	const l = pattern.length
	let dist = 0

	for (const c of parseInput(input)) {
		const tmp = (pattern.indexOf(c) + l - (dist % l)) % l
		dist += (tmp === 0) ? l : tmp
	}

	return dist
}

const part2 = input => {
	const instructions = parseInput(input)
	const l = pattern.length
	const counts = Array(l).fill(0)
	let dist = 0

	for (const c of instructions)
		counts[pattern.indexOf(c)]++

	for (let remaining = instructions.length; remaining > 0; remaining--) {
		for (let step = l; step > 0; step--) {
			const i = (dist + step) % l
			if (counts[i] > 0) {
				counts[i]--
				dist += step
				break
			}
		}
	}

	return dist
}

module.exports = { part1, part2 }
