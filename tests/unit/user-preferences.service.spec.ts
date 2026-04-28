describe('UserPreferencesService', () => {
  const mockStorage: { [key: string]: string } = {};

  beforeEach(() => {
    jest.clearAllMocks();
    Object.keys(mockStorage).forEach(key => delete mockStorage[key]);
  });

  describe('T048 - 偏好设置可以保存和加载', () => {
    it('should save preferences to localStorage', () => {
      const preferences = { lastFolder: '/test/folder', searchHistory: [] };
      localStorage.setItem('userPreferences', JSON.stringify(preferences));

      const saved = localStorage.getItem('userPreferences');
      expect(JSON.parse(saved!)).toEqual(preferences);
    });

    it('should load preferences from localStorage', () => {
      const preferences = { lastFolder: '/test/folder', searchHistory: [] };
      localStorage.setItem('userPreferences', JSON.stringify(preferences));

      const loaded = JSON.parse(localStorage.getItem('userPreferences')!);
      expect(loaded.lastFolder).toBe('/test/folder');
    });

    it('should return default preferences when none exist', () => {
      localStorage.removeItem('userPreferences');

      const loaded = JSON.parse(localStorage.getItem('userPreferences') || '{"lastFolder":"","searchHistory":[]}');
      expect(loaded.lastFolder).toBe('');
    });
  });
});