const readline = require('readline');

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


let elementTab = [];
let number;
let countNumber = 0;
let minimumNumber = 2;
let target = 0;
let dictionaryKeyIndex = new Map();

//function pour demander les nombres a l'user
function askNumber() {
    if (elementTab.length >= minimumNumber) {
        read.question("Voulez-vous entrez un autre nombre? Veuillez choisir 'y' pour oui ou 'n' pour non: ", (response) => {
            if (response === "") {
                console.log("Vous n'avez fourni aucune reponse.");
                askNumber();
            } else if (response === "y") {
                askNumberInfinite();
            } else if (response === "n") {
                askTarget();
            } else {
                console.log("Votre reponse n'est pas valide.");
                askNumber();
            }
        })
    }

    read.question(`Entrer le nombre N°${countNumber + 1}: `, (response) => {
        number = parseInt(response);
        if (isNaN(number)) {
            console.log("Nombre invalide.");
            askNumber();
        } else {
            elementTab.push(number);
            countNumber++;
            askNumber();
        }
    })
}

// function pour demander plus de nombre
function askNumberInfinite() {
    read.question(`Entrer le nombre N°${countNumber + 1}: `, (result) => {
        number = parseInt(result);
        if (isNaN(number)) {
            console.log("Nombre invalide.");
            askNumber();
        } else {
            elementTab.push(number);
            countNumber++;
            askNumber();
        }
    })
}

// function pour demander le nombre target
function askTarget() {
    read.question("Saisissez le nombre requis pour effectuer l'operation:", (response) => {
        let result = parseInt(response);
        if (isNaN(target)) {
            console.log("Nombre invalide.");
        } else {
            target = result;
            returnIndex();
            read.close();
        }
    })
}

// function pour retourner les index
function returnIndex() {
    countNumber = 0;
    for (let i = 0; i < elementTab.length; i++) {
        for (let j = i + 1; j < elementTab.length; j++) {
            if (elementTab[i] + elementTab[j] === target) {
                dictionaryKeyIndex.set(countNumber, [i, j]);
                countNumber++;
            }
        }
    }

    if (dictionaryKeyIndex.size === 0) {
        console.log("Aucune indice trouvé");
    } else {
        let valuesDictionary = dictionaryKeyIndex.values();
        console.log(`Les indices dont la somme des valeurs vaut ${target} sont: `, valuesDictionary);
    }
}

askNumber();