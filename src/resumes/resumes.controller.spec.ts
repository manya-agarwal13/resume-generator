import { Test, TestingModule } from '@nestjs/testing';
import { ResumesController } from './resumes.controller';
import { ResumesService } from './resumes.service';
import { ResumePdfService } from '../generator/resume-pdf/resume-pdf.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { OwnershipGuard } from '../common/guards/ownership.guard';

describe('ResumesController', () => {
  let controller: ResumesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ResumesController],
      providers: [
        {
          provide: ResumesService,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            update: jest.fn(),
            generateHtml: jest.fn(),
            previewWithUserData: jest.fn(),
          },
        },
        {
          provide: ResumePdfService,
          useValue: {
            generate: jest.fn(),
          },
        },
      ],
    })
      // ✅ Mock JwtAuthGuard
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })

      // ✅ Mock OwnershipGuard
      .overrideGuard(OwnershipGuard)
      .useValue({ canActivate: () => true })

      .compile();

    controller = module.get<ResumesController>(ResumesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
