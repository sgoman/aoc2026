'use strict'

const { gridCells, gridTranspose, gridFlipCols, gridFlipRows, gridClone } = require('./utils.js')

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

    let grid = []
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

    if (!isPart2) return grid[Math.floor(grid.length / 2)][Math.floor(grid[0].length / 2)]

    for (let rot = 0; rot < 3; rot++) {
        for (let flip = 0; flip < 4; flip++) {
            let tmp = gridClone(grid)
            switch(flip) {
                case 3: tmp = gridFlipRows(gridFlipCols(tmp)); break
                case 2: tmp = gridFlipRows(tmp); break
                case 1: tmp = gridFlipCols(tmp); break
            }
            const o = orientation(tmp)
            console.log({rot, flip, o})
            if (o !== false) return o.join(',')
        }
        grid = gridTranspose(grid)
    }
}

const orientation = grid => {
    const positions = gridCells(grid).filter(f => [1, 2, 3].includes(f.value)).sort((a, b) => a.value - b.value)
    console.log({positions})
    const minRow = Math.min(...positions.map(p => p.row))
    const maxRow = Math.max(...positions.map(p => p.row))
    const minCol = Math.min(...positions.map(p => p.col))
    const maxCol = Math.max(...positions.map(p => p.col))
    if (positions[1].row === minRow && positions[1].col === maxCol
        && positions[0].row === minRow + 18 && positions[0].col === minCol
        && positions[2].row === maxRow && positions[2].col === minCol + 5
    ) {
        console.log("ID 2 is correct!")
        const offsetRow = 29 - minRow
        const offsetCol = 59 - maxCol
        const target = gridCells(grid).filter(f => f.value === 2026)[0]
        return [target.row + offsetRow, target.col + offsetCol]
    }
    return false
}

const part1 = input => {
    return solve(false, parseInput(input))
}

const part2 = input => {
    return solve(true, parseInput(input))
}

module.exports = { part1, part2 }
