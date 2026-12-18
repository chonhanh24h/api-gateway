import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({
    example: '65f1a2b3c4d5e6f7a8b9c0d1',
    description: 'ID danh mục bài đăng',
  })
  categoryID: string;

  @ApiProperty({
    example: 1,
    enum: [1, 2, 3, 4],
    description: 'Loại tin (1: Cần bán, 2: Cần mua, 3: Cho thuê, 4: Cần thuê)',
  })
  post_type: number;

  @ApiProperty({
    example: 'Bán iPhone 15 Pro Max 256GB chính hãng',
    maxLength: 200,
    description: 'Tiêu đề bài đăng (tối đa 200 ký tự)',
  })
  title: string;

  @ApiProperty({
    example: 25000000,
    minimum: 100,
    description: 'Giá bán/thuê (tối thiểu 100)',
  })
  price: number;

  @ApiProperty({
    example: 'seller@example.com',
    description: 'Email liên hệ người đăng',
  })
  user_email: string;

  @ApiPropertyOptional({
    example: '0912345678',
    description: 'Số điện thoại liên hệ',
  })
  user_phone?: string;

  @ApiPropertyOptional({
    example: 'Nguyễn Văn A',
    description: 'Tên người đăng',
  })
  user_name?: string;

  @ApiPropertyOptional({
    example: 1,
    enum: [1, 2],
    description: 'Loại người đăng (1: Cá nhân, 2: Doanh nghiệp)',
  })
  user_type?: number;

  @ApiPropertyOptional({
    example: 'Máy mới 99%, fullbox, còn bảo hành chính hãng.',
    description: 'Nội dung mô tả chi tiết',
  })
  content?: string;

  @ApiPropertyOptional({
    example: '65f1a2b3c4d5e6f7a8b9c0d2',
    description: 'ID quận/huyện',
  })
  areaID?: string;

  @ApiPropertyOptional({
    example: '65f1a2b3c4d5e6f7a8b9c0d3',
    description: 'ID tỉnh/thành phố',
  })
  cityID?: string;

  @ApiPropertyOptional({
    example: ['https://bucket.s3.amazonaws.com/posts/img1.jpg'],
    type: [String],
    description: 'Danh sách URL ảnh bài đăng',
  })
  image?: string[];

  @ApiPropertyOptional({
    example: '123 Cầu Giấy, Hà Nội',
    description: 'Địa chỉ cụ thể',
  })
  address?: string;
}

export class UpdatePostDto extends PartialType(CreatePostDto) {}

export class CreateUploadUrlDto {
  @ApiProperty({
    example: 'photo.jpg',
    description: 'Tên file cần tải lên S3',
  })
  fileName: string;

  @ApiProperty({
    example: 'image/jpeg',
    description: 'MIME type của file',
  })
  fileType: string;
}

export class UpdatePostStatusDto {
  @ApiProperty({
    example: 3,
    enum: [1, 3, 4],
    description:
      'Trạng thái mới của tin đăng (1: Chờ duyệt, 3: Hoàn thành/Đã bán, 4: Đã hủy)',
  })
  type: number;
}
