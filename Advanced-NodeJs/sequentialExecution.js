var fs = require('fs')
var {promisify} = require('util')

var writeFile = promisify(fs.writeFile)
var unlink = promisify(fs.unlink)
var beep = () => process.stdout.write("\x07")
var delay = (seconds) => new Promise((resolves)=>{
    setTimeout(resolves, seconds*1000)
})


//clean code (sequential execution using .then .catch)
const doStuffSequentially = () => Promise.resolve()
.then(()=>console.log('starting'))
.then(()=>delay(1))
.then(()=> 'waiting')
.then(console.log)
.then(()=>delay(2))
.then(()=> writeFile('file.txt', 'Sample File...'))
.then(beep)
.then(()=> 'file.txt created')
.then(console.log)
.then(()=>delay(3))
.then(()=>unlink('file.txt'))
.then(beep)
.then(()=> 'file.txt removed')
.then(console.log)
.catch(console.error)
// .catch((error)=> console.log(error))

 
//Not clean doing same stuff sequentially
const doStuffSequentially1 = () =>{
    console.log('starting')
    setTimeout(()=>{
        console.log('waiting');
  
    setTimeout(()=>{
        console.log('waiting some more');
        fs.watchFile('file.tsxt','Sample File...', error => {
            if(error){
                console.error(error);
            }else{
                beep();
                console.log('file.txt created')
                setTimeout(()=>{
                    beep();
                    fs.unlink('file.txt', error=>{
                        if(error){
                            console.error(error)
                        }else{
                            console.log('file.txt removed');
                            console.log('sequential execution completed')
                        }
                    })
                }, 3000)
            }
        })
    }, 2000)

      }, 1000)
}

//using async await (this is introduced in ES2017)
const doStuffSequentially2 = async ()=>{
      console.log('starting')
      await delay(1)
      console.log('waiting')
      await delay(2)
      try {
        await writeFile('file.txt','Sample File...');
        beep()
      } catch (error) {
        console.error(error)
      }
      console.log('file.txt created')
      await delay(3)
      await unlink('file.txt')
      beep();
      console.log('file.txt removed');

      return Promise.resolve()
}

doStuffSequentially2()
