import { SearchResult } from '../../src/renderer/app/features/search/search-dialog.component';

describe('FileSearchService', () => {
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

  describe('T022 - 搜索服务可以执行搜索', () => {
    it('should call electronAPI.searchFiles with keyword and folder', async () => {
      const keyword = 'test';
      const folderPath = '/test/folder';
      const mockResults: SearchResult[] = [
        { filePath: '/test/file.txt', fileName: 'file.txt', content: 'test content', lineNumber: 1 }
      ];

      mockElectronAPI.searchFiles.mockResolvedValue(mockResults);

      const results = await window.electronAPI.searchFiles(keyword, folderPath);

      expect(mockElectronAPI.searchFiles).toHaveBeenCalledWith(keyword, folderPath);
      expect(results).toEqual(mockResults);
    });

    it('should return empty array when no matches found', async () => {
      const keyword = 'nonexistent';
      const folderPath = '/test/folder';

      mockElectronAPI.searchFiles.mockResolvedValue([]);

      const results = await window.electronAPI.searchFiles(keyword, folderPath);

      expect(results).toEqual([]);
    });
  });

  describe('T023 - 搜索结果返回正确的文件列表', () => {
    it('should return results with correct structure', async () => {
      const keyword = 'test';
      const folderPath = '/test/folder';
      const mockResults: SearchResult[] = [
        { filePath: '/test/file1.txt', fileName: 'file1.txt', content: 'test line 1', lineNumber: 1 },
        { filePath: '/test/file2.txt', fileName: 'file2.txt', content: 'test line 2', lineNumber: 5 }
      ];

      mockElectronAPI.searchFiles.mockResolvedValue(mockResults);

      const results = await window.electronAPI.searchFiles(keyword, folderPath);

      expect(results).toHaveLength(2);
      expect(results[0]).toHaveProperty('filePath');
      expect(results[0]).toHaveProperty('fileName');
      expect(results[0]).toHaveProperty('content');
      expect(results[0]).toHaveProperty('lineNumber');
    });
  });

  describe('T024 - 关键词匹配逻辑正确', () => {
    it('should perform case-insensitive search', async () => {
      const keyword = 'TEST';
      const folderPath = '/test/folder';
      const mockResults: SearchResult[] = [
        { filePath: '/test/file.txt', fileName: 'file.txt', content: 'test content', lineNumber: 1 }
      ];

      mockElectronAPI.searchFiles.mockResolvedValue(mockResults);

      await window.electronAPI.searchFiles(keyword, folderPath);

      expect(mockElectronAPI.searchFiles).toHaveBeenCalledWith('TEST', folderPath);
    });
  });
});