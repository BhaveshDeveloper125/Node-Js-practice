// using the node js we can create the files.
var fs = require('fs');
fs.writeFileSync('Textfile.txt', 'This is the content of the file.');

// New file named Textfile.txt will be generated 

// Explaination : 
// in this code "fs" is the module and it is imported using the required() method like this , require('fs') 
// fs is a module named "file system" which is imported using the require('fs')