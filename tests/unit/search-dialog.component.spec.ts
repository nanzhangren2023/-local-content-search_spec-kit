import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchDialogComponent } from '../../src/renderer/app/features/search/search-dialog.component';
import { FormsModule } from '@angular/forms';

describe('SearchDialogComponent', () => {
  let component: SearchDialogComponent;
  let fixture: ComponentFixture<SearchDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchDialogComponent],
      imports: [FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SearchDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('T016 - 对话框打开和关闭', () => {
    it('should initialize with empty keyword', () => {
      expect(component.keyword).toBe('');
    });

    it('should initialize with empty selectedFolder', () => {
      expect(component.selectedFolder).toBe('');
    });

    it('should initialize with empty searchResults', () => {
      expect(component.searchResults).toEqual([]);
    });
  });

  describe('T017 - 对话框初始化空状态', () => {
    it('should show empty error message on init', () => {
      expect(component.errorMessage).toBe('');
    });

    it('should not be searching on init', () => {
      expect(component.isSearching).toBe(false);
    });
  });
});