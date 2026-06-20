import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardBackgroundOptionsComponent } from './card-background-options.component';

describe('CardBackgroundOptionsComponent', () => {
  let component: CardBackgroundOptionsComponent;
  let fixture: ComponentFixture<CardBackgroundOptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardBackgroundOptionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardBackgroundOptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
