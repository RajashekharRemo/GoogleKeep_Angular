import { Component, OnInit } from '@angular/core';
import { AuthState } from 'src/Models/Authentication/AuthState';
import { UserNote } from 'src/Models/Notes/UserNote';
import { ApiService } from 'src/Services/Api/api.service';
import { AuthService } from 'src/Services/Auth/auth.service';

@Component({
  selector: 'app-archive',
  templateUrl: './archive.component.html',
  styleUrls: ['./archive.component.scss']
})
export class ArchiveComponent implements OnInit {

  public archivedNotes: UserNote[] = [];

  public isLoading = false;
  public authUser: AuthState | null = new AuthState();

  public errorMessage = '';

  constructor(private apiService: ApiService, private authService: AuthService) { }

  public async ngOnInit(): Promise<void> {
    this.authUser = this.authService.getAuthState();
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

      const response = await this.apiService.callApiAsync('GET', 'Notes/GetArchivedNotes?userId=' + this.authUser?.userId);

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
    note: UserNote
  ): number {
    return note.noteId;
  }
}
