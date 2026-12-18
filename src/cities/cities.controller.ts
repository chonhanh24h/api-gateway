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
import { CreateCityDto, UpdateCityDto } from './cities.dto';

@Controller('cities')
export class CitiesController {
  constructor(@Inject('CORE_SERVICE') private client: ClientProxy) {}

  @Get()
  @ApiQuery({ name: 'parentId', required: false, type: String })
  findAll(@Query('parentId') parentId?: string) {
    return this.client.send(
      { cmd: 'get_all_cities' },
      { parentId: parentId?.trim() || undefined },
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send({ cmd: 'get_city_by_id' }, id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() data: CreateCityDto) {
    return this.client.send({ cmd: 'create_city' }, data);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() data: UpdateCityDto) {
    return this.client.send(
      { cmd: 'update_city' },
      { id, updateCityDto: data },
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send({ cmd: 'remove_city' }, id);
  }
}
