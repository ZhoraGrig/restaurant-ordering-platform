import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private usersService: UsersService,
    private config: ConfigService,
  ) {}

  async onModuleInit() {
    const email = this.config.get<string>('ADMIN_EMAIL');
    const password = this.config.get<string>('ADMIN_PASSWORD');
    if (!email || !password) return;

    const existing = await this.usersService.findByEmail(email);
    if (existing) {
      this.logger.log('Admin user already exists');
      return;
    }

    const hash = await bcrypt.hash(password, 10);
    await this.usersService.create({ email, password: hash, role: Role.ADMIN });
    this.logger.log('Admin user seeded');
  }
}
