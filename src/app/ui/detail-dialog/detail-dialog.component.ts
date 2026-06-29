import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DatePipe } from '@angular/common';
import { FhirResourceType, IPreparedIFhirPatient, IPreparedIFhirPractitioner } from '@red-probeaufgabe/types';
import { DialogDetailRowComponent } from '../dialog-detail-row/dialog-detail-row.component';

interface IDetailRow {
  label: string;
  value: string;
}

@Component({
  selector: 'app-detail-dialog',
  templateUrl: './detail-dialog.component.html',
  styleUrls: ['./detail-dialog.component.scss'],
  imports: [MatDialogModule, MatButtonModule, MatIconModule, DialogDetailRowComponent],
  providers: [DatePipe],
})
export class DetailDialogComponent {
  readonly data = inject<IPreparedIFhirPatient | IPreparedIFhirPractitioner>(MAT_DIALOG_DATA);
  private readonly datePipe = inject(DatePipe);

  readonly title: string;
  readonly icon: string;
  readonly rows: IDetailRow[];

  constructor() {
    const data = this.data;
    const isPatient = data.resourceType === FhirResourceType.Patient;
    this.title = isPatient ? 'Patient' : 'Arzt';
    this.icon = isPatient ? 'person' : 'medical_services';

    // Build the label/value rows, dropping anything that is empty so the dialog stays clean.
    this.rows = [
      { label: 'Name', value: this.joinList(data.name) },
      { label: 'Geschlecht', value: data.gender ?? '' },
      { label: 'Geburtsdatum', value: data.birthDate ? this.datePipe.transform(data.birthDate) ?? '' : '' },
      { label: 'Adresse', value: this.joinList(data.address) },
      { label: 'Kontakt', value: this.formatTelecom(data) },
      { label: 'Qualifikation', value: this.formatQualification(data) },
    ].filter((row) => !!row.value);
  }

  private joinList(values?: string[]): string {
    return (values ?? [])
      .map((value) => value.replace(/\n/g, ', ').trim())
      .filter(Boolean)
      .join(' | ');
  }

  private formatTelecom(data: IPreparedIFhirPatient | IPreparedIFhirPractitioner): string {
    return (data.telecom ?? [])
      .filter((t) => !!t.value)
      .map((t) => (t.system ? `${t.system}: ${t.value}` : t.value))
      .join(', ');
  }

  private formatQualification(data: IPreparedIFhirPatient | IPreparedIFhirPractitioner): string {
    if (data.resourceType !== FhirResourceType.Practitioner) {
      return '';
    }
    return (data as IPreparedIFhirPractitioner).qualification?.code?.text ?? '';
  }
}
