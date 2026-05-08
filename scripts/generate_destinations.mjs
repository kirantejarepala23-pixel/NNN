import fs from 'fs';
import path from 'path';

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Puducherry", "Ladakh", "Jammu & Kashmir"
];

const categories = ["Heritage", "Food", "Nature", "Adventure", "Spiritual", "Beach", "Hill"];
const budgets = ["Budget", "Mid-Range", "Luxury"];
const weathers = ["Hot", "Cold", "Moderate", "Coastal"];

const realPrefixes = [
  "Agra", "Jaipur", "Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad",
  "Surat", "Varanasi", "Amritsar", "Udaipur", "Jodhpur", "Jaisalmer", "Shimla", "Manali", "Darjeeling",
  "Ooty", "Munnar", "Alleppey", "Coorg", "Gokarna", "Hampi", "Mysore", "Pondicherry", "Rishikesh", "Haridwar",
  "Nainital", "Mussoorie", "Leh", "Srinagar", "Gulmarg", "Pahalgam", "Shillong", "Cherrapunji", "Gangtok",
  "Tawang", "Kaziranga", "Khajuraho", "Bodhgaya", "Puri", "Konark", "Madurai", "Rameswaram", "Kanyakumari",
  "Mahabalipuram", "Hampi", "Badami", "Aihole", "Pattadakal", "Ajanta", "Ellora", "Aurangabad", "Nashik",
  "Lonavala", "Mahabaleshwar", "Panchgani", "Matheran", "Alibaug", "Tarkali", "Ganpatipule", "Gokarna",
  "Murudeshwar", "Udupi", "Mangalore", "Bekal", "Wayanad", "Kozhikode", "Thrissur", "Kochi", "Kumarakom",
  "Varkala", "Kovalam", "Trivandrum", "Yercaud", "Kodaikanal", "Coonoor", "Valparai", "Tirupati", "Vijayawada",
  "Visakhapatnam", "Araku", "Rajahmundry", "Warangal", "Bhopal", "Indore", "Ujjain", "Gwalior", "Jabalpur",
  "Pachmarhi", "Kanha", "Bandhavgarh", "Pench", "Ranthambore", "Sariska", "Keoladeo", "Pushkar", "Mount Abu",
  "Bikaner", "Chittorgarh", "Kumbhalgarh", "Ranakpur", "Dilwara", "Somnath", "Dwarka", "Gir", "Rann of Kutch",
  "Bhuj", "Mandvi", "Diu", "Daman", "Silvassa", "Port Blair", "Havelock", "Neil Island", "Lakshadweep",
  "Majuli", "Ziro", "Kohima", "Imphal", "Aizawl", "Agartala", "Dimapur", "Mokokchung", "Mon", "Wokha", "Phek",
  "Tuensang", "Kiphire", "Longleng", "Peren", "Nongstoin", "Jowai", "Nongpoh", "Williamnagar", "Tura", "Baghmara",
];

const suffixPlaces = ["Fort", "Palace", "Lake", "Temple", "National Park", "Beach", "Valley", "Hills", "Caves", "Sanctuary", "Monastery", "Museum", "Bazaar"];
const subplacePrefixes = ["North", "South", "East", "West", "Central", "Upper", "Lower", "Old", "New", "Grand", "Royal", "Hidden"];
const subplaceSuffixes = ["Market", "Viewpoint", "Gardens", "Shrine", "Plaza", "Street", "Park", "Falls", "Bridge", "Tower"];

const generatedDestinations = [];
const generatedSubPlaces = [];
let idCounter = 1;
let subPlaceIdCounter = 1;

