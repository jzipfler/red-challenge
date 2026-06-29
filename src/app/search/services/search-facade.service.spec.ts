import { TestBed } from '@angular/core/testing';
import { SearchFacadeService } from './search-facade.service';
import { describe, test, beforeEach, expect, jest, afterEach } from '@jest/globals';
import { PatientSearchService } from './patient-search.service';
import { PractitionerSearchService } from './practitioner-search.service';
import { PatientMock, PractitionerMock } from '@red-probeaufgabe/mocks';
import { of } from 'rxjs';
import { FhirSearchFn } from '@red-probeaufgabe/types';

/**
 * Optionale Zusatzaufgabe
 */
describe('SearchFacadeService', () => {
  let service: SearchFacadeService;
  let patientSearchServiceMock = { search: jest.fn(), findById: jest.fn() };
  let practitionerSearchServiceMock = { search: jest.fn(), findById: jest.fn() };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        // Bind the abstract token to the impl, exactly like SearchModule does in the app.
        SearchFacadeService,
        { provide: PatientSearchService, useValue: patientSearchServiceMock },
        { provide: PractitionerSearchService, useValue: practitionerSearchServiceMock },
      ],
    });

    service = TestBed.inject(SearchFacadeService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should init', () => {
    expect(service).toBeTruthy();
    expect(service).toBeInstanceOf(SearchFacadeService);
  });

  test('should find patients', (done) => {
    patientSearchServiceMock.search.mockReturnValue(of(PatientMock));

    service.search(FhirSearchFn.SearchPatients, 'ein Query-String').subscribe((res) => {
      expect(patientSearchServiceMock.search).toHaveBeenCalledWith('ein Query-String');
      expect(practitionerSearchServiceMock.search).not.toHaveBeenCalled();
      expect(res).toMatchSnapshot();
      done();
    });
  });

  test('should find practitioners', (done) => {
    practitionerSearchServiceMock.search.mockReturnValue(of(PractitionerMock));

    service.search(FhirSearchFn.SearchPractitioners, 'ein Query-String').subscribe((res) => {
      expect(practitionerSearchServiceMock.search).toHaveBeenCalledWith('ein Query-String');
      expect(patientSearchServiceMock.search).not.toHaveBeenCalled();
      expect(res).toMatchSnapshot();
      done();
    });
  });

  test('should find both', () => {});

  test.each`
    first        | second          | result
    ${[]}        | ${[]}           | ${[]}
    ${[1, 2, 3]} | ${[]}           | ${[1, 2, 3]}
    ${[]}        | ${[1, 2, 3]}    | ${[1, 2, 3]}
    ${[1, 2, 3]} | ${[10, 11, 12]} | ${[1, 10, 2, 11, 3, 12]}
    ${[1]}       | ${[10, 11, 12]} | ${[1, 10, 11, 12]}
    ${[1, 2, 3]} | ${[10]}         | ${[1, 10, 2, 3]}
  `('merge arrays $first with $second', ({ first, second, result }) => {
    const mergeArrays = (
      service as unknown as { mergeArrays: (a: unknown[], b: unknown[]) => unknown[] }
    ).mergeArrays.bind(service);

    expect(mergeArrays(first, second)).toEqual(result);
  });
});
