'use strict'

const parseInput = input => input.split('\n').map(Number)

const solve = input => {
    const freqs = new Map()

    for (let i = 0; i < input.length; i++)
        freqs.set(input[i], (freqs.get(input[i]) || 0) + 1)

    const descending = [...freqs.entries()]
        .toSorted((a, b) => b[1] - a[1])
    const most = descending
        .slice(0, 3)
        .reduce((acc, cur) => acc * cur[0], 1)
    const least = descending
        .slice(descending.length - 3, descending.length)
        .reduce((acc, cur) => acc * cur[0], 1)

    return [most, least]
}

const part1 = input => solve(parseInput(input))[0]

const part2 = input => solve(parseInput(input))[1]

module.exports = { part1, part2 }
