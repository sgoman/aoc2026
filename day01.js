'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => {
    return input.split('\n').map(Number)
}

const solve = (isPart2, input) => {
    return input
}

const part1 = input => {
    const freqs = new Map()
    input = parseInput(input)
    for (let i = 0; i < input.length; i++)
        freqs.set(input[i], (freqs.get(input[i]) || 0) + 1)
    const best = [...freqs.entries()].toSorted((a, b) => b[1] - a[1]).slice(0, 3)
    return best.slice(0, 3).reduce((acc, cur) => acc * cur[0], 1)
}

const part2 = input => {
    const freqs = new Map()
    input = parseInput(input)
    for (let i = 0; i < input.length; i++)
        freqs.set(input[i], (freqs.get(input[i]) || 0) + 1)
    const best = [...freqs.entries()].toSorted((a, b) => b[1] - a[1])
    return best.slice(best.length - 3, best.length).reduce((acc, cur) => acc * cur[0], 1)
}

module.exports = { part1, part2 }
