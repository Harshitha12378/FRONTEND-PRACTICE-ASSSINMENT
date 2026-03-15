const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const url="https://api.restful-api.dev/objects"

let createdId=null

// GET
fetch(url)
.then(res=>res.json())
.then(data=>{
console.log("GET Objects:",data)
})

// POST
const createObject=async()=>{

let res=await fetch(url,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:"Laptop",
year:2024,
price:1200
})
})

let data=await res.json()

createdId=data.id

console.log("Created:",data)

updateObject()

}

// UPDATE
const updateObject=async()=>{

let res=await fetch(`${url}/${createdId}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:"Laptop Updated",
year:2024,
price:1500
})
})

let data=await res.json()

console.log("Updated:",data)

deleteObject()

}

// DELETE
const deleteObject=async()=>{

await fetch(`${url}/${createdId}`,{
method:"DELETE"
})

console.log("Deleted Successfully")

}

createObject()