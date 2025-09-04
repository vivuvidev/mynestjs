import { Body, Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, ValidationPipe } from "@nestjs/common";

import { UsersService } from "./users.service";
import { CreateUserDto } from "./dtos/create-user.dto";


@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) { }


    @Post()
    createUser(@Body() userDto: CreateUserDto) {
        return this.usersService.createUser(userDto)
    }

    @Get()
    getUsers() {
        return this.usersService.getAllUsers();

    }

    @Get(":id")
    getUserById(@Param("id", ParseIntPipe) id: number) {
        return this.usersService.getUserById(id)
    }


    @Patch()
    updateUser() {

    }

    @Delete(':id')
    deleteUser(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.deleteUser(id)
    }

}