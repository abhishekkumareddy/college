import mongoose from "mongoose";

const connectDB = async () => {
    await mongoose.connect('mongodb+srv://abishekreddy1445_db_user:229x1A05C7@cluster0.lrtrgdj.mongodb.net/food-del?retryWrites=true&w=majority');
    console.log("DB Connected");
};

const foodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true }
});

const foodModel = mongoose.models.food || mongoose.model("food", foodSchema);

const listItems = async () => {
    await connectDB();
    const items = await foodModel.find({});
    console.log("ITEMS IN DB:", items.map(i => i.name));
    process.exit(0);
};

listItems();
