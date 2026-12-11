const student = {
    name: "Salman",
    age: 21,
    course: "BCA"
};

// JavaScript object
console.log("Original type:", typeof student);

// Convert object to JSON string
const jsonText = JSON.stringify(student);
console.log("JSON type:", typeof jsonText);

// Convert JSON string back to object
const convertedObject = JSON.parse(jsonText);
console.log("Converted type:", typeof convertedObject);

console.log(convertedObject);