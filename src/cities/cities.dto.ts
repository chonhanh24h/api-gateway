import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateCityDto {
  @ApiProperty({ example: 'Hà Nội', description: 'Tên tỉnh/thành hoặc quận/huyện' })
  name: string;

  @ApiPropertyOptional({
    example: 'ha-noi',
    description: 'Đường dẫn thân thiện (slug/alias)',
  })
  alias?: string;

  @ApiPropertyOptional({
    example: '65f1a2b3c4d5e6f7a8b9c0d1',
    description: 'ID địa phương cha (để trống nếu là cấp tỉnh/thành)',
  })
  parent_id?: string;

  @ApiPropertyOptional({
    example: 10,
    default: 10,
    description: 'Thứ tự hiển thị',
  })
  order?: number;

  @ApiPropertyOptional({
    example: 1,
    default: 1,
    description: 'Cấp hành chính (1: tỉnh/thành, 2: quận/huyện...)',
  })
  level?: number;

  @ApiPropertyOptional({
    example: 1,
    default: 1,
    enum: [0, 1],
    description: 'Trạng thái (1: active, 0: inactive)',
  })
  status?: number;
}

export class UpdateCityDto extends PartialType(CreateCityDto) {}
