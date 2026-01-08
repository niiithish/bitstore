import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product, ProductsResponse, DashboardStats } from './product.entity';
import {
    CreateProductInput,
    UpdateProductInput,
    ProductFilterInput,
} from './dto/product.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '.prisma/client';

@Resolver(() => Product)
export class ProductsResolver {
    constructor(private productsService: ProductsService) { }

    // Both MANAGER and STORE_KEEPER can view products
    @Query(() => ProductsResponse)
    @UseGuards(JwtAuthGuard)
    async products(
        @Args('filter', { nullable: true }) filter?: ProductFilterInput,
    ): Promise<ProductsResponse> {
        return this.productsService.findAll(filter);
    }

    @Query(() => Product)
    @UseGuards(JwtAuthGuard)
    async product(@Args('id') id: string): Promise<Product> {
        return this.productsService.findById(id);
    }

    @Query(() => [String])
    @UseGuards(JwtAuthGuard)
    async categories(): Promise<string[]> {
        return this.productsService.getCategories();
    }

    // Only MANAGER can access dashboard stats
    @Query(() => DashboardStats)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.MANAGER)
    async dashboardStats(): Promise<DashboardStats> {
        return this.productsService.getDashboardStats();
    }

    // Only MANAGER can create products
    @Mutation(() => Product)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.MANAGER)
    async createProduct(
        @Args('input') input: CreateProductInput,
    ): Promise<Product> {
        return this.productsService.create(input);
    }

    // Only MANAGER can update products
    @Mutation(() => Product)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.MANAGER)
    async updateProduct(
        @Args('id') id: string,
        @Args('input') input: UpdateProductInput,
    ): Promise<Product> {
        return this.productsService.update(id, input);
    }

    // Only MANAGER can delete products
    @Mutation(() => Product)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.MANAGER)
    async deleteProduct(@Args('id') id: string): Promise<Product> {
        return this.productsService.delete(id);
    }
}
