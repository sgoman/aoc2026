'use strict'

const parseInput = input => input.split('\n').map(l => l.split(''))

const solve = (input, part) => {
    const grid = parseInput(input)
    const trees = []
    let squares = 0

    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === '#') trees.push([r, c])
        }
    }

    for (let i = 0; i < trees.length - 3; i++) {
        const [r, c] = trees[i]
        for (let j = i + 1; j < trees.length; j++) {
            const [nr, nc] = trees[j]
            const dr = nr - r
            const dc = nc - c
            if (dc <= 0 || (part === 1 && dr !== 0)) continue
            if (grid[r + dc]?.[c - dr] === '#' && grid[nr + dc]?.[nc - dr] === '#') squares++
        }
    }

    return squares
}

const part1 = input => solve(input, 1)

const part2 = input => solve(input, 2)

module.exports = { part1, part2 }
