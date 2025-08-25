/*I COMPLETED THE DOCUMENTATION FROM MY ASSIGNMENT WITH THEIR RESPECTIVE INFORMATION
Class: CSCI390
Assignment: Node Modules
Author: Solange Correa
Date: 10-18-2024
This" smurfify.js" - A module to convert text to smurf speak */


//Export the smutfify function so it can be used in other file
export function smurfify(text) {
//The function takes 'text' as input and returns a new string with words replaced by 'smurf' variants.
  return text
    .replace(/\bgood\b/gi, 'smurfy') //Replace any instance of the word 'good' (case-insentive) with 'smurfy'
    .replace(/\bhappy\b/gi, 'smurfy') // Replace any instance of the word 'happy' (case-insensitive) with 'smurfy'.
    .replace(/\bgo\b/gi, 'smurf') //Replace any instance of the word 'go'(case-insentive) with 'smurf'
    .replace(/\byou\b/gi, 'smurf') //Replace any instance of the word 'you'(case-insentive) with 'smurf'
    .replace(/\bI\b/gi, 'Smurf'); //Replace any instance of the word 'I'(case-insentive) with 'smurf'
}
