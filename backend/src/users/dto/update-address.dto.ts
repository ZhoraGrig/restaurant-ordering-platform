import { IsString, IsOptional } from 'class-validator';

export class UpdateAddressDto {
  @IsString()
  address: string;

  @IsOptional()
  @IsString()
  apartment?: string;

  @IsOptional()
  @IsString()
  floor?: string;

  @IsOptional()
  @IsString()
  intercom?: string;

  @IsOptional()
  @IsString()
  entrance?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
