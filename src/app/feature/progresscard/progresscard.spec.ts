import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Progresscard } from './progresscard';

describe('Progresscard', () => {
  let component: Progresscard;
  let fixture: ComponentFixture<Progresscard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Progresscard],
    }).compileComponents();

    fixture = TestBed.createComponent(Progresscard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
