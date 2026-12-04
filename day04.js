'use strict'

const solve = code => {
    const known = [...code.split('').entries()].filter(f => f[1] != '?')

    for (let n = 1; n <= code.length; n++) {
        const ins = new Map()
        let valid = true

        for (const [i, c] of known) {
            const pos = i % n

            if (ins.has(pos) && ins.get(pos) != c) {
                valid = false
                break
            }

            ins.set(pos, c)
        }

        if (valid) return n
    }

    return null
}

const part1 = input => input
    .split("\n")
    .reduce((score, line) => score + solve(line), 0)

const part2 = input => solve(input.trim().split("\n").join(''))

module.exports = { part1, part2 }
