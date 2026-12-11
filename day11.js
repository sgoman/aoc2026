'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => {
    return input.split('\n').map(l => {
        if (l.match(/if/g) !== null) {
            l = l.replace("if ", "if (") + ")"
            const parts = l.split(' ')
            l = [...parts.slice(5), ...parts.slice(0, 5)].join(' ')
        }
        return l
    })
}

const solve = (acc, input) => {
    for (const line of input) {
        eval(line)
    }
    return acc
}

const part1 = input => {
    return solve(2026, parseInput(input))
}

const part2 = input => {
    return solve(2026, parseInput(input))
}

module.exports = { part1, part2 }
