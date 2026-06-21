
// 1-
let H1 = document.getElementById("titre-principal")
console.log(H1.textContent)
let P = document.querySelector(".sous-titre");
console.log(P.textContent);

// 2-
let li = document.getElementsByClassName("lien-menu")
console.log(li.length)

let article = document.querySelectorAll("article")
console.log(article.length)

let titre = document.getElementsByClassName("titre-article")
for(let i = 0; i< titre.length;i++){
    console.log(titre[i].textContent)
}

let auteur = document.getElementsByClassName("auteur");
for (let i = 0; i < auteur.length; i++) {
    console.log(auteur[i].textContent.slice(3))
}

// 3-
let entete = document.getElementById("entete")
console.log(entete.children[0].textContent)

let parent = document.getElementsByClassName("article")[0];
console.log(parent.parentElement)

let nav = document.getElementById("navigation")
console.log(nav.firstElementChild)

let dex_article = document.querySelector('[data-id="2"]')
console.log(dex_article.nextElementSibling.children[0].textContent)

let list_lien = document.getElementById("liste-liens")
console.log(list_lien.previousElementSibling.textContent);

// 4-
let H11 = document.getElementById("titre-principal")
H11.textContent = "Mon nouveau site"
console.log(H11.textContent)

let P1 = document.querySelector(".sous-titre");
H11.textContent = "Pratique avancee du DOM"
console.log(P1.textContent);

let yearNow = document.getElementsByClassName("copyright")[0]
let date = new Date()
console.log(date)
yearNow.textContent = `© ${date.getFullYear()} - Tous droits réservés`
console.log(yearNow.textContent)

// 5-
let titre1 = document.getElementsByClassName("titre-article")
for (let i = 0; i < titre1.length; i++) {
    titre1[i].textContent = `[ARTICLE] ${titre1[i].textContent}`
    console.log(titre1[i].textContent)
}

let liens = document.getElementById("liste-liens").children;
// console.log(liens.children[0])
for (let i = 0; i < liens.length; i++) {
    // titre1[i].textContent = `[ARTICLE] ${titre1[i].textContent}`
    console.log(liens[i].textContent.toUpperCase())
}

let actif = document.getElementsByClassName("actif")[0];
actif.textContent = "article(en cours)"
console.log(actif.textContent)

let article99 = document.getElementsByClassName("article")
let article91 = document.getElementsByClassName("article")[0]
let nos_article = article91.previousElementSibling.textContent
console.log(`${nos_article} ${`(${article99.length})`}`)

// 5-
let data12 = document.getElementsByClassName("date")
for(let i = 0; i<data12.length;i++){
    data12[i].textContent = `Publie le ${data12[i].textContent}`
    console.log(data12[i].textContent)
}

let tech = document.querySelectorAll('[data-categorie="tech"]')
for (let i = 0; i < tech.length; i++) {
    tech[i].firstElementChild.textContent = `[TECH] ${tech[i].firstElementChild.textContent}`
    console.log(tech[i].firstElementChild.textContent)
}

let main = document.getElementById("articles")
main.innerHTML = `${main.innerHTML} <p>Nombre d"article tech: ${tech.length}</p>`
console.log(main.innerHTML)

