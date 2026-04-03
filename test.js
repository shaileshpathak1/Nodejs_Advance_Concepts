//const result=require('./hello.js')
const fs=require('fs')
fs.writeFileSync('./text.txt',"hello")
//console.log(result)


fs.writeFile('./teb.txt', 'gm', (err) => {
  if (err) {
    console.error('Error writing to file:', err);
    return;
  }
  console.log('File written successfully!');
  //fs.appendFileSync("./tebt.txt", `kya`)
});
fs.appendFileSync("./tebt.txt", `kya`)

