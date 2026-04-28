import { Component, Input } from '@angular/core';
import { TiTableModule, TiLoadingModule } from '@cloud/tinycloud';
import { SearchResult } from './search-dialog.component';

@Component({
  selector: 'app-search-result-list',
  template: `
    <div class="result-list">
      <div *ngIf="isLoading" class="loading">
        <ti-loading></ti-loading> 搜索中...
      </div>

      <div *ngIf="!isLoading && results.length === 0" class="empty-state">
        <p>请输入关键词并选择文件夹开始搜索</p>
      </div>

      <div *ngIf="!isLoading && results.length > 0" class="results">
        <h3>搜索结果 ({{ results.length }} 个匹配)</h3>
        <ti-table [srcData]="srcData" [(displayedData)]="displayedData">
          <table>
            <thead>
              <tr>
                <th>文件名</th>
                <th>文件路径</th>
                <th>行号</th>
                <th>匹配内容</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let row of displayedData">
                <td>{{ row.fileName }}</td>
                <td>{{ row.filePath }}</td>
                <td>{{ row.lineNumber }}</td>
                <td [innerHTML]="highlightKeyword(row.content)"></td>
              </tr>
            </tbody>
          </table>
        </ti-table>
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
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--spacing-sm);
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

    .highlight {
      background-color: var(--color-warning);
      padding: 0 2px;
      border-radius: 2px;
    }
  `],
  standalone: true,
  imports: [TiTableModule, TiLoadingModule]
})
export class SearchResultListComponent {
  @Input() results: SearchResult[] = [];
  @Input() isLoading = false;

  srcData: SearchResult[] = [];
  displayedData: SearchResult[] = [];

  ngOnChanges(): void {
    this.srcData = this.results;
    this.displayedData = this.results;
  }

  highlightKeyword(content: string): string {
    return content;
  }
}