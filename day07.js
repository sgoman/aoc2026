'use strict'

// const { fourWayDeltas } = require('./utils.js')

const parseInput = input => input.split('\n').map(l => l.split(' '))

const solve = (isPart2, input) => {
    const known = new Map()
    let shovel = null
    let mark = null

    const mid = (a, b) => {
        if (!known.has(a) || !known.has(b)) return null
        const [ar, ac] = known.get(a)
        const [br, bc] = known.get(b)
        return [Math.floor((ar + br) / 2), Math.floor((ac + bc) / 2)]
    }

    const turn = (center, point) => {
        return [center[0] + (center[0] - point[0]), center[1] + (center[1] - point[1])]
    }

    const relative = (from, pos) => {
        if (!known.has(from)) return null
        const [r, c] = known.get(from)
        return [r + pos[0], c + pos[1]]
    }

    const move = (origin, offset) => {
        return [origin[0] + (offset[0] * -1), origin[1] + (offset[1] * -1)]
    }

    /*
    console.log("0, 0 turn 5, 0: " + turn([0, 0], [5, 0]))
    console.log("-5, 0 turn 5, 0: " + turn([-5, 0], [5, 0]))
    console.log("5, 0 turn 0, 0: " + turn([5, 0], [0, 0]))
    */


    console.log({inputSize: input.length})
    // console.log({blockers: input.filter(f => f.includes('X') || f.includes('SHOVEL')).map(l => l.join(' '))})
    const defs = input.map(p => p[0])
    // console.log({noDefinition: input.filter(f => f.includes('and') && (!defs.includes(f[3]) || !defs.includes(f[5]))).map(l => l.join(' '))})
    const multi = [...defs.reduce((acc, cur) => {
        acc.set(cur, (acc.get(cur) || 0) + 1)
        return acc
    }, new Map()).entries()].filter(([k, v]) => v > 1).sort((a, b) => b[1] - a[1])
    console.log({multi})
    const multiKeys = multi.map(m => m[0])

    const synonyms = input.map(p => [p[0], p.slice(1).join(' ')]).reduce((acc, [k, v]) => {
        const s = acc.get(v) || []
        acc.set(v, [...s, k])
        return acc
    }, new Map())
    for (const [k, v] of synonyms.entries()) {
        if (v.length === 1) synonyms.delete(k)
    }
    const synVals = [...synonyms.values()]

    const processSyns = (k, v) => {
        const containers = synVals.filter(s => s.includes(k)).map(m => m.filter(f => f !== k)[0])
        for (const c of containers)
            if (!known.has(c)) known.set(c, v)
    }

    const update = (k, v) => {
        known.set(k, v)
        processSyns(k, v)
    }


    for (let i = input.length - 1; i >= 0; i--) {
        const parts = input[i]
        if (parts.includes('at')) {
            const pos = parts[3].match(/-?\d+/g).map(Number)
            update(parts[0], pos)
            input.splice(i, 1)
        } else if (parts[0] === 'SHOVEL') {
            if (parts.includes('and')) {
                shovel = () => mid(parts[3], parts[5])
            } else {
                const pos = parts[2].match(/-?\d+/g).map(Number)
                shovel = () => relative(parts[4], pos)
            }
            input.splice(i, 1)
        } else if (parts[0] === 'X') {
            console.log(parts.join(' '))
            if (parts.includes('and')) {
                mark = () => mid(parts[3], parts[5])
            } else {
                const pos = parts[2].match(/-?\d+/g).map(Number)
                mark = () => relative(parts[4], pos)
            }
            input.splice(i, 1)
        }
    }

    console.log({synonyms})
    console.log({inputSize: input.length})
    console.log(input.filter(f => f.includes('DNNBJ')))

    let changed = true
    while (changed && ((!isPart2 && shovel() === null) || (isPart2 && mark() === null))) {
        changed = false
        for (let i = input.length - 1; i >= 0; i--) {
            const parts = input[i]
            if (parts.includes('and')) {
                let del = false
                if (known.has(parts[3]) && known.has(parts[5])) {
                    update(parts[0], mid(parts[3], parts[5]))
                    del = true
                } else if (known.has(parts[0]) && known.has(parts[5])) {
                    update(parts[3], turn(parts[0], parts[5]))
                    del = true
                } else if (known.has(parts[0]) && known.has(parts[3])) {
                    update(parts[5], turn(parts[0], parts[3]))
                    del = true
                }
                if (del) {
                    changed = true
                    input.splice(i, 1)
                }
            } else {
                const pos = parts[2].match(/-?\d+/g).map(Number)

                if (known.has(parts[0])) {
                    update(parts[4], move(parts[0], pos))
                    changed = true
                    input.splice(i, 1)
                } else {
                    const res = relative(parts[4], pos)
                    if (res !== null) {
                        update(parts[0], res)
                        changed = true
                        input.splice(i, 1)
                    }
                }
            }
        }

        if (!changed) console.log("FOUND NO FURTHER MATCHES! Rows remaining: " + input.length)
    }

    if (!isPart2) {
        // console.log("Input size remaining: " + input.length)
        return shovel().join(',')
    }

    // console.log({input})
    // console.log({between: input.filter(f => f.includes('between')).map(l => l.join(' '))})
    /*
    const q = ['DNNBJ']
    while (q.length) {
        const t = q.shift()
        if (!known.has(t)) {
            console.log(t + " is unknown")
        }
        if (!defs.includes(t)) {
            console.log(t + " is not in defs")
        }
    }
    */

    return mark().join(',')
}

const part1 = input => {
    return solve(false, parseInput(input))
}

const part2 = input => {
    return solve(true, parseInput(input))
}

module.exports = { part1, part2 }
