const connection = require("../db")
const bcrypt =  require("bcrypt")

const signup =async (req, res)=>{
     const {firstName, lastName, email, password} = req.body;
    if(!firstName || !lastName || !email || !password){
       return res.status(400).json({msg:"all feilds are required"})
    }
      if(password.length < 8){
        return res.status(400).json({msg:"password must be at least 8 characters"})
    }
  try {
      const selectUser = `SELECT email from users WHERE email = ?`
    const [user]= await connection.query(selectUser, [email])
    if(user.length > 0 ){
        return res.status(400).json({msg:"user already existed"})
    }

    const hashPassword= await bcrypt.hash(password, 10)
    const insert = `INSERT INTO users(first_name, last_name, email, password) VALUES(?,?,?,?)`
    await connection.query(insert, [firstName, lastName, email, hashPassword])

    return res.status(200).json({msg:"successfully sign up"})
  } catch (error) {
    console.log("BACKEND ERROR:", error);
     res.status(500).json({msg:"internal issue"})
    
  }
}

module.exports ={signup}