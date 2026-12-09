
const products = [
    {
        name: "Nine Months of You",
        price: 4.99,
        category: "Pregnancy Journal",
        image: "images/1.jpg",
        buyLink: "https://pagespausestudio.gumroad.com/l/vqger",
        description: "A thoughtful pregnancy journal to document your journey, memories and special moments throughout all nine months."
    },
    {
        name: "Ramadan Planner",
        price: 14.99,
        category: "Digital Planner",
        image: "images/g.jpg",
        buyLink: "https://pagespausestudio.gumroad.com/l/oloayb",
        description: "A practical planner to help you organise your Ramadan goals, routines and daily activities."
    },
    {
        name: "Personality Test Workbook",
        price: 7,
        category: "Self-Discovery Workbook",
        image: "images/Why Do I Do That_ (21 x 21 cm).jpg",
        buyLink: "https://pagespausestudio.gumroad.com/l/WhyDoIDoThat",
        description: "A workbook designed to encourage self-reflection and help you explore your patterns, thoughts and behaviours."
    },
    {
        name: "The First Conversation",
price: 14.99,
        category: "Book",
        image: "images/1TFC.jpg",
        buyLink: "https://pagespausestudio.gumroad.com/l/xfupe",
        description: "A mother's guide to her daughter's first period and puberty, created to make an important conversation easier and more reassuring."
    }
];
// GET THE SELECTED PRODUCT

const params = new URLSearchParams(window.location.search);
const selectedName = params.get("name");

const selectedProduct = products.find(function(product) {
    return product.name === selectedName;
});

// DISPLAY PRODUCT INFORMATION

if (selectedProduct) {
    document.getElementById("productImage").src = selectedProduct.image;
    document.getElementById("productImage").alt = selectedProduct.name;

    document.getElementById("productName").textContent = selectedProduct.name;
    document.getElementById("productCategory").textContent = selectedProduct.category;
    document.getElementById("productPrice").textContent = "$" + selectedProduct.price;
    document.getElementById("productDescription").textContent = selectedProduct.description;
    document.getElementById("buyButton").href = selectedProduct.buyLink || "#";
}
// BACK TO PRODUCTS BUTTON

document.getElementById("backButton").addEventListener("click", function() {
    window.location.href = "index.html";
});