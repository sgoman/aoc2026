'use strict'

const { fourWayDeltas, getSurrounding, gridCells, gridToString } = require('./utils.js')

const parseInput = input => input.split('\n').map(l => l.split(''))

const baseCosts = {'|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13}

const cost = (r, c, t) => (1 + r + c * 1000) * baseCosts[t]

const getNeighbours = (grid, r, c) => {
    let N = ''
    N += (r === 0)                  ? '#' : grid[r - 1][c]
    N += (c === grid[r].length - 1) ? '#' : grid[r][c + 1]
    N += (r === grid.length - 1)    ? '#' : grid[r + 1][c]
    N += (c === 0)                  ? '#' : grid[r][c - 1]
    return N
}

const tests = {
    'F': [
        ['JL-#', 'J7-.', '|.JL', '#|J7'],
        ['JL-#.', '-7J', '|JL', '#|J7.'],
    ],
    '7': [
        ['JL-#', '#|LF', '|.JL', '-.LF'],
        ['JL-#.', '#|LF.', '|JL', '-LF'],
    ],
    'J': [
        ['|.F7', '#|LF', '#-F7', '.-FL'],
        ['|F7', '#|LF.', '#-F7.', '-FL'],
    ],
    'L': [
        ['|.F7', '.-7J', '#-F7', '#|J7'],
        ['|F7', '-7J', '#-F7.', '#|J7.'],
    ],
    '-': [
        ['#JL-.', '-7J', '#F7-.', '-FL'],
        ['#JL-', '-7J.', '#F7-', '-FL.']
    ],
    '|': [
        ['|F7', '#|FL.', '|JL', '#|J7.'],
        ['|F7.', '#|FL', '|JL.', '#|J7']
    ]
}

const place = (grid, r, c) => {
    const N = getNeighbours(grid, r, c)

    for (const k in tests) {
        if (tests[k].some(test => test.every((t, i) => t.includes(N[i])))) return k
    }

    return grid[r][c]
}

const totalPrize = grid => gridCells(grid)
    .filter(f => !['#', '.'].includes(f.value))
    .map(m => cost(m.row, m.col, m.value))
    .reduce((acc, cur) => acc + cur, 0)

const solve = (isPart2, grid) => {
    console.log(gridToString(grid))
    console.log({w: grid[0].length, h: grid.length})

    let changed = true

    while (changed) {
        changed = false

        for (const cell of gridCells(grid).filter(f => f.value === '.')) {
            const p = place(grid, cell.row, cell.col)
            if (p !== '.') {
                changed = true
                grid[cell.row][cell.col] = p
            }
        }
        console.log(gridToString(grid) + "\n")
    }

    return totalPrize(grid)
}

const part1 = input => {
    return solve(false, parseInput(input))
}

const part2 = input => {
    return solve(true, parseInput(input))
}

module.exports = { part1, part2 }
