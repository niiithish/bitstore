import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Role } from '.prisma/client';

registerEnumType(Role, {
    name: 'Role',
    description: 'User roles for access control',
});

@ObjectType()
export class User {
    @Field()
    id: string;

    @Field()
    email: string;

    @Field()
    name: string;

    @Field(() => Role)
    role: Role;

    @Field()
    createdAt: Date;

    @Field()
    updatedAt: Date;
}

@ObjectType()
export class AuthPayload {
    @Field()
    accessToken: string;

    @Field(() => User)
    user: User;
}
