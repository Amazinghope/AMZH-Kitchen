import User from "../../models/users/user.js";
import httpStatus from 'http-status';
import bcrypt from 'bcrypt';

export const updateUser = async(req, res)=> {
    try {
        const {password, username, name} = req.body
        const {id} = req.params;

        let user;
        user = await User.findById(id)
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({
                status: 'Error',
                message: 'User Not Found',
            });
        }


      if(password){
       user.password = await bcrypt.hash(password, 10)
        }

        user = await User.findByIdAndUpdate(
            id, 
            {password: password, username: username, name: name},
            {new: true}
        )

        
        res.status(httpStatus.OK).json({
            status: 'Success',
            message: 'User Profile updated successfully'
        })
    } catch (error) {
       res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        status: "Server Error",
        message: error.message
       }) 
    }
}