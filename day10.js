'use strict'

const { fourWayDeltas, gridCells, getSurrounding, gridClone } = require('./utils.js')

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

const broadcastSearch = grid => {
    const cells = gridCells(grid).filter(cell => cell.value !== '#')
    const indices = grid.map(row => row.map(() => -1))
    cells.forEach(({row, col}, i) => { indices[row][col] = i })

    const moves = cells.map(({row, col}, i) => fourWayDeltas.map(([dr, dc]) => {
        const next = indices[row + dr]?.[col + dc] ?? -1
        return next === -1 ? i : next
    }))
    const start = cells.flatMap(({value}, i) => value === '@' ? [i] : [])
    if (!start.length) return 0

    const robots = start.map(position => {
        const reachable = [position]
        const local = new Map([[position, 0]])
        for (let head = 0; head < reachable.length; head++) {
            for (const next of moves[reachable[head]]) {
                if (local.has(next)) continue
                local.set(next, reachable.length)
                reachable.push(next)
            }
        }

        const steps = reachable.map(cell => moves[cell].map(next => local.get(next)))
        const reverse = steps.map(() => fourWayDeltas.map(() => []))
        steps.forEach((next, from) => next.forEach((to, direction) => reverse[to][direction].push(from)))
        const goals = reachable.flatMap((cell, i) => cells[cell].value === 'S' ? [i] : [])
        return { steps, reverse, goals }
    })

    const impossible = () => { throw new Error('No broadcast sequence can move all robots into shelters') }
    if (robots.some(robot => !robot.goals.length)) impossible()

    // Keep exact reverse-BFS tables for subsets, rather than the full product.
    const maxPatternStates = 2 ** 21
    const maxTotalStates = 2 ** 23
    const groups = robots.map((_, i) => [i])
    let total = robots.reduce((sum, robot) => sum + robot.steps.length, 0)
    for (let i = 0; i < robots.length; i++) {
        for (let j = i + 1; j < robots.length; j++) {
            const states = robots[i].steps.length * robots[j].steps.length
            if (states > maxPatternStates || total + states > maxTotalStates) continue
            groups.push([i, j])
            total += states
        }
    }

    const patterns = groups.map(group => {
        let states = 1
        const strides = group.map(index => {
            const stride = states
            states *= robots[index].steps.length
            return stride
        })
        const distances = new Int32Array(states).fill(-1)
        const queue = new Uint32Array(states)
        let tail = 0
        const seed = (depth, key) => {
            if (depth === group.length) {
                distances[key] = 0
                queue[tail++] = key
                return
            }
            for (const goal of robots[group[depth]].goals) seed(depth + 1, key + goal * strides[depth])
        }
        seed(0, 0)
        const positions = new Array(group.length)
        let distance
        let direction
        const visit = (depth, key) => {
            if (depth === group.length) {
                if (distances[key] !== -1) return
                distances[key] = distance + 1
                queue[tail++] = key
                return
            }
            for (const previous of robots[group[depth]].reverse[positions[depth]][direction]) {
                visit(depth + 1, key + previous * strides[depth])
            }
        }
        for (let head = 0; head < tail; head++) {
            const key = queue[head]
            distance = distances[key]
            group.forEach((index, i) => {
                positions[i] = Math.floor(key / strides[i]) % robots[index].steps.length
            })
            for (direction = 0; direction < fourWayDeltas.length; direction++) visit(0, 0)
        }
        return { group, strides, distances }
    })

    patterns.sort((a, b) => b.distances[0] - a.distances[0])
    if (patterns.some(pattern => pattern.distances[0] === -1)) impossible()
    const fullPattern = patterns.find(pattern => pattern.group.length === robots.length)
    if (fullPattern) return fullPattern.distances[0]

    // Every projected distance is a lower bound, so IDA* remains optimal.
    const estimate = (positions, cutoff = Infinity) => {
        let result = 0
        for (const { group, strides, distances } of patterns) {
            const key = group.reduce((sum, index, i) => sum + positions[index] * strides[i], 0)
            const distance = distances[key]
            if (distance === -1) return Infinity
            result = Math.max(result, distance)
            if (result > cutoff) break
        }
        return result
    }
    const initial = robots.map(() => 0)
    let bound = estimate(initial)
    const path = new Set()
    let seen
    const search = (positions, distance) => {
        const remaining = estimate(positions, bound - distance)
        if (distance + remaining > bound) return distance + remaining
        if (remaining === 0) return -1
        const key = positions.join(',')
        if (path.has(key) || (seen.get(key) ?? Infinity) <= distance) return Infinity
        if (seen.size < 100000) seen.set(key, distance)
        path.add(key)
        let nextBound = Infinity
        for (let direction = 0; direction < fourWayDeltas.length; direction++) {
            const next = positions.map((position, i) => robots[i].steps[position][direction])
            const result = search(next, distance + 1)
            if (result === -1) return -1
            nextBound = Math.min(nextBound, result)
        }
        path.delete(key)
        return nextBound
    }
    while (bound !== Infinity) {
        seen = new Map()
        const nextBound = search(initial, 0)
        if (nextBound === -1) return bound
        bound = nextBound
    }
    impossible()
}

const solve = (isPart2, input) => {
    let cost = 1
    for (const maze of input) {
        if (isPart2) {
            cost *= broadcastSearch(maze)
            continue
        }

        const bots = gridCells(maze).filter(f => f.value === '@')
        const shelters = gridCells(maze).filter(f => f.value === 'S')

        const filled = bfs(gridClone(maze), shelters)
        let sum = 0

        for (const bot of bots)
            sum += filled[bot.row][bot.col]

        cost *= sum
    }
    return cost
}

const part1 = input => solve(false, parseInput(input))
const part2 = input => solve(true, parseInput(input))

module.exports = { part1, part2 }
