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

async function updateCategories() {
    await mongoose.connect(dbUri);
    console.log("DB Connected for migration");

    const categories = ["Tiffan", "Rice", "Snacks", "Cooldrinks"];
    
    const foods = await foodModel.find({});
    console.log(`Found ${foods.length} foods`);

    for (let i = 0; i < foods.length; i++) {
        const newCat = categories[i % categories.length];
        foods[i].category = newCat;
        await foods[i].save();
    }
    
    console.log("Categories updated successfully.");
    process.exit(0);
}

updateCategories().catch(console.error);
