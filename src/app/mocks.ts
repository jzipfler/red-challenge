import { FhirGender, IFhirPatient } from './types';

export const PatientMock: IFhirPatient = {
  resourceType: 'Patient',
  id: '12345',
  meta: {
    versionId: '1',
    lastUpdated: '2025-06-15T10:30:00Z',
    security: [],
  },
  text: {
    text: 'Max Mustermann',
    div: '<div xmlns="http://www.w3.org/1999/xhtml">Max Mustermann</div>',
  },
  extension: [],
  identifier: [
    {
      use: 'usual',
      system: 'http://hospital.example.org/mrn',
      value: 'MRN-123456',
    },
    {
      use: 'official',
      system: 'http://hl7.org/fhir/sid/us-ssn',
      value: '999-99-1234',
    },
  ],
  active: true,
  name: [
    {
      use: 'official',
      family: 'Mustermann',
      given: ['Max'],
    },
  ],
  telecom: [
    {
      system: 'phone',
      value: '+49-681-123456',
      use: 'home',
    },
    {
      system: 'email',
      value: 'max.mustermann@example.com',
      use: 'home',
    },
  ],
  gender: FhirGender.Maennlich,
  birthDate: '1985-04-12',
  address: [
    {
      use: 'home',
      line: ['Musterstraße 1'],
      city: 'Saarbrücken',
      postalCode: '66111',
      country: 'DE',
    },
  ],
  maritalStatus: {
    coding: {
      system: 'http://terminology.hl7.org/CodeSystem/v3-MaritalStatus',
      code: 'M',
      display: 'Married',
    },
    text: 'Married',
  },
  communication: [
    {
      language: [
        {
          coding: {
            system: 'urn:ietf:bcp:47',
            code: 'de',
            display: 'German',
          },
          text: 'German',
        },
      ],
      preferred: true,
    },
  ],
};
