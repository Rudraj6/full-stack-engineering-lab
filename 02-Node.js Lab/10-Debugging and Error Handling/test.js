const getuser = async() =>{
    try{
       const user = JSON.parse('{"name": "Rudra"}');
       console.log(user);
       return user;
    }
    catch(err){
        console.error("Failed to parse user:", err.message);
        return null;
    }
}

getuser();