import { TestBed } from '@angular/core/testing';

import { DoctorsFacadeService } from './doctors.facade.service';

describe('DoctorsFacadeService', () => {
  let service: DoctorsFacadeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DoctorsFacadeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
