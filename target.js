const readline = require('readline');

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let numbers = [];
let target;

// 1️⃣ Demander les nombres
function askNumbers() {
    read.question("Entre un nombre (ou 'n' pour arrêter) : ", (res) => {

        if (res.toLowerCase() === 'n') {
            if (numbers.length < 2) {
                console.log("Il faut au moins 2 nombres.");
                return askNumbers();
            }
            return askTarget();
        }

        let num = parseInt(res);

        if (isNaN(num)) {
            console.log("Nombre invalide.");
        } else {
            numbers.push(num);
        }

        askNumbers();
    });
}

// 2️⃣ Demander le target
function askTarget() {
    read.question("Entre le target : ", (res) => {

        target = parseInt(res);

        if (isNaN(target)) {
            console.log("Target invalide.");
            return askTarget();
        }

        findIndexes();
        read.close();
    });
}

// 3️⃣ Trouver les indices (algorithme simple)
function findIndexes() {
    let result = [];

    for (let i = 0; i < numbers.length; i++) {
        for (let j = i + 1; j < numbers.length; j++) {

            if (numbers[i] + numbers[j] === target) {
                result.push([i, j]);
            }

        }
    }

    if (result.length === 0) {
        console.log("Aucun indice trouvé");
    } else {
        console.log(`Indices trouvés :`, result);
    }
}

askNumbers();