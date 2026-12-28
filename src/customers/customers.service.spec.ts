import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CustomersService } from './customers.service';
import { CustomerEntity } from './customer.entity';
import { ProjectEntity } from '../projects/project.entity';
import { NoteEntity } from '../notes/note.entity';

describe('CustomersService.findAll', () => {
  let service: CustomersService;
  const repo = { find: jest.fn() };
  const qb = {
    select: jest.fn().mockReturnThis(),
    addSelect: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    setParameter: jest.fn().mockReturnThis(),
    groupBy: jest.fn().mockReturnThis(),
    getRawMany: jest.fn(),
  };
  const projectRepo = { createQueryBuilder: jest.fn(() => qb) };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CustomersService,
        { provide: getRepositoryToken(CustomerEntity), useValue: repo },
        { provide: getRepositoryToken(ProjectEntity), useValue: projectRepo },
        { provide: getRepositoryToken(NoteEntity), useValue: {} },
      ],
    }).compile();
    service = module.get(CustomersService);
  });

  it('liefert offene und alle Projekte pro Kunde (0 ohne Projekte)', async () => {
    repo.find.mockResolvedValue([
      { id: 'c1', name: 'Ruch' },
      { id: 'c2', name: 'Zürcher' },
    ]);
    qb.getRawMany.mockResolvedValue([
      { customerId: 'c1', total: '3', open: '1' },
    ]);

    await expect(service.findAll(['org-1'])).resolves.toEqual([
      { id: 'c1', name: 'Ruch', openProjectCount: 1, projectCount: 3 },
      { id: 'c2', name: 'Zürcher', openProjectCount: 0, projectCount: 0 },
    ]);
  });

  it('fragt ohne Kunden keine Projekte ab', async () => {
    repo.find.mockResolvedValue([]);
    await expect(service.findAll(['org-1'])).resolves.toEqual([]);
    expect(projectRepo.createQueryBuilder).not.toHaveBeenCalled();
  });
});
