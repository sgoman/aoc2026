'use strict'

const { fourWayDeltas, getSurrounding, gridClone } = require('./utils.js')

const parseInput = input => {
    return input.split('\n\n\n').map(block => {
        const templates = block.split('\n\n')
        const room = templates[0].split('"')[1]
        const recursive = templates[1].split('\n').map(l => l.split(''))
        const mundane = templates[2].split('\n').map(l => l.split(''))
        const height = mundane.length
        const width = mundane[0].length
        const h = Math.floor(width / 2)
        const v = Math.floor(height / 2)
        const exits = [[0, h], [v, width - 1], [height - 1, h], [v, 0]]
        // directions are 0: top, 1: right, 2: bottom, 3: left
        // connections[directionEntering] has a list of [directionExiting, numberOfSteps] that can be reached (might be empty)
        const connections = exits.map(p => bfs(gridClone(mundane), p, exits))
        // console.log({room, cons: JSON.stringify(connections)})
        return {room, recursive, mundane, connections}
    }).reduce((acc, {room, recursive, mundane, connections}) => {
        acc[room] = {recursive, mundane, connections}
    }, {})
}

const bfs = (grid, start, exits) => {
    const q = [[start[0], start[1], 1]]
    const seen = new Set()

    while (q.length) {
        const [r, c, d] = q.shift()
        const h = `${r},${c}`
        if (!seen.has(h)) {
            seen.add(h)
            grid[r][c] = d
            for (const n of getSurrounding(grid, r, c, fourWayDeltas)) {
                if (n.tile === '.') q.push([n.row, n.col, d + 1])
            }
        }
    }

    return exits
        .map(([r, c], i) => [i, grid[r][c]])
        .filter(([i, v]) => v !== '.' && v > 1)
}

const d12 = (input) => {
    let inp = input.split("\n\n\n")
    let mc //18 for real input, 4 for example

    let dirToLoc = dir=>{
        switch(dir) {
            case 0: return mc/2;
            case 1: return mc*501;
            case 2: return mc*1000.5;
            case 3: return mc*500;
        }
    }
    let revDir = dir=>dir^2;

    let rooms = {};
    let roomsF = {};
    for (let pat of inp) {
        let rn = pat[6];
        let [_,rec,nrec] = pat.split("\n\n").map(x=>x.split("\n"));
        rooms[rn] = rec;
        roomsF[rn] = nrec;
        mc = nrec.length - 1
    }
    let dp = {};
    let search = (layer,room,dirS,dirE)=>{ //0123 is URDL. dirS is the side of the tile that you start on, dirE is the side you end on
        if (layer < 0) {
            if (room == "#") return false;
            return 1;
        }
        if (dp[""+[layer,room,dirS,dirE]] != undefined) return dp[""+[layer,room,dirS,dirE]];

        let map = rooms[room];
        if (layer==0) map = roomsF[room];

        let searchLocal = (pos,lastDir)=>{
            let [y,x] = [Math.floor(pos/1000),pos%1000];
            if (pos == dirToLoc(dirE)) return search(layer-1,map[y][x],revDir(lastDir),dirE);
            let results = [];

            let slModule = (dir,offset)=>{
                let sv = search(layer-1,map[y][x],revDir(lastDir),dir);
                if (sv) {
                    let nv = searchLocal(pos+offset,dir);
                    if (nv) results.push(sv+nv);
                }
            }
            if (y>0 && lastDir != 2) slModule(0,-1000);
            if (x<mc && lastDir != 3) slModule(1,1);
            if (y<mc && lastDir != 0) slModule(2,1000);
            if (x>0 && lastDir != 1) slModule(3,-1);

            if (results.length>1) throw "found multiple paths";
            return results[0]; //undefined if no paths
        }
        let ret = searchLocal(dirToLoc(dirS),revDir(dirS));
        if (ret == undefined) ret = false;
        dp[""+[layer,room,dirS,dirE]] = ret;
        return ret;
    }
    return search(9,"T",3,1)-1;
}

const part1 = input => {
    // I gave up, so use the solution by Reddit user 1234abcdcba4321
    return d12(input)

    // This was my code, couldn't wrap my head around expansion and keeping track of distances
    const rooms = parseInput(input)
    let steps = 0

    let grid = gridClone(rooms['T'].recursive) // start with the recursive layout of room T

    // TODO: implement recursive expansion, replacing each cell of the grid with the recursive grid of the room with that 
    // TODO: expand 8 times, keeping track of the shortest path from the far left to the far right side for each expansion

    return steps - 1 // we are standing at the entrance, so the first step does not count
}

const part2 = input => "Nothing to solve!"

module.exports = { part1, part2 }
