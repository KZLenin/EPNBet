import { TestBed } from '@angular/core/testing';

import { Bets } from './bets';

describe('Bets', () => {
  let service: Bets;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bets);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
