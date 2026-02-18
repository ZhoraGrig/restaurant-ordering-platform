import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UsersService } from './users.service';
import { UpdateAddressDto } from './dto/update-address.dto';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  async getMe(@CurrentUser() user: any) {
    const doc = await this.usersService.findById(user.sub);
    if (!doc) return null;
    const obj = doc.toObject();
    delete obj.password;
    return obj;
  }

  @Patch('me')
  async updateMe(@CurrentUser() user: any, @Body() dto: UpdateAddressDto) {
    const doc = await this.usersService.updateAddress(user.sub, dto);
    if (!doc) return null;
    const obj = doc.toObject();
    delete obj.password;
    return obj;
  }
}
