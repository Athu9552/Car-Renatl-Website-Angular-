import { TestBed } from '@angular/core/testing';

import { CarCount } from './car-count';

describe('CarCount', () => {
  let service: CarCount;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarCount);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
