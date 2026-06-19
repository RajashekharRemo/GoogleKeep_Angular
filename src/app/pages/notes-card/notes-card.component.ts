import { Component, ElementRef, EventEmitter, HostListener, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ApiService } from 'src/Services/Api/api.service';
import { Note } from '../notes/notes.component';

@Component({
  selector: 'app-notes-card',
  templateUrl: './notes-card.component.html',
  styleUrls: ['./notes-card.component.scss']
})
export class NotesCardComponent implements OnInit {

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
  }

  @Input() note: any;
  @Input() compName!: string;
  @Output() loadNotes = new EventEmitter<any>();

  public isLoading = false;
  public errorMessage = '';

  showMenu = false;

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  public colorBlockToggle = false;

  callColors() {
    this.colorBlockToggle = !this.colorBlockToggle;

  }

  @ViewChild('menuContainer')
  menuContainer!: ElementRef;

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {

    if (
      this.showMenu &&
      !this.menuContainer.nativeElement.contains(event.target)
    ) {
      this.showMenu = false;
    }
  }

  showModal = false;

  openEditModel() {
    this.showModal = true;

  }

  async closeEditModel() {
    this.showModal = false;
    await this.saveEditNoteAsync();

  }
  
  


  public async selectColor(colorCode: string): Promise<void> {
    this.note.colorCode = colorCode;
    try {

      //this.isLoading = true;
      this.errorMessage = '';
      debugger
      let dataToSend = {
        NoteId: this.note.noteId,
        ColorCode: this.note.colorCode
      }
      const response = await this.apiService.callApiAsync('PATCH',
        'Notes/changeNoteColor', dataToSend);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      this.loadNotes.emit();
    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load archive notes at this time.';
    }
    finally {
      //this.isLoading = false;
    }
  }

  public async saveEditNoteAsync(): Promise<void> {

    try {

      //this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('PUT', 'Notes/editNote', this.note);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      this.loadNotes.emit();
    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load Save notes at this time.';
    }
    finally {
      //this.isLoading = false;
    }
  }

  public async archiveNoteAsync(): Promise<void> {

    try {

      //this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('PATCH', 'Notes/archiveNote?userId=1&noteId=' + this.note.noteId);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      this.loadNotes.emit();
    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load archive notes at this time.';
    }
    finally {
      //this.isLoading = false;
    }
  }
  public async unArchiveNoteAsync(): Promise<void> {

    try {

      //this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('PATCH', 'Notes/unArchiveNote?userId=1&noteId=' + this.note.noteId);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      this.loadNotes.emit();
    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load archive notes at this time.';
    }
    finally {
      //this.isLoading = false;
    }
  }
  public async trashNoteAsync(): Promise<void> {

    try {

      //this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('PATCH', 'Notes/trashNote?userId=1&noteId=' + this.note.noteId);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      this.loadNotes.emit();
    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load archive notes at this time.';
    }
    finally {
      //this.isLoading = false;
    }
  }
  public async deleteNoteAsync(): Promise<void> {

    try {

      //this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('PATCH', 'Notes/deleteNote?userId=1&noteId=' + this.note.noteId);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      this.loadNotes.emit();
    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load archive notes at this time.';
    }
    finally {
      //this.isLoading = false;
    }
  }
  public async restoreTrashNoteAsync(): Promise<void> {

    try {

      //this.isLoading = true;
      this.errorMessage = '';

      const response = await this.apiService.callApiAsync('PATCH', 'Notes/restoreTrashNote?userId=1&noteId=' + this.note.noteId);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }
      this.loadNotes.emit();
    }
    catch (error) {

      console.error(error);

      this.errorMessage = 'Unable to load archive notes at this time.';
    }
    finally {
      //this.isLoading = false;
    }
  }

}
