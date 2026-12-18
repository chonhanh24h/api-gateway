import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Xe cộ', description: 'Tên danh mục' })
  name: string;

  @ApiPropertyOptional({
    example: 'xe-co',
    description: 'Đường dẫn thân thiện (slug/alias)',
  })
  alias?: string;

  @ApiPropertyOptional({
    example: '65f1a2b3c4d5e6f7a8b9c0d1',
    description: 'ID danh mục cha (để trống nếu là danh mục gốc)',
  })
  parent_id?: string;

  @ApiPropertyOptional({
    example: 'https://cdn.example.com/categories/xe-co.png',
    description: 'URL hình ảnh đại diện danh mục',
  })
  image?: string;

  @ApiPropertyOptional({
    example: 1,
    default: 1,
    description: 'Cấp danh mục (0: gốc, n: cấp n)',
  })
  level?: number;

  @ApiPropertyOptional({
    example: ['oto', 'xe-may'],
    type: [String],
    description: 'Danh sách thẻ (tags)',
  })
  tag?: string[];

  @ApiPropertyOptional({
    example: 1,
    default: 1,
    enum: [0, 1],
    description: 'Trạng thái (1: active, 0: inactive)',
  })
  status?: number;
}

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}
