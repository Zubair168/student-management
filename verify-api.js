const { server, mongoose } = require("./server");

// Helper to delay execution
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runTests() {
    console.log("\n==========================================");
    console.log("   STUDENT API AUTOMATED VERIFICATION   ");
    console.log("==========================================\n");

    // Wait a brief moment for MongoDB connection to establish
    console.log("⏳ Waiting for MongoDB connection to initialize...");
    await sleep(2000);

    const baseUrl = "http://localhost:5000";
    let testStudentId = null;

    try {
        // --- 1. POST CREATE STUDENT ---
        console.log("▶ Test 1: POST /items (Create Student)");
        const postResponse = await fetch(`${baseUrl}/items`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: "Ali",
                email: "ali@gmail.com",
                age: 21,
                department: "Computer Science"
            })
        });

        const createdStudent = await postResponse.json();
        console.log(`  - Status Code: ${postResponse.status} (Expected: 201)`);
        console.log("  - Response Body:", JSON.stringify(createdStudent));

        if (postResponse.status !== 201) {
            throw new Error(`POST /items failed with status ${postResponse.status}`);
        }
        if (!createdStudent._id) {
            throw new Error("Created student has no _id field");
        }
        testStudentId = createdStudent._id;
        console.log(`  ✅ Test 1 Passed! Captured Student ID: ${testStudentId}\n`);


        // --- 2. GET ALL STUDENTS ---
        console.log("▶ Test 2: GET /items (Get All Students)");
        const getAllResponse = await fetch(`${baseUrl}/items`);
        const allStudents = await getAllResponse.json();

        console.log(`  - Status Code: ${getAllResponse.status} (Expected: 200)`);
        console.log(`  - Found ${allStudents.length} student(s)`);

        if (getAllResponse.status !== 200) {
            throw new Error(`GET /items failed with status ${getAllResponse.status}`);
        }
        if (!Array.isArray(allStudents)) {
            throw new Error("GET /items response is not an array");
        }
        const hasCreated = allStudents.some(s => s._id === testStudentId);
        if (!hasCreated) {
            throw new Error("Created student was not found in the list of all students");
        }
        console.log("  ✅ Test 2 Passed!\n");


        // --- 3. GET STUDENT BY ID ---
        console.log(`▶ Test 3: GET /items/:id (Get Student by ID: ${testStudentId})`);
        const getOneResponse = await fetch(`${baseUrl}/items/${testStudentId}`);
        const foundStudent = await getOneResponse.json();

        console.log(`  - Status Code: ${getOneResponse.status} (Expected: 200)`);
        console.log("  - Response Body:", JSON.stringify(foundStudent));

        if (getOneResponse.status !== 200) {
            throw new Error(`GET /items/:id failed with status ${getOneResponse.status}`);
        }
        if (foundStudent._id !== testStudentId) {
            throw new Error(`Returned student ID (${foundStudent._id}) does not match requested ID (${testStudentId})`);
        }
        console.log("  ✅ Test 3 Passed!\n");


        // --- 4. PUT UPDATE STUDENT ---
        console.log(`▶ Test 4: PUT /items/:id (Update Student: ${testStudentId})`);
        const putResponse = await fetch(`${baseUrl}/items/${testStudentId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                department: "Software Engineering"
            })
        });

        const updatedStudent = await putResponse.json();
        console.log(`  - Status Code: ${putResponse.status} (Expected: 200)`);
        console.log("  - Response Body:", JSON.stringify(updatedStudent));

        if (putResponse.status !== 200) {
            throw new Error(`PUT /items/:id failed with status ${putResponse.status}`);
        }
        if (updatedStudent.department !== "Software Engineering") {
            throw new Error(`Update failed! Expected department to be 'Software Engineering', but got '${updatedStudent.department}'`);
        }
        console.log("  ✅ Test 4 Passed!\n");


        // --- 5. DELETE STUDENT ---
        console.log(`▶ Test 5: DELETE /items/:id (Delete Student: ${testStudentId})`);
        const deleteResponse = await fetch(`${baseUrl}/items/${testStudentId}`, {
            method: "DELETE"
        });

        const deleteResult = await deleteResponse.json();
        console.log(`  - Status Code: ${deleteResponse.status} (Expected: 200)`);
        console.log("  - Response Body:", JSON.stringify(deleteResult));

        if (deleteResponse.status !== 200) {
            throw new Error(`DELETE /items/:id failed with status ${deleteResponse.status}`);
        }
        console.log("  ✅ Test 5 Passed!\n");


        // --- 6. GET STUDENT BY ID (CONFIRM DELETION) ---
        console.log(`▶ Test 6: GET /items/:id (Verify Deletion: ${testStudentId})`);
        const verifyDeleteResponse = await fetch(`${baseUrl}/items/${testStudentId}`);
        const verifyDeleteBody = await verifyDeleteResponse.json();

        console.log(`  - Status Code: ${verifyDeleteResponse.status} (Expected: 404)`);
        console.log("  - Response Body:", JSON.stringify(verifyDeleteBody));

        if (verifyDeleteResponse.status !== 404) {
            throw new Error(`Verify deletion failed! Expected 404, but got ${verifyDeleteResponse.status}`);
        }
        console.log("  ✅ Test 6 Passed!\n");

        console.log("==========================================");
        console.log("🎉 ALL TESTS PASSED SUCCESSFULLY! 🎉");
        console.log("==========================================\n");

    } catch (error) {
        console.error("\n❌ TEST SUITE FAILED:");
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        console.log("🔌 Gracefully closing database connection and stopping Express server...");
        try {
            await mongoose.connection.close();
            console.log("✔ MongoDB connection closed.");
        } catch (err) {
            console.error("Error closing MongoDB:", err);
        }
        
        server.close(() => {
            console.log("✔ Express server stopped.");
            console.log("👋 Done!");
        });
    }
}

runTests();
