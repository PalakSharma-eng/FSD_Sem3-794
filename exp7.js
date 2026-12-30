const { MongoClient } = require("mongodb");

async function main() {
    const client = new MongoClient("mongodb://127.0.0.1:27017");

    await client.connect();

    const db = client.db("studentDB");
    const students = db.collection("students");

    await students.insertOne({
        name: "Palak",
        rollNo: 101,
        branch: "CSE"
    });

    const data = await students.find().toArray();
    console.log(data);

    await client.close();
}

main();