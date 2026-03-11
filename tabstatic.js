const readline = require('readline');

const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tabstatic = new Array(9);
let compteur = 0;
const initialValue = 0;

console.log(`Ce programme vous permet d'insérer ${tabstatic.length} nombres et de les afficher`);

function demanderNombres() {

    if (compteur < tabstatic.length) {
        read.question(`Nombre ${compteur + 1} : `, (response) => {

            let number = parseInt(response);

            if(isNaN(number)){
                console.log("Veuillez entrer un nombre valide");

                demanderNombres()
            }
            else{
                tabstatic[compteur] = number;

                compteur++;

                demanderNombres();
            }
        });

    } else {
        let sum = tabstatic.reduce((accumulator, currentValue) => accumulator + currentValue, initialValue)

        let moy = sum/tabstatic.length;

        console.log("Les nombres saisis sont :", tabstatic);

        console.log("La valeur a l'indice 2 est:", tabstatic[2]);

        console.log("La somme des nombres saisie est:", sum);

        console.log("La moyenne des valeurs du tableau est:", moy);

        read.close();
    }
}

demanderNombres();