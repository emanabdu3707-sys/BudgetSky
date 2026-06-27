const connection = require("../db")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

const login =async(req, res)=>{
   const {email, password} = req.body;
    if(!email || !password){
       return res.status(400).json({msg:"all feilds are required"})
    }

try {
    const [rows] = await connection.query (`SELECT * from users WHERE email = ?`,[email] );
    
  if(rows.length === 0) { return res.status(404).json({msg:"user not found"})
  } 
  
  const user = rows[0];

  const matchPass = await bcrypt.compare(password, user.password)
  if(!matchPass){
     return res.status(400).json({msg:"invalid Credential"})
  }

  const token = jwt.sign({ id: user.user_id }, process.env.SECRET_KEY, { expiresIn: "1h",});
  return res.status(200).json({msg:"successfully login", token})
  
} catch (error) {
      console.log(error);
     res.status(500).json({msg:"internal issue"})
    
}}

module.exports = login