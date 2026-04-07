import { UiPolicy } from '@servicenow/sdk/core';

const TABLE = 'x_snc_atd_or_notice';

// ============================================================================
// UI POLICY 1 — Pending Reason Mandatory when State = Pending (3)
// Makes pending_reason visible and mandatory when state is Pending.
// Reverses automatically when state changes away from Pending.
// ============================================================================
UiPolicy({
  $id: Now.ID['uip_pending_reason'],
  table: TABLE,
  shortDescription: 'ATD - Pending reason mandatory when state is Pending',
  onLoad: true,
  reverseIfFalse: true,
  order: 100,
  conditions: 'state=3',
  actions: [
    { field: 'pending_reason', mandatory: true, visible: true },
  ],
});

// ============================================================================
// UI POLICY 2 — Closed Fields Read-Only
// When state is Closed (10, 11, 12), make all fields read-only except
// work_notes and additional_comments (journal fields remain editable).
// ============================================================================
UiPolicy({
  $id: Now.ID['uip_closed_readonly'],
  table: TABLE,
  shortDescription: 'ATD - Make fields read-only when ATD is closed',
  onLoad: true,
  reverseIfFalse: true,
  order: 200,
  conditions: 'stateIN10,11,12',
  actions: [
    // Main information fields
    { field: 'nature', readOnly: true },
    { field: 'impacted_department', readOnly: true },
    { field: 'partner_company', readOnly: true },
    { field: 'short_description', readOnly: true },
    { field: 'description', readOnly: true },
    { field: 'type', readOnly: true },
    // DGFIP & Banking fields
    { field: 'treasury', readOnly: true },
    { field: 'collectivity', readOnly: true },
    { field: 'document_reference', readOnly: true },
    { field: 'site', readOnly: true },
    { field: 'bank', readOnly: true },
    { field: 'bank_account', readOnly: true },
    { field: 'bank_reporting_date', readOnly: true },
    { field: 'direct_debit_date', readOnly: true },
    { field: 'last_reminder_date', readOnly: true },
    // Financial fields
    { field: 'amount', readOnly: true },
    { field: 'amount_pending_allocation', readOnly: true },
    { field: 'unjustified_amount', readOnly: true },
    { field: 'refunded_amount', readOnly: true },
    // Assignment fields
    { field: 'assignment_group', readOnly: true },
    { field: 'assigned_to', readOnly: true },
    { field: 'pending_reason', readOnly: true },
  ],
});

// ============================================================================
// UI POLICY 3 — Bank Account Mandatory if Bank is Filled
// When bank has a value, bank_account becomes mandatory.
// Reverses when bank is cleared.
// ============================================================================
UiPolicy({
  $id: Now.ID['uip_bank_account'],
  table: TABLE,
  shortDescription: 'ATD - Bank account mandatory when bank is filled',
  onLoad: true,
  reverseIfFalse: true,
  order: 300,
  conditions: 'bankANYTHING',
  actions: [
    { field: 'bank_account', mandatory: true },
  ],
});

// ============================================================================
// UI POLICY 4 — XRT Fields Always Read-Only
// XRT import fields are always read-only on the form (defence in depth —
// these are also read_only at the dictionary level).
// reverseIfFalse = false ensures they stay read-only unconditionally.
// ============================================================================
UiPolicy({
  $id: Now.ID['uip_xrt_readonly'],
  table: TABLE,
  shortDescription: 'ATD - XRT import fields always read-only',
  onLoad: true,
  reverseIfFalse: false,
  order: 50,
  actions: [
    { field: 'xrt_imported', readOnly: true },
    { field: 'xrt_import_date', readOnly: true },
    { field: 'xrt_reference', readOnly: true },
  ],
});
