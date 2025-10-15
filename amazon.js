
const products = [
    {
        id: 1,
        name: "Black and grey athletic cotton socks",
        price: 10.90,
        image: "Amazon images/athletic-cotton-socks-6-pairs.jpg",
        altText: "cotton socks",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 87,
        category: "Clothing"

    },

    {
        id: 2,
        name: "Intermidiate size Basketball",
        price: 20.95,
        image: "Amazon images/intermediate-composite-basketball.jpg",
        altText: "basketball",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 127,
        category: "Clothing"

    },
    
    {
        id: 3,
        name: "Adults Plain Cotton T-Shirt - 2 Pack",
        price: 7.99,
        image: "Amazon images/men-golf-polo-t-shirt-blue.jpg",
        altText: "plain T-shirt",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 56,
        category: "Clothes"
    },
    {
        id: 4,
        name: "2 Slot Toaster - Black",
        price: 18.99,
        image: "Amazon images/black-2-slot-toaster.jpg",
        altText: "toaster",
        ratingImage: "Amazon images/rating-5.png",
        ratingCount: 2197,
        category: "Electronics"
    },
    {
        id: 5,
        name: "6 Piece White Dinner Plate Set",
        price: 20.67,
        image: "Amazon images/6-piece-white-dinner-plate-set.jpg",
        altText: "Plate Set",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 37,
        category: "Utensils"
    },
    {
        id: 6,
        name: "6-piece Nonstick, Carbon Steel Oval Bakewave Baking Set",
        price: 34.99,
        image: "Amazon images/6-piece-non-stick-baking-set.webp",
        altText: "oven baking set",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 127,
        category: "Utensils"
    },
    {
        id: 7,
        name: "Plain Hooded Fleece Sweatshirt",
        price: 24.00,
        image: "Amazon images/plain-hooded-fleece-sweatshirt-yellow.jpg",
        altText: "yellow hoodie",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 317,
        category: "Clothes"
    },
    {
        id: 8,
        name: "Luxury Towel Set - Graphite Gray",
        price: 35.99,
        image: "Amazon images/cotton-bath-towels-teal.webp",
        altText: "grey towel",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 144,
        category: "Laundry"
    },
    {
        id: 9,
        name: "Liquid Laundry Detergent, 110 Loads, 82.5 Fl Oz",
        price: 28.99,
        image: "Amazon images/liquid-laundry-detergent-plain.jpg",
        altText: "liquid-laundry",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 305,
        category: "Laundry"
    },
    {
        id: 10,
        name: "Waterproof Knit Athletic Sneakers - Gray",
        price: 33.90,
        image: "Amazon images/knit-athletic-sneakers-gray.jpg",
        altText: "grey snickers",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 89,
        category: "Shoes"
    },
    {
        id: 11,
        name: "Women's Chiffon Beachwear Cover Up - Black",
        price: 20.70,
        image: "Amazon images/women-chiffon-beachwear-coverup-black.jpg",
        altText: "Womens chiffon",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 235,
        category: "Clothes"
    },
    {
        id: 12,
        name: "Round Sunglasses",
        price: 15.60,
        image: "Amazon images/round-sunglasses-black.jpg",
        altText: "round sunglasses",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 30,
        category: "Clothes"
    },
    {
        id: 13,
        name: "Women's Two Strap Buckle Sandals - Tan",
        price: 24.99,
        image: "Amazon images/women-beach-sandals.jpg",
        altText: "women sandals",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 562,
        category: "Shoes"
    },
    {
        id: 14,
        name: "Blackout Curtains Set 4-Pack - Beige",
        price: 45.99,
        image: "Amazon images/blackout-curtain-set-beige.webp",
        altText: "Blackout Curtains Set 4-Pack - Beige",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 232,
        category: "Curtains"
    },
        {
        id: 15,
        name: "Men's Slim-Fit Summer Shorts",
        price: 16.99,
        image: "Amazon images/men-slim-fit-summer-shorts-gray.jpg",
        altText: "men-slim-fit-summer-shorts-gra",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 160,
        category: "Clothes"
    },    {
        id: 16,
        name: "Electric Glass and Steel Hot Tea Water Kettle - 1.7-Litres",
        price: 30.74,
        image: "Amazon images/electric-glass-and-steel-hot-water-kettle.webp",
        altText: "electric kettle",
        ratingImage: "Amazon images/rating-5.png",
        ratingCount: 846,
        category: "Electronics"
    },    {
        id: 17,
        name: "Ultra Soft Tissue 2-Ply - 18 Box",
        price: 23.74,
        image: "Amazon images/facial-tissue-2-ply-18-boxes.jpg",
        altText: "facial-tissue-2-ply-18-boxes",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 99,
        category: "Laundry"
    },    {
        id: 18,
        name: "Straw Lifeguard Sun Hat",
        price: 22.00,
        image: "Amazon images/straw-sunhat.webp",
        altText: "straw sunhat",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 215,
        category: "Clothes"
    },    {
        id: 19,
        name: "Sterling Silver Sky Flower Stud Earrings",
        price: 17.99,
        image: "Amazon images/sky-flower-stud-earrings.webp",
        altText: "sky-flower-stud-earrings",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 52,
        category: "Clothes"
    },    {
        id: 20,
        name: "Women's Stretch Popover Hoodie",
        price: 13.74,
        image: "Amazon images/women-stretch-popover-hoodie-black.jpg",
        altText: "women-stretch-popover-hoodie-black",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 2465,
        category: "Clothes"
    },    {
        id: 21,
        name: "Bathroom Bath Rug Mat 20 x 31 Inch - Grey",
        price: 12.50,
        image: "Amazon images/bathroom-rug.jpg",
        altText: "bathroom-rug",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 119,
        category: "Laundry"
    },    {
        id: 22,
        name: "Men's Regular-Fit Quick-Dry Golf Polo Shirt",
        price: 15.99,
        image: "Amazon images/men-golf-polo-t-shirt-blue.jpg",
        altText: "polo t-shirt",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 2556,
        category: "Clothes"
    },    {
        id: 23,
        name: "Trash Can with Foot Pedal - Brushed Stainless Steel",
        price: 83.00,
        image: "Amazon images/trash-can-with-foot-pedal-50-liter.jpg",
        altText: "trash can",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 2286,
        category: "Laundry"
    },    {
        id: 24,
        name: "Duvet Cover Set with Zipper Closure",
        price: 23.99,
        image: "Amazon images/duvet-cover-set-blue-twin.jpg",
        altText: "duvet cover",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 456,
        category: "Laundry"
    },    {
        id: 25,
        name: "Women's Chunky Cable Beanie - Gray",
        price: 12.50,
        image: "Amazon images/women-chunky-beanie-gray.webp",
        altText: "women-chunky-beanie-gray",
        ratingImage: "Amazon images/rating-5.png",
        ratingCount: 83,
        category: "Clothes"
    },    {
        id: 26,
        name: "Men's Classic-fit Pleated Chino Pants",
        price: 22.90,
        image: "Amazon images/men-chino-pants-beige.jpg",
        altText: "men chino pants",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 9017,
        category: "Clothes"
    },    {
        id: 27,
        name: "Men Green Athletic Shoes",
        price: 38.90,
        image: "Amazon images/men-athletic-shoes-green.jpg",
        altText: "men-athletic-shoes-green",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 229,
        category: "Shoes"
    },    {
        id: 28,
        name: "Men's Navigator Sunglasses Pilot",
        price: 16.90,
        image: "Amazon images/men-navigator-sunglasses-brown.jpg",
        altText: "navigator sunglasses",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 42,
        category: "Clothes"
    },
        {
        id: 29,
        name: "Non-Stick Cookware Set, Pots, Pans and Utensils-15pieces",
        price: 67.97,
        image: "Amazon images/non-stick-cooking-set-15-pieces.webp",
        altText: "non-stick-cooking-set-15-pieces",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 511,
        category: "Utensils"
    },
        {
        id: 30,
        name: "Vanity Mirror with Heavy Base - Chrome",
        price: 16.49,
        image: "Amazon images/vanity-mirror-silver.jpg",
        altText: "vanity mirror",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 130,
        category: "Beauty"
    },
        {
        id: 31,
        name: "Women's Fleece Jogger Sweatpant",
        price: 24.00,
        image: "Amazon images/women-french-terry-fleece-jogger-camo.jpg",
        altText: "women's fleece sweatpant",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 248,
        category: "Clothes"
    },
        {
        id: 32,
        name: "Double Oval Twist French Wire Earrings - Gold",
        price: 24.00,
        image: "Amazon images/double-elongated-twist-french-wire-earrings.webp",
        altText: "double french earings",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 117,
        category: "Ornaments"
    },
        {
        id: 33,
        name: "Round Airtight Food Storage Containers - 5 Piece",
        price: 28.99,
        image: "Amazon images/round-airtight-food-storage-containers.jpg",
        altText: "food containers",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 126,
        category: "Utensils"
    },
        {
        id: 34,
        name: "Coffeemaker with Glass Carafe and Reusable Filter",
        price: 22.50,
        image: "Amazon images/coffeemaker-with-glass-carafe-black.jpg",
        altText: "coffee maker",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 1211,
        category: "Electronics"
    },
        {
        id: 35,
        name: "Blackout Curtains Set 42 x 84-Inch - Black, 2 Panels",
        price: 30.99,
        image: "Amazon images/blackout-curtains-black.jpg",
        altText: "blackout curtains",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 363,
        category: "Curtains"
    },
        {
        id: 36,
        name: "100% Cotton Bath Towels - 2 Pack, Light Teal",
        price: 21.10,
        image: "Amazon images/cotton-bath-towels-teal.webp",
        altText: "cotoon towels",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 93,
        category: "Laundry"
    },
        {
        id: 37,
        name: "Waterproof Knit Athletic Sneakers - Pink",
        price: 33.90,
        image: "Amazon images/knit-athletic-sneakers-pink.webp",
        altText: "pink sneakers",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 89,
        category: "Shoes"
    },
        {
        id: 38,
        name: "Countertop Blender - 64oz, 1400 Watts",
        price: 107.47,
        image: "Amazon images/countertop-blender-64-oz.jpg",
        altText: "blender",
        ratingImage: "Amazon images/rating-4.png",
        ratingCount: 3,
        category: "Electronics"
    },
        {
        id: 39,
        name: "10-Piece Mixing Bowl Set with Lids - Floral",
        price: 38.99,
        image: "Amazon images/floral-mixing-bowl-set.jpg",
        altText: "floral bowls",
        ratingImage: "Amazon images/rating-5.png",
        ratingCount: 679,
        category: "Utensils"
    },
        {
        id: 40,
        name: "2-Ply Kitchen Paper Towels - 30 Pack",
        price: 57.99,
        image: "Amazon images/kitchen-paper-towels-30-pack.jpg",
        altText: "kitchen towels",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 1045,
        category: "Clothes"
    },
        {
        id: 41,
        name: "Men's Full-Zip Hooded Fleece Sweatshirt",
        price: 24.00,
        image: "Amazon images/men-cozy-fleece-zip-up-hoodie-red.jpg",
        altText: "red mens hoodie",
        ratingImage: "Amazon images/rating-45.png",
        ratingCount: 3157,
        category: "Shoes"
    }

];
function renderProducts() {
    const productContainer = document.querySelector('.products-container'); // You'll need this container
    
    let html = '';
    
    products.forEach(product => {
        html += `
        <div class="product" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" 
                    alt="${product.altText}"
                    width="679px"
                    height="753px"
                    loading="lazy"
                    class="Imageproduct">
            </div>
            <div class="product-description">
                <p>${product.name}</p>
            </div>
            <div class="product-rating">
                <img src="${product.ratingImage}" 
                    alt="rating"
                    width="192px"
                    height="38px"
                    loading="lazy"
                    class="rating-image">
                <p class="rating-quantity">${product.ratingCount}</p>
            </div>
            <div class="product-price">
                <p>$${product.price}</p>
            </div>
            <div class="product-quantity">
                <select name="js-quantity" class="js-quantity">
                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>
            <div class="product-spacer"></div>
            <div class="added-to-cart-message"></div>
            <div class="button">
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
        `;
    });
    
    productContainer.innerHTML = html;
}
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
let shoppingCart = [];

