import User from "../../models/users/user.js";
import httpStatus from "http-status";

// Controllers for fetch user details by query parameters
export const getUser = async (req, res) => {
  try {
    const type = req.query.type;
    const id = req.query.id;
    const email = req.query.email;
    const username = req.query.username;

    let user;

    switch (type) {
      case "id":
        user = await User.findById(id);
        if (!user) {
          res.status(httpStatus.NOT_FOUND).json({
            status: "Not Found",
            message: `User with id: ${id} Not found!`,
          });
          break;
        }
        res.status(httpStatus.FOUND).json({
          status: "Success",
          userDetails: user,
        });
        break;

      // Query by Email
      case "email":
        user = await User.findOne({ email });
        if (!user) {
          res.status({
            status: "Not Found",
            message: `User with email:${email}not found`,
          });
          break;
        }
        res.status(httpStatus.FOUND).json({
          status: "Success",
          userdDetails: user,
        });
        break;

      case "username":
        user = await User.findOne({ username });
        if (!user) {
          res.status(httpStatus.NOT_FOUND).json({
            status: "Not Found",
            message: `Username ${username} not found!`,
          });
          break;
        }
        res.status(httpStatus.OK).json({
          status: "Success",
          userDetails: user,
        });
        break;

      default:
        res.status(httpStatus.NOT_FOUND).json({
          status: "Not Found",
          message: "No record(s) found",
        });
    }
  } catch (err) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "Error",
      message: err.message,
    });
  }
};
