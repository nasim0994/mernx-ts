import { catchAsync } from '../../utils/catchAsync';
import {
  addUserService,
  getAllUserService,
  getSingleUserService,
  updatePasswordService,
} from './userService';

export const addUserController = catchAsync(async (req, res) => {
  const result = await addUserService(req.body);

  res.status(200).json({
    success: true,
    message: 'User add successfully',
    data: result,
  });
});

export const getAllUserController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllUserService(req.query);

  res.status(200).json({
    success: true,
    message: 'User get successfully',
    meta,
    data,
  });
});

export const getSingleUserController = catchAsync(async (req, res) => {
  const result = await getSingleUserService(req.params.id as string);

  res.status(200).json({
    success: true,
    message: 'User get successfully',
    data: result,
  });
});

export const updatePasswordController = catchAsync(async (req, res) => {
  const body = req.body;
  const id = req.params.id;

  const result = await updatePasswordService(id as string, body);
  res.status(200).json({
    success: true,
    message: 'Password update successfully',
    data: result,
  });
});
