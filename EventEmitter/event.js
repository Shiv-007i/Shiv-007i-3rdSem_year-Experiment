const EventEmitter = require('events'); //class
const myEmitter = new EventEmitter();   //object
//use two method on and emit, use emit to 
//trigger or invoke the event

myEmitter.on('greet' , (name)=>{
    console.log(`Hello ${name}! Welcome to Node.js`)
});

myEmitter.on('exit' , ()=>{
    console.log("Application Closed.");
});

myEmitter.emit('greet', 'Shivendra');
myEmitter.emit('exit')

myEmitter.on('exit' , ()=>{
    console.log("Application Closed (second listener)");
})
myEmitter.emit('greet' , 'Shivendra');
myEmitter.emit('exit');