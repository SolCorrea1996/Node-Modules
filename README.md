# NODE MODULES-CSCI390

## PUN PROGRAM
Create a program to display puns/jokes ("pun.js") in color on the terminal using two different modules found on "npm" called puns.dev and chalk.
If there is a command-line argument provided, use it to search for a pun and display a random from the set of results.
Be sure to handle error cases! Display the pun in one color and the punchline in another.

### INSTRUCTIONS
Interface Details Pun program:

NAME

pun.js - Outputs a pun and it's punchline using colors in the terminal.

SYNOPSIS

pun.js [OPTIONS]

OPTIONS

-s, --search QUERY

Searches for a pun that matches the query.

-id NUM, --id NUM

Outputs the pun with the id of NUM

-h, --help

Output a usage message and exit.

EXIT STATUS

Normally the program should exit with a status of 0 if no errors have occurred, if an error occurred the process will exit with a status of 1. 

EXAMPLES LIKE SHOWS ON THE NEXT IMAGE BELLOW:
![PUN SENTENCES](NodeModules-1.jpg)

Example 1 (no args):

Execute:

node pun.js

Output:

Q: How do you find a spider on the internet?

A: Check out its web site!



Example 2 (id):

Execute:

node pun.js -id 59

Output:

Q: How do you find a spider on the internet?

A: Check out its web site!



## SMURF SPEAK
Create a second program "smurf-speak.js" that uses a module you developed to convert speech to smurf speak. Implement three (or more) of common smurf that is in our new file "smurfify.js" expressions shown here:
https://smurfsfanon.fandom.com/wiki/Smurf_(language)

### INSTRUCTIONS
Interface Details Smurf Speak:

In terms of program interaction, please implement the following command line interface:

NAME

smurf-speak.js - Converts the users input to smurf speak.

SYNOPSIS

smurf-speak.js USERTEXT

MANDATORY ARGUMENTS

USERTEXT

The string to have keywords replaced with smurf speak.

EXIT STATUS

Normally the program should exit with a status of 0 if no errors have occurred, if an error occurred the process will exit with a status of 1.

EXAMPLES

Example 1:

Execute:

node smurf-speak.js "I'll be glad when I finally get there."

Output:

I'll be smurfy when I finally get there.

LIKE SHOWS ON THE NEXT IMAGE BELLOW:
![Smurf Speak](NodeModules-2.jpg)




SOLANGE CORREA - correaholguins2@winthrop.edu
