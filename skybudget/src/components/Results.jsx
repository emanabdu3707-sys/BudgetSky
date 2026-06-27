import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../components/image/ChatGPT Image May 14, 2026, 08_23_54 PM.png";
import { Plane, Hotel, UtensilsCrossed, ArrowLeft, RefreshCw, Star, Check, DollarSign, MapPin, Wallet, Car } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  AED: 3.67,
  JPY: 149.5,
  KRW: 1340,
  CNY: 7.24,
  TRY: 32.5,
  NOK: 10.8,
  IDR: 15800,
  ETB: 157.45
};

const HOTELS = {
  cheap: {
    name: "Budget Inn / Hostel",
    rating: 3,
    amenities: [
      "Free WiFi",
      "Shared Bathroom",
      "Basic Breakfast",
      "24/7 Reception",
    ],
    price: "$30-60/night",
  },
  normal: {
    name: "4-Star Comfort Hotel",
    rating: 4,
    amenities: [
      "Free WiFi",
      "Private Bathroom",
      "Full Breakfast",
      "Gym",
      "Pool",
      "Room Service",
    ],
    price: "$80-150/night",
  },
  luxury: {
    name: "5-Star Luxury Resort",
    rating: 5,
    amenities: [
      "Premium WiFi",
      "Luxury Suite",
      "Gourmet Breakfast",
      "Spa",
      "Infinity Pool",
      "Concierge",
      "Fine Dining",
    ],
    price: "$200-500/night",
  },
};

const ATTRACTIONS = {
  UAE: {
    cheap: ["Dubai Fountain Show", "Gold Souk", "Jumeirah Beach", "Al Fahidi District"],
    normal: ["Burj Khalifa At The Top", "Dubai Mall Aquarium", "Dubai Marina Cruise", "Miracle Garden"],
    luxury: ["Burj Khalifa VIP Experience", "Private Desert Safari", "Helicopter Tour", "Yacht Charter"],
  },
  Spain: {
    cheap: ["Retiro Park", "Free Walking Tours", "Gothic Quarter", "Beach Day"],
    normal: ["Sagrada Familia", "Park Güell", "Prado Museum", "Flamenco Show"],
    luxury: ["Private Alhambra Tour", "Wine Tasting in La Rioja", "VIP Tapas Tour", "Exclusive Art Gallery"],
  },
  "South Korea": {
    cheap: ["Gyeongbokgung Palace", "Bukchon Hanok Village", "Han River Park", "Night Markets"],
    normal: ["N Seoul Tower", "Lotte World", "DMZ Tour", "Korean Spa"],
    luxury: ["Private Palace Tour", "Michelin Star Dining", "Luxury Han River Cruise", "VIP K-Pop Experience"],
  },
  Japan: {
    cheap: ["Senso-ji Temple", "Fushimi Inari Shrine", "Nara Deer Park", "Cherry Blossom Viewing"],
    normal: ["Mount Fuji Tour", "Tokyo Tower", "Teamlab Borderless", "Onsen Experience"],
    luxury: ["Private Geisha Dinner", "Helicopter Tour", "Kaiseki Fine Dining", "Luxury Ryokan Stay"],
  },
  China: {
    cheap: ["Forbidden City", "Temple of Heaven", "Summer Palace", "Local Markets"],
    normal: ["Great Wall Tour", "Terracotta Warriors", "Bund Night Cruise", "Acrobat Show"],
    luxury: ["Private Great Wall Hike", "VIP Forbidden City Tour", "Luxury River Cruise", "High-end Tea Ceremony"],
  },
  Germany: {
    cheap: ["Brandenburg Gate", "East Side Gallery", "English Garden", "Free Museum Days"],
    normal: ["Neuschwanstein Castle", "Rhine Valley Cruise", "Berlin Wall Museum", "Beer Garden"],
    luxury: ["Private Castle Tour", "Michelin Star Dining", "BMW Welt Experience", "Black Forest Spa Resort"],
  },
  Turkey: {
    cheap: ["Hagia Sophia", "Blue Mosque", "Grand Bazaar", "Bosphorus Walk"],
    normal: ["Topkapi Palace", "Cappadocia Balloon Ride", "Ephesus Tour", "Turkish Bath"],
    luxury: ["Private Yacht Bosphorus Cruise", "Luxury Cave Hotel", "VIP Archaeological Tour", "Fine Dining Ottoman"],
  },
  Italy: {
    cheap: ["Trevi Fountain", "Pantheon", "Vatican Museums", "Walking Tours"],
    normal: ["Colosseum & Forum", "Venice Gondola Ride", "Florence Uffizi", "Pompeii Tour"],
    luxury: ["Private Vatican Tour", "Luxury Canal Cruise", "Michelin Star Dining", "Wine Tasting in Tuscany"],
  },
  Norway: {
    cheap: ["Oslo Opera House", "Vigeland Park", "Bryggen Wharf", "Hiking Trails"],
    normal: ["Fjord Cruise", "Viking Ship Museum", "Northern Lights Tour", "Flåm Railway"],
    luxury: ["Private Yacht Fjord Tour", "Luxury Northern Lights Lodge", "Helicopter Glacier Tour", "Fine Nordic Dining"],
  },
  UK: {
    cheap: ["British Museum", "Hyde Park", "Camden Market", "Free Walking Tours"],
    normal: ["Tower of London", "Buckingham Palace Tour", "London Eye", "Edinburgh Castle"],
    luxury: ["Private Royal Tour", "Afternoon Tea at Ritz", "West End VIP Show", "Private Thames Cruise"],
  },
  Indonesia: {
    cheap: ["Borobudur Temple", "Rice Terraces", "Beach Day", "Local Markets"],
    normal: ["Bali Water Temples", "Komodo Island Tour", "Mount Bromo Sunrise", "Traditional Dance Show"],
    luxury: ["Private Villa Resort", "Luxury Yacht Charter", "Helicopter Tour", "Fine Dining Ubud"],
  },
  Ethiopia: {
    cheap: ["Entoto Park", "Blue Nile Falls", "Unity Park", "Lake Hawassa"],
    normal: ["Lalibela Rock Churches", "Simien Mountains Trek", "Sof Omar Caves", "Gondar castles"],
    luxury: ["Kuriftu Resort & Spa Lake Tana", "Helicopter Simien Mountains", "Lake Tana Monasteries", "Danakil Depression"],
  },
};

