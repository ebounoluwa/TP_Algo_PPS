const readline = require('readline');

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let effective = 0;
let subject = 0;
let countSurname = 0;
let tabSurname = [];

function handleDoubles(tab, input) {
    for (const tabElement of tab) {
        if (tabElement === input) {
            return true;
        }
    }
    return false;
}


// functiion pour demander l'effectif
function requestEffective() {
    read.question("Quel est l'effectif de la classe: ", (response) => {
        effective = parseInt(response);
        if (isNaN(effective) || effective <= 0) {
            console.log("L'effectif est invalide.");
            requestEffective();
        } else {
            requestNumberSubject();
        }
    })
}


// function pour demander le nombre de matiere
function requestNumberSubject() {
    read.question("Entrez le nombre de matieres: ", (response) => {
        subject = parseInt(response);
        if (isNaN(subject) || subject <= 0) {
            console.log("Le nombre de matiere est invalide.");
            requestNumberSubject();
        } else {
            requestNameStudent();
        }
    })
}


// function pour demander le prenom des eleves
function requestNameStudent() {
    if (effective === tabSurname.length) {
        requestNoteSubject();
    } else {
        read.question(`Prenom de l'eleve N°${countSurname + 1}: `, (response) => {
            if (!/^[A-Za-z]+$/.test(response)) {
                console.log("Le prenom est invalide.");
                requestNameStudent();
            } else if (handleDoubles(tabSurname, response)) {
                console.log("Ce prenom existe deja.");
                requestNameStudent();
            } else {
                tabSurname.push(response);
                countSurname++;
                console.log(tabSurname);
                requestNameStudent();
            }
        })
    }
}


let dicoSurnameMoyenne = new Map();
let dicoSurnameEcart = new Map();
let moyStudent = 0;
let moyClass = 0;
let somme = 0;
let ecart = 0;

// function pour calculer les moyennes
function calcMoy() {
    // logique pour calculer la moyenne de chaque eleve
    for (let [key, value] of dicoSurnameTotalNotes) {
        moyStudent = value / subject;
        dicoSurnameMoyenne.set(key, moyStudent);
    }

    console.log(dicoSurnameMoyenne);

    // logique pour calculer la somme des moyennnes
    for (let value of dicoSurnameMoyenne.values()) {
        somme = somme + value;
    }

    moyClass = somme / effective; // calcul de la moyenne de classe
    console.log("La moyenne de la clase est:", moyClass);

    let upperAverage = dicoSurnameMoyenne.values().next().value;
    let lowerAverage = dicoSurnameMoyenne.values().next().value;

    // logique pour detrerminer la plus forte et faible moyenne.
    for (let [key, value] of dicoSurnameMoyenne) {
        if (value > upperAverage) {
            upperAverage = value;
        }
        if (value < lowerAverage) {
            lowerAverage = value;
        }
    }

    console.log("Forte moyenne:", upperAverage);
    console.log("Faible moyenne:", lowerAverage);

    //logique pour calculer les ecart
    for (let [key, value] of dicoSurnameMoyenne) {
        ecart = value - moyClass;
        if (ecart < 0) {
            ecart = ecart * -1;
            dicoSurnameEcart.set(key, ecart);
        } else {
            dicoSurnameEcart.set(key, ecart);
        }
    }

    console.log(dicoSurnameEcart);

    //logique pour trouver l'ecart le plus petit
    let smallEcart = dicoSurnameEcart.values().next().value;

    for (let value of dicoSurnameEcart.values()) {
        if (value < smallEcart) {
            smallEcart = value;
        }
    }

    for (let [key, value] of dicoSurnameEcart) {
        if (value === smallEcart) {
            console.log("L'eleve moyen est:", key);
        }
    }

}


let count = 0;
let tabNotes = [];
let dicoSurnameListNotes = new Map();
let dicoSurnameTotalNotes = new Map();
let i = 0;
let j = 0;
let note = 0;
let sumNotes = 0;

// function pour demander les notes par matieres pour chaque eleve
function requestNoteSubject() {
    if (i >= tabSurname.length) {
        console.log("Vous avez fini de saisir les notes pour tout les eleves");
        console.log(dicoSurnameListNotes);
        console.log(dicoSurnameTotalNotes);
        calcMoy();
        read.close();
        return;
    }

    read.question(`Pour ${tabSurname[i]}, entrez la note N°${count + 1}: `, (response) => {
        note = parseFloat(response);
        if (isNaN(note) || note < 0 || note > 20) {
            console.log("La note est invalide");
        } else {
            tabNotes.push(note);
            count++;
        }

        if (tabNotes.length >= subject) {
            for (j = 0; j < tabNotes.length; j++) {
                sumNotes = sumNotes + tabNotes[j];
            }
            dicoSurnameTotalNotes.set(tabSurname[i], sumNotes);
            dicoSurnameListNotes.set(tabSurname[i], [...tabNotes]);
            sumNotes = 0;
            tabNotes = [];
            count = 0;
            i++;
        }

        requestNoteSubject();
    })
}


requestEffective();