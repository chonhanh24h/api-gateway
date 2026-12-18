import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'user@example.com', description: 'Email đăng nhập' })
  email: string;

  @ApiProperty({ example: 'Password@123', description: 'Mật khẩu' })
  password: string;
}

export class RegisterRequestOtpDto {
  @ApiProperty({
    example: 'user@example.com',
    description: 'Email nhận mã OTP đăng ký',
  })
  email: string;
}

export class RegisterDto {
  @ApiProperty({ example: 'Nguyễn Văn A', description: 'Họ tên người dùng' })
  name: string;

  @ApiProperty({ example: 'user@example.com', description: 'Email đăng ký' })
  email: string;

  @ApiProperty({ example: 'Password@123', description: 'Mật khẩu' })
  password: string;

  @ApiProperty({ example: 'Password@123', description: 'Xác nhận mật khẩu' })
  confirm_password: string;

  @ApiProperty({ example: '123456', description: 'Mã OTP xác thực email' })
  otp: string;
}
