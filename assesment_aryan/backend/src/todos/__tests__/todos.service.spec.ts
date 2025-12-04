import { TodosService } from '../..//todos.service';

describe('TodosService unit', () => {
  let service: any;
  let repo: any;

  beforeEach(() => {
    repo = {
      save: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
      delete: jest.fn()
    };
    service = new TodosService(repo);
  });

  it('validates title on create', async () => {
    await expect(service.create({ title: '' })).rejects.toThrow(/title/i);
    repo.save.mockResolvedValue({ id:1, title: 'ok' });
    await expect(service.create({ title: 'ok' })).resolves.toMatchObject({ title: 'ok' });
  });

  it('sanitizes potentially dangerous input', async () => {
    repo.save.mockImplementation(async (t) => ({ id:1, ...t }));
    const res = await service.create({ title: '<script>alert(1)</script>clean' });
    expect(res.title).not.toContain('<script>');
  });

  it('optimistic locking: version mismatch throws', async () => {
    const existing = { id:1, title: 'a', version: 2 };
    repo.findOne.mockResolvedValue(existing);
    repo.save.mockImplementation(async (e) => e);
    await expect(service.update(1, { title: 'b', version: 1 })).rejects.toThrow(/version/i);
  });

  it('bulk create calls save for each item', async () => {
    repo.save.mockResolvedValue(true);
    const res = await service.bulkCreate([{ title: 't1' }, { title: 't2' }]);
    expect(repo.save).toHaveBeenCalledTimes(2);
    expect(res.length).toBe(2);
  });
});
