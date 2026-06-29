import { FhirGender, IFhirPatient, IFhirPractitioner } from './types';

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

export const PractitionerMock: IFhirPractitioner = {
  resourceType: 'Practitioner',
  id: '67890',
  meta: {
    versionId: '1',
    lastUpdated: '2025-06-15T10:30:00Z',
    security: [],
  },
  text: {
    text: 'Dr. Erika Musterfrau',
    div: '<div xmlns="http://www.w3.org/1999/xhtml">Dr. Erika Musterfrau</div>',
  },
  extension: [],
  identifier: [
    {
      use: 'official',
      system: 'http://hospital.example.org/practitioners',
      value: 'DOC-67890',
    },
  ],
  active: true,
  name: [
    {
      use: 'official',
      family: 'Musterfrau',
      given: ['Erika'],
      prefix: ['Dr. med.'],
    },
  ],
  telecom: [
    {
      system: 'phone',
      value: '+49-681-654321',
      use: 'work',
    },
    {
      system: 'email',
      value: 'erika.musterfrau@example.com',
      use: 'work',
    },
  ],
  gender: FhirGender.Weiblich,
  birthDate: '1978-09-23',
  address: [
    {
      use: 'work',
      line: ['Klinikstraße 5'],
      city: 'Saarbrücken',
      postalCode: '66119',
      country: 'DE',
    },
  ],
  qualification: {
    identifier: [
      {
        system: 'http://example.org/UniversityIdentifier',
        value: 'MD-2003-456',
      },
    ],
    code: {
      coding: {
        system: 'http://terminology.hl7.org/CodeSystem/v2-0360',
        code: 'MD',
        display: 'Doctor of Medicine',
      },
      text: 'Doctor of Medicine',
    },
    issuer: 'Universität des Saarlandes',
  },
  communication: [
    {
      coding: {
        system: 'urn:ietf:bcp:47',
        code: 'de',
        display: 'German',
      },
      text: 'German',
    },
  ],
};
