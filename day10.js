'use strict'

const { fourWayDeltas, gridCells, gridToString, getSurrounding, gridClone } = require('./utils.js')

const parseInput = input => input.trim().split('\n\n').map(block => block.split('\n').map(line => line.split('')))

const bfs = (grid, shelters) => {
    const pos = (r, c) => `${r},${c}`
    const seen = new Set()
    const q = []

    for (const shelter of shelters)
        q.push([shelter.row, shelter.col, 0])
    
    while (q.length) {
        const [r, c, d] = q.shift()
        const h = pos(r, c)
        if (!seen.has(h)) {
            seen.add(h)
            grid[r][c] = d
            for (const n of getSurrounding(grid, r, c, fourWayDeltas)) {
                if ("@S.".includes(n.tile)) q.push([n.row, n.col, d + 1])
            }
        }
    }

    return grid
}

const solve = (isPart2, input) => {
    let cost = 1
    for (const maze of input) {
        console.log(gridToString(maze))
        const bots = gridCells(maze).filter(f => f.value === '@')
        const shelters = gridCells(maze).filter(f => f.value === 'S')
        console.log({bots, shelters})

        const filled = bfs(gridClone(maze), shelters)
        let sum = 0

        for (const bot of bots) {
            const v = filled[bot.row][bot.col]
            console.log({bot, v})
            sum += v
        }

        cost *= sum
    }
    return cost
}

const part1 = input => {
    return solve(false, parseInput(input))
}

const part2 = input => {
    return solve(true, parseInput(input))
}

module.exports = { part1, part2 }
