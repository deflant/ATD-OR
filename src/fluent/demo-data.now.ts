import { Record } from '@servicenow/sdk/core';

// ============================================================================
// Demo Data: DGFIP Structures (Treasuries & Collectivities)
// ============================================================================

Record({
  $id: Now.ID['dgfip_01'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Trésorerie de Paris Centre' },
});

Record({
  $id: Now.ID['dgfip_02'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Trésorerie de Lyon 1er' },
});

Record({
  $id: Now.ID['dgfip_03'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Trésorerie de Marseille Canebière' },
});

Record({
  $id: Now.ID['dgfip_04'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Trésorerie de Bordeaux Centre' },
});

Record({
  $id: Now.ID['dgfip_05'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Trésorerie de Lille Centre' },
});

Record({
  $id: Now.ID['dgfip_06'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Trésorerie de Toulouse Capitole' },
});

Record({
  $id: Now.ID['dgfip_07'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Collectivité de la Ville de Paris' },
});

Record({
  $id: Now.ID['dgfip_08'],
  table: 'x_snc_atd_or_dgfip_structure',
  data: { label: 'Direction Régionale des Finances Publiques Île-de-France' },
});

// ============================================================================
// Demo Data: ATD Notices (15 records across all states)
// States: 1=New, 2=WIP, 3=Pending, 10=Closed Complete,
//         11=Closed Incomplete, 12=Closed Skipped
// ============================================================================

// ── NEW (state=1) ──────────────────────────────────────────────────────

Record({
  $id: Now.ID['notice_01'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Amende véhicule immatriculé AB-123-CD - Excès de vitesse',
    state: 1,
    nature: 'amendes',
    type: Now.ID['atd_type_01'],
    amount: 1250.00,
    partner_company: 'orange_sa',
    bank_reporting_date: '2025-01-15',
    treasury: Now.ID['dgfip_01'],
    collectivity: Now.ID['dgfip_07'],
    site: 'Paris La Défense',
    document_reference: 'PV-2025-0012345',
  },
});

Record({
  $id: Now.ID['notice_02'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Double règlement fournisseur TELECOM INFRA',
    state: 1,
    nature: 'fournisseurs',
    type: Now.ID['atd_type_02'],
    amount: 8750.50,
    partner_company: 'orange_business',
    bank_reporting_date: '2025-01-20',
    treasury: Now.ID['dgfip_02'],
    site: 'Lyon Part-Dieu',
    document_reference: 'FAC-2025-00789',
  },
});

Record({
  $id: Now.ID['notice_03'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Taxe foncière terrain antenne relais - Commune de Mérignac',
    state: 1,
    nature: 'autres',
    type: Now.ID['atd_type_05'],
    amount: 3200.00,
    partner_company: 'totem_france',
    bank_reporting_date: '2025-01-22',
    treasury: Now.ID['dgfip_04'],
    site: 'Mérignac',
    document_reference: 'TF-2025-003421',
  },
});

// ── WORK IN PROGRESS (state=2) ────────────────────────────────────────

Record({
  $id: Now.ID['notice_04'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Facture eau site technique RUE DE RIVOLI',
    state: 2,
    nature: 'fournisseurs',
    type: Now.ID['atd_type_03'],
    amount: 456.78,
    partner_company: 'orange_sa',
    bank_reporting_date: '2024-12-10',
    treasury: Now.ID['dgfip_01'],
    collectivity: Now.ID['dgfip_07'],
    site: 'Paris Rivoli',
    bank: 'BNP Paribas',
    bank_account: 'FR76 3000 4028 3700 0100 0236 782',
    document_reference: 'EAU-2024-009876',
  },
});

Record({
  $id: Now.ID['notice_05'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD TLPE Commune de Roubaix - Publicité extérieure',
    state: 2,
    nature: 'autres',
    type: Now.ID['atd_type_08'],
    amount: 2100.00,
    partner_company: 'orange_sa',
    bank_reporting_date: '2024-12-18',
    treasury: Now.ID['dgfip_05'],
    site: 'Roubaix Centre',
    document_reference: 'TLPE-2024-00543',
  },
});

Record({
  $id: Now.ID['notice_06'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Amende stationnement flotte véhicules Marseille',
    state: 2,
    nature: 'amendes',
    type: Now.ID['atd_type_01'],
    amount: 675.00,
    partner_company: 'orange_sa',
    bank_reporting_date: '2025-01-05',
    treasury: Now.ID['dgfip_03'],
    site: 'Marseille Joliette',
    document_reference: 'PV-2025-0007891',
  },
});

Record({
  $id: Now.ID['notice_07'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Câble sous-marin Méditerranée - Redevance occupation',
    state: 2,
    nature: 'fournisseurs',
    type: Now.ID['atd_type_09'],
    amount: 45000.00,
    partner_company: 'orange_business',
    bank_reporting_date: '2024-11-28',
    treasury: Now.ID['dgfip_03'],
    site: 'Marseille Port',
    bank: 'Société Générale',
    bank_account: 'FR76 3000 3032 7000 0503 4091 295',
    document_reference: 'CSM-2024-00012',
  },
});

// ── PENDING (state=3) ─────────────────────────────────────────────────

Record({
  $id: Now.ID['notice_08'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Erreur tiers client PRO - Régularisation en cours',
    state: 3,
    nature: 'erreur_tiers',
    type: Now.ID['atd_type_04'],
    amount: 15600.00,
    partner_company: 'orange_sa',
    bank_reporting_date: '2024-11-15',
    last_reminder_date: '2025-01-10',
    treasury: Now.ID['dgfip_06'],
    site: 'Toulouse Capitole',
    pending_reason: 'attente_retour_banque',
    document_reference: 'ERR-2024-00234',
  },
});

Record({
  $id: Now.ID['notice_09'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Location parking site Bordeaux - Bail en renouvellement',
    state: 3,
    nature: 'fournisseurs',
    type: Now.ID['atd_type_05'],
    amount: 4800.00,
    partner_company: 'totem_france',
    bank_reporting_date: '2024-10-20',
    last_reminder_date: '2024-12-30',
    treasury: Now.ID['dgfip_04'],
    site: 'Bordeaux Mériadeck',
    pending_reason: 'attente_piece_comptable',
    document_reference: 'LOC-2024-00567',
  },
});

Record({
  $id: Now.ID['notice_10'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Facture RH - Régularisation inter-société TOTEM/OSA',
    state: 3,
    nature: 'clients',
    type: Now.ID['atd_type_06'],
    amount: 22350.75,
    partner_company: 'totem_france',
    bank_reporting_date: '2024-11-05',
    last_reminder_date: '2025-01-08',
    treasury: Now.ID['dgfip_02'],
    site: 'Lyon Confluence',
    pending_reason: 'attente_regul_totem_osa',
    document_reference: 'RH-2024-01122',
  },
});

// ── CLOSED COMPLETE (state=10) ────────────────────────────────────────

Record({
  $id: Now.ID['notice_11'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD RODP Outre-Mer - Redevance réseau La Réunion',
    state: 10,
    nature: 'fournisseurs',
    type: Now.ID['atd_type_07'],
    amount: 18500.00,
    refunded_amount: 18500.00,
    partner_company: 'orange_sa',
    bank_reporting_date: '2024-09-15',
    treasury: Now.ID['dgfip_01'],
    site: 'Saint-Denis (974)',
    bank: 'BRED Banque Populaire',
    bank_account: 'FR76 1558 9233 4700 0400 9753 127',
    closed_at: '2024-12-20 14:30:00',
    document_reference: 'RODP-2024-00089',
  },
});

Record({
  $id: Now.ID['notice_12'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Amende véhicule EF-456-GH - Contrôle technique expiré',
    state: 10,
    nature: 'amendes',
    type: Now.ID['atd_type_01'],
    amount: 350.00,
    unjustified_amount: 350.00,
    partner_company: 'orange_sa',
    bank_reporting_date: '2024-10-01',
    treasury: Now.ID['dgfip_05'],
    site: 'Lille Fives',
    closed_at: '2024-11-15 09:45:00',
    document_reference: 'PV-2024-0045612',
  },
});

// ── CLOSED INCOMPLETE (state=11) ──────────────────────────────────────

Record({
  $id: Now.ID['notice_13'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Travaux voirie Commune Nantes - Dossier incomplet',
    state: 11,
    nature: 'autres',
    type: Now.ID['atd_type_08'],
    amount: 7800.00,
    partner_company: 'orange_sa',
    bank_reporting_date: '2024-08-20',
    treasury: Now.ID['dgfip_04'],
    site: 'Nantes Centre',
    closed_at: '2024-12-01 16:20:00',
    document_reference: 'TVR-2024-00234',
  },
});

// ── CLOSED SKIPPED (state=12) ─────────────────────────────────────────

Record({
  $id: Now.ID['notice_14'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Doublon détecté - Même facture eau ref DUP-2024',
    state: 12,
    nature: 'fournisseurs',
    type: Now.ID['atd_type_03'],
    amount: 456.78,
    partner_company: 'orange_sa',
    bank_reporting_date: '2024-07-10',
    treasury: Now.ID['dgfip_01'],
    site: 'Paris Rivoli',
    closed_at: '2024-08-05 11:00:00',
    document_reference: 'EAU-2024-009876-DUP',
  },
});

Record({
  $id: Now.ID['notice_15'],
  table: 'x_snc_atd_or_notice',
  data: {
    short_description: 'ATD Ancien bail résilié - Parking Strasbourg',
    state: 12,
    nature: 'autres',
    type: Now.ID['atd_type_05'],
    amount: 1200.00,
    partner_company: 'totem_france',
    bank_reporting_date: '2024-06-15',
    treasury: Now.ID['dgfip_05'],
    site: 'Strasbourg Gare',
    closed_at: '2024-07-20 10:30:00',
    document_reference: 'LOC-2024-00123-ANC',
  },
});
