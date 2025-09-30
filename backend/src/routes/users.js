import express from 'express';
import { registerUser } from '../controllers/auth/register.js';
import { login } from '../controllers/auth/login.js';
import getUsers from '../controllers/Users/getUser.js';
import { getUser } from '../controllers/Users/searchUser.js';
import { getSingleUser } from '../controllers/Users/getSingleUser.js';
import { updateUser } from '../controllers/Users/updateUser.js';
import { deleteUser } from '../controllers/Users/deleteUser.js';
import apiLimiter from '../middleware/rateLimiter.js';
import { authorizeUser, checkRole } from '../middleware/auth.js';

// Configure Express Route
const router = express.Router();

// Defining Endpoint in Routes
router.route('/register-user').post(apiLimiter,registerUser);
router.route('/login-user').post(login);
router.route('/all-users').get(authorizeUser, checkRole('admin'), getUsers,);
router.route('/fetch-user/').get(authorizeUser, checkRole('admin'), getUser);
router.route('/user-details/:id').get(authorizeUser, checkRole('admin'),getSingleUser);
router.route('/update-profile/:id').patch(authorizeUser, checkRole('admin', 'regular'),updateUser);
router.route('/delete-user/:id').delete(authorizeUser, checkRole('admin'),deleteUser)

export default router;

