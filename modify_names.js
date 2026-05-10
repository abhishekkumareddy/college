import fs from 'fs';

const assetsFile = 'c:/Users/abish/OneDrive/Desktop/y/food-del/frontend/src/assets/assets.js';
let content = fs.readFileSync(assetsFile, 'utf8');

const nameMapping = {
    // Tiffan
    "Greek salad": "Idli Sambar",
    "Veg salad": "Masala Dosa",
    "Clover Salad": "Upma",
    "Chicken Salad": "Vada",
    "Lasagna Rolls": "Puri",
    "Peri Peri Rolls": "Bonda",
    "Chicken Rolls": "Pongal",
    "Veg Rolls": "Uthappam",
    // Rice
    "Garlic Mushroom ": "Chicken Biryani",
    "Fried Cauliflower": "Mutton Biryani",
    "Mix Veg Pulao": "Veg Pulao",
    "Rice Zucchini": "Curd Rice",
    "Cheese Pasta": "Lemon Rice",
    "Tomato Pasta": "Tomato Rice",
    "Creamy Pasta": "Tamarind Rice",
    "Chicken Pasta": "Jeera Rice",
    // Snacks
    "Chicken Sandwich": "Samosa",
    "Vegan Sandwich": "Onion Pakoda",
    "Grilled Sandwich": "Mirchi Bajji",
    "Bread Sandwich": "Aloo Bonda",
    "Cup Cake": "Cutlet",
    "Vegan Cake": "Spring Roll",
    "Butterscotch Cake": "Pani Puri",
    "Sliced Cake": "Bhel Puri",
    "Buttter Noodles": "French Fries",
    "Veg Noodles": "Nachos",
    "Somen Noodles": "Pav Bhaji",
    "Cooked Noodles": "Cheese Balls",
    // Cooldrinks
    "Ripple Ice Cream": "Coca Cola",
    "Fruit Ice Cream": "Pepsi",
    "Jar Ice Cream": "Sprite",
    "Vanilla Ice Cream": "Fanta"
};

for (const [oldName, newName] of Object.entries(nameMapping)) {
    // Escape special regex characters if any and replace name property
    const regex = new RegExp(`name:\\s*"${oldName}"`, 'g');
    content = content.replace(regex, `name: "${newName}"`);
}

fs.writeFileSync(assetsFile, content);
console.log('Done mapping names in assets.js');
