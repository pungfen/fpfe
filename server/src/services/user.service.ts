import { Injectable } from '@nestjs/common'

import { UserDto } from '@/dtos/user.dto'
import { User } from '@/entities/user.entity'

@Injectable()
export class UserService {
  private readonly users: User[] = []

  listAll(): User[] {
    return this.users
  }

  getOne(id: number) {
    return this.users[id]
  }

  createOne(user: UserDto) {
    this.users.push(user)
  }

  updateOne(user: UserDto) {
    this.users[0] = user
  }

  deleteOne(id: number) {
    this.users.splice(id, 1)
  }
}