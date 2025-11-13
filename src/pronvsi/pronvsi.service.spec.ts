import { Test, TestingModule } from '@nestjs/testing';
import { PronvsiService } from './pronvsi.service';

describe('PronvsiService', () => {
  let service: PronvsiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PronvsiService],
    }).compile();

    service = module.get<PronvsiService>(PronvsiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
