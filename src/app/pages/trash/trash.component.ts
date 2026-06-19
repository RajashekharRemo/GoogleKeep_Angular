import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/Services/Api/api.service';

export interface DeletedNote {
  noteId: number;
  title: string;
  description: string;
  colorCode?: string;
  deletedOn: Date;
}


@Component({
  selector: 'app-trash',
  templateUrl: './trash.component.html',
  styleUrls: ['./trash.component.scss']
})
export class TrashComponent implements OnInit {

  public trashNotes: DeletedNote[] = [];

  public isLoading = false;

  public errorMessage = '';

  constructor(private apiService:ApiService) { }

  public async ngOnInit(): Promise<void> {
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
              'Notes/getTrashNotes?userId=1'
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
    note: DeletedNote
  ): number {
    return note.noteId;
  }

}
