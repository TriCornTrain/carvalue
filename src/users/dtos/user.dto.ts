import { Expose } from 'class-transformer';

export class UserDto {
  @Expose() // expose ony what you want to show
  id: number;

  @Expose() // expose ony what you want to show
  email: string;
}
