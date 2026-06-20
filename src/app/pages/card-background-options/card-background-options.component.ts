import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-card-background-options',
  templateUrl: './card-background-options.component.html',
  styleUrls: ['./card-background-options.component.scss']
})
export class CardBackgroundOptionsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Output() changeColor = new EventEmitter<string>();

  selectColor(colorCode: string){
      this.changeColor.emit(colorCode);

  }

}
