var {promisify} = require('util')
var fs = require('fs')
var delay = (seconds, callback) => {
    if(seconds > 3){
        callback(new Error(`${seconds} seconds is too long!`))
    }else{
        setTimeout(()=> callback(null, `the ${seconds} second delay is over.`), seconds)
    }
}

delay(3, (error, message)=>{
    if(error){
        console.log(error.message)
    }else{
        console.log(message)
    }
})

var promiseDelay = promisify(delay)
promiseDelay(5)
   .then(console.log)
   .catch((error)=> console.log(`error:${error.message}`))


var writeFile = promisify(fs.writeFile) 
writeFile('sample.txt','This is a sample')
.then(()=> console.log('file successfully created'))
.catch((error)=> console.log('error creating file'))


//USING THE PROMISIFY FUNCTION WE CAN CONVERT ANY NORMAL FUNCTION INTO PROMISE