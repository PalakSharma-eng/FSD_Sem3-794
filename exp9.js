const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function main() {
    await client.connect();

    const students = client.db("studentDB").collection("students");

    // POST - Add student
    app.post("/students", async (req, res) => {
        const result = await students.insertOne(req.body);
        res.json(result);
    });

    // GET - Retrieve all students
    app.get("/students", async (req, res) => {
        const data = await students.find().toArray();
        res.json(data);
    });

    // PUT - Update student by ID
    app.put("/students/:id", async (req, res) => {
        const result = await students.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.json(result);
    });

    // DELETE - Delete student by ID
    app.delete("/students/:id", async (req, res) => {
        const result = await students.deleteOne({
            _id: new ObjectId(req.params.id)
        });
        res.json(result);
    });

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}

main();