import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ILike, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product-dto';
import { UpdateProductDto } from './dto/update-product-dto';   


@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product) 
        private readonly productRepository: Repository<Product>        
    ) {}

    async findAll(page, limit, search, sort, order) {
        const [data,count] =  await this.productRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            order: {
                [sort]: order
            },
            where: search ? { name: ILike(`%${search}%`) } : {}
        });
        return { data, count, page, limit, totalPages: Math.ceil(count / limit) };
    }

    async findOne(id: number) {
        const product = await this.productRepository.findOne({
            where: { id },
        });
        if (!product) {
            throw new NotFoundException('Product not found');
        }
        return product;
    }

    async create(dto: CreateProductDto) {
        const product = this.productRepository.create(dto);
        return await this.productRepository.save(product);
    }

    async update(id: number, updateProductDto: UpdateProductDto) {
        const product = await this.findOne(id);
        Object.assign(product, updateProductDto);
        return this.productRepository.save(product);
    }

    async remove(id: number) {
        const product = await this.findOne(id);
        return await this.productRepository.remove(product);
    }
}
