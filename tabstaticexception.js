const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tabstatic = new Array(4);
let compteur = 0;
const initialValue = 0
let sum;

console.log("Ce programme vous permet d'insérer 5 nombres et de les afficher");

function demanderNombres() {

    if (compteur < tabstatic.length) {

        rl.question(`Nombre ${compteur + 1} : `, (numberEnter) => {

            tabstatic[compteur] = parseInt(numberEnter);

            compteur++;

            demanderNombres();

        });

    } else {
        console.log("Les nombres saisis sont :");

        console.log(tabstatic);

        console.log("La valeur a l'indice 2 est:");

        console.log(tabstatic[2]);

        sum = tabstatic.reduce((accumulator, currentValue) => accumulator + currentValue, initialValue)

        console.log("La somme des nombres saisie est:");

        console.log(sum)

        rl.close();
    }
}

demanderNombres();