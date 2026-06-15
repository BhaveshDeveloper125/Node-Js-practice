// Core Modules & Global Object

// Modules : In node module is a block of code that is written to achieve the specific functionality.
// 3 types of modules are available 
    // 1.Core modules : Default modules Provided by the node
    // 2.Third party modules : Externallt downloaded the modules.
    // 3.Custome modules : Dev can create his own module.

    // fs, os are the core module
    const fs = require('fs');
    fs.writeSync('dummy.txt','trying with module');


// Objects : 
// in console.log() , console is the global module which we can use without importing it.