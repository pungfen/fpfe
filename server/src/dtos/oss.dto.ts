import { ApiProperty } from '@nestjs/swagger'
import { IsString } from 'class-validator'

import { IDto } from './dto'

export class OssDto extends IDto {
  @ApiProperty()
  @IsString()
  key?: string
}