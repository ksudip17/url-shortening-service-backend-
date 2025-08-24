import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    originalUrl:{
        type:String,
        required:[true, 'original url is required'],
    },
    shortCode:{
        type:String,
        unique:true,
        required:true,
        index:true
    },
    accessCount:{
        type:Number,
        default:0
    },
}, {timestamps:true});

const Url = mongoose.model('Url', urlSchema);
export default Url;