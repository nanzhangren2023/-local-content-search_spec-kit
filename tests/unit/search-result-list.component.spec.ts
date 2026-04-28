import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchResultListComponent } from '../../src/renderer/app/features/search/search-result-list.component';
import { SearchResult } from '../../src/renderer/app/features/search/search-dialog.component';

describe('SearchResultListComponent', () => {
  let component: SearchResultListComponent;
  let fixture: ComponentFixture<SearchResultListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchResultListComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchResultListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('T026 - 显示结果文件列表', () => {
    it('should initialize with empty results', () => {
      expect(component.results).toEqual([]);
    });

    it('should initialize isLoading as false', () => {
      expect(component.isLoading).toBe(false);
    });

    it('should accept results input', () => {
      const testResults: SearchResult[] = [
        { filePath: '/test/file.txt', fileName: 'file.txt', content: 'test', lineNumber: 1 }
      ];
      component.results = testResults;
      expect(component.results).toEqual(testResults);
    });
  });

  describe('T027 - 内容摘要高亮显示', () => {
    it('should have highlightKeyword method', () => {
      expect(component.highlightKeyword).toBeDefined();
      expect(typeof component.highlightKeyword).toBe('function');
    });

    it('should return content from highlightKeyword', () => {
      const content = 'test content';
      const result = component.highlightKeyword(content);
      expect(result).toBe(content);
    });
  });
});