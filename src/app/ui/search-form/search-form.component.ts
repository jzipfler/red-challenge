import { Component, inject, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SearchFacadeService } from '@red-probeaufgabe/search';
import { FhirSearchFn, ISearchFormData } from '@red-probeaufgabe/types';

type Art = 'alle' | 'arzt' | 'patient';

@Component({
  selector: 'app-search',
  templateUrl: './search-form.component.html',
  styleUrls: ['./search-form.component.scss'],
  imports: [ReactiveFormsModule],
})
export class SearchFormComponent {
  searched = output<ISearchFormData>();

  searchService = inject(SearchFacadeService);

  searchFn = FhirSearchFn;
  form = new FormGroup({
    freitext: new FormControl<string>('', {
      nonNullable: true,
    }),
    art: new FormControl<FhirSearchFn>(FhirSearchFn.SearchAll, {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.searched.emit({
      searchText: this.form.value.freitext ?? '',
      searchFuncSelect: this.form.value.art ?? FhirSearchFn.SearchAll,
    });
  }
}
