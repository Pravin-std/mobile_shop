const fetch = require('node-fetch'); // You might need to install this if not present, but using http standard lib is safer for script.
const http = require('http');

const products = [
    { name: "iPhone 13 Display", brand: "Apple", model: "iPhone 13", category: "Display", quality: "Original", stock: 10, price: 15000 },
    { name: "iPhone 13 Display", brand: "Apple", model: "iPhone 13", category: "Display", quality: "First Copy", stock: 20, price: 5000 },
    { name: "Samsung S21 Battery", brand: "Samsung", model: "Galaxy S21", category: "Battery", quality: "Original", stock: 15, price: 3000 },
    { name: "Samsung S21 Battery", brand: "Samsung", model: "Galaxy S21", category: "Battery", quality: "Compatible", stock: 50, price: 1200 },
];

function postProduct(product) {
    const data = JSON.stringify(product);
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/api/products',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    };

    const req = http.request(options, (res) => {
        let responseData = '';
        res.on('data', (chunk) => { responseData += chunk; });
        res.on('end', () => {
            console.log(`Added ${product.name} (${product.quality}): Status ${res.statusCode}`);
        });
    });

    req.on('error', (error) => {
        console.error(`Error adding ${product.name}:`, error);
    });

    req.write(data);
    req.end();
}

console.log("Seeding products...");
products.forEach(p => postProduct(p));
