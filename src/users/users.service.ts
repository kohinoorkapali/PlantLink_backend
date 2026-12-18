import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import { Model } from 'mongoose';
import bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>
  ){}

  async register(createUserDto: CreateUserDto){
    if(createUserDto.password !== createUserDto.confirmPassword){
      throw new BadRequestException("Password and confirm password don't match");
    }

    //chect duplicate emails 
    const email = createUserDto.email.toLowerCase();
    const existingEmail = await this.userModel.findOne({email});
    if(existingEmail){
      throw new BadRequestException("Email already exists")
    }

    //Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    //build user
    const user = new this.userModel({
      fullName: createUserDto.fullName,
      email,
      password: hashedPassword,
      role: createUserDto.role,
      ...(createUserDto.role === "nurseryOwner" &&{
        nurseryName: createUserDto.nurseryName,
        nurseryLocation: createUserDto.nurseryLocation,
        phoneNumber: createUserDto.phoneNumber
      })
    });

    //save
    try{
      await user.save();
    } catch(error: any){
      if(error.code === 11000){
        throw new BadRequestException("Email already exists")
      }
      throw error;
    }

    //Return response
    return{
      message:"Registration successful",
      user:{
        id: user._id,
        fullName:user.fullName,
        email: user.email,
        role:user.role,
        nurseryName:user.nurseryName,
        nurseryLocation: user.nurseryLocation,
        phoneNumber: user.phoneNumber,
      }
    }
  }

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
