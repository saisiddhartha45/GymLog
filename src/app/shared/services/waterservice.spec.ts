import { TestBed } from '@angular/core/testing';

import { Waterservice } from './waterservice';

describe('Waterservice', () => {
  let service: Waterservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Waterservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
