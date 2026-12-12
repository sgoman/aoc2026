Advent of Code 2026 in JavaScript
=================================

These are my solutions to the daily challenges of adventofcode.com, provided in plain JavaScript using NodeJS and the NPM module advent-of-code.

Eric Wastl informed us that after 10 years of 25 two part challenges, they will feature 12 days instead of 25 starting in 2025. And it seems to be the case for 2026 as well.

Installation
------------

After cloning this repository, run "npm install" and make sure that the aoc file is executable.

Set an environment variable with the name "ADVENT_SESSION" and the value of "session=YOURSESSION-ID" (with YOURSESSION-ID being the session ID from the cookie on the adventofcode.com site after logging in). This enables fetching your personalized input from adventofcode.com.

To run part 2 of the first challenge with your own input, execute "./aoc 1 2 +" or "./aoc 1 2 - < input1.txt" to provide an input file on standard in.

If you want to write a days challenge from scratch, issue "./aoc init 1" to generate a boilerplate file for day 1. You can change the boilerplate by editing the file dayTemplate.js.

No Installation
---------------

Most of the solutions can be run on the Advent of Code page for the input data.

- Copy the code for one day, but leave out the first and last line (don't include the 'use strict' and the 'module.exports' lines). If the code has a line that has "require('./utils.js')" near the top, skip that line as well, but remember to copy the referenced functions from utils.js afterwards.
- Paste the code into the developer console in your browser when viewing the puzzle input page for a day.
- Paste the code of any functions that were referenced from utils.js, if any.
- Enter the command "part1(document.body.innerText)" to run the solution for part 1. Replace the 1 with a 2 for part two. Most of the time you will be able to run both parts repeatedly without problems, but sometimes you can only run one part correctly (e.g. if the code relies on a global cache or something like that). You will have to reload the page and copy the code again in that case, only running the part you are interested in.

Example for the second day of 2024:
- copy lines 5 through 23 from day02.js (i.e. all code excluding the lines that contain 'use strict', 'utils.js' and 'module.exports')
- open the page https://adventofcode.com/2024/day/2/input
- hit F12 or whatever shortcut opens the developer tools in your browser
- paste the code into the console tab and hit enter
- copy the code for the function combineConditionally from utils.js
- paste it into the console tab of the developer tools as well
- type "part1(document.body.innerText)" without the quotes into the console tab and hit enter for the solution to part 1 

The different parts to a file each day
--------------------------------------

The aoc package requires you to write two functions, part1 and part2, and expose them. They both take the input as the single parameter. This is the only definite requirement, the rest is up to you.

If you take a look at my dayTemplate.js file, you'll see that I usually do two more functions. I see the parsing of the input as an additional challenge on most days, so I write a dedicated parseInput function that takes the raw input and outputs something structured and easy to work with instead. And in case the algorithm can be mended in a way to solve both parts, I will do so in the solve function. The parameters to that function may vary for each challenge, as well as the return value. Some days it will be just the parsed input and a boolean or integer to differentiate between the two parts and returns a single value, some days will just take the raw input and output an array with two elements as the solution to both puzzles. Some days I might add a parameter to define some loop counters or output ASCII text for visual inspection.

The template also includes a sample line to import common functions from my utilities collection. If I don't need them this day, this line gets deleted. Or expanded if I rely on multiple helper functions. The contents of utils.js is a mix of both functions I borrowed from various places around the net as well as a bunch of code taken from my own solutions from any year of aoc. With the notable exception of a z3 solver this means all the code nessessary to run each problem is contained in this repository, no other frameworks brought in by npm.


The challenges
--------------

1. **[Day 1: Dusty Shed](day01.js)** Multiply the 3 most common and least common IDs for each part respectively
2. **[Day 2: Fulminating Farmland](day02.js)** Make a robot walk a pattern and take the distance covered or optimize the instructions to cover the greatest distance
3. **[Day 3: Foggy Forest](day03.js)** Count trees forming squares, but not just on the same row and column for part 2
4. **[Day 4: Perilous Pier](day04.js)** Come up with repeating patterns matching a sample that might include wildcards
5. **[Day 5: Rhythmic Factory](day05.js)** Another button pushing nightmare... that wasn't so bad in the end
6. **[Day 6: Obscured Airfield](day06.js)** Build a graph, map to a grid, find center
7. **[Day 7: Lava Flows](day07.js)** Hunt down locations from known ones
8. **[Day 8: Word Pass](day08.js)** Generating passwords by algorithm
9. **[Day 9: Peaceful Parlor](day9.js)** Deduce a wire schematic from a damaged sample and calculate the cost to print
10. **[Day 10: Icy Expanse](day10.js)** Maze walking robots to shelters
11. **[Day 11: Sprawling Warehouse](day11.js)** Running a fantasy console
12. **[Day 12: Unfathomable Workshop](day12.js)** Overly complicated construction work, even if mundane instead of recursive
