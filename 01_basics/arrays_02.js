//more methods on array 
const marvel_heros=["thor","hulk","loki"]
const dc_heros=["superman","flash","batman"]
marvel_heros.push(dc_heros)
//console.log(marvel_heros);//isme dekhogi ki dc_heors as a elemnt push ho jayega marvel_heros ke andr 
//console.log(marvel_heros[3][1]) //ye flash dega output mein 

//method 2 
const all_heros=marvel_heros.concat(dc_heros) // naye aray mein return krta hai 
//console.log(all_heros);

//method 3 spread ka use karke 
const all_new_heros=[...marvel_heros,...dc_heros]
//console.log(all_new_heros);

//kisi ko bhi array bana dun 
console.log(Array.isArray("Hitesh"))// hai ki nahi 
console.log(Array.from("Hitesh"))
console.log(Array,from({name:"Ayush"}));//iksa output [] empty array hoga kyuki ye dir
//direclty is object ko convert nahi kar payega 

//new method
let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3))

//abhi isme bahut kuch seekhna karna hai mdn refrence aur project ke dauran


