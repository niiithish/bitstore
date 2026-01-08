import {
    Injectable,
    UnauthorizedException,
    ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { LoginInput, RegisterInput } from './dto/auth.input';
import { AuthPayload } from '../users/user.entity';
import { Role } from '.prisma/client';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.usersService.findByEmail(email);
        if (user && (await bcrypt.compare(password, user.password))) {
            const { password: _, ...result } = user;
            return result;
        }
        return null;
    }

    async login(loginInput: LoginInput): Promise<AuthPayload> {
        const user = await this.validateUser(loginInput.email, loginInput.password);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { sub: user.id, email: user.email, role: user.role };
        return {
            accessToken: this.jwtService.sign(payload),
            user,
        };
    }

    async register(registerInput: RegisterInput): Promise<AuthPayload> {
        const existingUser = await this.usersService.findByEmail(
            registerInput.email,
        );
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(registerInput.password, 10);
        const user = await this.usersService.create({
            email: registerInput.email,
            password: hashedPassword,
            name: registerInput.name,
            role: Role.STORE_KEEPER, // Default role
        });

        const { password: _, ...userWithoutPassword } = user;
        const payload = { sub: user.id, email: user.email, role: user.role };

        return {
            accessToken: this.jwtService.sign(payload),
            user: userWithoutPassword,
        };
    }

    async registerManager(registerInput: RegisterInput): Promise<AuthPayload> {
        const existingUser = await this.usersService.findByEmail(
            registerInput.email,
        );
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(registerInput.password, 10);
        const user = await this.usersService.create({
            email: registerInput.email,
            password: hashedPassword,
            name: registerInput.name,
            role: Role.MANAGER,
        });

        const { password: _, ...userWithoutPassword } = user;
        const payload = { sub: user.id, email: user.email, role: user.role };

        return {
            accessToken: this.jwtService.sign(payload),
            user: userWithoutPassword,
        };
    }
}
