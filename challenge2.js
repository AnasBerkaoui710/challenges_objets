
//1
// let etudiant = {
//     nom : "Anas",
//     age : 21,
//     sePresenter : function() {
//         return console.log("Bonjour, je m'appelle "+etudiant.nom+" et j'ai "+etudiant.age+" ans.")
//     }
// }
// etudiant.sePresenter();

// //2
// let personne = {
//     name : "Levi Ackermann",
//     age : 30,
//     height : 160,
// }

// for (let key in personne){
//     console.log(`${key}: ${personne[key]}`);
// }

//3
let classe = {
    etudians : ["anas", "mohammed" , "hamza" , "karim"],

    afficherEtudiants :function(){
        for (let i = 0; i < classe.etudians.length; i++) {
        console.log(classe.etudians[i])
        }
    }
}

// 4 et 5

let livres = [{titre:"la boite a ....",auteur: "sefrioui", annee:1900},
    {titre:"dernier jour.....",auteur:"victor Hugo", annee:1829},
    {titre: "les petites choses",auteur : "alphonse daudet", annee : 1800}
]


// for (let index = 0; index < livres.length; index++) {
    
//     console.log(livres[index].titre);
// }
function trouverLivre(titre){
for (let i = 0; i < livres.length; i++) {
    if(livres[i] == titre)  {
        console.log(livres[i])

    }
    
}

} 