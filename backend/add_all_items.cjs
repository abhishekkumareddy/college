const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const axios = require('axios'); // We'll use fetch or we can just do raw fetch? Node 18+ has fetch.

// The generated images directory
const sourceDir = `C:\\Users\\abish\\.gemini\\antigravity\\brain\\e63104d0-8a1d-406d-92e1-4d3f2350c1c7`;
const destDir = `C:\\Users\\abish\\OneDrive\\Desktop\\y\\food-del\\generated_images`;

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir);
}

// Items mapping
const items = [
    // { name: "Tomato Bath / Upma", desc: "A traditional Indian breakfast dish called Tomato Bath or Upma", price: 25, category: "Tiffan", imageFile: "tomato_bath_1777167567068.png", targetName: "tomato_bath.png" }, // already added
    { name: "Pongal", desc: "A traditional South Indian breakfast dish called Ven Pongal", price: 25, category: "Tiffan", imageFile: "pongal_1777167585489.png", targetName: "pongal.png" },
    { name: "Vegetable Biriyani / Veg. Fried Rice", desc: "A bowl of vegetable fried rice with assorted vegetables", price: 35, category: "Rice", imageFile: "veg_fried_rice_1777167599681.png", targetName: "veg_fried_rice.png" },
    { name: "Masala Dosa / Set Dosa/ Onion Dosa", desc: "A crispy South Indian onion dosa served on a plate with chutney and sambar", price: 35, category: "Tiffan", imageFile: "onion_dosa_1777167616419.png", targetName: "onion_dosa.png" },
    { name: "RavaDosa / Pesarattu / Utappam/ Ghee dosa", desc: "A crispy South Indian Rava Dosa, thin and lacy, served on a plate with chutney", price: 40, category: "Tiffan", imageFile: "rava_dosa_1777167633628.png", targetName: "rava_dosa.png" },
    { name: "Chapathi (2 Nos)", desc: "Two soft Indian flatbreads called Chapathi, served on a plate with a side curry", price: 35, category: "Tiffan", imageFile: "chapathi_1777167650106.png", targetName: "chapathi.png" },
    { name: "Parota (2 Nos)", desc: "Two flaky, layered South Indian flatbreads called Parotta, served on a plate with curry", price: 40, category: "Tiffan", imageFile: "parota_1777167674791.png", targetName: "parota.png" },
    { name: "Mysore Bazzi (4 Nos)", desc: "Four round golden-brown deep-fried Indian snacks called Mysore Bonda or Bazzi, served with chutney", price: 30, category: "Snacks", imageFile: "mysore_bazzi_1777167691839.png", targetName: "mysore_bazzi.png" },
    { name: "Coffee / Tea / Ragi malt", desc: "A hot cup of Indian tea (chai) in a glass or cup, next to a small snack", price: 10, category: "Cooldrinks", imageFile: "tea_1777167710493.png", targetName: "tea.png" },
    { name: "Lemon / Green / Ginger Tea / Boost", desc: "A hot cup of clear lemon tea with a slice of lemon", price: 15, category: "Cooldrinks", imageFile: "lemon_tea_1777167725853.png", targetName: "lemon_tea.png" },
    { name: "Plate Meals with Papad", desc: "A traditional South Indian full meal served on a plate or banana leaf, containing rice, dal, curries, and papad", price: 55, category: "Rice", imageFile: "plate_meals_1777167739824.png", targetName: "plate_meals.png" },
    { name: "Extra Rice", desc: "A simple bowl of plain white steamed rice", price: 10, category: "Rice", imageFile: "extra_rice_1777167755572.png", targetName: "extra_rice.png" },
    { name: "Flavored Rice", desc: "A bowl of flavored Indian rice like Lemon Rice or Tamarind Rice", price: 35, category: "Rice", imageFile: "flavored_rice_1777167778279.png", targetName: "flavored_rice.png" },
    { name: "Gobi Rice", desc: "A plate of Gobi Manchurian Fried Rice, a popular Indo-Chinese dish", price: 40, category: "Rice", imageFile: "gobi_rice_1777167794025.png", targetName: "gobi_rice.png" },
    { name: "Alu Bonda/Brinjal Bonda/Masala vada/Bazzi", desc: "A plate containing golden deep-fried Indian snacks like Aloo Bonda and Masala Vada", price: 25, category: "Snacks", imageFile: "bonda_1777167809796.png", targetName: "bonda.png" },
    { name: "Uggani Bazzi", desc: "A plate of Uggani (puffed rice dish) served with deep-fried Mirchi Bajji", price: 30, category: "Snacks", imageFile: "uggani_bazzi_1777167827702.png", targetName: "uggani_bazzi.png" },
    { name: "Curd Vada(2Nos)", desc: "Two round lentil donuts soaked in thick yogurt", price: 35, category: "Snacks", imageFile: "curd_vada_1777167845037.png", targetName: "curd_vada.png" }
];

async function addItems() {
    for (const item of items) {
        const sourceFile = path.join(sourceDir, item.imageFile);
        const destFile = path.join(destDir, item.targetName);

        // Copy file
        if (fs.existsSync(sourceFile)) {
            fs.copyFileSync(sourceFile, destFile);
            console.log(`Copied ${item.imageFile} to ${destFile}`);
        } else {
            console.log(`Source file not found: ${sourceFile}`);
            continue;
        }

        // Upload to backend
        const form = new FormData();
        form.append('name', item.name);
        form.append('description', item.desc);
        form.append('price', item.price.toString());
        form.append('category', item.category);
        form.append('image', fs.createReadStream(destFile));

        try {
            const res = await axios.post('http://localhost:4000/api/food/add', form, {
                headers: form.getHeaders()
            });
            console.log(`Added ${item.name}: ${res.data.message}`);
        } catch (error) {
            console.error(`Failed to add ${item.name}:`, error.message);
        }
    }
}

addItems();
