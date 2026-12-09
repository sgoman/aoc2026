'use strict'

const { fourWayDeltas, gridCells, gridToString } = require('./utils.js')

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

const fillCircuit = grid => {
    const wires = {'|': 5, '-': 10, 'F': 6, '7': 12, 'L': 3, 'J': 9}
    const cells = gridCells(grid).filter(cell => cell.value !== '#')
    const indices = grid.map(row => row.map(() => -1))
    cells.forEach((cell, i) => { indices[cell.row][cell.col] = i })
    const neighbours = cells.map(({row, col}) => fourWayDeltas.map(([dr, dc]) =>
        indices[row + dr]?.[col + dc] ?? -1))
    const initial = cells.map(({value}) => value === '.' ? Object.values(wires) : [wires[value]])

    const search = domains => {
        let changed = true

        while (changed) {
            changed = false

            for (let i = 0; i < cells.length; i++) {
                const remaining = domains[i].filter(mask => neighbours[i].every((next, direction) => {
                    const connected = !!(mask & (1 << direction))
                    return next === -1 ? !connected : domains[next].some(other =>
                        !!(other & (1 << ((direction + 2) % 4))) === connected)
                }))
                if (!remaining.length) return null
                if (remaining.length !== domains[i].length) changed = true
                domains[i] = remaining
            }

            const parent = cells.map((_, i) => i)
            const sizes = cells.map(() => 1)
            const root = i => {
                while (parent[i] !== i) {
                    parent[i] = parent[parent[i]]
                    i = parent[i]
                }
                return i
            }
            const forced = domains.map(domain => domain.reduce((a, b) => a & b))

            for (let i = 0; i < cells.length; i++) {
                for (const direction of [1, 2]) {
                    if (!(forced[i] & (1 << direction))) continue
                    const next = neighbours[i][direction]
                    const a = root(i), b = root(next)
                    if (a === b) {
                        if (sizes[a] < cells.length) return null
                    } else {
                        parent[b] = a
                        sizes[a] += sizes[b]
                    }
                }
            }

            // An optional edge within a forced path would close a premature loop.
            for (let i = 0; i < cells.length; i++) {
                if (sizes[root(i)] === cells.length) continue
                const remaining = domains[i].filter(mask => neighbours[i].every((next, direction) =>
                    next === -1 || !(mask & (1 << direction)) ||
                    (forced[i] & (1 << direction)) || root(i) !== root(next)))
                if (!remaining.length) return null
                if (remaining.length !== domains[i].length) changed = true
                domains[i] = remaining
            }
        }

        const reached = new Set([0])
        for (const i of reached) {
            neighbours[i].forEach((next, direction) => {
                if (next !== -1 && domains[i].some(mask => mask & (1 << direction))) reached.add(next)
            })
        }
        if (reached.size !== cells.length) return null

        let choice = -1
        for (let i = 0; i < cells.length; i++) {
            if (domains[i].length > 1 && (choice === -1 || domains[i].length < domains[choice].length)) {
                choice = i
            }
        }
        if (choice === -1) return domains

        for (const mask of domains[choice]) {
            const branch = domains.slice()
            branch[choice] = [mask]
            const result = search(branch)
            if (result) return result
        }
        return null
    }

    const result = cells.length ? search(initial) : null
    if (!result) throw new Error('No single connected circuit fills the grid')
    cells.forEach(({row, col}, i) => {
        grid[row][col] = Object.keys(wires).find(wire => wires[wire] === result[i][0])
    })
    return grid
}

const part2 = input => {
    const grid = fillCircuit(parseInput(input.trim()))
    console.log(gridToString(grid))
    return totalPrize(grid)
}

module.exports = { part1, part2 }
