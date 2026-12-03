'use strict'

const parseInput = input => input.split('\n').map(l => l.split(''))

const part1 = input => {
    const grid = parseInput(input)
    let squares = 0
    for (let r = 0; r < grid.length - 1; r++) {
        const trees = [...grid[r].entries()].filter(f => f[1] === "#")
        if (trees.length < 2) continue
        for (let left = 0; left < trees.length - 1; left++) {
            const lc = trees[left][0]
            for (let right = left + 1; right < trees.length; right++) {
                const rc = trees[right][0]
                const w = rc - lc
                if (r + w < grid.length && grid[r + w][lc] === '#' && grid[r + w][rc] === '#') squares++
            }
        }
    }

    return squares
}

const part2 = input => {
    const grid = parseInput(input)
    const trees = []
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === '#') trees.push([r, c])
        }
    }

    let squares = 0
    for (let i = 0; i < trees.length; i++) {
        const [r, c] = trees[i]
        for (let j = i + 1; j < trees.length; j++) {
            const [nr, nc] = trees[j]
            const dr = nr - r
            const dc = nc - c
            // Each square has exactly one clockwise edge going right and not up.
            if (dc <= 0) continue
            if (grid[r + dc]?.[c - dr] === '#' && grid[nr + dc]?.[nc - dr] === '#') squares++
        }
    }

    return squares
}

module.exports = { part1, part2 }
