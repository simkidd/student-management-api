import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dtos/create-student.dto';
import { UpdateStudentDto } from './dtos/update-student.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { StudentResponseDto } from './dtos/response.dto';

@ApiTags('Students')
@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new student',
  })
  @ApiResponse({
    status: 201,
    description: 'Student created successfully',
  })
  create(@Body() dto: CreateStudentDto) {
    return this.studentService.createStudent(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all students',
  })
  @ApiResponse({
    status: 200,
    description: 'Students retrieved successfully',
    type: StudentResponseDto,
  })
  findAll() {
    return this.studentService.getAllStudents();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get a student by ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Student retrieved successfully',
    type: StudentResponseDto,
  })
  findOne(@Param('id') id: string) {
    return this.studentService.getStudentById(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update a student',
  })
  @ApiResponse({
    status: 200,
    description: 'Student updated successfully',
    type: StudentResponseDto,
  })
  update(@Param('id') id: string, @Body() dto: UpdateStudentDto) {
    return this.studentService.updateStudent(id, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a student',
  })
  @ApiResponse({
    status: 200,
    description: 'Student deleted successfully',
  })
  remove(@Param('id') id: string) {
    return this.studentService.deleteStudent(id);
  }
}
