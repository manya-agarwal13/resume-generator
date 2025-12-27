import {
  Controller,
  Get,
  Put,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Get logged-in user's profile
   * GET /users/me
   */
  @Get('me')
  @ApiOperation({ summary: 'Get logged-in user profile' })
  getProfile(@Req() req: any) {
    // req.user is attached by JwtAuthGuard
    return this.usersService.findById(req.user.id);
  }

  /**
   * Update logged-in user's profile
   * PUT /users/me
   */
  @Put('me')
  @ApiOperation({ summary: 'Update logged-in user profile' })
  updateProfile(
    @Req() req: any,
    @Body() dto: UpdateProfileDto,
  ) {
    return this.usersService.updateProfile(req.user.id, dto);
  }
}
