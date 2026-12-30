const fs = require('fs');

// Create
fs.writeFileSync('demo.txt', 'Hello World');
console.log("File created successfully");

// Read
const data = fs.readFileSync('demo.txt', 'utf8');
console.log("File content: " + data);

// Update
fs.appendFileSync('demo.txt', '\nWelcome to Node.js');
console.log("File updated successfully");

// Read updated file
const updatedData = fs.readFileSync('demo.txt', 'utf8');
console.log("Updated content: " + updatedData);

// Delete
fs.unlinkSync('demo.txt');
console.log("File deleted successfully");