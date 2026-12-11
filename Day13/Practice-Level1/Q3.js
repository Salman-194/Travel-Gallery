const student = {
    name: "Salman",
    age: 21,
    skills: ["HTML", "CSS", "JavaScript", "Python"],
    address: {
        city: "Namakkal",
        state: "Tamil Nadu",
        country: "India"
    }
};

console.log(JSON.stringify(student, null, 4));