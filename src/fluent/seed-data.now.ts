import { Record } from '@servicenow/sdk/core';

// ============================================================================
// Seed Data: 10 Initial ATD Types
// These records are created automatically on first install
// ============================================================================

Record({
  $id: Now.ID['atd_type_01'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'Amende sur véhicules',
    active: true,
    description: 'Amendes liées aux véhicules de la flotte Orange',
  },
});

Record({
  $id: Now.ID['atd_type_02'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'Avoirs ou double règlements',
    active: true,
    description: 'Avoirs ou cas de double règlement à régulariser',
  },
});

Record({
  $id: Now.ID['atd_type_03'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'DIG - EAU, Déchets, Loyers, Taxes',
    active: true,
    description: 'DIG : Eau, Déchets, Loyers et Taxes diverses',
  },
});

Record({
  $id: Now.ID['atd_type_04'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'DPNR, Juridique',
    active: true,
    description: 'DPNR et dossiers juridiques',
  },
});

Record({
  $id: Now.ID['atd_type_05'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'Location Parking, Location terrain pour antenne',
    active: true,
    description: 'Locations de parkings et terrains pour antennes',
  },
});

Record({
  $id: Now.ID['atd_type_06'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'NRAZO/MED, RH - Factures',
    active: true,
    description: 'NRAZO/MED, Ressources Humaines et factures associées',
  },
});

Record({
  $id: Now.ID['atd_type_07'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'RODP, RODP OUTRE-MER',
    active: true,
    description: 'RODP métropole et RODP Outre-Mer',
  },
});

Record({
  $id: Now.ID['atd_type_08'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'TLPE, Travaux de voirie',
    active: true,
    description: 'Taxe Locale sur la Publicité Extérieure et travaux de voirie',
  },
});

Record({
  $id: Now.ID['atd_type_09'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'Câbles sous marins, OWF',
    active: true,
    description: 'Câbles sous-marins et Offshore Wind Farms',
  },
});

Record({
  $id: Now.ID['atd_type_10'],
  table: 'x_snc_atd_or_type',
  data: {
    type: 'Autres',
    active: true,
    description: 'Autres types d\'ATD non classifiés',
  },
});
