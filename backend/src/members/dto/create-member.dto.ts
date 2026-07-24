import { IsEmail, IsIn, IsOptional, IsString } from 'class-validator';

export class CreateMemberDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsOptional()
  @IsIn(['active', 'inactive'])
  status?: 'active' | 'inactive';
}