import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TiButtonModule, TiTextModule } from '@cloud/tinycloud';
import { UserPreferencesService } from '../../core/services/user-preferences.service';

export interface SearchResult {
  filePath: string;
  fileName: string;
  content: string;
  lineNumber: number;
}

@Component({
  selector: 'app-search-dialog',
  template: `
    <div class="search-dialog">
      <h1>本地文件搜索</h1>

      <div class="search-form">
        <div class="folder-selector">
          <label>搜索范围：</label>
          <input
            type="text"
            [value]="selectedFolder"
            readonly
            placeholder="请选择搜索文件夹"
            tiText
          />
          <button tiButton (click)="selectFolder()">选择文件夹</button>
        </div>

        <div class="keyword-input">
          <label>关键词：</label>
          <input
            type="text"
            [(ngModel)]="keyword"
            placeholder="请输入搜索关键词"
            [disabled]="isSearching"
            tiText
          />
        </div>

        <div class="search-actions">
          <button
            tiButton
            (click)="search()"
            [disabled]="!keyword || isSearching"
          >
            {{ isSearching ? '搜索中...' : '搜索' }}
          </button>
          <button
            *ngIf="isSearching"
            tiButton
            (click)="cancelSearch()"
          >
            取消
          </button>
        </div>
      </div>

      <div *ngIf="searchHistory.length > 0" class="search-history">
        <span class="history-label">最近搜索：</span>
        <span
          *ngFor="let history of searchHistory"
          class="history-item"
          (click)="searchFromHistory(history)"
        >
          {{ history }}
        </span>
      </div>

      <div *ngIf="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>

      <app-search-result-list
        [results]="searchResults"
        [isLoading]="isSearching"
      ></app-search-result-list>
    </div>
  `,
  styles: [`
    .search-dialog {
      padding: var(--spacing-lg);
      max-width: 800px;
      margin: 0 auto;
    }

    h1 {
      color: var(--color-primary-700);
      margin-bottom: var(--spacing-lg);
    }

    .search-form {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-md);
      margin-bottom: var(--spacing-lg);
    }

    .folder-selector, .keyword-input {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
    }

    .folder-selector label, .keyword-input label {
      min-width: 80px;
      font-weight: var(--font-weight-medium);
    }

    .folder-selector input, .keyword-input input {
      flex: 1;
      padding: var(--spacing-sm) var(--spacing-md);
      border: 1px solid var(--color-neutral-300);
      border-radius: var(--border-radius-sm);
      font-size: var(--font-size-base);
    }

    .search-actions {
      display: flex;
      gap: var(--spacing-sm);
    }

    .search-history {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      margin-bottom: var(--spacing-md);
      flex-wrap: wrap;
    }

    .history-label {
      color: var(--color-neutral-600);
      font-size: var(--font-size-sm);
    }

    .history-item {
      padding: var(--spacing-xs) var(--spacing-sm);
      background-color: var(--color-neutral-100);
      border-radius: var(--border-radius-sm);
      font-size: var(--font-size-sm);
      cursor: pointer;
      transition: background-color var(--transition-fast);
    }

    .history-item:hover {
      background-color: var(--color-primary-100);
    }

    .error-message {
      padding: var(--spacing-md);
      background-color: #ffebee;
      color: var(--color-error);
      border-radius: var(--border-radius-sm);
      margin-bottom: var(--spacing-md);
    }
  `],
  standalone: true,
  imports: [FormsModule, TiButtonModule, TiTextModule]
})
export class SearchDialogComponent implements OnInit {
  keyword = '';
  selectedFolder = '';
  searchResults: SearchResult[] = [];
  isSearching = false;
  errorMessage = '';
  searchHistory: string[] = [];

  constructor(private preferencesService: UserPreferencesService) {}

  ngOnInit(): void {
    this.loadPreferences();
  }

  loadPreferences(): void {
    this.selectedFolder = this.preferencesService.getLastFolder();
    this.searchHistory = this.preferencesService.getSearchHistory();
  }

  async selectFolder(): Promise<void> {
    try {
      const folder = await window.electronAPI.selectFolder();
      if (folder) {
        this.selectedFolder = folder;
        this.preferencesService.setLastFolder(folder);
        this.errorMessage = '';
      }
    } catch (error) {
      this.errorMessage = '选择文件夹失败';
    }
  }

  async search(): Promise<void> {
    if (!this.keyword) {
      this.errorMessage = '请输入搜索关键词';
      return;
    }

    if (!this.selectedFolder) {
      this.errorMessage = '请选择搜索文件夹';
      return;
    }

    this.errorMessage = '';
    this.isSearching = true;
    this.searchResults = [];

    try {
      const response = await window.electronAPI.searchFiles(
        this.keyword,
        this.selectedFolder
      );
      this.searchResults = response.results;
      this.preferencesService.addSearchHistory(this.keyword);
      this.searchHistory = this.preferencesService.getSearchHistory();
    } catch (error) {
      this.errorMessage = '搜索失败，请重试';
    } finally {
      this.isSearching = false;
    }
  }

  async searchFromHistory(keyword: string): Promise<void> {
    this.keyword = keyword;
    await this.search();
  }

  cancelSearch(): void {
    this.isSearching = false;
  }
}