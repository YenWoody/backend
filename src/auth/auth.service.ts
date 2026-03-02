import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { AppLogger } from '../logger/app.logger';
@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly logger: AppLogger,
  ) {}
  async register(email: string, password: string) {
    const hashed = await bcrypt.hash(password, 10);
    this.logger.custom('USER_REGISTER', { email });
    return this.usersService.create(email, hashed);
  }

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Email không tồn tại');
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      throw new UnauthorizedException('Sai mật khẩu');
    }

    return {
      message: 'Đăng nhập thành công',
      userId: user.id,
    };
  }
}
