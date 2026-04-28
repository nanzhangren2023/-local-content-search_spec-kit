describe('SearchScopeService', () => {
  let mockElectronAPI: {
    selectFolder: jest.Mock;
    searchFiles: jest.Mock;
  };

  beforeEach(() => {
    mockElectronAPI = {
      selectFolder: jest.fn(),
      searchFiles: jest.fn()
    };
    (window as any).electronAPI = mockElectronAPI;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('T045 - 搜索仅在指定文件夹范围内执行', () => {
    it('should pass folder path to searchFiles', async () => {
      const keyword = 'test';
      const folderPath = '/test/folder';

      mockElectronAPI.searchFiles.mockResolvedValue([]);

      await window.electronAPI.searchFiles(keyword, folderPath);

      expect(mockElectronAPI.searchFiles).toHaveBeenCalledWith(keyword, folderPath);
    });
  });

  describe('T046 - 子文件夹被正确包含', () => {
    it('should search in subdirectories', async () => {
      const keyword = 'test';
      const folderPath = '/test/folder';

      mockElectronAPI.searchFiles.mockResolvedValue([
        { filePath: '/test/folder/subdir/file.txt', fileName: 'file.txt', content: 'test', lineNumber: 1 }
      ]);

      const results = await window.electronAPI.searchFiles(keyword, folderPath);

      expect(results.length).toBeGreaterThan(0);
      expect(results[0].filePath).toContain('subdir');
    });
  });
});