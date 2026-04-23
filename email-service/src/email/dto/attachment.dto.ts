import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';

export class AttachmentDto {
  @ApiProperty({ example: 'document.pdf' })
  @IsString()
  filename!: string;

  @ApiProperty({ example: 'application/pdf' })
  @IsString()
  contentType!: string;

  @ApiProperty({ example: 1024 })
  @IsNumber()
  sizeBytes!: number;

  @ApiProperty({ example: 'obj_123abc' })
  @IsString()
  storageObjectId!: string;
}