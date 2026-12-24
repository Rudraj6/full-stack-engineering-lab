import bycrpt from "bcryptjs";

const users = [];


const registerUser = async (name, email, password) =>{



    const AlreadyRegistedUser =users.find(x => x.email.toLowerCase() === email.toLowerCase());


 if(AlreadyRegistedUser){
    return  console.log("User already exists");
 } 



    const hashedPassword = await bycrpt.hash(password,10);


    const newUser = {
        name,
        email,
        password:hashedPassword
    };

 

 

 users.push(newUser);

    console.log("user is successfully Registered");

    return newUser;
 

   
};


// await registerUser("Raj", "Raj@gmail.com", "cdd");

await registerUser("Raj", "Raj@gmail.com.", "cdd");


await registerUser("Raj", "Raj@gmail.com.", "cdd");





console.log(users);



const loginUser = async(email, password)=>{


        const user =users.find(user => user.email.toLowerCase() === email.toLowerCase());
                                   
        if(!user){
            return console.log("Invalid email or password");
        }


    const correctPassword = await bycrpt.compare(password, user.password);


    if(!correctPassword){
       return console.log("Invalid email or password")
    }

        return console.log("Login successful")



};


await loginUser("Raj@gmail.com.", "cdd");

await loginUser("Raj@gmail.com.", "wrongPassword");

await loginUser("unknown@gmail.com", "cdd");