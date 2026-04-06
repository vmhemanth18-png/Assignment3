// studentPlacement.js

const { MongoClient } = require("mongodb");

// Connection URL
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

// Database Name
const dbName = "placementDB";

async function main() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection("students");

    // (Optional) Clear old data to avoid duplicates
    await collection.deleteMany({});
    console.log("🧹 Old data cleared");

    // Insert Students
    await collection.insertMany([
      {
        name: "Arun",
        department: "CSE",
        cgpa: 8.5,
        placed: true,
        company: "TCS"
      },
      {
        name: "Priya",
        department: "ECE",
        cgpa: 7.8,
        placed: false,
        company: null
      },
      {
        name: "Karthik",
        department: "IT",
        cgpa: 9.1,
        placed: true,
        company: "Infosys"
      }
    ]);

    console.log("\n📥 Students inserted");

    // Find All Students
    const allStudents = await collection.find().toArray();
    console.log("\n📋 All Students:");
    console.log(allStudents);

    // Find Placed Students
    const placedStudents = await collection.find({ placed: true }).toArray();
    console.log("\n🎯 Placed Students:");
    console.log(placedStudents);

    // Update Student (Priya gets placed)
    await collection.updateOne(
      { name: "Priya" },
      { $set: { placed: true, company: "Wipro" } }
    );

    console.log("\n✏️ Updated Priya's placement status");

    // Delete Student (Arun removed)
    await collection.deleteOne({ name: "Arun" });
    console.log("\n🗑️ Deleted Arun");

    // Final Data
    const finalData = await collection.find().toArray();
    console.log("\n📦 Final Data:");
    console.log(finalData);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
    console.log("\n🔌 Connection closed");
  }
}

// Run the function
main();