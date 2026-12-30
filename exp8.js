const { MongoClient } = require("mongodb");

async function main() {
    const client = new MongoClient("mongodb://127.0.0.1:27017");

    await client.connect();

    const db = client.db("studentDB");
    const students = db.collection("students");

    // Insert 5 students
    await students.insertMany([
        {name: "Aman", age: 19},
        {name: "Rahul", age: 21},
        {name: "Priya", age: 22},
        {name: "Neha", age: 20},
        {name: "Rohan", age: 23}
    ]);

    // Find students older than 20
    console.log("Students older than 20:");
    console.log(await students.find({
        age: {$gt: 20}
    }).toArray());

    // Update student's age
    await students.updateOne(
        {name: "Aman"},
        {$set: {age: 21}}
    );

    // Delete one student
    await students.deleteOne({name: "Rohan"});

    // Display remaining students
    console.log("Remaining students:");
    console.log(await students.find().toArray());

    await client.close();
}

main();