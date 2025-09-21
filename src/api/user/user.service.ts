import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/shared/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(data: Partial<User>) {
    const user = this.userRepository.create(data);

    const saved = await this.userRepository.save(user);

    return { success: true, result: { id: saved.id } };
  }

  async get(id?: number, filters?: Partial<User>) {
    if (id) {
      const user = await this.userRepository.findOneBy({ id });

      return { success: true, result: { users: user ? [user] : [] } };
    }

    const users = await this.userRepository.find({ where: filters });

    return { success: true, result: { users } };
  }

  async update(id: number, data: Partial<User>) {
    await this.userRepository.update(id, data);

    const updated = await this.userRepository.findOneBy({ id });

    return { success: true, result: updated };
  }

  async delete(id?: number) {
    if (id) {
      const user = await this.userRepository.findOneBy({ id });

      if (!user) {
        return { success: false, result: { error: 'User not found' } };
      }
      await this.userRepository.delete(id);

      return { success: true, result: user };
    }

    await this.userRepository.clear();

    return { success: true };
  }
}
