import { Test, TestingModule } from '@nestjs/testing';
import { PronvsiController } from './pronvsi.controller';

describe('PronvsiController', () => {
  let controller: PronvsiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PronvsiController],
    }).compile();

    controller = module.get<PronvsiController>(PronvsiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
