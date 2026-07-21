import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entities/user.entity';
import { ILike, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiResponse } from './interfaces/api-response.interface';
import { UserResponse } from './interfaces/user-response.interface';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) {}

    async findAll(page: number, limit: number, search?: string, sort: string = 'id', order: 'ASC' | 'DESC' = 'ASC') {
        const [users,total] = await this.userRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            where: search
            ? {
                name: ILike(`%${search}%`),
            }
            : {},

            order: {
                [sort]: order,
            },
        });

        return {
            data:users,
            total,
            page,
            limit,
            totalPages:Math.ceil(total/limit)

        };
    }

    async findOne(id: number): Promise<UserResponse> {
        const user = await this.userRepository.findOne({
            where: { id },
        });
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return {
            id: user.id,
            name: user.name,
            email: user.email,
        };
    }

    async create(dto: CreateUserDto) {
        const user = this.userRepository.create(dto);
        return await this.userRepository.save(user);
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        const user = await this.findOne(id);
        Object.assign(user, updateUserDto);
        return this.userRepository.save(user);
    }

    async remove(id: number) {
        const result = await this.userRepository.delete(id);

        if (result.affected === 0) {
            throw new NotFoundException('User not found');
        }
        return {
            message: 'User deleted successfully',
        };
    }
}