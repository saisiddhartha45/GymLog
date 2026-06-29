import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Homestatus } from './homestatus';

describe('Homestatus', () => {
  let component: Homestatus;
  let fixture: ComponentFixture<Homestatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homestatus],
    }).compileComponents();

    fixture = TestBed.createComponent(Homestatus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
