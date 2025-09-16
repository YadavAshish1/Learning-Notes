var fs = require('fs');
var {promisify} = require('util');
var writeFile = promisify(fs.writeFile);
var readFile = promisify(fs.readFile);
var unlink = promisify(fs.unlink);
var readdir = promisify(fs.readdir);
var beep = () => process.stdout.write('\x07');
var delay = (seconds) => new Promise(resolve => setTimeout(resolve, seconds * 1000))

// Promise.all([
//     writeFile('readme.md', 'Hello World!'),
//     writeFile('readme.txt', 'Hello World!'),
//     writeFile('readme.json', '{"message": "Hello World!"}')
// ]).then(()=>readdir(__dirname))
// .then(console.log)

Promise.all([
    unlink('readme.md'),
    unlink('readme.txt'),
    delay(3),
    unlink('readme.json')
]).then(()=>readdir(__dirname))
.then(console.log)