const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");
const passportLocalMongoosePlugin = passportLocalMongoose.default || passportLocalMongoose;
const UserSchema = new mongoose.Schema({
    username:String,
    password:String,
    email:String,
    phone:Number
});
UserSchema.plugin(passportLocalMongoosePlugin); //also auto salt and hash password
module.exports = mongoose.model("User",UserSchema);