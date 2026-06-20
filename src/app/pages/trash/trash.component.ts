import { Component, OnInit } from '@angular/core';
import { AuthState } from 'src/Models/Authentication/AuthState';
import { UserNote } from 'src/Models/Notes/UserNote';
import { ApiService } from 'src/Services/Api/api.service';
import { AuthService } from 'src/Services/Auth/auth.service';

@Component({
  selector: 'app-trash',
  templateUrl: './trash.component.html',
  styleUrls: ['./trash.component.scss']
})
export class TrashComponent implements OnInit {

  public trashNotes: UserNote[] = [];
  public authUser: AuthState | null = new AuthState();

  public isLoading = false;

  public errorMessage = '';

  constructor(private apiService: ApiService, private authService: AuthService) { }

  public async ngOnInit(): Promise<void> {
    this.authUser = this.authService.getAuthState();
    await this.loadTrashNotesAsync();
  }

  public async loadTrashNotesAsync(): Promise<void> {

    try {

      this.isLoading = true;
      this.errorMessage = '';

      // Simulated API delay
      //await new Promise(resolve => setTimeout(resolve, 500));

      const response =
        await this.apiService.callApiAsync(
          'GET',
          'Notes/getTrashNotes?userId=' + this.authUser?.userId
        );

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }

      this.trashNotes = response.content;

    }
    catch (error) {

      console.error(error);

      this.errorMessage =
        'Unable to load deleted notes.';
    }
    finally {
      this.isLoading = false;
    }
  }

  public trackByNoteId(
    index: number,
    note: UserNote
  ): number {
    return note.noteId;
  }

}
