import { Field, ObjectType, Float, Int } from '@nestjs/graphql';

@ObjectType()
export class Product {
    @Field()
    id: string;

    @Field()
    name: string;

    @Field(() => String, { nullable: true })
    description: string | null;

    @Field(() => Float)
    price: number;

    @Field(() => Int)
    quantity: number;

    @Field()
    category: string;

    @Field()
    sku: string;

    @Field(() => String, { nullable: true })
    imageUrl: string | null;

    @Field()
    createdAt: Date;

    @Field()
    updatedAt: Date;
}

@ObjectType()
export class ProductsResponse {
    @Field(() => [Product])
    products: Product[];

    @Field(() => Int)
    total: number;
}

@ObjectType()
export class DashboardStats {
    @Field(() => Int)
    totalProducts: number;

    @Field(() => Int)
    totalQuantity: number;

    @Field(() => Float)
    totalValue: number;

    @Field(() => Int)
    lowStockProducts: number;

    @Field(() => [CategoryStats])
    categoryStats: CategoryStats[];
}

@ObjectType()
export class CategoryStats {
    @Field()
    category: string;

    @Field(() => Int)
    count: number;

    @Field(() => Float)
    totalValue: number;
}