function addToCart(productId) {
    // Get the QUANTITY for THIS specific product
    const productElement = document.querySelector(`[data-product-id="${productId}"]`);
    const quantitySelector = productElement.querySelector(".js-quantity");
    const quantity = parseInt(quantitySelector.value);
    
    // Get the CART COUNT element
    const cartCount = document.querySelector(".cart-number");
    
    console.log(`🛒 Adding ${quantity} of product ${productId} to cart`);
    
    // Add to cart (multiple entries approach)
    for (let i = 0; i < quantity; i++) {
        shoppingCart.push(productId);
    }
    
    // Update cart display
    cartCount.innerHTML = shoppingCart.length;
    
    console.log("Cart contents:", shoppingCart);
    console.log("Total items in cart:", shoppingCart.length);
}

// NO addToCart() call here - it's called by onclick in your HTML!

/*
let shoppingCart = [];
function addToCart(productId){
    const productElement = document.querySelector(`[data-product-id="${productId}"]`);
    const quantitySelector = productElement.querySelector(".js-quantity");
    const quantity =parseInt(quantitySelector.value);

    const cartCount = document.querySelector(".cart-number");

    for(let i = 0; i< quantity; i++){
        shoppingCart.push(productId);
    }
    cartCount.innerHTML = shoppingCart.length;

}
*/
// finally i have used git and github for the first time
