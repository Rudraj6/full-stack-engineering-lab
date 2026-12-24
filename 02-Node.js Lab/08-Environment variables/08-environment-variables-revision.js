
/*
MODULE 8: ENVIRONMENT VARIABLES

Purpose:
Keep configuration outside application code.
Useful for local development and deployment.
*/

// Read environment variables
const PORT = process.env.PORT || 5000;
const APP_NAME = process.env.APP_NAME || "MyNodeApp";

console.log("App name:", APP_NAME);
console.log("Port:", PORT);

/*
.env example:

PORT=5000
APP_NAME=MyNodeApp

Run:
node --env-file=.env 08-env-demo.js

IMPORTANT:
1. Add .env to .gitignore.
2. Never commit real passwords or API keys.
3. Configure production variables in the hosting
   platform's environment-variable settings.
4. If a secret was exposed, rotate it.

INTERVIEW QUICK NOTES

Q: What is process.env?
A: It provides access to environment variables.

Q: Why use a .env file?
A: To separate local configuration and secrets
   from application source code.

Q: Does Node.js automatically load .env?
A: Not by default in every setup. Use --env-file
   or a suitable configuration package.

Q: Is .gitignore enough if .env was already committed?
A: No. Remove it from tracking and rotate exposed secrets.
*/
