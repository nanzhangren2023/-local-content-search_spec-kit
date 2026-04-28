export interface SearchHistory {
  keyword: string;
  timestamp: number;
  resultCount: number;
}

export interface SearchHistoryItem {
  keyword: string;
  lastSearchTime: number;
  searchCount: number;
}