const readline = require('readline');

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tab = []; // tableau pour stocker les moyennes
let count = 0; // compteur
let number = 0; //variable qui recoit et stocke le nombre de moyenne

let sumMoyClass = 0; // variable pour la somme des moyennes
let MoyClass = 0; // variable pour la moyenne de la classe

console.log("Vous demarrer un programme qui vous permet determiner une statistique dans une classe.");

// demander le nombre de moyenne a saisir
function numberMoy() {
    read.question("Combien de moyenne voulez-vous saisir au total:", (response) => {
        number = parseInt(response);
        if (isNaN(number) || number < 0) {
            console.log("Le nombre saisie n'est pas valide");
            numberMoy();
        } else {
            demanderMoy();
        }
    })
}

// function qui demande dinserer les moyennes un a un
function demanderMoy() {
    if (tab.length === number) {
        findMoy();
    } else {
        read.question(`Entrer la moyenne N°${count + 1}:`, (response) => {
            let moy = parseFloat(response);

            if (isNaN(moy) || moy < 0 || moy > 20) {
                console.log("La moyenne saisie n'est pas valide");
                demanderMoy();
            } else {
                tab.push(moy);
                console.log(tab);
                count++;
                demanderMoy();
            }
        })
    }
}

let dicoMoyEcart = new Map(); // dictionnaires de donnees pour les moyennes et leur ecart
let calc = 0; // variable pour calculer l'ecart
let result = 0; // variable pour stocker l'ecart


// fonction pour trouver la plus forte, faible et la moyenne de leleve moyen
function findMoy() {
    let upperAverage = tab[0]; // variable pour forte moyenne
    let lowerAverage = tab[0]; //  variable pour faible moyenne
    let ecart = []; // tableau qui stocke les ecart de chaque moyenne

    // calcul de la somme des moyennes et de la moyenne classe
    for (let i = 0; i < tab.length; i++) {
        sumMoyClass = sumMoyClass + tab[i];
    }

    MoyClass = sumMoyClass / tab.length;

    console.log("Moyenne de classe: ", MoyClass);

    // renvoyer la plus forte et faible moyenne
    for (let i = 0; i < tab.length; i++) {
        if (tab[i] > upperAverage) {
            upperAverage = tab[i];
        }
        if (tab[i] < lowerAverage) {
            lowerAverage = tab[i];
        }
    }

    console.log("Forte moyenne:", upperAverage);
    console.log("Faible moyenne:", lowerAverage);

    // iterer sur le tableau des moy, calculer l'ecart, envoyer les donnees dans un map et les ecart dans un tableau
    for (let i = 0; i < tab.length; i++) {
        calc = tab[i] - MoyClass;
        if (calc < 0) {
            result = calc * -1;
        } else {
            result = calc;
        }
        dicoMoyEcart.set(tab[i], result);
        ecart.push(dicoMoyEcart.get(tab[i]));
    }

    // console.log(map);
    // console.log(val);

    let find = ecart[0]; // variable initialiser a l'indice 0 du tableau contenant les ecart

    // trouver l'ecart le plus petit
    for (let i = 0; i < ecart.length; i++) {
        if (ecart[i] < find) {
            find = ecart[i];
        }
    }

    // iterer sur la map pour trouver la moyenne associé a l'ecart
    for (const [key, value] of dicoMoyEcart) {
        // console.log(`${key} = ${value}`);
        if (value === find) {
            console.log("La moyenne de l'eleve moyen est:", key);
        }
    }

    read.close();
}

numberMoy();