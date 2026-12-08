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

const solve = (isPart2, input) => {
	let [seed, start, len] = parseInput(input)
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
