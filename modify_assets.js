import fs from 'fs';

const assetsFile = 'c:/Users/abish/OneDrive/Desktop/y/food-del/frontend/src/assets/assets.js';
let content = fs.readFileSync(assetsFile, 'utf8');

const mapping = {
    "Salad": "Tiffan",
    "Rolls": "Tiffan",
    "Deserts": "Cooldrinks",
    "Sandwich": "Snacks",
    "Cake": "Snacks",
    "Pure Veg": "Rice",
    "Pasta": "Rice",
    "Noodles": "Tiffan"
};

content = content.replace(/category:\s*"([^"]+)"/g, (match, p1) => {
    return 'category: "' + (mapping[p1] || "Tiffan") + '"';
});

fs.writeFileSync(assetsFile, content);
console.log('Done mapping categories in assets.js');
