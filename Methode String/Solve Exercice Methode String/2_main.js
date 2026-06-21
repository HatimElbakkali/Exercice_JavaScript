// 1-
function compterMots(phrase) {
    let array = phrase
        .trim()
        .split(" ")
        .filter((c) => c != "");
    console.log(array.length);
}
compterMots("Bonjour      le mond hatim");

// 2-
function inverser(chaine) {
    let array = chaine.split("");
    let reverse = array.reverse();
    console.log(reverse.join(""));
}
inverser("Bonjour");

// 3-

let hatim = "marie claire lefebvre".split(" ");
let ini = [];
for (let i = 0; i < hatim.length; i++) {
    ini.push(hatim[i][0]);
}
console.log(ini.join(".").toUpperCase());

// 4-

let film = "Ce film est nul et archi nul";
let null1 = "archi";
let fatiha = null1.length;
console.log(film.replaceAll(null1, "*".repeat(fatiha)));
// console.log(film.replaceAll(null1, "".padStart(fatiha, "*")))

// 5-
let ayaman = "couleur de fond".split(" ");
let toUpperCase = [];
for (let i = 0; i < ayaman.length; i++) {
    let tom = i == 0 ? ayaman[i][0] : ayaman[i][0].toUpperCase();
    toUpperCase.push(ayaman[i].replaceAll(ayaman[i][0], tom));
}
console.log(toUpperCase.join(""));

// ###############################################################################################################

// 6-
let Bonjour = "Hatim".split("");
let compterVoyelles = [];
for (let i = 0; i < Bonjour.length; i++) {
    if (
        Bonjour[i].toLowerCase() === "a" ||
        Bonjour[i].toLowerCase() === "e" ||
        Bonjour[i].toLowerCase() === "i" ||
        Bonjour[i].toLowerCase() === "o" ||
        Bonjour[i].toLowerCase() === "u" ||
        Bonjour[i].toLowerCase() === "y"
    ) {
        compterVoyelles.push(Bonjour[i]);
    }
}
console.log(compterVoyelles.length);

// 7-

let phrase = "bonjour LE monde".toLowerCase().split(" ");
let result = [];
for (let i = 0; i < phrase.length; i++) {
    let word = phrase[i];
    let first = word[0].toUpperCase();
    let rest = word.slice(1);
    result.push(first + rest);
}

console.log(result.join(" "));

// 8-

// methode 1
let name1 = "abracadabra".split("");
let lettre = "a"
let count = []
for (let i = 0; i < name1.length; i++) {
    if (name1[i] === lettre) {
        count.push(name1[i])
    }
}
console.log(count.length)

// methode 2

let name2 = "abracadabra".split("");
let lettre1 = "a"
let count1 = 0
for (let i = 0; i < name2.length; i++) {
    if (name2[i] === lettre1) {
        count1++
    }
}
console.log(count1)

// 9-

let name3 = "bonjour".toLowerCase().split("")
for (let i = 1; i < name3.length; i += 2) {
    name3[i] = name3[i].toUpperCase()
}
console.log(name3.join(''))
console.log("#".repeat(10))

// 10-
let name4 = "abracadabra";
let lettre130 = []
let max = 0
let maxL = ""
for (let i = 0; i < name4.length; i++) {
    let count2 = 0
    for (let j = 0; j < name4.length; j++) {
        if (name4[i] === name4[j]) {
            count2++
        }
    }
    if (max < count2) {
        max = count2
        maxL = name4[i]
    }
}
console.log(maxL)

// function plusFrequent(chaine) {
//     let name4 = chaine.split("");
//     let maxCount = 0;
//     let lettrePlusFrequent = "";
//     for (let i = 0; i < name4.length; i++) {
//         if (name4[i] === " ") {
//             continue;
//         }
//         let count2 = 0;
//         for (let j = 0; j < name4.length; j++) {
//             if (name4[i] === name4[j]) {
//                 count2++;
//             }
//         }
//         if (count2 > maxCount) {
//             maxCount = count2;
//             lettrePlusFrequent = name4[i];
//         }
//     }
//     return lettrePlusFrequent;
// }

// console.log(plusFrequent("abracadabra"));
