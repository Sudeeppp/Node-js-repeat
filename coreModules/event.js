import events from 'events'

const eventEmitter = new events.EventEmitter();

//adding event // creating event
eventEmitter.addListener("printMessage", () => {
    console.log("hello world");
    
}) 

eventEmitter.on("greet", greet)

function greet() {
    console.log("hello");

}
//excuting events  // emitting events

// eventEmitter.emit("greet");
// eventEmitter.emit("printMessage");


// remove events
// eventEmitter.removeListener("greet", greet);
// eventEmitter.removeAllListeners("greet");

eventEmitter.emit("greet");