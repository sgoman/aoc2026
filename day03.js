'use strict'

const parseInput = input => input.split('\n').map(l => l.split(''))

const solve = (isPart2, input) => {
    return input
}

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
    return solve(true, parseInput(input))
}

module.exports = { part1, part2 }
