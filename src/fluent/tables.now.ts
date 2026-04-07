import {
  Table,
  StringColumn,
  BooleanColumn,
  ReferenceColumn,
  DecimalColumn,
  DateColumn,
  DateTimeColumn,
  IntegerColumn,
  ChoiceColumn,
} from '@servicenow/sdk/core';

// ============================================================================
// Table 1: DGFIP Structure
// Stores DGFIP organizational structures (treasuries, collectivities)
// ============================================================================
export const x_snc_atd_or_dgfip_structure = Table({
  name: 'x_snc_atd_or_dgfip_structure',
  label: 'DGFIP Structure',
  schema: {
    label: StringColumn({
      label: 'Label',
      maxLength: 255,
      mandatory: true,
    }),
  },
  display: 'label',
  accessible_from: 'package_private',
});

// ============================================================================
// Table 2: Third-Party Debt Notice Type
// Reference table for ATD types (Amendes, Avoirs, DIG, etc.)
// ============================================================================
export const x_snc_atd_or_type = Table({
  name: 'x_snc_atd_or_type',
  label: 'Third-Party Debt Notice Type',
  schema: {
    type: StringColumn({
      label: 'Type',
      maxLength: 255,
      mandatory: true,
    }),
    active: BooleanColumn({
      label: 'Active',
      default: true,
    }),
    description: StringColumn({
      label: 'Description',
      maxLength: 1000,
    }),
  },
  display: 'type',
  accessible_from: 'package_private',
  index: [
    {
      name: 'idx_type_unique',
      element: 'type',
      unique: true,
    },
  ],
});

// ============================================================================
// Table 3: Third-Party Debt Notice (ATD)
// Main table - extends task for workflow, assignment, and history
// ============================================================================
export const x_snc_atd_or_notice = Table({
  name: 'x_snc_atd_or_notice',
  label: 'Third-Party Debt Notice',
  extends: 'task',
  schema: {
    // --- Custom State Choices (override task defaults) ---
    state: IntegerColumn({
      label: 'State',
      default: '1',
      choices: {
        1: { label: 'New', sequence: 0 },
        2: { label: 'Work in Progress', sequence: 1 },
        3: { label: 'Pending', sequence: 2 },
        10: { label: 'Closed Complete', sequence: 3 },
        11: { label: 'Closed Incomplete', sequence: 4 },
        12: { label: 'Closed Skipped', sequence: 5 },
      },
      dropdown: 'dropdown_without_none',
    }),

    // --- Section: Main Information ---
    impacted_department: StringColumn({
      label: 'Impacted Department',
      dropdown: 'dropdown_with_none',
    }),
    nature: ChoiceColumn({
      label: 'Nature',
      mandatory: true,
      dropdown: 'dropdown_without_none',
      choices: {
        amendes: { label: 'Amendes', sequence: 0 },
        clients: { label: 'Clients', sequence: 1 },
        erreur_tiers: { label: 'Erreur Tiers', sequence: 2 },
        fournisseurs: { label: 'Fournisseurs', sequence: 3 },
        autres: { label: 'Autres', sequence: 4 },
      },
    }),
    site: StringColumn({
      label: 'Site',
      maxLength: 100,
    }),
    treasury: ReferenceColumn({
      label: 'Treasury',
      referenceTable: 'x_snc_atd_or_dgfip_structure',
    }),
    collectivity: ReferenceColumn({
      label: 'Collectivity',
      referenceTable: 'x_snc_atd_or_dgfip_structure',
    }),
    document_reference: StringColumn({
      label: 'Document Reference',
      maxLength: 100,
    }),
    type: ReferenceColumn({
      label: 'Type',
      referenceTable: 'x_snc_atd_or_type',
    }),

    // --- Section: Financial Information ---
    amount: DecimalColumn({
      label: 'Amount',
      mandatory: true,
    }),
    amount_pending_allocation: DecimalColumn({
      label: 'Amount Pending Allocation',
    }),
    unjustified_amount: DecimalColumn({
      label: 'Unjustified Amount',
    }),
    refunded_amount: DecimalColumn({
      label: 'Refunded Amount',
    }),

    // --- Section: Banking and Dates ---
    bank_reporting_date: DateColumn({
      label: 'Bank Reporting Date',
    }),
    last_reminder_date: DateColumn({
      label: 'Last Reminder Date',
    }),
    direct_debit_date: DateColumn({
      label: 'Direct Debit Date',
    }),
    bank: StringColumn({
      label: 'Bank',
      maxLength: 100,
    }),
    bank_account: StringColumn({
      label: 'Bank Account',
      maxLength: 50,
    }),

    // --- Section: Management and Tracking ---
    pending_reason: ChoiceColumn({
      label: 'Pending Reason',
      dropdown: 'dropdown_with_none',
      choices: {
        attente_affectation_gestionnaire: { label: 'Attente affectation gestionnaire', sequence: 0 },
        attente_decaissement: { label: 'Attente décaissement', sequence: 1 },
        attente_main_levee: { label: 'Attente main levée', sequence: 2 },
        attente_piece_comptable: { label: 'Attente pièce comptable', sequence: 3 },
        attente_regul_totem_osa: { label: 'Attente regul entre TOTEM ET OSA', sequence: 4 },
        attente_remboursement: { label: 'Attente remboursement', sequence: 5 },
        attente_retour_banque: { label: 'Attente retour banque', sequence: 6 },
        attente_traitement_service_interne: { label: 'Attente traitement service interne', sequence: 7 },
        autres: { label: 'Autres', sequence: 8 },
      },
    }),
    xrt_imported: BooleanColumn({
      label: 'XRT Imported',
      default: false,
      read_only: true,
    }),
    xrt_import_date: DateTimeColumn({
      label: 'XRT Import Date',
      read_only: true,
    }),
    xrt_reference: StringColumn({
      label: 'XRT Reference',
      maxLength: 100,
      read_only: true,
    }),
    partner_company: ChoiceColumn({
      label: 'Partner Company',
      dropdown: 'dropdown_with_none',
      choices: {
        orange_sa: { label: 'Orange SA', sequence: 0 },
        totem_france: { label: 'Totem France', sequence: 1 },
        orange_business: { label: 'Orange Business', sequence: 2 },
      },
    }),
  },
  auto_number: {
    prefix: 'ATD',
    number: 1,
    number_of_digits: 7,
  },
  accessible_from: 'package_private',
  audit: true,
});
