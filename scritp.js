
/* CHRISTMAS.EXE
   Construção da árvore de Natal
*/

const tree = document.getElementById("tree");

const code = [
    'const tree = new Evergreen();',
    'branches.push("evergreen");',
    'if (winter) { grow("pine"); }',
    'let christmas = true;',
    'function spreadJoy() { return true; }',
    'console.log("Merry Christmas");',
    'const lights = [true, true];',
    'tree.decorate("beautiful");',
    'while (hope) { keepShining(); }',
    'import { magic } from "winter";',
    'branches.map(branch => branch.glow());',
    'const love = Infinity;',
    'if (December) celebrate();',
    'tree.render("Christmas");',
    'const snow = { falling: true };',
    'function grow() { return "pine"; }',
    'tree.add("light", "hope", "love");',
    'console.log("Peace & Love");',
    'const star = true;',
    'let magic = "December";',
    'forest.forEach(tree => tree.shine());',
    'git.commit("christmas");',
    'const joy = await createMagic();',
    'return christmas;',
    'const memories = ["joy", "peace"];',
    'while (stars.shine) { believe(); }',
    'document.createElement("tree");'
];

let codeIndex = 0;

const layers = [
    [9, 15, 21, 27, 33],
    [19, 27, 35, 43, 51, 59],
    [33, 43, 53, 63, 73, 83],
    [49, 61, 73, 85, 97, 109],
    [65, 79, 93, 107, 121]
];

function makeCode(width) {

    let line = "";

    while (line.length < width) {

        const fragment = code[codeIndex % code.length];

        codeIndex++;

        if (line.length > 0) {
            line += "  ";
        }

        line += fragment;
    }

    return line.slice(0, width);
}

const MAX_WIDTH = 121;

let row = 0;

layers.forEach((layer) => {

    layer.forEach((width) => {

        const element = document.createElement("div");

        element.className = "branch";

        const indent = Math.floor(
            (MAX_WIDTH - width) / 2
        );

        element.style.paddingLeft = indent + "ch";
        element.style.paddingRight = indent + "ch";

        element.textContent = makeCode(width);

        if (row % 7 === 0) {
            element.classList.add("l");
        } else if (row % 3 === 0) {
            element.classList.add("d");
        } else {
            element.classList.add("g");
        }

        tree.appendChild(element);

        row++;

    });

});
