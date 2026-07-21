import { Body, Controller, Get, Patch, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product-dto';
import { UpdateProductDto } from './dto/update-product-dto';

@Controller('products')
export class ProductsController {
    constructor(
        private readonly productsService: ProductsService
    ) {}

    @Post()
    async createProduct(@Body() Dto: CreateProductDto) {
        // Implement the logic to create a product
        return this.productsService.create(Dto);
    }

    @Get()
    async getAllProducts(@Query('page') page= 1, @Query('limit') limit=10, @Query('sort') sort='id', @Query('order') order='ASC', @Query('search') search?: string) {
        // Implement the logic to get all products
        return this.productsService.findAll(+page, +limit, search, sort, order);
    }

    @Get(':id')
    async getProductById(@Query('id') id: number) {
        // Implement the logic to get a product by ID
        return this.productsService.findOne(id);
    }

    @Patch(':id')
    async updateProduct(@Body('id') id: number, @Body() updateProductDto: UpdateProductDto) {
        // Implement the logic to update a product
        return this.productsService.update(id, updateProductDto);
    }

    @Post(':id/delete')
    async deleteProduct(@Body('id') id: number) {
        // Implement the logic to delete a product
        return this.productsService.remove(id);
    }
}


