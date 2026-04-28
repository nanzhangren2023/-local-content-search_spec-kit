import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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
          />
          <button (click)="selectFolder()">选择文件夹</button>
        </div>

        <div class="keyword-input">
          <label>关键词：</label>
          <input
            type="text"
            [(ngModel)]="keyword"
            placeholder="请输入搜索关键词"
            [disabled]="isSearching"
          />
        </div>

        <div class="search-actions">
          <button
            class="search-btn"
            (click)="search()"
            [disabled]="!keyword || isSearching"
          >
            {{ isSearching ? '搜索中...' : '搜索' }}
          </button>
          <button
            *ngIf="isSearching"
            class="cancel-btn"
            (click)="cancelSearch()"
          >
            取消
          </button>
        </div>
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

    .folder-selector button, .search-btn, .cancel-btn {
      padding: var(--spacing-sm) var(--spacing-md);
      border: none;
      border-radius: var(--border-radius-sm);
      font-size: var(--font-size-base);
      transition: background-color var(--transition-fast);
    }

    .folder-selector button {
      background-color: var(--color-neutral-200);
      color: var(--color-neutral-800);
    }

    .search-btn {
      background-color: var(--color-primary-500);
      color: white;
    }

    .search-btn:hover:not(:disabled) {
      background-color: var(--color-primary-600);
    }

    .search-btn:disabled {
      background-color: var(--color-neutral-300);
      cursor: not-allowed;
    }

    .cancel-btn {
      background-color: var(--color-neutral-200);
      color: var(--color-neutral-800);
      margin-left: var(--spacing-sm);
    }

    .search-actions {
      display: flex;
      gap: var(--spacing-sm);
    }

    .error-message {
      padding: var(--spacing-md);
      background-color: #ffebee;
      color: var(--color-error);
      border-radius: var(--border-radius-sm);
      margin-bottom: var(--spacing-md);
    }
  `]
})
export class SearchDialogComponent implements OnInit {
  keyword = '';
  selectedFolder = '';
  searchResults: SearchResult[] = [];
  isSearching = false;
  errorMessage = '';

  constructor() {}

  ngOnInit(): void {}

  async selectFolder(): Promise<void> {
    try {
      const folder = await window.electronAPI.selectFolder();
      if (folder) {
        this.selectedFolder = folder;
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
      this.searchResults = await window.electronAPI.searchFiles(
        this.keyword,
        this.selectedFolder
      );
    } catch (error) {
      this.errorMessage = '搜索失败，请重试';
    } finally {
      this.isSearching = false;
    }
  }

  cancelSearch(): void {
    this.isSearching = false;
  }
}