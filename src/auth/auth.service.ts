import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

export interface AuthResponse {
  access_token: string;
}

@Injectable()
export class AuthService {
  private readonly SALT_ROUNDS = 10;

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  /**
   * Register new user
   */
  async register(data: RegisterDto) {
    const hashedPassword = await bcrypt.hash(
      data.password,
      this.SALT_ROUNDS,
    );

    try {
      const user = await this.prisma.user.create({
        data: {
          email: data.email.toLowerCase(),
          password: hashedPassword,
        },
      });

      return this.sanitizeUser(user);
    } catch (error) {
      this.handlePrismaError(error);
    }
  }

  /**
   * Login user and return JWT
   */
  async login(data: LoginDto): Promise<AuthResponse> {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email.toLowerCase() },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = {
      sub: user.id,
      email: user.email,
    };

    const access_token = this.jwt.sign(payload);

    return { access_token };
  }

  /* ============================
     Helper Methods
  ============================ */

  private sanitizeUser(user: any) {
    const { password, ...safeUser } = user;
    return safeUser;
  }

  private handlePrismaError(error: any): never {
    if (error.code === 'P2002') {
      throw new ConflictException(
        'Email is already registered',
      );
    }
    throw error;
  }
}