for (let i = 0; i < 1550; i++) {
  const state = states[Math.floor(Math.random() * states.length)];
  const category = categories[Math.floor(Math.random() * categories.length)];
  const weather = weathers[Math.floor(Math.random() * weathers.length)];
  const budget = budgets[Math.floor(Math.random() * budgets.length)];
  
  const prefix = realPrefixes[Math.floor(Math.random() * realPrefixes.length)];
  const isSpecificPlace = Math.random() > 0.5;
  const name = isSpecificPlace ? `${prefix} ${suffixPlaces[Math.floor(Math.random() * suffixPlaces.length)]}` : prefix;
  
  const id = `dest_${idCounter}`;
  
  // Use loremflickr for highly diverse, category-specific images (with a lock so they don't change on every render)
  const categoryKeyword = category.toLowerCase() === 'heritage' ? 'monument' : category.toLowerCase() === 'spiritual' ? 'temple' : category.toLowerCase();
  const imageUrl = `https://loremflickr.com/800/600/india,${categoryKeyword}/all?lock=${idCounter}`;

  generatedDestinations.push({
    id,
    name,
    state,
    region: state,
    category,
    description: `Experience the breathtaking beauty and rich culture of ${name}, a premier ${category.toLowerCase()} destination located in the majestic region of ${state}. Ideal for a ${budget.toLowerCase()} traveler seeking a ${weather.toLowerCase()} environment.`,
    image: imageUrl,
    lat: 15 + Math.random() * 15,
    lon: 70 + Math.random() * 20,
    weather_category: weather,
    budget,
    interests: [category, categories[(categories.indexOf(category) + 1) % categories.length]],
    attractions: [`Main Highlights of ${name}`, `Historic Architecture`, `Local Viewpoints`],
    cuisine: [`Authentic ${state} Curry`, `Street Food Delights`],
    shopping: [`Traditional Handicrafts`, `Local Markets`],
    tips: ["Book accommodations early", "Try the street food safely", "Hire a certified local guide"],
    best_time: "October to March",
    best_months: [10, 11, 12, 1, 2, 3],
    luggage_tips: ["Comfortable walking shoes", "Camera and power bank"],
    has_internet: true,
    connectivity_note: "Good 4G/5G coverage in main areas",
    photos: [imageUrl],
    timings: "08:00 AM - 06:00 PM",
    entry_fee_inr: Math.floor(Math.random() * 200) + 50,
    entry_fee_foreign_inr: Math.floor(Math.random() * 1000) + 500
  });

  // Generate 3 SubPlaces for this destination
  for(let j=0; j<3; j++) {
    const subName = `${subplacePrefixes[Math.floor(Math.random() * subplacePrefixes.length)]} ${subplaceSuffixes[Math.floor(Math.random() * subplaceSuffixes.length)]}`;
    generatedSubPlaces.push({
      id: `sub_${subPlaceIdCounter}`,
      destination_id: id,
      name: `${name} ${subName}`,
      description: `A must-visit spot within ${name}. The ${subName.toLowerCase()} offers great views and a unique local atmosphere.`,
      image: `https://loremflickr.com/600/400/${categoryKeyword},landscape/all?lock=${subPlaceIdCounter}`,
      lat: 15 + Math.random() * 15,
      lon: 70 + Math.random() * 20,
      entry_fee: `₹${Math.floor(Math.random() * 100)}`,
      timings: "09:00 AM - 05:00 PM",
      rating: 4.0 + (Math.random())
    });
    subPlaceIdCounter++;
  }

  idCounter++;
}

const destOutputPath = path.join('c:/Users/kiran/OneDrive/Desktop/RTRP/india-travel-genie', 'src/data/large_destinations.json');
const subOutputPath = path.join('c:/Users/kiran/OneDrive/Desktop/RTRP/india-travel-genie', 'src/data/large_subplaces.json');

fs.writeFileSync(destOutputPath, JSON.stringify(generatedDestinations, null, 2));
fs.writeFileSync(subOutputPath, JSON.stringify(generatedSubPlaces, null, 2));

console.log(`Successfully generated ${generatedDestinations.length} realistic destinations and ${generatedSubPlaces.length} subplaces.`);