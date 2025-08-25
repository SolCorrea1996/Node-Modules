
/*I COMPLETED THE DOCUMENTATION FROM MY ASSIGNMENT WITH THEIR RESPECTIVE INFORMATION
Class: CSCI390
Assignment:Node Modules
Author: Solange Correa
Date: 10-18-2024
This is my program smurf-speak.js - Converts user input to Smurf Speak
*/

/*This imports the 'smurfify' function from another file called 'smurfify.js'
  That function is responsible for converting words into 'smurfy speak' */
import { smurfify } from './smurfify.js';

/* Get user input from command line
This captures the text input from the user on the command line
'process.argv.slice(2) takes all the arguments passed after the script's name, and 'join('')' merges them into a single string, separated by spaces
*/
const inputText = process.argv.slice(2).join(' ');

/* Convert the final Smurf speak
This calls the 'smurfify' function to convert the user's input into 'smurf speak' and stores the result in the 'smurftext' variable

*/
const smurfText = smurfify(inputText);

/* Display the result
This print the converted 'smurf speak' result to the console*/
console.log(smurfText);
