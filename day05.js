'use strict'

const parseInput = input => input
    .trim()
    .split(' ')
    .map(button => {
        const nums = button.match(/\d/g)?.map(Number)
        const ops = button.match(/\D+/g)
        if (ops[0] === '[*')     return (val) => val * nums[0]
        if (ops[0] === '[/')     return (val) => Math.floor(val / nums[0])
        if (ops[0] === '[oct]')  return (val) => Number(val.toString(8))
        if (ops[0] === '[bksp]') return (val) => Math.floor(val / 10)
        if (ops[1] === '->')     return (val) => Number(("" + val).replaceAll(nums[0], nums[1]))
        if (ops[1] === ']')      return (val) => val * 10 + nums[0]
    })

const solve = (buttons, maxStep, maxVal) => {
    const vals = new Set()
    const q = [[0, 0]]

    while (q.length) {
        const [step, val] = q.shift()
        for (const b of buttons) {
            const t = b(val)
            if (!vals.has(t) && t < maxVal && step < maxStep) {
                vals.add(t)
                q.push([step + 1, t])
            }
        }
    }

    return [...vals].reduce((acc, cur) => acc + cur, 0)
}

const part1 = input => solve(parseInput(input), 3, Infinity)

const part2 = input => solve(parseInput(input), Infinity, 10000)

module.exports = { part1, part2 }
