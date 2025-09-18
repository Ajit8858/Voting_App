const mongoose = require('mongoose');
const bcrypt = require('bcrypt')
const { type } = require('os');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number
    },
    email:{
        type: String
    },
    mobile: {
        type:String
    },
    address: {
        type: String,
        required : true
    },
    adharCardNumber: {
        type: Number,
        required : true,
        unique: true
    },
    password:{
        type:String,
        required: true
    },
    role: {
        type: String,
        enum: ['voter', 'admin'],
        default: 'voter'
    },
    isVoted: {
        type: Boolean,
        default: false
    }

});
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});


userSchema.methods.comparePassword = async function(condidatPassword){
    try{
        const isMatch = await bcrypt.compare(condidatPassword, this.password);
        return isMatch;
    }catch(err){
        throw err;
    }
}
const User = mongoose.model('User', userSchema);
module.exports = User;