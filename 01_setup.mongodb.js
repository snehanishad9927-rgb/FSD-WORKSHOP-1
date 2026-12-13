use('ecommerce');
db.dropDatabase();
db.products.insertMany([
    {
        name: "Wireless Mouse",
        price: 799,
// coonecrt
        category: "Electronics",
        stock: 120,
        ratings: 4.5,
        tags: ["computer", "accessory", "wireless"],
        createdAt: new Date()
    },
    {

        name: "Mechanical Keyboard",
        price: 2499,
        category: "Electronics",
        stock: 80,
        ratings: 4.8,
        tags: ["keyboard", "mechanical"],
        createdAt: new Date()
    },
    {
        name: "Gaming Laptop",
        price: 85999,
        category: "Computers",
        stock: 30,
        ratings: 4.6,
        tags: ["gaming", "laptop"],
        createdAt: new Date()
    }
]);
db.orders.insertMany([
    {
        orderId: "ORD001",
        user: "John Doe",
        products: [
            { name: "Wireless Mouse", quantity: 1, price: 799 },
            { name: "Mechanical Keyboard", quantity: 1, price: 2499 }
        ],
        total: 3298,
        status: "Delivered",
        createdAt: new Date()
    },
    {

        orderId: "ORD002",
        user: "Sneha",
        products: [
            { name: "Gaming Laptop", quantity: 1, price: 85999 }
        ],
        total: 85999,
        status: "Pending",
        createdAt: new Date()
    }
]);
