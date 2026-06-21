// EX1:

let Voiture = {
    marque: "Renault",
    modele: "Clio",
    annee: 2019,
    description: function () {
        return `${this.marque} ${this.modele}, annee ${this.annee},`;
    },
};
console.log(Voiture.description());
console.log("#".repeat(20));

// EX2:

Voiture.couleur = "black"; // Add
Voiture.annee = 2026; // modifiewr
delete Voiture.modele; // Delet item
console.log(Voiture.description());
console.log("#".repeat(20));

// Ex3:

let etudiant = {
    nom: "Hatim",
    prenom: "Elbakkali",
    age: 18,
    filiere: "Full Stack",
};
for (let Keys in etudiant) {
    console.log(`${Keys}: ${etudiant[Keys]}`);
}
console.log("#".repeat(20));
// Ex4:

let Entries = Object.entries(etudiant);
for (let i = 0; i < Entries.length; i++) {
    console.log(Entries[i].join(": "));
}

// EX5:

function Animal(nom, type, age) {
    ((this.nom = nom), (this.type = type), (this.age = age));
    this.SeRepresent = function () {
        return `Je suis ${nom}, un ${type} de ${age} ans.`;
    };
}
let one = new Animal("Bobis", "Dog", 1);
let Two = new Animal("Soso", "cat", 2);
console.log(one.SeRepresent());
console.log(Two.SeRepresent());
console.log("#".repeat(20));

// Ex6:

class Compteur {
    constructor(Valeur) {
        // Attributes
        this.Valeur = 0;
    }

    // Methods
    incrementer() {
        ++this.Valeur;
        this.afficher();
    }
    decrement() {
        --this.Valeur;
        this.afficher();
    }

    afficher() {
        console.log(this.Valeur);
    }
}
const counter = new Compteur();
counter.afficher();
counter.incrementer();
counter.incrementer();
counter.decrement();
console.log("#".repeat(20));

// EX7:

let livre = [
    {
        titre: "Athkar",
        auteur: "Abd Salh Monjid",
        pages: 220,
        lu: true,
    },
    {
        titre: "Sifat Salah",
        auteur: "Albani",
        pages: 200,
        lu: false,
    },

    {
        titre: " Char7 Osol 3",
        auteur: "Abd Alwahab",
        pages: 365,
        lu: false,
    },

    {
        titre: "Riyad Salihin",
        auteur: "Imam Nawawi",
        pages: 300,
        lu: true,
    },

    {
        titre: "Da2 and dawa2",
        auteur: "Imam bno 9ayim",
        pages: 400,
        lu: false,
    },
];

function NoLus() {
    for (let i = 0; i < livre.length; i++) {
        if (!livre[i].lu) {
            console.log(livre[i]);
        }
    }
}

NoLus();
console.log("#".repeat(20));

// Ex8:

const donnees = [
    ["Alice", 25, "Paris"],
    ["Bob", 30, "Lyon"],
    ["Clara", 22, "Marseille"],
];
function transforme() {
    for (let i = 0; i < donnees.length; i++) {
        let user = {
            Nom: donnees[i][0],
            Age: donnees[i][1],
            Villle: donnees[i][2],
        };
        console.log(user);
    }
}
transforme();
console.log("#".repeat(20));

// Ex9:

let produits = [
    { nom: "PC Portable", prix: 4500, category: "Electronique" },
    { nom: "Casque", prix: 300, category: "Accessoire" },
    { nom: "Clavier", prix: 150, category: "Accessoire" },
    { nom: "Smartphone", prix: 2500, category: "Electronique" },
    { nom: "Souris", prix: 100, category: "Accessoire" },
    { nom: "Ecran", prix: 1200, category: "Electronique" },
];
function moha() {
    produits.sort((a, b) => b.prix - a.prix);
    console.log(produits);
}
moha(produits);
console.log("#".repeat(20));

// Ex10:

function Tache(Titre, priotite, terminee) {
    ((this.Titre = Titre),
        (this.priotite = priotite),
        (this.terminee = false),
        (this.basculer = function () {
            this.terminee = !this.terminee;
        }));
}
let one1 = new Tache("read quran", "out");
one1.basculer();
console.log(one1);
console.log("#".repeat(20));

// Ex 11:

const inventory = [
    {
        name: "Laptop",
        category: "Electronics",
    },
    {
        name: "Shirt",
        category: "Clothing",
    },
    {
        name: "Phone",
        category: "Electronics",
    },
    {
        name: "Pants",
        category: "Clothing",
    },
    {
        name: "Tablet",
        category: "Electronics",
    },
    {
        name: "Tomato",
        category: "Food",
    },
];

let resulta2 = {};
for (let i = 0; i < inventory.length; i++) {
    let c = inventory[i].category;
    if (resulta2[c] == undefined) {
        resulta2[c] = 0;
    }
        resulta2[c] += 1;
}
console.log(resulta2);
console.log("#".repeat(20));

// Ex 12:

let etudiants = [
    {
        name: "Alice",
        note: 85,
    },

    {
        name: "Bob",
        note: 40,
    },

    {
        name: "Charlie",
        note: 75,
    },

    {
        name: "David",
        note: 90,
    },

    {
        name: "Eve",
        note: 30,
    },
];

const resulta = {
    Excelent: [],
    Bon: [],
    Ameliorer: [],
};

for (let i = 0; i < etudiants.length; i++) {
    let etudiant = etudiants[i];
    if (etudiant.note >= 80) {
        resulta.Excelent.push(etudiant.name);
    } else if (etudiant.note >= 50 && etudiant.note <= 79) {
        resulta.Bon.push(etudiant.name);
    } else if (etudiant.note <= 50) {
        resulta.Ameliorer.push(etudiant.name);
    }
}
console.log(resulta);
console.log("#".repeat(20));

// Ex13:

const transactions = [
    {
        category: "Food",
        amount: 50,
    },
    {
        category: "Transport",
        amount: 20,
    },
    {   category: "Food", 
        amount: 30 
    },
    {
        category: "Entertainment",
        amount: 100,
    },
    {
        category: "Transport",
        amount: 15,
    },
];
// console.log(typeof transactions[1].amount)
let resulta99 ={

}

for(let i =0; i<transactions.length; i++){
    let category10 = transactions[i].category
    if(resulta99[category10] === undefined){
        resulta99[category10] = transactions[i].amount
    }

    else{
        resulta99[category10] += transactions[i].amount
    }
}
console.log(resulta99)