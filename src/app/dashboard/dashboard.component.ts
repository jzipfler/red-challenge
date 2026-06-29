import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SiteTitleService } from '@red-probeaufgabe/core';
import { FhirUtilService, SearchFacadeService } from '@red-probeaufgabe/search';
import {
  FhirSearchFn,
  IFhirPatient,
  IFhirPractitioner,
  IFhirSearchResponse,
  ISearchFormData,
} from '@red-probeaufgabe/types';
import { IUnicornTableColumn } from '@red-probeaufgabe/ui';
import { PatientMock } from 'app/mocks';
import { DetailDialogComponent } from 'app/ui/detail-dialog/detail-dialog.component';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, shareReplay, startWith, switchMap, tap } from 'rxjs/operators';
import { GridContainerComponent } from '../ui/grid-container/grid-container.component';
import { SearchFormComponent } from '../ui/search-form/search-form.component';
import { UnicornTableComponent } from '../ui/unicorn-table/unicorn-table.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports: [GridContainerComponent, SearchFormComponent, UnicornTableComponent, AsyncPipe],
})
export class DashboardComponent {
  private siteTitleService = inject(SiteTitleService);
  private searchFacade = inject(SearchFacadeService);
  private fhirUtilService = inject(FhirUtilService);
  private dialog = inject(MatDialog);

  // Init unicorn columns to display
  columns: Set<IUnicornTableColumn> = new Set<IUnicornTableColumn>([
    'number',
    'resourceType',
    'name',
    'gender',
    'birthDate',
  ]);
  isLoading = true;

  private readonly searchTrigger$ = new BehaviorSubject<ISearchFormData>({
    searchText: '',
    searchFuncSelect: FhirSearchFn.SearchAll,
  });

  /*
   * Implement search on keyword or fhirSearchFn change
   **/
  search$: Observable<IFhirSearchResponse<IFhirPatient | IFhirPractitioner>> = this.searchTrigger$.pipe(
    tap(() => {
      this.isLoading = true;
    }),
    switchMap(({ searchFuncSelect, searchText }) =>
      this.searchFacade.search(searchFuncSelect, searchText).pipe(catchError(this.handleError)),
    ),
    tap(() => {
      this.isLoading = false;
    }),
    shareReplay(),
  );

  entries$: Observable<Array<IFhirPatient | IFhirPractitioner>> = this.search$.pipe(
    map((data) => data.entry),
    startWith([]),
  );

  totalLength$ = this.search$.pipe(
    map((data) => data.total),
    startWith(0),
  );

  constructor() {
    this.siteTitleService.setSiteTitle('Dashboard');
  }

  onSearch(formData: ISearchFormData): void {
    this.searchTrigger$.next(formData);
  }

  onRowSelect(selectedRow: IFhirPatient | IFhirPractitioner): void {
    // Flatten the raw FHIR name/address objects into display strings before showing them.
    const data = this.fhirUtilService.prepareData(selectedRow);
    this.dialog.open(DetailDialogComponent, { data, panelClass: 'dialog-responsive', autoFocus: false });
  }

  private handleError(): Observable<IFhirSearchResponse<IFhirPatient | IFhirPractitioner>> {
    return of({ entry: [PatientMock], total: 1 });
  }
}
