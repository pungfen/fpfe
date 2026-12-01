import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'

import { UserDto } from '@/dtos/user.dto'
import { User } from '@/entities/user.entity'
import { UserService } from '@/services/user.service'

@ApiTags('user')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: '查询用户列表' })
  @ApiResponse({ status: 200 })
  async listAll(): Promise<User[]> {
    return this.userService.listAll()
  }

  @Get(':id')
  @ApiResponse({ status: 200, summary: '查询用户列表' })
  async getOne(@Param('id', new ParseIntPipe()) id: number) {
    return this.userService.getOne(id)
  }

  @Post()
  @ApiResponse({ status: 200, summary: '创建用户信息' })
  async createOne(@Body() user: UserDto) {
    return this.userService.createOne(user)
  }

  @Put()
  @ApiResponse({ status: 200, summary: '更新用户信息' })
  async updateOne(@Body() user: UserDto) {
    return this.userService.updateOne(user)
  }

  @Delete(':id')
  @ApiResponse({ status: 200, summary: '删除用户' })
  async deleteOne(@Param('id', new ParseIntPipe()) id: number) {
    return this.userService.deleteOne(id)
  }
}