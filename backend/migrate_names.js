import mongoose from "mongoose";

const dbUri = "mongodb+srv://abishekreddy1445_db_user:229x1A05C7@cluster0.lrtrgdj.mongodb.net/food-del?retryWrites=true&w=majority";

const foodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true }
});

const foodModel = mongoose.models.food || mongoose.model("food", foodSchema);

async function updateNames() {
    await mongoose.connect(dbUri);
    console.log("DB Connected for mapping names");

    const nameMapping = {
        "Greek salad": "Idli Sambar",
        "Veg salad": "Masala Dosa",
        "Clover Salad": "Upma",
        "Chicken Salad": "Vada",
        "Lasagna Rolls": "Puri",
        "Peri Peri Rolls": "Bonda",
        "Chicken Rolls": "Pongal",
        "Veg Rolls": "Uthappam",
        "Garlic Mushroom ": "Chicken Biryani",
        "Fried Cauliflower": "Mutton Biryani",
        "Mix Veg Pulao": "Veg Pulao",
        "Rice Zucchini": "Curd Rice",
        "Cheese Pasta": "Lemon Rice",
        "Tomato Pasta": "Tomato Rice",
        "Creamy Pasta": "Tamarind Rice",
        "Chicken Pasta": "Jeera Rice",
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
        "Ripple Ice Cream": "Coca Cola",
        "Fruit Ice Cream": "Pepsi",
        "Jar Ice Cream": "Sprite",
        "Vanilla Ice Cream": "Fanta"
    };

    const foods = await foodModel.find({});
    console.log(`Found ${foods.length} foods`);

    let updated = 0;
    for (let i = 0; i < foods.length; i++) {
        if (nameMapping[foods[i].name]) {
            foods[i].name = nameMapping[foods[i].name];
            await foods[i].save();
            updated++;
        }
    }
    
    console.log(`Names updated successfully: ${updated} items`);
    process.exit(0);
}

updateNames().catch(console.error);
