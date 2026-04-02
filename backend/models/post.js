const mongoose=require("mongoose");

const postSchema = new mongoose.Schema({
    userId: String,
    authorUsername: String,
    text: String,
    image: String,
    likes: { type: [String], default: [] },
    comments: {
        type: [{
            username: String,
            text: String,
            createdAt: { type: Date, default: Date.now }
        }],
        default: []
    }
},{timestamps: true});

module.exports=mongoose.model("Post",postSchema);