//Declaration d'une variable readline
const readline = require('readline');

// Creation d' une interface
const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let numberEffective; // variable qui recoit le nombre d'effectif saisi
let valueEffective = 0; // variable qui stocke leffectif saisi
let numberSubject;  // variable qui recoit le nombre de matiere saisi
let valueSubject = 0; // variable qui stocke le nombre de matiere saisi
let countSurname = 0; // variable qui incremente les prenoms
let countName = 0; // variable qui incremente les matieres
let surname; // variable qui recoit les prenoms
let name; // variable qui recoit les matieres

let tabSurname = [];
let tabSubject = [];
let notesStudent = [];
let compare = [];

let upperAverage = 0;
let lowerAverage = 0;
let sumMoyClass = 0;
let MoyClass = 0;
//
// //Fonction prenant en compte deux parametre et parcours les elements dun tableau pour faire une comparaison
function handleDoubles(tab, input) {
    for (const tabElement of tab) {
        if (input === tabElement)
            return true
    }
    return false
}

console.log("Vous avez demarrer un programme qui permet de calculer la moyenne de chaque eleve dans une classe.");

// Fonction qui demande a l'utilisateur le nombre d'effectif
function requestNumberEffective() {
    read.question("Veuillez renseignez l'effectif de la classe:", (response) => {
        numberEffective = parseInt(response);
        if (isNaN(numberEffective) || numberEffective <= 0) {
            console.log("Le nombre que vous avez saisi n'est pas valide.");
            requestNumberEffective();
        } else {
            valueEffective = numberEffective;
            requestSurnameStudent();
        }
    })
}

// Fonction qui demande de saisir les prenoms un a un
function requestSurnameStudent() {
    if (tabSurname.length === valueEffective) {
        // console.log("L'effectif est deja atteint. Vous ne pouvez plus saisir un prenom.");
        // console.log(tabSurname);
        requestNumberSubject();
    } else {
        read.question(`Elève ${countSurname + 1} :`, (response) => {
            surname = response;
            if (!/^[A-Za-z]+$/.test(surname)) {
                console.log("Le prenom ne doit pas contenir des chiffres, ni des caracteres speciaux.");
                requestSurnameStudent();
            } else if (handleDoubles(tabSurname, surname)) {
                console.log("Vous ne pouvez pas inserer le meme prenom deux fois");
                requestSurnameStudent();
            } else {
                tabSurname.push(surname);
                countSurname++;
                console.log(tabSurname);
                requestSurnameStudent();
            }

        })
    }
}

//Function qui demande a l'utilisateur d'inserer le nombre de matiere
function requestNumberSubject() {
    read.question("Veuillez entrer le nombre de matiere disponibles: ", (response) => {
        numberSubject = parseInt(response);
        if (isNaN(numberSubject) || numberSubject <= 0) {
            console.log("Le nombre que vous avez saisi n'est pas valide");
            requestNumberSubject();
        } else {
            valueSubject = numberSubject;
            // console.log(valueSubject);
            requestNameSubject();
        }
    })
}

//Fonction qui demande la saisie des matieres un a un
function requestNameSubject() {
    // console.log("Veuillez entrer les matieres disponibles.");
    if (tabSubject.length === valueSubject) {
        // console.log("Vous ne pouvez plus saisir una matiere car vous avez atteint le nombre de matiere saisie.");
        // console.log(tabSubject);
        requestNote();
    }
    read.question(`Matière ${countName + 1} :`, (response) => {
        name = response;
        if (!/^[A-Za-z]+$/.test(name)) {
            console.log("La matiere ne doit pas contenir des chiffres, ni des caracteres speciaux.");
            requestNameSubject();
        } else {
            if (handleDoubles(tabSubject, name)) {
                console.log("Vous ne pouvez pas inserer la meme matiere deux fois");
                requestNameSubject();
            } else {
                tabSubject.push(name);
                countName++;
                console.log(tabSubject);
                requestNameSubject();
            }
        }
    })
}

let i = 0;
let j = 0;
const group = new Map();

//Fonction qui demande les notes a l'utilisateur
function requestNote() {
    read.question(`Entrez la note de ${tabSurname[i]} en ${tabSubject[j]}: `, (response) => {

        let note = parseFloat(response);

        if (isNaN(note) || note < 0 || note > 20) {
            console.log("La note est invalide.");
            requestNote();
        } else {
            notesStudent.push(note);
            // console.log(notesStudent);
            j++;
        }

        if (j >= tabSubject.length) {
            let sum = notesStudent.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
            let moy = sum / tabSubject.length;
            compare.push(moy);
            group.set(tabSurname[i], moy);
            console.log(group);
            // console.log(group.get(tabSurname[i]));
            console.log(`La moyenne de ${tabSurname[i]} est:`, moy);
            notesStudent = [];
            j = 0;
            i++;
        }

        if (i >= tabSurname.length) {
            console.log("Vous avez fini de saisir les notes.");
            let small = compare.sort().reverse();
            console.log("Voici la liste de toutes les moyennes du plus grand au plus petit:", small);
            console.log(group);
            for (let value of group.values()) {
                if (value > upperAverage) {
                    upperAverage = value;
                    console.log("Le nom du meilleur élève est:", group.get(value));
                } else if (value < lowerAverage) {
                    lowerAverage = value;
                    console.log("Le nom du dernier élève est:", group.get(value));
                } else {
                    for (i = 0; i < compare.length; i++) {
                        sumMoyClass = sumMoyClass + compare[i];
                        MoyClass = sumMoyClass / compare.length;
                        // console.log("L'élève moyen est:", group.get(MoyClass));
                    }
                }
            }

            read.close();
            return;
        }

        requestNote();
    })
}


requestNumberEffective();