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
import { ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto';

@Controller('categories')
export class CategoriesController {
  constructor(@Inject('CORE_SERVICE') private client: ClientProxy) {}

  @Get()
  @ApiQuery({ name: 'parentId', required: false, type: String })
  findAll(@Query('parentId') parentId?: string) {
    return this.client.send(
      { cmd: 'get_all_categories' },
      { parentId: parentId?.trim() || undefined },
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send({ cmd: 'get_category_by_id' }, id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() data: CreateCategoryDto) {
    return this.client.send({ cmd: 'create_category' }, data);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() data: UpdateCategoryDto) {
    return this.client.send(
      { cmd: 'update_category' },
      { id, updateCategoryDto: data },
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send({ cmd: 'remove_category' }, id);
  }
}
