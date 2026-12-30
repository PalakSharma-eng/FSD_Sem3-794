const EventEmitter = require('events');

// 1. Custom EventEmitter
console.log("Question 1:");

class MyEmitter extends EventEmitter {}

const emitter = new MyEmitter();

emitter.on('greet', (name) => {
    console.log("Hello, " + name);
});

emitter.on('exit', () => {
    console.log("Goodbye!");
});

emitter.emit('greet', 'Palak');
emitter.emit('exit');


// 2. DOM-like Event Handling
console.log("\nQuestion 2:");

const button = new EventEmitter();

button.addEventListener = button.on;
button.dispatchEvent = button.emit;

button.addEventListener('click', () => {
    console.log("Button clicked!");
});

button.addEventListener('mouseover', () => {
    console.log("Mouse is over the button");
});

button.dispatchEvent('click');
button.dispatchEvent('mouseover');


// 3. Event Loop
console.log("\nQuestion 3:");

console.log("Start");

process.nextTick(() => {
    console.log("Process NextTick");
});

setTimeout(() => {
    console.log("SetTimeout");
}, 0);

setImmediate(() => {
    console.log("SetImmediate");
});

console.log("End");