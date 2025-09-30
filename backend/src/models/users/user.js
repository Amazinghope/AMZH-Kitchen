import mongoose from 'mongoose'

const userSchema = mongoose.Schema(
    {
   name:{
   type: String,
   required: true,
   },

    username: {
        type: String,
        min: 5,
        required: true,
        unique: true,
    },

    email:{
     type: String,
     unique: true,
     required: true,
    },

    password:{
        type: String,
        min: 10,
        
    },

    role:{type: String, enum:['regular', 'admin'], default:'regular'},
},

{
    Timestamp: true,
}
);

// Register user as a mongoose model
const User = mongoose.model('User', userSchema);
export default User;