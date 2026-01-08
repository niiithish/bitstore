import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Product } from '.prisma/client';
import {
    CreateProductInput,
    UpdateProductInput,
    ProductFilterInput,
} from './dto/product.input';
import { DashboardStats, CategoryStats } from './product.entity';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }

    async findAll(filter?: ProductFilterInput): Promise<{
        products: Product[];
        total: number;
    }> {
        const where: any = {};

        if (filter?.search) {
            where.OR = [
                { name: { contains: filter.search, mode: 'insensitive' } },
                { description: { contains: filter.search, mode: 'insensitive' } },
                { sku: { contains: filter.search, mode: 'insensitive' } },
            ];
        }

        if (filter?.category) {
            where.category = filter.category;
        }

        const [products, total] = await Promise.all([
            this.prisma.product.findMany({
                where,
                take: filter?.limit || 10,
                skip: filter?.offset || 0,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.product.count({ where }),
        ]);

        return { products, total };
    }

    async findById(id: string): Promise<Product> {
        const product = await this.prisma.product.findUnique({
            where: { id },
        });

        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        return product;
    }

    async create(data: CreateProductInput): Promise<Product> {
        return this.prisma.product.create({
            data,
        });
    }

    async update(id: string, data: UpdateProductInput): Promise<Product> {
        await this.findById(id); // Ensure product exists

        return this.prisma.product.update({
            where: { id },
            data,
        });
    }

    async delete(id: string): Promise<Product> {
        await this.findById(id); // Ensure product exists

        return this.prisma.product.delete({
            where: { id },
        });
    }

    async getCategories(): Promise<string[]> {
        const categories = await this.prisma.product.findMany({
            select: { category: true },
            distinct: ['category'],
        });

        return categories.map((c) => c.category);
    }

    async getDashboardStats(): Promise<DashboardStats> {
        const products = await this.prisma.product.findMany();

        const totalProducts = products.length;
        const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);
        const totalValue = products.reduce(
            (sum, p) => sum + p.price * p.quantity,
            0,
        );
        const lowStockProducts = products.filter((p) => p.quantity < 10).length;

        // Group by category
        const categoryMap = new Map<
            string,
            { count: number; totalValue: number }
        >();
        products.forEach((p) => {
            const existing = categoryMap.get(p.category) || {
                count: 0,
                totalValue: 0,
            };
            categoryMap.set(p.category, {
                count: existing.count + 1,
                totalValue: existing.totalValue + p.price * p.quantity,
            });
        });

        const categoryStats: CategoryStats[] = Array.from(
            categoryMap.entries(),
        ).map(([category, stats]) => ({
            category,
            count: stats.count,
            totalValue: stats.totalValue,
        }));

        return {
            totalProducts,
            totalQuantity,
            totalValue,
            lowStockProducts,
            categoryStats,
        };
    }
}
