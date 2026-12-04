'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => input.replaceAll("?", ".").split('\n')

const fill = (str, len) => {
    while (str.length < len) str += str
    return str.substring(0, len)
}

function* permutations(chars, maxLength) {
    function* build(prefix, remaining, missing) {
        if (missing.size > remaining) return

        if (remaining === 0) {
            yield prefix
            return
        }

        for (const c of chars) {
            const wasMissing = missing.delete(c)

            yield* build(prefix + c, remaining - 1, missing)

            if (wasMissing) missing.add(c)
        }
    }

    for (let len = chars.length; len <= maxLength; len++) {
        yield* build("", len, new Set(chars))
    }
}

const solve = (isPart2, input) => {
    return input
}

const part1 = input => {
    let score = 0

    for (const line of parseInput(input)) {
        console.log({line})
        const check = new RegExp("^" + line, "g")
        const cols = [...new Set(line.replaceAll(".", "").split('')).values()]
        console.log({cols})
        if (cols.length === 0) {
            score++
            continue
        }
        for (const t of permutations(cols, line.length)) {
            if (fill(t, line.length).match(check)) {
                score += t.length
                console.log({t, score})
                break
            }
        }
    }

    return score
}

const minInstructions = barcode => {
    const known = [...barcode.entries()].filter(f => f[1] != '?')

    for (let n = 1; n <= barcode.length; n++) {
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

const part2 = input => {
    const code = input.trim().split("\n").join('').split('')

    return minInstructions(code)
}

module.exports = { part1, part2 }
