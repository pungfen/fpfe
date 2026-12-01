import { ApiProperty } from '@nestjs/swagger'

export class User {
  /**
   * The name of the user
   * @example Kitty
   */
  name?: string

  @ApiProperty({ name: '年龄' })
  age?: number
}