
import fs from 'fs'

// create

// // //async
// console.log("start");
// fs.writeFile("./demo.txt", "write the data ",(err)=>{
//     if(err) console.log();
//     else console.log("file created");
// })
// console.log("end");

// ////sync
// console.log("start");
// fs.writeFileSync("./demo1.txt", "write the data  in syncronosly")

// console.log("end");


//------------------------------read ----------------------------------

// //async
// fs.readFile("./demo.txt", "utf-8", (error, data) => {
//     if (error) console.log(error);
//     // else console.log(data.toString());
//     else console.log(data);
    
// })


// //sync
// let data = fs.readFileSync("./demo1.txt", "utf-8");
// console.log(data);


// --------------------------------update-----------------

// //async
// fs.appendFile("./demo.txt", " Hello Node Js ", (err) => {
//     if (err) console.log(err);
//     else console.log("file updated");
// })


//sync
// fs.appendFileSync("./demo1.txt", " Add soething New ")


// ---------------------Delete --------------

// async
// fs.unlink("./demo.txt", (err) => {
//     if (err) console.log(err);
//     else console.log("file deleted");
// })

//sync
// fs.unlinkSync("./demo1.txt")


// ------------------copy file=-------------

// fs.copyFile("./demo.txt","./copy.txt",(err)=>{
//     if (err) {
//         console.log(err);
        
//     } else {
//         console.log("copy file created");
        
//     }
// })


//=----------------link------------------
// if any channge happened in link file it will reflect in demo file 
fs.link("./demo.txt","./link.txt",(err)=>{
    if (err) {
        console.log(err);
        
    } else {
        console.log("link file created");
        
    }
})