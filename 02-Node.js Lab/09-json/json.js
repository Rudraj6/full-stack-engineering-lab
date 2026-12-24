
import fs from "node:fs/promises";

async function main() {
    const user = {
        id: 1,
        name: "Rudra",
        role: "Developer"
    };

    // Save the object as JSON text
    await fs.writeFile(
        "user.json",
        JSON.stringify(user, null, 2)
    );

    // Read the file and convert JSON text to an object
    const fileData = await fs.readFile("user.json", "utf8");
    const savedUser = JSON.parse(fileData);

    console.log("Saved user:", savedUser.name);
}

main().catch(console.error);
