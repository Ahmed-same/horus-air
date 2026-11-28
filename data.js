// Horus Air — demo airline data (fictional carrier)
// Photos: free images from Wikimedia Commons (credited in README).
const AIRPORTS = [
  { code:"CAI", city:"Cairo", country:"Egypt" },
  { code:"DXB", city:"Dubai", country:"UAE" },
  { code:"IST", city:"Istanbul", country:"Turkey" },
  { code:"LHR", city:"London", country:"United Kingdom" },
  { code:"CDG", city:"Paris", country:"France" },
  { code:"FCO", city:"Rome", country:"Italy" },
  { code:"JED", city:"Jeddah", country:"Saudi Arabia" },
  { code:"MLE", city:"Malé", country:"Maldives" }
];

// key: "FROM-TO", value: [duration minutes, base price EGP]
const ROUTES = {
  "CAI-DXB": [200, 6500], "DXB-CAI": [195, 6100],
  "CAI-IST": [130, 5800], "IST-CAI": [135, 5500],
  "CAI-LHR": [300, 12500], "LHR-CAI": [295, 11900],
  "CAI-CDG": [280, 11200], "CDG-CAI": [275, 10800],
  "CAI-FCO": [210, 8400], "FCO-CAI": [205, 8100],
  "CAI-JED": [120, 4900], "JED-CAI": [115, 4700],
  "CAI-MLE": [390, 15800], "MLE-CAI": [385, 15100]
};

const DESTINATIONS = [
  { code:"CAI", city:"Cairo", blurb:"The Pyramids, the Nile and 4,500 years of history.", from: 4900,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/960px-All_Gizah_Pyramids.jpg" },
  { code:"DXB", city:"Dubai", blurb:"Futuristic skylines, desert safaris and record-breaking malls.", from: 6100,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg/960px-Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg" },
  { code:"IST", city:"Istanbul", blurb:"Two continents, one city — bazaars, mosques and the Bosphorus.", from: 5500,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Istanbul_asv2020-02_img55_View_of_Be%C5%9Fikta%C5%9F.jpg/960px-Istanbul_asv2020-02_img55_View_of_Be%C5%9Fikta%C5%9F.jpg" },
  { code:"LHR", city:"London", blurb:"Royal parks, world-class museums and the Thames.", from: 11900,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Tower_Bridge_London_Dusk_Feb_2006.jpg/960px-Tower_Bridge_London_Dusk_Feb_2006.jpg" },
  { code:"CDG", city:"Paris", blurb:"The Eiffel Tower, croissants and evening walks by the Seine.", from: 10800,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Paris_-_The_Eiffel_Tower_in_spring_-_2307.jpg/960px-Paris_-_The_Eiffel_Tower_in_spring_-_2307.jpg" },
  { code:"FCO", city:"Rome", blurb:"Colosseum mornings and gelato evenings in the Eternal City.", from: 8100,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Colosseum_in_Rome%2C_Italy_-_April_2007.jpg/960px-Colosseum_in_Rome%2C_Italy_-_April_2007.jpg" },
  { code:"JED", city:"Jeddah", blurb:"Red Sea corniche, historic Al-Balad and gateway to Makkah.", from: 4700,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Jeddah_Corniche_18.jpg/960px-Jeddah_Corniche_18.jpg" },
  { code:"MLE", city:"Malé", blurb:"Turquoise lagoons and overwater villas in the Maldives.", from: 15100,
    img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Maldives_island_beach_1.jpg/960px-Maldives_island_beach_1.jpg" }
];

const HERO_IMG = "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Embraer_190_-_Wing_and_winglet_at_sunset.jpg/960px-Embraer_190_-_Wing_and_winglet_at_sunset.jpg";

const FLEET = [
  { type:"Airbus A320neo", seats:180, range:"4,000 km", note:"The workhorse of our regional network." },
  { type:"Boeing 737 MAX 8", seats:189, range:"5,700 km", note:"Quiet cabins on medium-haul routes." },
  { type:"Boeing 787-9 Dreamliner", seats:285, range:"12,000 km", note:"Long-haul comfort with dimming windows." }
];
