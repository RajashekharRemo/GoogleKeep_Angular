import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/Services/Api/api.service';

export interface ArchivedNote {
  noteId: number;
  title: string;
  description: string;
  colorCode?: string;
  isPinned: boolean;
  archivedOn: Date;
}

@Component({
  selector: 'app-archive',
  templateUrl: './archive.component.html',
  styleUrls: ['./archive.component.scss']
})
export class ArchiveComponent implements OnInit {

  public archivedNotes: ArchivedNote[] = [];

  public isLoading = false;

  public errorMessage = '';

  constructor(private apiService:ApiService) { }

  public async ngOnInit(): Promise<void> {
    await this.loadArchivedNotesAsync();
  }

  /**
   * Loads archived notes.
   * Replace dummy implementation with API integration.
   */
  public async loadArchivedNotesAsync(): Promise<void> {

    try {

      this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('GET', 'Notes/GetArchivedNotes?userId=1');

      if (!response.isSuccessStatusCode) {
          this.errorMessage = response.message;
          return;
      }

      this.archivedNotes = response.content;
    }
    catch (error) {

      console.error(error);

      this.errorMessage =
        'Unable to load archived notes.';
    }
    finally {
      this.isLoading = false;
    }
  }

  public async refreshAsync(): Promise<void> {
    await this.loadArchivedNotesAsync();
  }

  public trackByNoteId(
    index: number,
    note: ArchivedNote
  ): number {
    return note.noteId;
  }
}
