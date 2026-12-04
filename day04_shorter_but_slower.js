'use strict'

const solve = code => {
    for (let l = 1; l < code.length + 1; l++) 
        // checks that each group of characters spaced l positions apart contains at most one distinct character, ignoring '?'
        if (Array.from({length: l}, (_, i) => new Set(code.filter((ch, j) => j % l === i && ch !== '?')).size <= 1).every(Boolean))
            return l
}

const part1 = input => input.split("\n").reduce((score, line) => score + solve(line.split('')), 0)

const part2 = input => solve(input.trim().split("\n").join('').split(''))

module.exports = { part1, part2 }
