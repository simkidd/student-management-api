import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStudentDto } from './dtos/create-student.dto';
import { UpdateStudentDto } from './dtos/update-student.dto';

@Injectable()
export class StudentService {
  constructor(private prisma: PrismaService) {}

  async createStudent(data: CreateStudentDto) {
    const user = await this.prisma.student.create({
      data,
    });

    return { message: 'Student created successfully', data: user };
  }

  async getAllStudents() {
    const students = await this.prisma.student.findMany();
    return { message: 'Students retrieved successfully', data: students };
  }

  async getStudentById(id: string) {
    const student = await this.prisma.student.findUnique({
      where: { id },
    });
    return { message: 'Student retrieved successfully', data: student };
  }

  async updateStudent(id: string, data: UpdateStudentDto) {
    const updatedStudent = await this.prisma.student.update({
      where: { id },
      data,
    });
    return { message: 'Student updated successfully', data: updatedStudent };
  }

  async deleteStudent(id: string) {
    await this.prisma.student.delete({
      where: { id },
    });
    return { message: 'Student deleted successfully', data: null };
  }
}
