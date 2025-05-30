import { IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AddressSubDto {
  @IsString()
  street?: string;

  @IsString()
  city?: string;

  @IsString()
  state?: string;

  @IsString()
  zip?: string;

  @IsString()
  country?: string;
}

export class AddressDto {
  @ValidateNested()
  @Type(() => AddressSubDto)
  currentAddress?: AddressSubDto;

  @ValidateNested()
  @Type(() => AddressSubDto)
  permanentAddress?: AddressSubDto;
}