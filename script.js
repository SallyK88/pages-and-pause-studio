
// WELCOME BUTTON
const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function() {
    welcomeMessage.textContent =
        "Welcome to Pages & Pause Studio! Thank you for visiting.";
});


// READ MORE BUTTON
const aboutButton = document.getElementById("aboutButton");
const aboutText = document.getElementById("aboutText");
aboutButton.addEventListener("click", function() {
    if (aboutText.hidden) {
        aboutText.hidden = false;
        aboutButton.textContent = "Read Less";
    } else {
        aboutText.hidden = true;
        aboutButton.textContent = "Read More";
    }
});



// PRODUCT DATA
const products = [
    {
        name: "Nine Months of You",
        price: 4.99,
        category: "Journal",
        image: "images/1.jpg"
    },
    {
        name: "Ramadan Planner",
        price: 714.99,
        category: "Planner",
        image: "images/g.jpg"
    },
    {
        name: "Personality Test Workbook",
        price: 7,
        category: "Workbook",
        image: "images/Why Do I Do  That_ (21 x 21 cm).jpg"
    },
    {
        name: "The First Conversation",
        price: 14.99,
        category: "Book",
        image: "images/1TFC.jpg"
    }
];

// DISPLAY PRODUCT CARDS
function displayProducts() {
    const productList = document.getElementById("productList");

    products.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "dynamic-card";
        const image = document.createElement("img");
image.src = product.image;
image.alt = product.name;
image.className = "product-image";

card.appendChild(image);

        const heading = document.createElement("h3");
heading.textContent = product.name;

const category = document.createElement("p");
category.textContent = product.category;

const price = document.createElement("p");
price.className = "price";
price.textContent = "$" + product.price;

const button = document.createElement("button");
button.textContent = "View Product";
button.className = "product-button";
button.addEventListener("click", function() {
    window.location.href = "product.html?name=" + encodeURIComponent(product.name);
});

card.appendChild(image);
card.appendChild(heading);
card.appendChild(category);
card.appendChild(price);
card.appendChild(button);
        productList.appendChild(card);
    });
}

displayProducts();
