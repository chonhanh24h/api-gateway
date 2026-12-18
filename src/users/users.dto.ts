import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiPropertyOptional({
    example: 'Nguyễn Văn A',
    description: 'Tên hiển thị mới (dùng khi cập nhật thông tin cá nhân)',
  })
  yourname?: string;

  @ApiPropertyOptional({
    example: '0912345678',
    description: 'Số điện thoại mới (dùng khi cập nhật thông tin cá nhân)',
  })
  phone?: string;

  @ApiPropertyOptional({
    example: 'OldPass@123',
    description: 'Mật khẩu hiện tại (dùng khi đổi mật khẩu)',
  })
  oldpassword?: string;

  @ApiPropertyOptional({
    example: 'NewPass@123',
    description: 'Mật khẩu mới (dùng khi đổi mật khẩu)',
  })
  newpassword?: string;

  @ApiPropertyOptional({
    example: 'NewPass@123',
    description: 'Nhập lại mật khẩu mới (dùng khi đổi mật khẩu)',
  })
  repassword?: string;
}

export class SaveFavoriteDto {
  @ApiPropertyOptional({
    example: '65f1a2b3c4d5e6f7a8b9c0d1',
    description: 'ID bài đăng cần lưu vào danh sách yêu thích',
  })
  id?: string;

  @ApiPropertyOptional({
    example: '65f1a2b3c4d5e6f7a8b9c0d1',
    description: 'Alias của id (ID bài đăng cần lưu yêu thích)',
  })
  postId?: string;
}
