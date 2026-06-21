
// Ex 1
function SommeEntiers(array) {
    let somme = 0

    for (let i = 0; i <= array.length; i++) {
        somme += array[i]
        console.log(somme)
    }
}
SommeEntiers([10, 5, 5])

// EX2
function MoyenneEntiers(array){
    var somme = 0
    var length = array.length
    for (let i = 0; i <= array.length-1; i++){
        somme += array[i]
    }
    console.log(somme / length)
}
MoyenneEntiers([2, 4, 6])

// EX3
function TrouverMax(array){
    let max = 0
    for (let i = 0; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i]
        }
    }
    console.log(max)
}
TrouverMax([1, 2, 99, 20])

// EX4
function NombrePairs(array){
    let score = 0;

    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            score += 1;
        }
    }
    console.log(score)
}
NombrePairs([2, 8, 10, 40, 77, 99, 143])

// EX5
function SommeImpairs(array){
    let score = 0;

    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 != 0) {
            score += array[i]
        }
    }
    console.log(score)
}
SommeImpairs([2, 8, 10, 40, 77, 99, 143])

// EX6
function reverse(array){
    let moha = []
    for (let i = array.length - 1; i >= 0; i--) {
        moha.push(array[i])
    }
    console.log(moha)
}
reverse([1, 2, 3, 4, 5])

// EX7
function DeplacerZeros(array){
    let zero = []
    let num = []
    for (let i = 0; i < array.length; i++) {
        if (array[i] == 0) {
            zero.push(array[i])
        }
        else if (array[i] != 0) {
            num.push(array[i])
        }
    }
    console.log(num.concat(zero))
}
DeplacerZeros([1, 2, 0, 5, 0, 9, 0, 4, 5, 0, 4])

// EX8
function ScoreReussi(array){
    let ScoreReussi = []
    for (let i = 0; i < array.length; i++) {
        if (array[i] >= 10) {
            ScoreReussi.push(array[i])
        }
    }
    console.log(ScoreReussi)
}
ScoreReussi([10, 8, 15, 10, 20, 18])

// EX9
let array = [1, 2, 3, 4]
let mutiple = []
let score = 1

for (let i = 0; i < array.length; i++) {
    score = 1
    for (let j = 0; j < array.length; j++){
        if(i != j){
            score *= array[j]
        }
        mutiple.push(score)
    }
}
console.log(mutiple)

// EX10
function comparaison(array){
    let compare = []
    for (let i = 0; i < array.length; i++) {
        if (array[i] > array[i - 1]) {
            compare.push(array[i])
        }
    }
    console.log(compare)
}
comparaison([11, 8, 85, 4, 6, 3, 45, 9, 5, 47])

// EX11
function swap(){
    let array = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Indigo', 'Violet']
    for (let i = 0; i < array.length; i += 2) {
        if (i + 1 < array.length) {
            temp = array[i]
            array[i] = array[i + 1]
            array[i + 1] = temp
        }
    }
    console.log(array)
}
swap()

// EX12
function compterOccurrences(tab,valeur){
    let scrore = 0;
    for (let i = 0; i < tab.length; i++){
        if (tab[i] === valeur){
            scrore += 1
        }
    }
    console.log(scrore)
}
compterOccurrences([1, 3, 3, 7, 3], 3)

// EX13
function supprimerDoublons(tab) {
    let resultat = [];

    for (let i = 0; i < tab.length; i++) {
        if (!resultat.includes(tab[i])) {
            resultat.push(tab[i]);
        }
    }
    return resultat;
}
const tab = [1, 2, 0, 5, 0, 9, 0, 4, 5, 0, 4];
console.log(supprimerDoublons(tab));

// EX14
function decouperTableau(tab, taille){
    for (let i = 0; i < tab.length; i+= taille){
        console.log(tab.slice(i, i + taille))
    }
}
decouperTableau([1, 2, 3, 4, 5], 2)
