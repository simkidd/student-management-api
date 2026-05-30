import { ApiProperty } from '@nestjs/swagger';
import { Gender } from '../../../generated/prisma/enums';

export class StudentResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  fullName!: string;

  @ApiProperty()
  age!: number;

  @ApiProperty()
  class!: string;

  @ApiProperty()
  gender!: Gender;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}
