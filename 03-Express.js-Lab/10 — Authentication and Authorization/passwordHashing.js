import bcrypt, { compare } from "bcryptjs";

const password = "myPassword123";

const hashedPassword = await bcrypt.hash(password, 10);

console.log(`HashedPassword: ${hashedPassword}`);


console.log(`OriginalPassword: ${password}`);

const WrongPassword = "Rudra@124"
const checkPassword = await bcrypt.compare(WrongPassword,hashedPassword);



if(!checkPassword){
    console.log("Wrong Password Match: false");
}else{
    console.log("Correct Password Match: true");    
}

console.log(`Password Match: ${checkPassword}`)