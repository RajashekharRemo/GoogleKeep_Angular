import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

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
  selector: 'app-note-editor-dialog',
  templateUrl: './note-editor-dialog.component.html',
  styleUrls: ['./note-editor-dialog.component.scss']
})
export class NoteEditorDialogComponent implements OnInit {

  constructor() { }
  @Input()
  public note!: Note;

  @Output()
  public readonly close = new EventEmitter<void>();

  @Output()
  public readonly save = new EventEmitter<Note>();

  public editableNote!: Note;

  public ngOnInit(): void {

    this.editableNote = JSON.parse(JSON.stringify(this.note));
  }

  public async onSaveAsync(): Promise<void> {

    this.save.emit(this.editableNote);
  }

  public async onCloseAsync(): Promise<void> {

    this.close.emit();
  }
}
