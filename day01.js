'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => input.split('\n').map(Number)

const solve = input => {
    input = parseInput(input)
    const freqs = new Map()
    for (let i = 0; i < input.length; i++)
        freqs.set(input[i], (freqs.get(input[i]) || 0) + 1)
    const sorted = [...freqs.entries()].toSorted((a, b) => b[1] - a[1])
    const most = sorted.slice(0, 3).reduce((acc, cur) => acc * cur[0], 1)
    const least = sorted.slice(sorted.length - 3, sorted.length).reduce((acc, cur) => acc * cur[0], 1)
    return [most, least]
}

const part1 = input => solve(input)[0]

const part2 = input => solve(input)[1]

module.exports = { part1, part2 }
