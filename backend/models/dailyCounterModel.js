import mongoose from "mongoose";

const dailyCounterSchema = new mongoose.Schema({
    dateStr: { type: String, required: true, unique: true },
    seq: { type: Number, default: 0 }
});

const dailyCounterModel = mongoose.models.dailyCounter || mongoose.model("dailyCounter", dailyCounterSchema);
export default dailyCounterModel;
