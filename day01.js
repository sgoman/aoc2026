'use strict'

const parseInput = input => input.split('\n').map(Number)

const solve = input => {
    const freqs = new Map()

    for (let i = 0; i < input.length; i++)
        freqs.set(input[i], (freqs.get(input[i]) || 0) + 1)

    const product = arr => arr.reduce((acc, cur) => acc * cur[0], 1)
    const descending = [...freqs.entries()].sort((a, b) => b[1] - a[1])
    const most = product(descending.slice(0, 3))
    const least = product(descending.slice(-3))

    return [most, least]
}

const part1 = input => solve(parseInput(input))[0]

const part2 = input => solve(parseInput(input))[1]

module.exports = { part1, part2 }
