import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class OwnershipGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const user = request.user;
    const resumeId = request.params?.id;

    if (!resumeId) {
      throw new ForbiddenException('Resume ID is required');
    }

    // 1️⃣ Fetch resume
    const resume = await this.prisma.resume.findUnique({
      where: { id: resumeId },
      select: { userId: true },
    });

    // 2️⃣ Resume not found
    if (!resume) {
      throw new NotFoundException('Resume not found');
    }

    // 3️⃣ Ownership check
    if (resume.userId !== user.id) {
      throw new ForbiddenException(
        'You do not have permission to access this resume',
      );
    }

    return true;
  }
}
