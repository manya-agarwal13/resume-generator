import { Test, TestingModule } from '@nestjs/testing';
import { ResumePdfService } from './resume-pdf.service';

describe('ResumePdfService', () => {
  let service: ResumePdfService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ResumePdfService],
    }).compile();

    service = module.get<ResumePdfService>(ResumePdfService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
