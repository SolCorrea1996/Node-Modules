/*I COMPLETED THE DOCUMENTATION FROM MY ASSIGNMENT WITH THEIR RESPECTIVE INFORMATION
Class: CSCI390
Assignment: Nodu Modules
Author: Solange Correa
Date: 10-18-2024
This is assignment Node Modules "node pun.js" 
*/
//Called this program by "node pun.js" or node pun.js --help if needs help how works.

// Import 'createRequire' to allow the use of CommonJS modules in an ES module.
import { createRequire } from 'module';
const require = createRequire(import.meta.url); // Create a require function to load CommonJS modules.

// Import the 'puns.dev' and 'chalk' modules.
const puns = require('puns.dev'); // Module for fetching random puns.
const chalk = require('chalk');   // Module for adding colors to terminal output.

// Get command-line arguments and skip the first two (node path and script path).
const args = process.argv.slice(2);

// Define variables to store option values.
let searchQuery = null; // Store the query for searching puns.
let punId = null;       // Store the ID if the user searches for a pun by ID.

// Loop through the command-line arguments to check for options.
for (let i = 0; i < args.length; i++) {
    if (args[i] === '--search' || args[i] === '-s') {
        searchQuery = args[i + 1]; // Get the value after the '--search' or '-s' flag.
    } else if (args[i] === '--id' || args[i] === '-i') {
        punId = parseInt(args[i + 1], 10); // Get the value after the '--id' or '-i' or  flag and convert it to a number.
    } else if (args[i] === '--help' || args[i] === '-h') {
        // If '--help' or '-h' is passed, display usage information.
        console.log("Usage: node pun.js [OPTIONS]");
        console.log("Options:");
        console.log("  -s, --search QUERY     Search for a pun with a query.");
        console.log("  -i, --id NUM            Get a pun by its ID.");
        console.log("  -h, --help             Show this help message.");
        process.exit(0); // Exit the process with a success code.
    }
}

// Function to display a pun with color formatting.
const displayPun = (pun) => {
    console.log(chalk.hex('#FFC0CB').bold("Pun: " + pun.pun));      // Display the pun in pink.
    console.log(chalk.yellow.bold("Punchline: " + pun.punchline));  // Display the punchline in yellow.
};

// Check if the user provided a pun ID.
if (punId !== null) {
    // Search for a pun with the specified ID.
    const punById = puns.all().find(pun => pun.id === punId); // Look for the pun by its ID in the list of all puns.
    if (punById) {
        displayPun(punById); // If found, display the pun.
    } else {
        console.log(chalk.red("No pun found with the provided ID.")); // If not found, show an error message.
    }
}
// Check if the user provided a search query.
else if (searchQuery) {
    const results = puns.search(searchQuery); // Search for puns matching the query.
    if (results.length > 0) {
        const randomResult = results[Math.floor(Math.random() * results.length)]; // Pick a random result from the search results.
        displayPun(randomResult); // Display the found pun.
    } else {
        console.log(chalk.red("No puns found matching the query.")); // If no matching puns, show an error message.
    }
}
// If no arguments are provided, display a random pun.
else {
    const randomPun = puns.random(); // Get a random pun.
    displayPun(randomPun); // Display the random pun.
}
