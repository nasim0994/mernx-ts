import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { IUser } from './userInterface';
import { User } from './userModel';
import { Role } from '../role/roleModel';
import bcrypt from 'bcrypt';

export const addUserService = async (data: IUser) => {
  const isRoleExist = await Role.findOne({ _id: data?.role });
  if (!isRoleExist) throw new AppError(httpStatus.NOT_FOUND, 'Role not found!');

  const newData = {
    ...data,
    role: isRoleExist?.name,
    rolePermission: data?.role,
  };

  const result = await User.create(newData);
  return result;
};

export const getAllUserService = async (query: Record<string, unknown>) => {
  const result = User.find().populate('rolePermission', 'name');
  const total = await User.countDocuments();
  const page = Number(query?.page) || 1;
  const limit = Number(query?.limit) || 10;
  const skip = (page - 1) * limit;
  const data = await result.skip(skip).limit(limit);
  const meta = {
    total,
    page,
    limit,
    pages: Math.ceil(total / limit),
  };

  return {
    meta,
    data,
  };
};

export const getSingleUserService = async (id: string) => {
  const result = await User.findOne({ _id: id });
  return result;
};

export const updatePasswordService = async (
  id: string,
  data: { oldPassword: string; newPassword: string },
) => {
  const isExist = await User.findById(id).select('+password');
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'User not found!');

  const { oldPassword, newPassword } = data;
  const isMatch = await bcrypt.compare(oldPassword, isExist?.password);
  if (!isMatch)
    throw new AppError(httpStatus.UNAUTHORIZED, 'Password do not matched');

  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(newPassword, salt);
  const newData = { password: hashPassword };

  const result = await User.findByIdAndUpdate(id, newData, { new: true });
  return result;
};
