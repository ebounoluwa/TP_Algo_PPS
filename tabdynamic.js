const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let tabdynamic = [];
let compteur = 0;
let initialValue = 0;
let taille;

console.log("Ce programme vous permet d'insérer des nombres et de les afficher");

function demanderTaille(){
    rl.question("Combien de nombre voulez-vous entrer:", (response)=>{

        taille = parseInt(response);

        if(isNaN(taille) || taille <= 0){
            console.log("Veuillez entrer un nombre valid");
            demanderTaille();
        }else{
            demanderNombres();
        }
    })
}

function demanderNombres() {
    if (compteur < taille) {
        rl.question(`Nombre ${compteur + 1} : `, (response) => {

            let number = parseInt(response);

            if(isNaN(number)){
                console.log("Veuillez entrer un nombre valide");

                demanderNombres();
            }else{
                tabdynamic.push(number);

                compteur++;

                demanderNombres();
            }
        });

    } else {

        let sum = tabdynamic.reduce((accumulator, currentValue) => accumulator + currentValue, initialValue);

        let moy = sum/tabdynamic.length;

        console.log("Les nombres saisis sont :", tabdynamic);

        console.log("La valeur des nombres a l'indice 1 et 2 sont respectivement:", tabdynamic[1], "et", tabdynamic[2] );

        console.log("La somme des valeurs du tableau est:", sum);

        console.log("La moyenne du tableau est:", moy);

        rl.close();

    }
}

demanderTaille();