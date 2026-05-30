import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, Min, IsIn } from 'class-validator';
import { Gender } from '../../../generated/prisma/enums';

export class CreateStudentDto {
  @ApiProperty({
    example: 'John Doe',
  })
  @IsString()
  fullName!: string;

  @ApiProperty({
    example: 20,
  })
  @IsInt()
  @Min(1)
  age!: number;

  @ApiProperty({
    example: 'SS2',
  })
  @IsString()
  class!: string;

  @ApiProperty({
    example: 'Male',
    enum: Gender,
  })
  @IsIn([Gender.Male, Gender.Female])
  gender!: Gender;
}
