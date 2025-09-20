import mongoose  from "mongoose";

const userSchema = new mongoose.Schema({
    Sender:{
        type: String,
        require: true,
        enum:["user"]
    },
    text:{
        type:String,
        required:true
    },
    timestamp:{
        type:Date,
        default:Date.new
    }
})

const User = mongoose.model("User",userSchema)
export default User;