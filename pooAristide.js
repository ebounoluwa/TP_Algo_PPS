class Utilisateur{
    userName;
    surName;
    email;
    constructor(username, surname, email){
        this.userName = username;
        this.surName = surname;
        this.email = email;
    }
    get infos(){
        return {
            "nom": this.userName,
            "prenom": this.surName,
            "email": this.email
        };
    }
    get avoirName(){
        return this.userName;
    }
    set modifySurname(surname){
        this.surName = surname;
    }
}

let user = new Utilisateur("GBOHAIDA", "Aristide", "aristidegbohaida@gmail.com");

console.log(user);

console.log(user.infos);

console.log("Le nom est:",user.avoirName);

user.modifySurname = "AGBESSI";

console.log(user.infos);