import { IsInt, IsString } from 'class-validator'

export class UserDto {
  @IsString()
  readonly name?: string

  @IsInt()
  readonly age: number = 0
}