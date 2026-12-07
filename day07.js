'use strict'

const solve = (spot, input) => {
    // Lightweight Complex number class to replace Python's built-in complex type
    class Complex {
        constructor(re = 0, im = 0) {
            this.re = re;
            this.im = im;
        }

        static fromString(s) {
            // Replaces Python's eval(f'complex({s})')
            // Handles formats like "3+4j", "-1.5-2j", "5j", "4", etc.
            const clean = s.replace(/\s+/g, '');
            if (!clean.includes('j')) return new Complex(parseFloat(clean), 0);
            if (clean === 'j' || clean === '+j') return new Complex(0, 1);
            if (clean === '-j') return new Complex(0, -1);

            const match = clean.match(/^([+-]?\d*\.?\d+)?([+-]?\d*\.?\d*)j$/);
            if (!match) throw new Error(`Invalid complex string: ${s}`);

            const re = match[1] ? parseFloat(match[1]) : 0;
            let imStr = match[2];
            if (imStr === '' || imStr === '+') imStr = '1';
            if (imStr === '-') imStr = '-1';

            return new Complex(re, parseFloat(imStr));
        }

        abs() {
            return Math.hypot(this.re, this.im);
        }

        sub(other) {
            return new Complex(this.re - other.re, this.im - other.im);
        }

        mul(other) {
            return new Complex(
                this.re * other.re - this.im * other.im,
                this.re * other.im + this.im * other.re
            );
        }

        div(other) {
            const denom = other.re * other.re + other.im * other.im;
            return new Complex(
                (this.re * other.re + this.im * other.im) / denom,
                (this.im * other.re - this.re * other.im) / denom
            );
        }

        toString() {
            const sign = this.im >= 0 ? '+' : '';
            return `(${this.re}${sign}${this.im}j)`;
        }

        toAocString() {
            const sign = this.im >= 0 ? ',' : '';
            return `${this.re}${sign}${this.im}`;
        }
    }

    const C = (s) => new Complex(...s.split(',').map(Number));
    const ZERO = new Complex(0, 0);
    const ONE = new Complex(1, 0);
    const TWO = new Complex(2, 0);
    const NEG_ONE = new Complex(-1, 0);

    function parse(line) {
        const parts = line.trim().split(/\s+/);
        switch (parts.length) {
            case 4: { // at: a, _, _, c
                const [a, , , c] = parts;
                return { '': C(c), [a]: ONE };
            }
            case 5: { // from: a, _, c, _, b
                const [a, , c, , b] = parts;
                return { '': C(c), [a]: ONE, [b]: NEG_ONE };
            }
            case 6: { // between: a, _, _, b, _, c
                const [a, , , b, , c] = parts;
                return { '': ZERO, [a]: TWO, [b]: NEG_ONE, [c]: NEG_ONE };
            }
            default:
                throw new Error(`Unexpected line format: ${line}`);
        }
    }

    // Read file and parse equations
    const lines = input.split(/\r?\n/);
    const eqs = lines.map(parse);

    // Gauss-Jordan elimination
    const rows = {};
    for (const r of eqs) {
        const p = Object.keys(r).find((k) => k !== '' && r[k].abs() > 1e-9);
        if (p) {
            const c = r[p];
            for (const k of Object.keys(r)) {
                r[k] = r[k].div(c);
            }
            for (const o of eqs) {
                const f = o[p] || ZERO;
                if (o !== r && f.abs() > 1e-9) {
                    for (const k of Object.keys(r)) {
                        o[k] = (o[k] || ZERO).sub(f.mul(r[k]));
                    }
                }
            }
            rows[p] = r;
        }
    }

    return rows[spot][''].toAocString()
}

const part1 = input => solve('SHOVEL', input)

const part2 = input => solve('X', input)

module.exports = { part1, part2 }
