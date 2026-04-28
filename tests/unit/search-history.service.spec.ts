import { UserPreferencesService } from '../../src/renderer/app/core/services/user-preferences.service';

describe('SearchHistoryService', () => {
  let service: UserPreferencesService;

  beforeEach(() => {
    service = new UserPreferencesService();
    localStorage.removeItem('userPreferences');
  });

  afterEach(() => {
    localStorage.removeItem('userPreferences');
  });

  describe('T057 - 历史记录可以保存', () => {
    it('should add keyword to search history', () => {
      service.addSearchHistory('test');

      const history = service.getSearchHistory();
      expect(history).toContain('test');
    });

    it('should add new keyword at the beginning', () => {
      service.addSearchHistory('first');
      service.addSearchHistory('second');

      const history = service.getSearchHistory();
      expect(history[0]).toBe('second');
    });
  });

  describe('T058 - 历史记录可以正确加载', () => {
    it('should load search history from storage', () => {
      service.addSearchHistory('test');
      service.addSearchHistory('example');

      const history = service.getSearchHistory();
      expect(history.length).toBe(2);
    });
  });

  describe('T059 - 历史记录按时间排序', () => {
    it('should keep most recent search at the top', () => {
      service.addSearchHistory('first');
      service.addSearchHistory('second');
      service.addSearchHistory('third');

      const history = service.getSearchHistory();
      expect(history[0]).toBe('third');
    });

    it('should not duplicate keywords', () => {
      service.addSearchHistory('test');
      service.addSearchHistory('other');
      service.addSearchHistory('test');

      const history = service.getSearchHistory();
      const testCount = history.filter(k => k === 'test').length;
      expect(testCount).toBe(1);
    });

    it('should limit history to 10 items', () => {
      for (let i = 0; i < 15; i++) {
        service.addSearchHistory(`keyword${i}`);
      }

      const history = service.getSearchHistory();
      expect(history.length).toBe(10);
    });
  });
});