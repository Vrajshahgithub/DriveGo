import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import ConnectionDb from "./db/db.js"
import app from "./app.js"

app.use(cors())
dotenv.config()

// app.get("/api/cars", (req, res) => {
//   const CarsDetails = [
//     {
//       id: 1,
//       name: "BMW X5",
//       details: "Luxury SUV with premium comfort",
//       area: "Ahmedabad"
//     },
//     {
//       id: 2,
//       name: "Mercedes C-Class",
//       details: "Elegant sedan with smooth performance",
//       area: "Surat"
//     },
//     {
//       id: 3,
//       name: "Audi Q7",
//       details: "Premium SUV with spacious interior",
//       area: "Vadodara"
//     },
//     {
//       id: 4,
//       name: "Toyota Fortuner",
//       details: "Powerful SUV suitable for long drives",
//       area: "Rajkot"
//     },
//     {
//       id: 5,
//       name: "Mahindra XUV700",
//       details: "Comfortable SUV with modern features",
//       area: "Gandhinagar"
//     },
//     {
//       id: 6,
//       name: "Hyundai Creta",
//       details: "Comfortable car for city and highway rides",
//       area: "Bhavnagar"
//     },
//     {
//       id: 7,
//       name: "Kia Seltos",
//       details: "Stylish SUV with comfortable seating",
//       area: "Jamnagar"
//     },
//     {
//       id: 8,
//       name: "Tata Nexon",
//       details: "Compact SUV with practical features",
//       area: "Anand"
//     },
//     {
//       id: 9,
//       name: "Maruti Suzuki Swift",
//       details: "Easy to drive and perfect for city travel",
//       area: "Nadiad"
//     },
//     {
//       id: 10,
//       name: "Hyundai Verna",
//       details: "Stylish sedan with smooth driving experience",
//       area: "Mehsana"
//     },
//     {
//       id: 11,
//       name: "Honda City",
//       details: "Reliable sedan with comfortable interiors",
//       area: "Navsari"
//     },
//     {
//       id: 12,
//       name: "Toyota Innova Crysta",
//       details: "Spacious family car for comfortable trips",
//       area: "Vapi"
//     },
//     {
//       id: 13,
//       name: "Jeep Compass",
//       details: "Premium SUV with strong road presence",
//       area: "Bharuch"
//     },
//     {
//       id: 14,
//       name: "MG Hector",
//       details: "Feature-rich SUV with spacious cabin",
//       area: "Junagadh"
//     },
//     {
//       id: 15,
//       name: "Tata Harrier",
//       details: "Powerful SUV with premium design",
//       area: "Morbi"
//     },
//     {
//       id: 16,
//       name: "Hyundai Venue",
//       details: "Compact SUV ideal for everyday travel",
//       area: "Surendranagar"
//     },
//     {
//       id: 17,
//       name: "Kia Carens",
//       details: "Spacious MPV suitable for family travel",
//       area: "Patan"
//     },
//     {
//       id: 18,
//       name: "Maruti Suzuki Baleno",
//       details: "Fuel-efficient hatchback for city driving",
//       area: "Himmatnagar"
//     },
//     {
//       id: 19,
//       name: "Volkswagen Virtus",
//       details: "Sporty sedan with refined performance",
//       area: "Amreli"
//     },
//     {
//       id: 20,
//       name: "Skoda Slavia",
//       details: "Premium sedan with excellent driving comfort",
//       area: "Porbandar"
//     },
//     {
//       id: 21,
//       name: "BMW 3 Series",
//       details: "Sporty luxury sedan with premium interiors",
//       area: "Ahmedabad"
//     },
//     {
//       id: 22,
//       name: "Mercedes GLC",
//       details: "Luxury SUV with powerful performance",
//       area: "Surat"
//     },
//     {
//       id: 23,
//       name: "Audi A4",
//       details: "Premium sedan with elegant styling",
//       area: "Vadodara"
//     },
//     {
//       id: 24,
//       name: "Toyota Camry",
//       details: "Comfortable premium sedan for long journeys",
//       area: "Rajkot"
//     },
//     {
//       id: 25,
//       name: "Mahindra Scorpio-N",
//       details: "Strong SUV built for adventurous trips",
//       area: "Gandhinagar"
//     },
//     {
//       id: 26,
//       name: "Hyundai Alcazar",
//       details: "Spacious three-row SUV for families",
//       area: "Bhuj"
//     },
//     {
//       id: 27,
//       name: "Kia Sonet",
//       details: "Compact SUV with modern styling",
//       area: "Dwarka"
//     },
//     {
//       id: 28,
//       name: "Tata Safari",
//       details: "Large SUV with comfortable seating",
//       area: "Veraval"
//     },
//     {
//       id: 29,
//       name: "Maruti Suzuki Ertiga",
//       details: "Practical family car with spacious seating",
//       area: "Godhra"
//     },
//     {
//       id: 30,
//       name: "Honda Elevate",
//       details: "Modern SUV with comfortable interiors",
//       area: "Dahod"
//     },
//     {
//       id: 31,
//       name: "Renault Kiger",
//       details: "Affordable compact SUV for city travel",
//       area: "Botad"
//     },
//     {
//       id: 32,
//       name: "Nissan Magnite",
//       details: "Compact SUV with stylish exterior",
//       area: "Palanpur"
//     },
//     {
//       id: 33,
//       name: "Citroen C3",
//       details: "Compact hatchback with comfortable ride",
//       area: "Deesa"
//     },
//     {
//       id: 34,
//       name: "Tata Punch",
//       details: "Compact car with SUV-inspired design",
//       area: "Kalol"
//     },
//     {
//       id: 35,
//       name: "Maruti Suzuki Brezza",
//       details: "Reliable SUV for daily and highway travel",
//       area: "Kadi"
//     },
//     {
//       id: 36,
//       name: "Hyundai i20",
//       details: "Premium hatchback with stylish design",
//       area: "Modasa"
//     },
//     {
//       id: 37,
//       name: "Volkswagen Taigun",
//       details: "Sporty SUV with strong performance",
//       area: "Valsad"
//     },
//     {
//       id: 38,
//       name: "Skoda Kushaq",
//       details: "Premium compact SUV with European design",
//       area: "Bardoli"
//     },
//     {
//       id: 39,
//       name: "Jeep Meridian",
//       details: "Premium seven-seater SUV for road trips",
//       area: "Vyara"
//     },
//     {
//       id: 40,
//       name: "MG Astor",
//       details: "Smart SUV with comfortable interiors",
//       area: "Dholka"
//     },
//     {
//       id: 41,
//       name: "Tata Altroz",
//       details: "Premium hatchback with solid build quality",
//       area: "Sanand"
//     },
//     {
//       id: 42,
//       name: "Hyundai Aura",
//       details: "Compact sedan suitable for city travel",
//       area: "Mahuva"
//     },
//     {
//       id: 43,
//       name: "Maruti Suzuki Dzire",
//       details: "Comfortable and economical sedan",
//       area: "Gondal"
//     },
//     {
//       id: 44,
//       name: "Toyota Urban Cruiser Hyryder",
//       details: "Modern hybrid SUV with efficient performance",
//       area: "Jetpur"
//     },
//     {
//       id: 45,
//       name: "Mahindra Thar",
//       details: "Adventure SUV with rugged design",
//       area: "Gandhidham"
//     },
//     {
//       id: 46,
//       name: "Force Gurkha",
//       details: "Rugged SUV designed for off-road adventures",
//       area: "Kutch"
//     },
//     {
//       id: 47,
//       name: "BMW X3",
//       details: "Luxury SUV with sporty performance",
//       area: "Ahmedabad"
//     },
//     {
//       id: 48,
//       name: "Mercedes E-Class",
//       details: "Premium sedan with luxurious comfort",
//       area: "Surat"
//     },
//     {
//       id: 49,
//       name: "Audi Q5",
//       details: "Luxury SUV with refined performance",
//       area: "Vadodara"
//     },
//     {
//       id: 50,
//       name: "Toyota Innova Hycross",
//       details: "Spacious hybrid MPV for family journeys",
//       area: "Rajkot"
//     }
//   ];

//   if(req.query.search)  //car search 
//   {
//     const filtercars=CarsDetails.filter((items)=>items.name.toLowerCase().includes(req.query.search.toLowerCase())) //car search filter logic
    
//     res.json(filtercars)

//     return
//   }

//   res.json(CarsDetails);
// });


ConnectionDb().
then(()=>{
  app.listen(process.env.PORT,()=>{
    console.log(`server run on: ${process.env.PORT}`)
})
})
.catch((error)=>{
  console.log("MONGODB ERROR OCCURE",error)
})

