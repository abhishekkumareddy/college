import mongoose from "mongoose";

export const  connectDB = async () =>{

await mongoose.connect(
  'mongodb+srv://abishekreddy1445_db_user:229x1A05C7@cluster0.lrtrgdj.mongodb.net/food-del?retryWrites=true&w=majority'
).then(() => console.log("DB Connected"));   
}


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.