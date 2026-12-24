// const buffer = Buffer.from("Hello Rudra", "utf8");

// console.log(buffer);
// console.log(buffer.toString("utf8"));




import fs from "node:fs";

const stream = fs.createReadStream("sample.txt", {
    encoding: "utf8"
});

stream.on("data", (chunk) => {
    console.log("Received chunk:", chunk);
});

stream.on("end", () => {
    console.log("File reading completed.");
});

stream.on("error", (error) => {
    console.error("File error:", error.message);
});
