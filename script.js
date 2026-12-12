const products = [
  {
    id: "prod_001",
    name: "Wireless Noise-Canceling Headphones",
    category: "Electronics",
    brand: "AudioTech",
    price: 249.99,
    currency: "USD",
    inStock: true,
    stockCount: 42,
    rating: 4.7,
    tags: ["audio", "wireless", "bluetooth", "headphones"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_002",
    name: "Ergonomic Mesh Office Chair",
    category: "Furniture",
    brand: "WorkWell",
    price: 320.0,
    currency: "USD",
    inStock: true,
    stockCount: 15,
    rating: 4.5,
    tags: ["office", "ergonomic", "chair", "seating"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_003",
    name: "Insulated Stainless Steel Water Bottle",
    category: "Home & Kitchen",
    brand: "HydroPeak",
    price: 28.5,
    currency: "USD",
    inStock: true,
    stockCount: 0,
    rating: 4.8,
    tags: ["kitchen", "bottle", "eco-friendly", "travel"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_004",
    name: "Mechanical Gaming Keyboard",
    category: "Electronics",
    brand: "KeyMaster",
    price: 115.0,
    currency: "USD",
    inStock: true,
    stockCount: 27,
    rating: 4.6,
    tags: ["gaming", "keyboard", "peripherals", "rgb"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_005",
    name: "Organic Cotton Crewneck T-Shirt",
    category: "Apparel",
    brand: "PureThreads",
    price: 24.0,
    currency: "USD",
    inStock: true,
    stockCount: 110,
    rating: 4.3,
    tags: ["clothing", "cotton", "casual", "basics"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_006",
    name: "Smart Fitness Watch",
    category: "Electronics",
    brand: "PulseFit",
    price: 179.95,
    currency: "USD",
    inStock: true,
    stockCount: 33,
    rating: 4.4,
    tags: ["fitness", "wearable", "smartwatch", "health"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_007",
    name: "Non-Slip Yoga Mat",
    category: "Sports & Outdoors",
    brand: "ZenFlow",
    price: 45.0,
    currency: "USD",
    inStock: true,
    stockCount: 60,
    rating: 4.9,
    tags: ["yoga", "fitness", "exercise", "mat"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_008",
    name: "Ceramic Pour-Over Coffee Dripper",
    category: "Home & Kitchen",
    brand: "BrewCraft",
    price: 34.99,
    currency: "USD",
    inStock: true,
    stockCount: 19,
    rating: 4.7,
    tags: ["coffee", "kitchen", "ceramic", "brewing"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_009",
    name: "Waterproof Laptop Backpack",
    category: "Accessories",
    brand: "NomadGear",
    price: 89.0,
    currency: "USD",
    inStock: false,
    stockCount: 0,
    rating: 4.6,
    tags: ["bag", "travel", "laptop", "waterproof"],
    imageUrl: "https://example.com",
  },
  {
    id: "prod_010",
    name: "LED Desk Lamp with Wireless Charger",
    category: "Home & Office",
    brand: "Lumina",
    price: 59.99,
    currency: "USD",
    inStock: true,
    stockCount: 51,
    rating: 4.5,
    tags: ["lighting", "desk", "office", "charger"],
    imageUrl: "https://example.com",
  },
];

//~ sort() ->  toSorted

// const sorted = products.toSorted((a,b)=>{
//     return a.name.localeCompare(b.name)
// })

// console.log(sorted)

// find(()) : undefined | first found element

// const found = products.find((value)=>{
//     return value.brand === "ZenFlow"
// })

// console.log(found)

// const input = document.querySelector('input')

// input.addEventListener('input',(e)=>{
//     console.log(e.target.value)
// })

// some(()) : boolean

// const results = products.some((product)=>{
//     return !product.inStock
// })

// console.log(results)

// const results = products.every((product)=>{
//     return product.inStock
// })

// console.log(results)

//fetch

// const fetchData = async () => {
//     try {
//         const res = await fetch('https://dummyjson.com/productsss')
//         console.log(res)
//         if(!res.ok){
//             throw new Error("There is some http error")
//         }
//         const data = await res.json()
//         console.log(data)
//     } catch (error) {
//         console.log(error)
//     }
// }

// fetchData()

//! Modular JS

// import username from "./app.js";
// import { age as user_age, city } from "./app.js";

// console.log(username);
// console.log(user_age);
// console.log(city);

// function Child(){
//   return "Hello"
// }

// function Parent(a,b,c){
//   return Child() //Hello
// }

// function App(){
//   console.log(Parent())
// }


// App()


// const fetchData = async () => {
//   const response = await fetch("https://dummyjson.com/products", )
//   console.log(response)
// }

// fetchData()

const username_input = document.querySelectorAll('input')[0]
const password_input = document.querySelectorAll('input')[1]

// password.addEventListener('input',(e)=>{
//   console.log(e.target.value)
// })

const form = document.querySelector('form')
const div = document.querySelector('div')

form.addEventListener('submit',async(e)=>{
  e.preventDefault()

  const user_details = {
    username:username_input.value,
    password:password_input.value
  }

  console.log(user_details)
  
  try {
    const response = await fetch('https://dummyjson.com/auth/login',{
      method:"POST",
      headers:{
        "Content-Type":'application/json'
      },
      body:JSON.stringify(user_details)
    })
    if(!response.ok){
      throw new Error("Invalid Credentials")
    }

    const data = await response.json()
    store(data)

    window.location.href = "http://127.0.0.1:5503/profile.html"
  } catch (error) {
    display_error(error)
    console.log(error.message)
  }
})



const store = (data)=>{
  localStorage.setItem('user',JSON.stringify(data))
}

const display_error = (error)=>{
  const h1 = document.createElement('h1')
  h1.textContent = error.message

  div.append(h1)
}

//~ local storage
//~ session storage


// localStorage.setItem("name","Mark")
// localStorage.setItem('age',"33")

// console.log(localStorage.getItem("age"))

// localStorage.removeItem('age')
// localStorage.clear()




// sessionStorage.setItem("name","Mark")
// localStorage.setItem('age',"33")

// console.log(localStorage.getItem("age"))

// localStorage.removeItem('age')
// localStorage.clear()