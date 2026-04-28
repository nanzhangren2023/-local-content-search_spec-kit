import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { SearchDialogComponent } from '../../src/renderer/app/features/search/search-dialog.component';
import { TiButtonModule, TiTextModule } from '@cloud/tinycloud';

describe('FolderSelectorComponent', () => {
  let component: SearchDialogComponent;
  let fixture: ComponentFixture<SearchDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchDialogComponent],
      imports: [FormsModule, TiButtonModule, TiTextModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('T042 - 文件夹选择对话框可以打开', () => {
    it('should have selectFolder method', () => {
      expect(component.selectFolder).toBeDefined();
      expect(typeof component.selectFolder).toBe('function');
    });

    it('should initialize with empty selectedFolder', () => {
      expect(component.selectedFolder).toBe('');
    });
  });

  describe('T043 - 选中的文件夹路径正确传递', () => {
    it('should update selectedFolder when selectFolder is called', async () => {
      const mockFolderPath = '/test/folder';
      (window as any).electronAPI = {
        selectFolder: jest.fn().mockResolvedValue(mockFolderPath)
      };

      await component.selectFolder();

      expect(component.selectedFolder).toBe(mockFolderPath);
    });
  });
});