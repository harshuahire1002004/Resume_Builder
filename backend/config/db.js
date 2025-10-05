import mongoose from"mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://ahireharshada495:resume123@cluster0.bvng5u2.mongodb.net/RESUME')
    .then(()=>console.log('DB CONNECTED'))
}