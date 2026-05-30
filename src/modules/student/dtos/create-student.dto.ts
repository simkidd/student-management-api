import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, Min, IsIn } from 'class-validator';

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
    enum: ['Male', 'Female'],
  })
  @IsIn(['Male', 'Female'])
  gender!: string;
}
