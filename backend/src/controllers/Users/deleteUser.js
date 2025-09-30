import User from "../../models/users/user.js";
import httpStatus, { status } from 'http-status';

// Function To delete user.

export const deleteUser = async(req, res) =>{
    try {
        //Get  the id of the user from the request paramter
        const {id} = req.params
        // Find user by id
        let user;
        user = await User.findById(id)
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({
                status: 'Not Found',
                message: 'No User found',
            })
        }
       user = await User.findByIdAndDelete(id);
        res.status(httpStatus.OK).json({
            status: 'Success',
            message: `User with id: ${id} deleted`
        })
    } catch (error) {
      return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'Error',
        message: 'An error occured while deleting user',
        error: error.message
      })  
    }
}