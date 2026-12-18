import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  Inject,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { SaveFavoriteDto, UpdateProfileDto } from './users.dto';

@Controller('account')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(@Inject('USER_SERVICE') private client: ClientProxy) {}

  @Get('profile')
  getProfile(@CurrentUser('userId') userId: string) {
    return this.client.send({ cmd: 'get_profile' }, { userId });
  }

  @Put('profile')
  putMyInfo(
    @CurrentUser('userId') userId: string,
    @Body() body: UpdateProfileDto,
  ) {
    return this.client.send({ cmd: 'put_my_info' }, { userId, body });
  }

  @Get('favorites')
  getFavorite(
    @CurrentUser('userId') userId: string,
    @Query() query: Record<string, unknown>,
  ) {
    return this.client.send({ cmd: 'get_favorite' }, { userId, query });
  }

  @Post('favorites')
  saveFavorite(
    @CurrentUser('userId') userId: string,
    @Body() body: SaveFavoriteDto,
  ) {
    const normalizedBody = {
      ...body,
      id: body.id ?? body.postId,
    };
    return this.client.send(
      { cmd: 'save_favorite' },
      { userId, body: normalizedBody },
    );
  }

  @Delete('favorites/:postId')
  unSaveFavorite(
    @CurrentUser('userId') userId: string,
    @Param('postId') postId: string,
  ) {
    return this.client.send(
      { cmd: 'unsave_favorite' },
      { userId, body: { id: postId } },
    );
  }

  @Delete('favorites')
  unSaveAllFavorite(@CurrentUser('userId') userId: string) {
    return this.client.send({ cmd: 'unsave_all_favorite' }, { userId });
  }
}
