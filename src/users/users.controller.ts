import { Controller, Get, Post, Body, Param, ParseIntPipe, Delete, Patch, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';


@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Get()
    findAll(
        @Query('page') page = 1,
        @Query('limit') limit = 10,
        @Query('search')
        search?: string,
        @Query('sort')
        sort: string = 'id',
        @Query('order')
        order: 'ASC' | 'DESC' = 'ASC',
    ){
        return this.usersService.findAll(+page, +limit, search, sort, order);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id);
    }

    @Post()
    create(@Body() dto: CreateUserDto) {
        return this.usersService.create(dto);
    }

    @Patch(':id')
        update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateUserDto: UpdateUserDto,
        ) {
        return this.usersService.update(id, updateUserDto);
    }

    @Delete(':id')
        remove(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.remove(id);
    }
}
