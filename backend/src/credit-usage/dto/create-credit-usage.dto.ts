import { IsInt, IsPositive, IsString } from 'class-validator';

export class CreateCreditUsageDto {
  @IsInt()
  @IsPositive()
  amount!: number;

  @IsString()
  source!: string;

  @IsString()
  referenceId!: string;
}