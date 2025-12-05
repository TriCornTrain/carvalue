import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './dta/create-user.dto';

@Controller('auth')
export class UsersController {
  @Post('/signup')
  createUser(@Body() body: CreateUserDto): void {
    console.log(body);
  }
}
