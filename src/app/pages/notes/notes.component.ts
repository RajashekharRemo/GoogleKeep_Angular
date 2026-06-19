import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/Services/Api/api.service';

export interface Note {
  noteId: number;
  title: string;
  description: string;
  colorCode?: string;
  isPinned: boolean;
  // createdAt: Date;
  // ModifiedAt: Date;
}

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.scss']
})
export class NotesComponent implements OnInit {

  public notes: Note[] = [];
  
  public isLoading = false;
  public errorMessage = '';

  constructor(private apiService: ApiService) { }

  public async ngOnInit(): Promise<void> {
    await this.loadNotesAsync();
  }

  public async loadNotesAsync(): Promise<void> {

    try {

      this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('GET', 'Notes/getNotes?userId=1');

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
    note: Note
  ): number {
    return note.noteId;
  }



  //Note Editor block
  public isNoteEditorVisible = false;

  public createNoteRequest = {
    title: '',
    description: ''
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
      UserId: 1,
      Title: this.createNoteRequest.title,
      Description: this.createNoteRequest.description,
      ColorCode: '#ffffff',
      IsPinned: false,
    }

    const response = await this.apiService.callApiAsync('POST', 'Notes/createNote', dataToSend);

    if (!response.isSuccessStatusCode) {
      this.errorMessage = response.message;
      return;
    }
    
    this.createNoteRequest = {
      title: '',
      description: ''
    };

    this.isNoteEditorVisible = false;

    await this.loadNotesAsync();

  }


}
