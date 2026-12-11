'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseToEval = input => input.split('\n').map(l => {
    if (l.match(/if/g) !== null) {
        l = l.replace("if ", "if (") + ")"
        const parts = l.split(' ')
        l = [...parts.slice(5), ...parts.slice(0, 5)].join(' ')
    }
    return l
})

const parseToShort = input => input.split('\n').map(l => {
    const parts = l.split(' ')
    const add = parts[2] === 'acc'
    const x = add ? Number(parts[4]) : Number(parts[2])
    const [cond, y] = parts.length > 5 ? [parts[7], Number(parts[8])] : [null, 0]
    return [add, x, cond, y]
})

const merge = ranges => {
    const merged = []
    for (const [a, b] of ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]))
        if (merged.length && a <= merged[merged.length - 1][1] + 1) {
            merged[merged.length - 1] = [merged[merged.length - 1][0], Math.max(b, merged[merged.length - 1][1])]
        } else {
            merged.push([a, b])
        }
    return merged
}

const part1 = input => {
    const lines = parseToEval(input)
    let acc = 2026
    for (const line of lines) eval(line)
    return acc
}

const part2 = input => {
    const data = parseToShort(input)
    const bound = 1e30
    let ranges = [[2026, 2026]]

    for (const [add, x, cond, y] of data.reverse()) {
        let [lo, hi] = [-bound, bound]
        if (cond === '<') hi = y - 1
        if (cond === '>') lo = y + 1

        const found = []
        for (const [a, b] of ranges) {
            const [pa, pb] = add ? [a - x, b - x] : [x - b, x - a]
            if (Math.max(pa, lo) <= Math.min(pb, hi)) found.push([Math.max(pa, lo), Math.min(pb, hi)])
            if (cond === '<' && Math.max(a, y) <= b) found.push([Math.max(a, y), b])
            if (cond === '>' && a <= Math.min(b, y)) found.push([a, Math.min(b, y)])
        }
        ranges = merge(found)
    }

    return ranges.reduce((acc, [a, b]) => acc + b - a + 1, 0)
}

module.exports = { part1, part2 }
