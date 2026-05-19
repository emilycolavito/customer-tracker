// Customer Records Tracker

//Create customer array with objects
let customers = [
    {
        name: "Ava Johnson",
        email: "ava@email.com",
        purchases: ["Laptop", "Mouse"]
    },
    {
        name: "Liam Smith",
        email: "liam@email.com",
        purchases: ["Desk Chair"]
    },
    {
        name: "Sophia Brown",
        email: "sophia@email.com",
        purchases: ["Notebook", "Pen"]
    }
];

// Add a new customer 
customers.push({
    name: "Noah Davis",
    email: "noah@email.com",
    purchases: ["Headphones"]
});

// Remove the first customer
customers.shift();

// Update email of existing customer
customers[0].email = "liamnew@email.com";

// Add a new purchase 
customers[1].purchases.push("Backpack");

// Display customers information
customers.forEach(function(customer) {

    console.log(`Name: ${customer.name}`);

    console.log(`Email: ${customer.email}`);

    console.log(`Purchases: ${customer.purchases.length}`);

    console.log("-----");

});