import {  useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Plane, MapPin, DollarSign, Calendar, Users, Sparkles } from "lucide-react";
import img from "../components/image/logo512.png";
import axiosBase from "../axiosBase"; 

const COUNTRIES = [ "UAE", "Spain", "South Korea", "Japan", "China", "Germany", "Turkey", "Italy", "Norway", "UK", "Indonesia", "Ethiopia" ];

export default function Home() {
 const navigate = useNavigate();
  const startingLocationRef = useRef();
  const destinationRef = useRef();
  const budgetRef = useRef();
  const daysRef = useRef();
  const travelersRef = useRef();
  const travelStyleRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
  
  if (!token) {
    alert("Your session has expired or you are not logged in. Please log in again.");
    navigate("/login");
    return;
  }
    const tripPayload = {
      starting_location: startingLocationRef.current.value,
      destination: destinationRef.current.value,
      budget: budgetRef.current.value,
      number_of_days: daysRef.current.value,
      number_of_travelers: travelersRef.current.value,
      style: travelStyleRef.current.value,
    };

console.log("Token being sent:", token);
    try {
      const response = await axiosBase.post("/plan", tripPayload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  } );
       if (response.data.token) {
          localStorage.setItem("token", response.data.token);
          } 
     navigate("/Results", {
      state: {
        userInput: tripPayload,       
        planDetails: response.data   
      },
    });
  } catch (error) {
    console.error("Trip Generation Error:", error);
    if (error.response?.status === 401) {
      alert("Session unauthorized. Please log in again.");
    } else {
       console.log("FULL ERROR:", error);
      alert(error.response?.data?.message || "Failed to generate your trip plan.");
    }
  }
};

  return (
    <div className="home">
      <div className="relative">
        <div className="relativez">
          <div className="hero">
            <Plane className="plane" />
            <h1 className="welcome"> Welcome To SkyBudget</h1>
          </div>
          <p className="description">
            Enter your destination, budget, and travel style — get <br />instant flight options, hotel picks, food estimates, and <br /> a complete trip cost breakdown.
          </p>
        </div>
      </div>

     
      <div className="enter">
        <form onSubmit={handleSubmit} className="form">
          <div className="form-grid">
            <div className="first">
              
              <div>
                <label><MapPin style={{ color: "red" }} /> Starting Location </label> <br />
                <input type="text" ref={startingLocationRef} required placeholder="Enter city or country" />
              </div>

              <div>
                <label><Plane style={{ color: "yellow" }} /> Destination </label> <br />
                <select ref={destinationRef} required className="options">
                  <option value="">Select destination</option>
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country}> {country} </option>
                  ))}
                </select>
              </div>

              <div>
                <label><DollarSign style={{ color: "green" }} /> Budget (USD)</label> <br />
                <input type="number" ref={budgetRef} required min="100" placeholder="Enter your budget" />
              </div>
            </div>

            <div className="second">
             
              <div>
                <label><Calendar style={{ color: "blue" }} /> Number of Days </label> <br />
                <input type="number" ref={daysRef} required min="1" placeholder="Trip duration" />
              </div>

              <div>
                <label><Users style={{ color: "purple" }} /> Number of Travelers </label> <br />
                <input type="number" ref={travelersRef} required min="1" placeholder="How many people?" />
              </div>

              <div>
                <label><Sparkles style={{ color: "pink" }} />Travel Style </label> <br />
                <select ref={travelStyleRef} required className="options">
                  <option value="">Select travel style</option>
                  <option value="cheap">Budget-Friendly</option>
                  <option value="normal">Standard</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>
            </div>
          </div>

          <button type="submit" className="plan"><Plane /> Plan My Trip </button>
        </form>
      </div>


      <footer style={{ marginTop: "30px" }}>
        <h3 style={{ fontSize: "20px", display: "inline-flex", gap: "5px" }}><img src={img} alt="" style={{ width: "3%" }} />SkyBudget</h3>
        <p>Smart budget planning for international travel. <br /> Get instant cost breakdowns for <br /> 12 destinations worldwide.</p>
        <hr />
        <div>
          <p>© 2026 SkyBudget. All rights reserved.</p>
          <p>Budget estimates are approximations — actual costs may vary.</p>
        </div>
      </footer>
    </div>
  );
}