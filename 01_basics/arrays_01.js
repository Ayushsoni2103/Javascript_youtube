const myArr=[0,1,2,3,4,5]
const myHeros=["shaktiman","naagraj"]
console.log(myArr[0])
const myArr2=new Array(1,2,3,4)
//isme shallow copy use hotiu hai yani same reference 
//dusri deep copy hoti hai usme reference same nhi hota 

//Array methods
myArr.push(6)
myArr.pop()
myArr.unshift(4) //ye 4 ko sabse pahle le jata hai isme sabka position badalani padti hai 
myArr.shift()// aage se hata deta hai 

console.log(myArr.includes(9)) // true ya false dega 
console.log(myArr.indexOf(4)) //agar 4 rha to uska index nahi to -1 dega 

const newArr=myArr.join()//ye array ke sare elements ko string type kr deta hai 
console.log(newArr)
console.log(typeof(newArr))
console.log(typeof(myArr))

//slice,splice 
// slice aur splice mein yahi antr hai ki slice original array ko katta nahi hai jabki splice kat deta hai 
 console.log("A",myArr)
 const myn1=myArr.slice(1,3)
 console.log(myn1);
 console.log("B",myArr)
  const myn2=myArr.splice(1,3)
    console.log("c",myArr)
 console.log(myn2);








