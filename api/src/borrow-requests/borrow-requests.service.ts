import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const LOAN_DAYS = 14;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });
    if (!book) throw new NotFoundException(`Book ${dto.bookId} not found`);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { requestDate: 'desc' },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { requestDate: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) throw new NotFoundException(`Borrow request ${id} not found`);

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = { status: dto.status };

    if (dto.status === BorrowStatus.BORROWED) {
      const due = new Date();
      due.setDate(due.getDate() + LOAN_DAYS);
      data.dueDate = due;
    }

    if (dto.status === BorrowStatus.RETURNED) {
      if (!request.dueDate) {
        throw new BadRequestException(
          'This request was never marked BORROWED, so it has no due date',
        );
      }
      const returned = new Date();
      data.returnDate = returned;
      data.fineAmount = calculateFine(request.dueDate, returned);
    }

    return this.prisma.borrowRequest.update({ where: { id }, data });
  }
}