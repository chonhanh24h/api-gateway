import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  Inject,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import {
  CreatePostDto,
  CreateUploadUrlDto,
  UpdatePostDto,
  UpdatePostStatusDto,
} from './posts.dto';

@Controller('posts')
export class PostsController {
  constructor(@Inject('POST_SERVICE') private client: ClientProxy) {}

  /** Public — no token required */
  @Public()
  @Get()
  findAll(@Query() query: Record<string, unknown>) {
    return this.client.send({ cmd: 'get_all_posts' }, query);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  myAdsDetails(
    @CurrentUser('userId') userId: string,
    @Query() query: Record<string, unknown>,
  ) {
    return this.client.send({ cmd: 'my_ads' }, { userId, query });
  }

  @UseGuards(JwtAuthGuard)
  @Get('me/analytics')
  myAdsAnalytic(@CurrentUser('userId') userId: string) {
    return this.client.send({ cmd: 'my_ads_analytic' }, { userId });
  }

  @UseGuards(JwtAuthGuard)
  @Get('users/:userId')
  findByUserId(@Param('userId') userId: string) {
    return this.client.send({ cmd: 'get_posts_by_user' }, userId);
  }

  /** Public — no token required */
  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send({ cmd: 'get_post_by_id' }, id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Body() data: CreatePostDto,
    @CurrentUser('userId') userId: string,
  ) {
    const payload = { ...data, userID: userId };
    return this.client.send({ cmd: 'create_post' }, payload);
  }

  /**
   * Step 2 of the S3 upload flow:
   * Receives { fileName, fileType } from the browser and asks post-service
   * to generate a presigned S3 PUT URL.  The browser then PUTs the file
   * directly to S3 without hitting the backend again (Step 3).
   */
  @UseGuards(JwtAuthGuard)
  @Post('upload-urls')
  getUploadUrl(@Body() body: CreateUploadUrlDto) {
    return this.client.send({ cmd: 'upload_presigned_url' }, body);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id/status')
  myAdsUpdateStatus(
    @Param('id') id: string,
    @CurrentUser('userId') userId: string,
    @Body() body: UpdatePostStatusDto,
  ) {
    return this.client.send(
      { cmd: 'my_ads_update_status' },
      { userId, body: { ...body, id } },
    );
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() data: UpdatePostDto) {
    return this.client.send(
      { cmd: 'update_post' },
      { id, updatePostDto: data },
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send({ cmd: 'remove_post' }, id);
  }
}
