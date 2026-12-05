'use strict'

const parseInput = input => input
    .trim()
    .replace(/\[/g, "")
    .replace(/\]/g, "")
    .split(' ')
    .map(button => {
        const nums = button.match(/\d/g)?.map(Number)
        const ops = button.match(/\D+/g)
        if (ops === null) return {label: button, type: "append", cb: (val) => append(nums[0], val)}
        if (ops[0] === '*') return {label: button, type: "multiply", cb: (val) => multiply(nums[0], val)}
        if (ops[0] === '/') return {label: button, type: "divide", cb: (val) => divide(nums[0], val)}
        if (ops[0] === '->') return {label: button, type: "replace", cb: (val) => replace(nums[0], nums[1], val)}
        if (ops[0] === 'oct') return {label: button, type: "oct", cb: (val) => octal(val)}
        if (ops[0] === 'bksp') return {label: button, type: "bksp", cb: (val) => bksp(val)}
    })

const append = (a, val) => val * 10 + a
const multiply = (a, val) => val * a
const divide = (a, val) => Math.floor(val / a)
const replace = (a, b, val) => Number(("" + val).replaceAll(a, b))
const octal = (val) => Number(val.toString(8))
const bksp = (val) => Math.floor(val / 10)

function* presses(buttons, max) {
    for (const a of buttons.filter(b => b.type === 'append' || (b.type === 'replace' && b.label[0] === '0'))) {
        yield [a]
        for (const b of buttons) {
            yield [a, b]
            for(const c of buttons) yield [a, b, c]
        }
    }
}

const solve = (isPart2, input) => {
    const buttons = parseInput(input)
    const vals = new Set([0])
    console.log({buttons})
    for (const seq of presses(buttons, 3)) {
        const res = seq.reduce((acc, {cb}) => cb(acc), 0)
        console.log({res, pressed: seq.map(s => s.label).join(', ')})
        vals.add(res)
    }
    return [...vals].reduce((acc, cur) => acc + cur, 0)
}

const part1 = input => {
    return solve(false, input)
}

const part2 = input => {
    const buttons = parseInput(input)
    const vals = new Set()
    console.log({buttons})

    const walk = (val, step, maxStep, maxVal) => {
        if (!vals.has(val) && val < maxVal && step < maxStep) {
            vals.add(val)
            for (const b of buttons) {
                walk(b.cb(val), step + 1, maxStep, maxVal)
            }
        }
    }

    walk(0, 0, Infinity, 10000)

    return [...vals].reduce((acc, cur) => acc + cur, 0)
}

module.exports = { part1, part2 }
