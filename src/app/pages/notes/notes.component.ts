import { Component, OnInit } from '@angular/core';
import { AuthState } from 'src/Models/Authentication/AuthState';
import { UserNote } from 'src/Models/Notes/UserNote';
import { ApiService } from 'src/Services/Api/api.service';
import { AuthService } from 'src/Services/Auth/auth.service';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.scss']
})
export class NotesComponent implements OnInit {

  public notes: Array<UserNote> = [];

  public authUser: AuthState | null = new AuthState();
  public isLoading = false;
  public errorMessage = '';

  constructor(private apiService: ApiService, private authService: AuthService) { }

  public async ngOnInit(): Promise<void> {
    this.authUser = this.authService.getAuthState();
    await this.loadNotesAsync();
  }

  public async loadNotesAsync(): Promise<void> {

    try {

      this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('GET', 'Notes/getNotes?userId=' + this.authUser?.userId);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      console.log("response.content", response.content);
      this.notes = response.content;

    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load notes at this time.';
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



  //Note Editor block
  public isNoteEditorVisible = false;

  public createNoteRequest = {
    title: '',
    description: '',
    colorCode: ''
  };

  public openNoteEditor(): void {
    this.isNoteEditorVisible = true;
  }

  public async createNoteAsync(): Promise<void> {

    if (
      !this.createNoteRequest.title.trim() &&
      !this.createNoteRequest.description.trim()
    ) {
      this.isNoteEditorVisible = false;
      return;
    }

    let dataToSend = {
      UserId: this.authUser?.userId,
      Title: this.createNoteRequest.title,
      Description: this.createNoteRequest.description,
      ColorCode: this.createNoteRequest.colorCode,
      IsPinned: false,
    }

    const response = await this.apiService.callApiAsync('POST', 'Notes/createNote', dataToSend);

    if (!response.isSuccessStatusCode) {
      this.errorMessage = response.message;
      return;
    }

    this.createNoteRequest = {
      title: '',
      description: '',
      colorCode: ''
    };

    this.isNoteEditorVisible = false;

    await this.loadNotesAsync();

  }




  public colorBlockToggle = false;

  callColors() {
    debugger
    this.colorBlockToggle = !this.colorBlockToggle;

  }

  selectColor(colorCode: string) {
    this.createNoteRequest.colorCode = colorCode;
  }

}
