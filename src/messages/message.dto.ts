import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class MessageDto {
  @ApiPropertyOptional({
    example: 1,
    default: 1,
    enum: [1, 2],
    description: 'Loại tin nhắn (1: Liên hệ, 2: Báo cáo tin đăng)',
  })
  msgtype?: number;

  @ApiPropertyOptional({
    example: 1,
    default: 1,
    enum: [1, 2],
    description: 'Trạng thái đọc (1: Chưa đọc, 2: Đã đọc)',
  })
  status?: number;

  @ApiPropertyOptional({
    example: '65f1a2b3c4d5e6f7a8b9c0d1',
    description: 'ID đối tượng liên quan (ví dụ: ID bài đăng)',
  })
  objID?: string;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: 'Loại vấn đề của tin nhắn',
  })
  type?: number;

  @ApiPropertyOptional({
    example: 'Báo cáo tin đăng vi phạm',
    type: String,
    description: 'Tiêu đề tin nhắn',
  })
  title?: string;

  @ApiPropertyOptional({
    example: 'Tin đăng có thông tin không chính xác.',
    type: String,
    description: 'Nội dung tin nhắn',
  })
  content?: string;

  @ApiPropertyOptional({
    example: ['https://bucket.s3.amazonaws.com/reports/img1.jpg'],
    type: [String],
    description: 'Danh sách URL ảnh đính kèm',
  })
  image?: string[];

  @ApiPropertyOptional({
    example: 'https://chonhanh24h.vn/tin-dang/123',
    description: 'Đường dẫn liên quan',
  })
  link?: string;

  @ApiPropertyOptional({
    example: 'Nguyễn Văn A',
    description: 'Tên người gửi',
  })
  name?: string;

  @ApiPropertyOptional({
    example: 'user@example.com',
    description: 'Email người gửi',
  })
  email?: string;
}

export class UpdateMessageDto extends PartialType(MessageDto) {}