const travelStyleLabels = {
  cheap: "Budget Travelers",
  normal: "Standard Experience",
  luxury: "Luxury Experience",
};

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  const tripData = location.state?.userInput;

  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [breakdown, setBreakdown] = useState(null);

  useEffect(() => {
    if (!tripData) {
      navigate("/");
      return;
    }
    calculateBreakdown();
  }, [tripData, navigate]);

  const calculateBreakdown = () => {
    const budget = parseFloat(tripData.budget) || 0;
    const days = parseInt(tripData.number_of_days) || 1;
    const travelers = parseInt(tripData.number_of_travelers) || 1;
    const style = tripData.style || "normal";

    let flightMultiplier = 0.35;
    let hotelPerNight = 60;
    let foodPerDay = 40;
    let transportPerDay = 20;
    let attractionPerDay = 30;

    if (style === "luxury") {
      flightMultiplier = 0.4;
      hotelPerNight = 200;
      foodPerDay = 100;
      transportPerDay = 50;
      attractionPerDay = 80;
    } else if (style === "normal") {
      flightMultiplier = 0.35;
      hotelPerNight = 100;
      foodPerDay = 60;
      transportPerDay = 30;
      attractionPerDay = 50;
    }

    const flights = Math.min(
      budget * flightMultiplier * travelers,
      budget * 0.5
    );

    const hotels = Math.min(
      hotelPerNight * days * travelers,
      (budget - flights) * 0.4
    );

    const food = Math.min(
      foodPerDay * days * travelers,
      (budget - flights - hotels) * 0.35
    );

    const transportation = Math.min(
      transportPerDay * days,
      (budget - flights - hotels - food) * 0.4
    );

    const attractions = Math.min(
      attractionPerDay * days,
      (budget - flights - hotels - food - transportation) * 0.5
    );

    const total = flights + hotels + food + transportation + attractions;
    const remaining = budget - total;

    setBreakdown({
      flights: Math.round(flights),
      hotels: Math.round(hotels),
      food: Math.round(food),
      transportation: Math.round(transportation),
      attractions: Math.round(attractions),
      total: Math.round(total),
      remaining: Math.round(remaining < 0 ? 0 : remaining),
    });
  };

  const convertCurrency = (amount) => {
    return (amount * EXCHANGE_RATES[selectedCurrency]).toFixed(2);
  };

  const getCurrencySymbol = () => {
    const symbols = {
      USD: "$",
      EUR: "€",
      GBP: "£",
      AED: "AED",
      JPY: "¥",
      KRW: "₩",
      CNY: "¥",
      TRY: "₺",
      NOK: "kr",
      IDR: "Rp",
      ETB: "Br"
    };
    return symbols[selectedCurrency] || "$";
  };

  if (!tripData || !breakdown) {
    return null;
  }

  const chartData = [
    { name: "Flights", value: breakdown.flights, color: "#3b82f6" },
    { name: "Hotels", value: breakdown.hotels, color: "#9333ea" },
    { name: "Food", value: breakdown.food, color: "#22c55e" },
    { name: "Transportation", value: breakdown.transportation, color: "#f97316" },
    { name: "Attractions", value: breakdown.attractions, color: "#ec4899" },
    { name: "Remaining", value: breakdown.remaining, color: "#6366f1" },
  ];

  const selectedHotel = HOTELS[tripData.style] || HOTELS.normal;

  return (
    <div className="container">
      <div className="results">
        <div className="result">
          <button className="back" onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
            <ArrowLeft size={18} /> Back to Home </button>

          <h2 style={{ marginTop: "20px" }}>Your Trip to {tripData.destination}</h2>
          <p style={{ marginTop: "10px", fontSize: "18px"}}>
            {tripData.number_of_days} Days • {tripData.number_of_travelers} Travelers • <span style={{ textTransform: "capitalize" }}>{tripData.style} Style</span>
          </p>
        </div>
      </div>

      <div className="secondcontainer">
        <div className="currencycontainer" style={{ margin: "20px 0" }}>
          <div className="flexer" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <RefreshCw style={{ color: "orange" }} />
            <h3>Currency Converter</h3>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              style={{ padding: "5px 10px", borderRadius: "5px" }}
            >
              {Object.keys(EXCHANGE_RATES).map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="card" >
          <div className="card-grid" >
            <Plane className="icon" style={{ color: "blue", backgroundColor: "lightblue", padding: "7px", borderRadius: "5px" }} />
            <h3>Flights</h3>
            <p style={{ textTransform: "capitalize" }}>{tripData.style} tier</p>
            <p style={{ fontWeight: "bold" }} className="number">
              {getCurrencySymbol()} {convertCurrency(breakdown.flights)}
            </p>
          </div>

          <div className="card-grid">
            <Hotel className="icon" style={{ color: "green", backgroundColor: "lightgreen", padding: "7px", borderRadius: "5px" }} />
            <h3>Hotels</h3>
            <p style={{ textTransform: "capitalize" }}>{tripData.style} Hotel</p>
            <p style={{ fontWeight: "bold" }} className="number">
              {getCurrencySymbol()} {convertCurrency(breakdown.hotels)}
            </p>
          </div>

          <div className="card-grid">
            <UtensilsCrossed className="icon" style={{ color: "white", backgroundColor: "pink", padding: "7px", borderRadius: "5px" }} />
            <h3>Food</h3>
            <p>Estimated meals</p>
            <p style={{ fontWeight: "bold" }} className="number">
              {getCurrencySymbol()} {convertCurrency(breakdown.food)}
            </p>
          </div>

          <div className="card-grid">
            <MapPin className="icon" style={{ color: "blue", backgroundColor: "lightblue", padding: "7px", borderRadius: "5px" }} />
            <h3>Attractions</h3>
            <p>Tours & activities</p>
            <p style={{ fontWeight: "bold" }} className="number">
              {getCurrencySymbol()} {convertCurrency(breakdown.attractions)}
            </p>
          </div>

          <div className="card-grid">
            <Car className="icon" style={{ color: "purple", backgroundColor: "pink", padding: "7px", borderRadius: "5px" }} />
            <h3>Transportation</h3>
            <p>Local transit</p>
            <p style={{ fontWeight: "bold" }} className="number">
              {getCurrencySymbol()} {convertCurrency(breakdown.transportation)}
            </p>
          </div>

          <div className="card-grid" style={{ background: "linear-gradient(to right, orange, yellow)", color: "white", padding: "15px", borderRadius: "8px" }}>
            <Wallet className="icon" style={{ backgroundColor: "yellow", color: "orange", padding: "7px", borderRadius: "5px" }} />
            <h3>Remaining Budget</h3>
            <p>Extra spending money</p>
            <p style={{ fontWeight: "bold" }}>
              {getCurrencySymbol()} {convertCurrency(breakdown.remaining)}
            </p>
          </div>
        </div>

        <div className="recommendation" style={{ margin: "30px 0" }}>
          <div className="star" style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
            <Hotel className="icon" style={{ color: "purple", backgroundColor: "pink", padding: "5px", marginRight: "10px", borderRadius: "5px" }} />
            <h2>Recommended Accommodation</h2>
          </div>
          <div className="border" style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
            <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>{selectedHotel.name}</h3>
            <div style={{ display: "flex", gap: "4px", marginBottom: "10px" }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  style={{
                    width: "1.25rem",
                    height: "1.25rem",
                    color: i < selectedHotel.rating ? "gold" : "gray",
                    fill: i < selectedHotel.rating ? "gold" : "none",
                  }}
                />
              ))}
            </div>
            <p style={{ color: "purple", fontWeight: "bold", marginBottom: "16px" }}>{selectedHotel.price}</p>
            <p style={{ fontWeight: "bold", marginBottom: "8px" }}>Amenities:</p>
            {selectedHotel.amenities.map((amenity, index) => (
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }} key={index}>
                <Check style={{ width: "16px", height: "16px", color: "green" }} />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

      <div className="att-container">
          <div className="att-card">
            <div className="">
              <h2 className="">
                <MapPin className="" style={{gap:"10px", color:"blue"}} /> Recommended Attractions for {travelStyleLabels[tripData.style]}
              </h2>
              <div className="att">
                {ATTRACTIONS[tripData.destination]?.[tripData.style]?.map((attraction, index) => (
                  <div key={index} className="att-grid">
                    <p className="font-medium">
                      {index + 1}.{attraction}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="logo">
            <img src={logo} alt="" style={{width:"600px", marginTop:"50px"}}/>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8" style={{ margin: "30px 0" }}>
          <h2 className="text-2xl font-bold mb-4 style-flex" style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "15px" }}>
            <MapPin style={{ color: "blue" }} /> Explore {tripData.destination} Map
          </h2>
          <div style={{ width: "100%", height: "450px", backgroundColor: "#e5e7eb", borderRadius: "8px", overflow: "hidden" }}>
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${encodeURIComponent(tripData.destination)}&t=&z=6&ie=UTF-8&output=embed`}
            ></iframe>
          </div>
        </div>

        <div style={{ margin: "40px 0", background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #eee" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <DollarSign style={{ color: "blue" }} />
            <h2>Budget Breakdown Chart</h2>
          </div>
          <div style={{ width: "100%", height: 400 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${getCurrencySymbol()}${convertCurrency(value)}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="summary-container">
          <div className="summary">
            <DollarSign  style={{marginTop:"35px"}} /> <h2>Trip Financial Summary</h2>
          </div>
          <div className="summary-grid">
            <div>
              <p>Total Budget</p>
              <h3 >
                {getCurrencySymbol()} {convertCurrency(parseFloat(tripData.budget) || 0)}
              </h3>
            </div>
            <div  >
              <p>Total Expenses</p>
              <h3>
                {getCurrencySymbol()} {convertCurrency(breakdown.total)}
              </h3>
            </div>
            <div>
              <p>Remaining Balance</p>
              <h3 >
                {getCurrencySymbol()} {convertCurrency(breakdown.remaining)}
              </h3>
            </div>
            <div>
              <p>Cost Per Person</p>
              <h3 >
                {getCurrencySymbol()} {convertCurrency(breakdown.total / (parseInt(tripData.number_of_travelers) || 1))}
              </h3>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}