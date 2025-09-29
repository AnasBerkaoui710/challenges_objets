//1
let entreprise = {
    adresse:{rue: 1,
    ville: "beni mellal",
    codePostal:23000,}
    
}

console.log(entreprise.adresse.ville);

//2
let produits = [
    {nom:"ordinateur",prix: 4500, quantite: 50},
    {nom:"four",prix:900,quantite:35},
    
]
for(let i =0; i<produits.length; i++){
console.log(produits[i].prix * produits[i].quantite)}

// 3
class Animal {
    constructor(name,type) {
        this.name = name
        this.type = type
        
    }
    parler(){}
}

const chien = new Animal("podrick", "chiwawa" )