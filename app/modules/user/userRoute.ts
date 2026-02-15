import express from 'express';
import {
  addUserController,
  getAllUserController,
  getSingleUserController,
  updatePasswordController,
} from './userController';
import verifyValidate from '../../middlewares/verifyValidate';
import { userValidation } from './userValidation';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.post(
  '/add',
  verifyPermission('user', 'create'),
  verifyValidate(userValidation),
  addUserController,
);
Router.get('/all', verifyPermission('user', 'read'), getAllUserController);
Router.get('/:id', getSingleUserController);
Router.put('/update/password/:id', updatePasswordController);

export const userRoute = Router;
