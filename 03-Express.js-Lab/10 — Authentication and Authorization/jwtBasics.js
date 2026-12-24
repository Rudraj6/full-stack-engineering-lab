import jwt from "jsonwebtoken";



//1.seperate AccessSecert
const RefereshSecert = "This_is_refereshSecret";
const AccessSecert = "This_is_accessSecert";


//2.user info (Payload)
const user = {
    userId: 101,
    role: "admin"
};


//3.Generate Access Token
const accessToken = jwt.sign(user,AccessSecert, {expiresIn: "30m"});


//4.Generate Referesh Token
const refereshToken = jwt.sign({userId: user.userId}, RefereshSecert, {expiresIn: "10d"})



console.log("Refersh Token:", refereshToken);

console.log("Access Token:", accessToken);


//5. Verify Refresh Token 
const Payload = jwt.decode(accessToken,AccessSecert);
const Payload2 = jwt.decode(refereshToken,AccessSecert);


console.log("Payload is:",Payload);
console.log("Payload2 is:",Payload2);

const decodeRefreshToken = jwt.verify(refereshToken, RefereshSecert);


console.log("Verified Refresh Token:", decodeRefreshToken);

//6. Generate a new Access Token

const newaccessToken = jwt.sign(
    {
        userID: decodeRefreshToken.userId,
        role: user.role
    },
    AccessSecert,
    {expiresIn: "15m"}

);

console.log("New Access Token:", newaccessToken);


try{
    const result = jwt.verify(accessToken, "Wrong_secret");
    console.log("Verified:", result);
} catch (err) {
    console.log("Verification Failed:", err.message);
}