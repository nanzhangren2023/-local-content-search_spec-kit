import { Injectable } from '@angular/core';

export interface UserPreferences {
  lastFolder: string;
  searchHistory: string[];
}

@Injectable({
  providedIn: 'root'
})
export class UserPreferencesService {
  private readonly STORAGE_KEY = 'userPreferences';
  private readonly MAX_HISTORY = 10;

  constructor() {}

  getPreferences(): UserPreferences {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return this.getDefaultPreferences();
      }
    }
    return this.getDefaultPreferences();
  }

  savePreferences(preferences: UserPreferences): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(preferences));
  }

  getLastFolder(): string {
    return this.getPreferences().lastFolder;
  }

  setLastFolder(folder: string): void {
    const prefs = this.getPreferences();
    prefs.lastFolder = folder;
    this.savePreferences(prefs);
  }

  addSearchHistory(keyword: string): void {
    const prefs = this.getPreferences();
    const history = prefs.searchHistory;

    const existingIndex = history.indexOf(keyword);
    if (existingIndex !== -1) {
      history.splice(existingIndex, 1);
    }

    history.unshift(keyword);

    if (history.length > this.MAX_HISTORY) {
      history.pop();
    }

    this.savePreferences(prefs);
  }

  getSearchHistory(): string[] {
    return this.getPreferences().searchHistory;
  }

  clearSearchHistory(): void {
    const prefs = this.getPreferences();
    prefs.searchHistory = [];
    this.savePreferences(prefs);
  }

  private getDefaultPreferences(): UserPreferences {
    return {
      lastFolder: '',
      searchHistory: []
    };
  }
}