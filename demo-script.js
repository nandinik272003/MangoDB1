// Demo Script: MongoDB Shell Integration with Contact Book App
// This script demonstrates how MongoDB shell operations automatically sync with the web application

console.log("=== Contact Book App - MongoDB Shell Integration Demo ===\n");

console.log("1. First, open a new terminal/command prompt");
console.log("2. Connect to MongoDB shell by typing: mongo");
console.log("3. Switch to the contactbook database: use contactbook\n");

console.log("=== CREATE Operations ===");
console.log("// Insert a new contact directly in MongoDB shell:");
console.log('db.contacts.insertOne({ name: "Alice Wonderland", email: "alice@example.com", phone: "+1234567890", address: "Wonderland" })\n');

console.log("=== READ Operations ===");
console.log("// View all contacts in MongoDB shell:");
console.log("db.contacts.find().pretty()\n");

console.log("Refresh the web application to see the new contact automatically appear!\n");

console.log("=== UPDATE Operations ===");
console.log("// Update a contact directly in MongoDB shell:");
console.log('db.contacts.updateOne({ name: "Alice Wonderland" }, { $set: { phone: "+9999999999" } })\n');

console.log("Refresh the web application to see the updated contact information!\n");

console.log("=== DELETE Operations ===");
console.log("// Delete a contact directly in MongoDB shell:");
console.log('db.contacts.deleteOne({ name: "Alice Wonderland" })\n');

console.log("Refresh the web application to see the contact has been removed!\n");

console.log("=== Key Points ===");
console.log("1. Changes made in MongoDB shell are immediately reflected in the web application");
console.log("2. Changes made in the web application are immediately reflected in MongoDB");
console.log("3. Both interfaces work with the same database collection (contacts)");
console.log("4. No additional synchronization is needed - it's automatic!\n");

console.log("=== Try These Additional Commands ===");
console.log("// Count all contacts:");
console.log("db.contacts.countDocuments()\n");

console.log("// Find contacts with a specific email domain:");
console.log('db.contacts.find({ email: { $regex: "@example.com" } }).pretty()\n');

console.log("// Update all contacts to add a timestamp field:");
console.log("db.contacts.updateMany({}, { $set: { lastModified: new Date() } })\n");