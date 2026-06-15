// path modules and Global constants
// Module simpy means packages 

// Package : path module is a built in core module of node js that provides the utilities for working with the file and directory path.


// Global constant : Global constant is a value that is always available in the code without requiring an import or declaration.

const path = require('path');
const file = 'text/abcd.txt'

console.log(path.extname(file));//Gives Extesion name
console.log(path.dirname(file));//Gives directory name
console.log(path.basename(file));//Gives file name/basename
console.log(path.resolve("text","abcd.txt"));//Gives complete file path
console.log(path.isAbsolute(file));//Gives absolute path

// __dirname and __filename are the global constants

console.log(__dirname);//Gives dir path
console.log(__filename);//Gives file path
