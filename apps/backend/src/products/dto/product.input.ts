import { Field, InputType, Float, Int } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsNumber, Min, IsUrl } from 'class-validator';

@InputType()
export class CreateProductInput {
    @Field()
    @IsNotEmpty()
    name: string;

    @Field({ nullable: true })
    @IsOptional()
    description?: string;

    @Field(() => Float)
    @IsNumber()
    @Min(0)
    price: number;

    @Field(() => Int)
    @IsNumber()
    @Min(0)
    quantity: number;

    @Field()
    @IsNotEmpty()
    category: string;

    @Field()
    @IsNotEmpty()
    sku: string;

    @Field({ nullable: true })
    @IsOptional()
    @IsUrl()
    imageUrl?: string;
}

@InputType()
export class UpdateProductInput {
    @Field({ nullable: true })
    @IsOptional()
    name?: string;

    @Field({ nullable: true })
    @IsOptional()
    description?: string;

    @Field(() => Float, { nullable: true })
    @IsOptional()
    @IsNumber()
    @Min(0)
    price?: number;

    @Field(() => Int, { nullable: true })
    @IsOptional()
    @IsNumber()
    @Min(0)
    quantity?: number;

    @Field({ nullable: true })
    @IsOptional()
    category?: string;

    @Field({ nullable: true })
    @IsOptional()
    sku?: string;

    @Field({ nullable: true })
    @IsOptional()
    @IsUrl()
    imageUrl?: string;
}

@InputType()
export class ProductFilterInput {
    @Field({ nullable: true })
    @IsOptional()
    search?: string;

    @Field({ nullable: true })
    @IsOptional()
    category?: string;

    @Field(() => Int, { nullable: true, defaultValue: 10 })
    @IsOptional()
    limit?: number;

    @Field(() => Int, { nullable: true, defaultValue: 0 })
    @IsOptional()
    offset?: number;
}
