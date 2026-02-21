export type WeatherCategory = "Hot" | "Cold" | "Moderate" | "Coastal";
export type Interest = "Food" | "Heritage" | "Nature" | "Adventure";
export type BudgetRange = "Budget" | "Mid-Range" | "Luxury";

export interface Destination {
  id: string;
  name: string;
  state: string;
  weatherCategory: WeatherCategory;
  budget: BudgetRange;
  interests: Interest[];
  lat: number;
  lon: number;
  description: string;
  attractions: string[];
  cuisine: string[];
  bestTime: string;
  tips: string[];
  image: string;
}

export const destinations: Destination[] = [
  {
    id: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    weatherCategory: "Hot",
    budget: "Mid-Range",
    interests: ["Heritage", "Food"],
    lat: 27.1767,
    lon: 78.0081,
    description: "Home to the iconic Taj Mahal, Agra is a city steeped in Mughal grandeur and timeless romance.",
    attractions: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh"],
    cuisine: ["Petha", "Bedai with Jalebi", "Mughlai Paratha", "Dalmoth"],
    bestTime: "October to March",
    tips: ["Visit Taj Mahal at sunrise for fewer crowds", "Hire an authorized guide at monuments", "Try street food at Sadar Bazaar"],
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800"
  },
  {
    id: "alleppey",
    name: "Alleppey",
    state: "Kerala",
    weatherCategory: "Coastal",
    budget: "Mid-Range",
    interests: ["Nature", "Food"],
    lat: 9.4981,
    lon: 76.3388,
    description: "Known as the Venice of the East, Alleppey offers enchanting houseboat cruises through serene backwaters.",
    attractions: ["Backwater Cruises", "Alleppey Beach", "Marari Beach", "Krishnapuram Palace"],
    cuisine: ["Karimeen Pollichathu", "Appam with Stew", "Kerala Sadya", "Toddy"],
    bestTime: "September to March",
    tips: ["Book houseboats in advance", "Try a sunset canoe ride", "Visit during Nehru Trophy Boat Race in August"],
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800"
  },
  {
    id: "coorg",
    name: "Coorg",
    state: "Karnataka",
    weatherCategory: "Moderate",
    budget: "Mid-Range",
    interests: ["Nature", "Adventure", "Food"],
    lat: 12.3375,
    lon: 75.8069,
    description: "The Scotland of India, Coorg is a misty hill station famous for coffee plantations and lush greenery.",
    attractions: ["Abbey Falls", "Raja's Seat", "Dubare Elephant Camp", "Namdroling Monastery"],
    cuisine: ["Pandi Curry", "Akki Roti", "Bamboo Shoot Curry", "Coorgi Coffee"],
    bestTime: "October to March",
    tips: ["Stay at a homestay for authentic experience", "Trek to Tadiandamol peak", "Buy fresh coffee beans"],
    image: "https://images.unsplash.com/photo-1597735881932-d9664c9bbcea?w=800"
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    state: "West Bengal",
    weatherCategory: "Cold",
    budget: "Budget",
    interests: ["Nature", "Heritage", "Food"],
    lat: 27.0360,
    lon: 88.2627,
    description: "The Queen of Hills, Darjeeling offers breathtaking views of Kanchenjunga and world-famous tea gardens.",
    attractions: ["Tiger Hill Sunrise", "Darjeeling Himalayan Railway", "Tea Gardens", "Batasia Loop"],
    cuisine: ["Momos", "Thukpa", "Darjeeling Tea", "Churpee"],
    bestTime: "March to May, October to November",
    tips: ["Ride the toy train early morning", "Visit a tea factory", "Carry warm clothes year-round"],
    image: "https://images.unsplash.com/photo-1622308644420-b20142dc993c?w=800"
  },
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    weatherCategory: "Coastal",
    budget: "Mid-Range",
    interests: ["Nature", "Food", "Adventure", "Heritage"],
    lat: 15.2993,
    lon: 74.1240,
    description: "India's beach paradise, Goa blends Portuguese heritage with sun-kissed shores and vibrant nightlife.",
    attractions: ["Baga Beach", "Basilica of Bom Jesus", "Dudhsagar Falls", "Fort Aguada"],
    cuisine: ["Fish Curry Rice", "Bebinca", "Vindaloo", "Feni"],
    bestTime: "November to February",
    tips: ["Rent a scooter to explore", "Visit South Goa for quieter beaches", "Try local shack food over restaurants"],
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
  },
  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    weatherCategory: "Hot",
    budget: "Budget",
    interests: ["Heritage", "Adventure"],
    lat: 15.3350,
    lon: 76.4600,
    description: "A UNESCO World Heritage Site, Hampi's boulder-strewn landscape is dotted with ruins of the Vijayanagara Empire.",
    attractions: ["Virupaksha Temple", "Vittala Temple", "Elephant Stables", "Matanga Hill Sunrise"],
    cuisine: ["Ragi Mudde", "Bisi Bele Bath", "Mango Lassi", "Banana Chips"],
    bestTime: "October to February",
    tips: ["Rent a bicycle to explore ruins", "Watch sunset from Hemakuta Hill", "Cross the river for hippie island"],
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800"
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    weatherCategory: "Hot",
    budget: "Mid-Range",
    interests: ["Heritage", "Food", "Adventure"],
    lat: 26.9124,
    lon: 75.7873,
    description: "The Pink City dazzles with majestic forts, vibrant bazaars, and the warmth of Rajasthani hospitality.",
    attractions: ["Hawa Mahal", "Amber Fort", "City Palace", "Jantar Mantar"],
    cuisine: ["Dal Baati Churma", "Laal Maas", "Ghewar", "Pyaaz Kachori"],
    bestTime: "October to March",
    tips: ["Elephant ride at Amber Fort", "Shop at Johari Bazaar", "Visit Nahargarh Fort at sunset"],
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800"
  },
  {
    id: "kashmir",
    name: "Kashmir",
    state: "Jammu & Kashmir",
    weatherCategory: "Cold",
    budget: "Mid-Range",
    interests: ["Nature", "Adventure", "Food"],
    lat: 34.0837,
    lon: 74.7973,
    description: "Paradise on Earth — Kashmir enchants with snow-capped peaks, pristine lakes, and Mughal gardens.",
    attractions: ["Dal Lake", "Gulmarg Gondola", "Mughal Gardens", "Pahalgam Valley"],
    cuisine: ["Rogan Josh", "Dum Aloo", "Noon Chai", "Wazwan"],
    bestTime: "March to October (Summer), December to February (Snow)",
    tips: ["Stay on a houseboat on Dal Lake", "Try skiing in Gulmarg", "Buy saffron and Pashmina shawls"],
    image: "https://images.unsplash.com/photo-1597074866923-dc0589150458?w=800"
  },
  {
    id: "leh",
    name: "Leh-Ladakh",
    state: "Ladakh",
    weatherCategory: "Cold",
    budget: "Mid-Range",
    interests: ["Adventure", "Nature"],
    lat: 34.1526,
    lon: 77.5771,
    description: "The Land of High Passes, Ladakh offers otherworldly landscapes, ancient monasteries, and thrilling road trips.",
    attractions: ["Pangong Lake", "Nubra Valley", "Khardung La", "Thiksey Monastery"],
    cuisine: ["Thukpa", "Skyu", "Butter Tea", "Momos"],
    bestTime: "June to September",
    tips: ["Acclimatize for 2 days before trekking", "Carry altitude sickness medicine", "Get Inner Line Permits in advance"],
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
  },
  {
    id: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    weatherCategory: "Cold",
    budget: "Budget",
    interests: ["Nature", "Adventure"],
    lat: 32.2396,
    lon: 77.1887,
    description: "Nestled in the Himalayas, Manali is a haven for adventure seekers and nature lovers alike.",
    attractions: ["Rohtang Pass", "Solang Valley", "Hadimba Temple", "Old Manali"],
    cuisine: ["Siddu", "Trout Fish", "Dham", "Bhey"],
    bestTime: "October to June",
    tips: ["Book Rohtang permits online in advance", "Visit Old Manali for cafes", "Try river rafting in Beas"],
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800"
  },
  {
    id: "mysore",
    name: "Mysore",
    state: "Karnataka",
    weatherCategory: "Moderate",
    budget: "Budget",
    interests: ["Heritage", "Food", "Nature"],
    lat: 12.2958,
    lon: 76.6394,
    description: "The City of Palaces, Mysore is renowned for its royal heritage, silk sarees, and the grand Dasara festival.",
    attractions: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "St. Philomena's Church"],
    cuisine: ["Mysore Pak", "Mysore Masala Dosa", "Bisi Bele Bath", "Filter Coffee"],
    bestTime: "October to March",
    tips: ["Visit the palace lit up on Sundays", "Buy Mysore silk and sandalwood", "Attend Dasara if visiting in October"],
    image: "https://images.unsplash.com/photo-1600112356915-089aea0f1b93?w=800"
  },
  {
    id: "puducherry",
    name: "Puducherry",
    state: "Puducherry",
    weatherCategory: "Coastal",
    budget: "Budget",
    interests: ["Heritage", "Food", "Nature"],
    lat: 11.9416,
    lon: 79.8083,
    description: "A French colonial gem on the Coromandel Coast, Puducherry charms with pastel streets and serene beaches.",
    attractions: ["Promenade Beach", "Auroville", "French Quarter", "Paradise Beach"],
    cuisine: ["French Crepes", "Chettinad Chicken", "Filter Coffee", "Seafood"],
    bestTime: "October to March",
    tips: ["Rent a cycle in the French Quarter", "Visit Auroville's Matrimandir", "Try café hopping on Rue Suffren"],
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800"
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    weatherCategory: "Moderate",
    budget: "Budget",
    interests: ["Adventure", "Nature", "Heritage"],
    lat: 30.0869,
    lon: 78.2676,
    description: "The Yoga Capital of the World, Rishikesh sits on the Ganges and draws spiritual seekers and thrill-seekers alike.",
    attractions: ["Laxman Jhula", "Triveni Ghat Aarti", "Beatles Ashram", "River Rafting"],
    cuisine: ["Aloo Puri", "Chole Bhature", "Fresh Fruit Juices", "Organic Café Food"],
    bestTime: "September to November, March to May",
    tips: ["Try bungee jumping at Jumpin Heights", "Attend Ganga Aarti at sunset", "Book rafting with certified operators"],
    image: "https://images.unsplash.com/photo-1583396060232-390fcaa5fc62?w=800"
  },
  {
    id: "shimla",
    name: "Shimla",
    state: "Himachal Pradesh",
    weatherCategory: "Cold",
    budget: "Budget",
    interests: ["Nature", "Heritage"],
    lat: 31.1048,
    lon: 77.1734,
    description: "The former British summer capital, Shimla enchants with colonial architecture and pine-clad mountains.",
    attractions: ["The Ridge", "Mall Road", "Jakhoo Temple", "Christ Church"],
    cuisine: ["Madra", "Tudkiya Bhath", "Sidu", "Chana Madra"],
    bestTime: "March to June, December to February (Snow)",
    tips: ["Walk the Mall Road in the evening", "Take the Kalka-Shimla toy train", "Visit during snowfall for magic"],
    image: "https://images.unsplash.com/photo-1597074866923-dc0589150458?w=800"
  },
  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    weatherCategory: "Hot",
    budget: "Luxury",
    interests: ["Heritage", "Food", "Nature"],
    lat: 24.5854,
    lon: 73.7125,
    description: "The City of Lakes, Udaipur is a romantic jewel of Rajasthan with floating palaces and shimmering waters.",
    attractions: ["Lake Pichola", "City Palace", "Jag Mandir", "Saheliyon-ki-Bari"],
    cuisine: ["Dal Baati Churma", "Gatte ki Sabzi", "Mawa Kachori", "Lassi"],
    bestTime: "September to March",
    tips: ["Take a sunset boat ride on Lake Pichola", "Dine at a lakeside restaurant", "Visit Monsoon Palace for panoramic views"],
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800"
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    weatherCategory: "Hot",
    budget: "Budget",
    interests: ["Heritage", "Food"],
    lat: 25.3176,
    lon: 83.0065,
    description: "One of the oldest living cities in the world, Varanasi is a spiritual epicenter on the sacred Ganges.",
    attractions: ["Dashashwamedh Ghat Aarti", "Kashi Vishwanath Temple", "Sarnath", "Boat Ride on Ganges"],
    cuisine: ["Banarasi Paan", "Kachori Sabzi", "Thandai", "Malaiyo"],
    bestTime: "October to March",
    tips: ["Attend evening Ganga Aarti", "Take an early morning boat ride", "Explore the narrow gallis for silk shops"],
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800"
  },
];
