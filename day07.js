'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => input.split('\n').map(l => l.split(' '))

const solve = (isPart2, input) => {
    const known = new Map()
    let shovel = null

    const mid = (a, b) => {
        if (!known.has(a) || !known.has(b)) return null
        const [ar, ac] = known.get(a)
        const [br, bc] = known.get(b)
        return [Math.floor((ar + br) / 2), Math.floor((ac + bc) / 2)]
    }

    const relative = (from, pos) => {
        if (!known.has(from)) return null
        const [r, c] = known.get(from)
        return [r + pos[0], c + pos[1]]
    }

    for (let i = input.length - 1; i >= 0; i--) {
        const parts = input[i]
        if (parts.includes('at')) {
            const pos = parts[3].match(/-?\d+/g).map(Number)
            known.set(parts[0], pos)
            input.splice(i, 1)
        } else if (parts[0] === 'SHOVEL') {
            if (parts.includes('and')) {
                shovel = () => mid(parts[3], parts[5])
            } else {
                const pos = parts[2].match(/-?\d+/g).map(Number)
                shovel = () => relative(parts[4], pos)
            }
            input.splice(i, 1)
        }
    }

    let changed = true
    while (changed && shovel() === null) {
        changed = false
        for (let i = input.length - 1; i >= 0; i--) {
            const parts = input[i]
            if (parts.includes('and')) {
                const res = mid(parts[3], parts[5])
                if (res !== null) {
                    known.set(parts[0], res)
                    changed = true
                    input.splice(i, 1)
                }
            } else {
                const pos = parts[2].match(/-?\d+/g).map(Number)
                const res = relative(parts[4], pos)
                if (res !== null) {
                    known.set(parts[0], res)
                    changed = true
                    input.splice(i, 1)
                }
            }
        }
    }

    return shovel().join(',')
}

const part1 = input => {
    return solve(false, parseInput(input))
}

const part2 = input => {
    return solve(true, parseInput(input))
}

module.exports = { part1, part2 }
