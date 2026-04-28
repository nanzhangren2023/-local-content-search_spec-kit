import { contextBridge, ipcRenderer } from 'electron';

export interface SearchResult {
  filePath: string;
  fileName: string;
  content: string;
  lineNumber: number;
}

export interface SearchResponse {
  results: SearchResult[];
  skippedFiles: number;
}

const electronAPI = {
  selectFolder: (): Promise<string | null> => ipcRenderer.invoke('dialog:selectFolder'),
  searchFiles: (keyword: string, folderPath: string): Promise<SearchResponse> =>
    ipcRenderer.invoke('search:files', { keyword, folderPath })
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);

declare global {
  interface Window {
    electronAPI: typeof electronAPI;
  }
}