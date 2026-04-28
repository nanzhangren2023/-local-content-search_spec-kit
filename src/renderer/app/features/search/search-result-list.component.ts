import { Component, Input } from '@angular/core';
import { SearchResult } from './search-dialog.component';

@Component({
  selector: 'app-search-result-list',
  template: `
    <div class="result-list">
      <div *ngIf="isLoading" class="loading">
        搜索中...
      </div>

      <div *ngIf="!isLoading && results.length === 0" class="empty-state">
        <p>请输入关键词并选择文件夹开始搜索</p>
      </div>

      <div *ngIf="!isLoading && results.length > 0" class="results">
        <h3>搜索结果 ({{ results.length }} 个匹配)</h3>
        <div class="result-item" *ngFor="let result of results">
          <div class="file-info">
            <span class="file-name">{{ result.fileName }}</span>
            <span class="file-path">{{ result.filePath }}</span>
          </div>
          <div class="match-content">
            <span class="line-number">行 {{ result.lineNumber }}：</span>
            <span class="content" [innerHTML]="highlightKeyword(result.content)"></span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .result-list {
      margin-top: var(--spacing-lg);
    }

    .loading {
      text-align: center;
      padding: var(--spacing-xl);
      color: var(--color-neutral-600);
    }

    .empty-state {
      text-align: center;
      padding: var(--spacing-xl);
      color: var(--color-neutral-500);
      background-color: var(--color-neutral-100);
      border-radius: var(--border-radius-md);
    }

    .results h3 {
      margin-bottom: var(--spacing-md);
      color: var(--color-neutral-700);
    }

    .result-item {
      padding: var(--spacing-md);
      background-color: white;
      border: 1px solid var(--color-neutral-200);
      border-radius: var(--border-radius-sm);
      margin-bottom: var(--spacing-sm);
    }

    .file-info {
      display: flex;
      flex-direction: column;
      margin-bottom: var(--spacing-xs);
    }

    .file-name {
      font-weight: var(--font-weight-medium);
      color: var(--color-primary-700);
    }

    .file-path {
      font-size: var(--font-size-sm);
      color: var(--color-neutral-500);
      word-break: break-all;
    }

    .match-content {
      font-family: var(--font-family-mono);
      font-size: var(--font-size-sm);
      color: var(--color-neutral-700);
      background-color: var(--color-neutral-100);
      padding: var(--spacing-xs) var(--spacing-sm);
      border-radius: var(--border-radius-sm);
    }

    .line-number {
      color: var(--color-neutral-500);
      margin-right: var(--spacing-xs);
    }

    .highlight {
      background-color: var(--color-warning);
      padding: 0 2px;
      border-radius: 2px;
    }
  `]
})
export class SearchResultListComponent {
  @Input() results: SearchResult[] = [];
  @Input() isLoading = false;

  highlightKeyword(content: string): string {
    return content;
  }
}