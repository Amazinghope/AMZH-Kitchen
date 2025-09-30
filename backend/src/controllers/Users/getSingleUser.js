import User from "../../models/users/user.js";
import httpStatus from 'http-status';

export const getSingleUser = async(req, res)=>{
    try {
        // Destructure the id from the request parameter
        const {id} = req.params;

        // check if id is parsed as a parameter in the endpoint
        if(!id){
            return res.status(httpStatus.NOT_FOUND).json({
                status: ' Not Found',
                message: 'Please provide a valid id',
            })
        }

        let user;
        user = await User.findById(id);
        if(!user){
            console.log(user)
            return res.status(httpStatus.NOT_FOUND).json({
                status: 'Not Found',
                message: 'User not Found',
            });
        }else{
            return res.status(httpStatus.OK).json({
                status: 'Success',
                message: 'User details retrieved successfully',
                userDetails: user,
            })
        }
    } catch (error) {
      return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        status: 'Error',
        message: error.message
      })  
    }
};