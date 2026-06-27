import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axiosBase from "../axiosBase";

function Create() {
   const navigate = useNavigate();
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [authError, setAuthError] = useState("");

  const firstNameRef = useRef();
  const lastNameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  
  const handleAuthSubmit = async (e) => {
    e.preventDefault();

    setAuthError(""); 

    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    try {
      if (isLogin) { const response = await axiosBase.post("/login", { email, password });
        console.log("Login Successful:", response.data);
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }
        navigate("/Home")
        setShowAuth(false); 
      } else {
        const firstName = firstNameRef.current.value;
        const lastName = lastNameRef.current.value;

        const response = await axiosBase.post("/signup", {
          firstName, lastName, email, password,
        });

        console.log("Signup Successful", response.data);
          navigate("/Home")
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
          setShowAuth(false);
        } else {
          setIsLogin(true);
        }
      }
    } catch (error) {

  setAuthError(
    error.response?.data?.msg ||  "An authentication error occurred.");
}
  };
 const inputStyle = {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
  };

  return (
   <div className="create">
    <div className="hero-button" style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <p style={{color:"brown", fontSize:"17px" ,fontWeight:"bold"}}>After creating your account please Login</p>
        {!showAuth ? (
          <button className="start-button" onClick={() => setShowAuth(true)}> Get Started </button>
        ) : 
         (
          <form onSubmit={handleAuthSubmit}>
            <div style={{ width: "320px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
                {isLogin ? "Login" : "Create Account"}
              </h2>

              {authError && <p style={{ color: "red", textAlign: "center", fontSize: "13px" }}>{authError}</p>}

              {!isLogin && (
                <>
                  <input type="text" ref={firstNameRef} placeholder="First Name" style={inputStyle} required />
                  <input type="text" ref={lastNameRef} placeholder="Last Name" style={inputStyle} required />
                </>
              )}

              <input type="email" ref={emailRef} placeholder="Email" style={inputStyle} required />
              <input type="password" ref={passwordRef} placeholder="Password" style={inputStyle} required />

              <button type="submit" style={{ padding: "12px", backgroundColor: "#eaca8b", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px" }}>
                {isLogin ? "Login" : "Sign Up"}
              </button>

              <p style={{ textAlign: "center", fontSize: "14px" }}>
                {isLogin ? "Don't have an account?" : "Already have an account?" }
                <span onClick={() => { setIsLogin(!isLogin); setAuthError(""); }} style={{ color: "#eaca8b", marginLeft: "5px", cursor: "pointer", fontWeight: "bold" }}>
                  {isLogin ? "Sign Up" : "Login"}
                </span>
              </p>
            </div>
          </form>
        )}
      </div>
   </div>
  )
}

export default Create