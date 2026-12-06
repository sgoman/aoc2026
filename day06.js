'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => input.split('\n').map(l => l.match(/\d+/g).map(Number))

const solve = (isPart2, input) => {
    const nodes = new Map()
    for (const def of input) {
        const root = def.shift()
        const links = nodes.get(root) || new Set()
        nodes.set(root, new Set([...links, ...(new Set(def))]))
        for (const bulb of def) {
            const l = nodes.get(bulb) || new Set()
            nodes.set(bulb, new Set([...l, ...(new Set([root]))]))
        }
    }

    const corners = [...nodes.entries()].map(([root, links]) => [root, [...links]]).filter(f => f[1].length == 2)
    const edges = [...nodes.entries()].map(([root, links]) => [root, [...links]]).filter(f => f[1].length == 3)
    const inners = [...nodes.entries()].map(([root, links]) => [root, [...links]]).filter(f => f[1].length == 4)
    const outers = [...nodes.entries()].map(([root, links]) => [root, [...links]]).filter(f => f[1].length < 4)
    const all = [...nodes.entries()].map(([root, links]) => [root, [...links]])

    const grid = []
    const placed = new Set()
    const width = Math.sqrt(nodes.size)
    let r = 0, c = 0

    let row = []
    row.push(corners[0][0])
    placed.add(corners[0][0])

    while (++c < width - 1) {
        const [n] = edges.filter(f => !placed.has(f[0]) && f[1].includes(row[c - 1]))[0]
        row.push(n)
        placed.add(n)
    }
    const [rightCorner] = corners.filter(f => !placed.has(f[0]) && f[1].includes(row[c - 1]))[0]
    row.push(rightCorner)
    placed.add(rightCorner)
    grid.push(row)

    for (r = 1; r < width; r++) {
        row = []
        for (c = 0; c < width; c++) {
            const upper = grid[r - 1][c]
            if (c == 0) {
                const [e] = outers.filter(f => !placed.has(f[0]) && f[1].includes(upper))[0]
                row.push(e)
                placed.add(e)
            } else {
                const l = row[c - 1]
                const [p] = all.filter(f => !placed.has(f[0]) && f[1].includes(upper) && f[1].includes(row[c - 1]))[0]
                row.push(p)
                placed.add(p)
            }
        }
        grid.push(row)
    }

    return grid[Math.floor(grid.length / 2)][Math.floor(grid[0].length / 2)]
}

const part1 = input => {
    return solve(false, parseInput(input))
}

const part2 = input => {
    return solve(true, parseInput(input))
}

module.exports = { part1, part2 }
