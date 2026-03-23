// Définition d'une classe Profil (modèle de base)
class Profil {

    // Constructeur : appelé automatiquement à la création d'un objet
    constructor (nom, age){
        this.nom = nom;   // Attribut nom initialisé avec la valeur passée
        this.age = age;   // Attribut age initialisé
    }

    // Méthode qui retourne les infos sous forme d'objet
    infos(){
        return {"nom": this.nom, "age": this.age};
    }

    // Méthode qui retourne uniquement l'âge
    avoirAge(){
        return this.age;
    }

    // Méthode pour modifier le nom
    rename(newName){
        this.nom = newName;
    }

    // Getter : permet d'accéder à nom comme une propriété (sans parenthèses)
    get recNom(){
        return this.nom;
    }

    // Setter : permet de modifier nom comme une propriété
    set chNom(newName){
        this.nom = newName;
    }
}


// =======================
// Héritage
// =======================

// Classe ProfilEtendu qui hérite de Profil
class ProfilEtendu extends Profil{

    // Constructeur de la classe enfant
    constructor(nom, age, spec) {
        super(nom, age); // Appel du constructeur parent (OBLIGATOIRE)
        this.spec = spec; // Nouvel attribut spécifique
    }

    // Getter qui retourne toutes les infos
    get getAllInfos(){

        return {
            "spec": this.spec, // Ajout de la spécialité
            ...this.infos()
        }
    }

    // Polymorphisme
    avoirAge() {
        return super.avoirAge() + 1;
    }
}


// =======================
// Instanciation
// =======================

// Création d'un objet de type ProfilEtendu
let candidat = new ProfilEtendu("Tom", 20, "Informatique");


// =======================
// Utilisation
// =======================

// candidat.chNom = "Fabiola"; 
// Utilisation du setter pour modifier le nom


// console.log(candidat.infos());
// Appel de la méthode héritée du parent


console.log(candidat.getAllInfos);
// Appel du getter (sans parenthèses)