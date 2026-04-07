import { List, Record, default_view } from '@servicenow/sdk/core';

// ============================================================================
// Custom view for "My ATD Notices" list
// ============================================================================
const myAtdView = Record({
  $id: Now.ID['my_atd_view'],
  table: 'sys_ui_view',
  data: {
    name: 'x_snc_atd_or_my_atd',
    title: 'My ATD Notices',
  },
});

// ============================================================================
// Notice list columns (shared between default and "My ATD" lists)
// ============================================================================
const NOTICE_COLUMNS = [
  { element: 'number', position: 0 },
  { element: 'state', position: 1 },
  { element: 'nature', position: 2 },
  { element: 'type', position: 3 },
  { element: 'amount', position: 4 },
  { element: 'treasury', position: 5 },
  { element: 'bank_reporting_date', position: 6 },
  { element: 'assignment_group', position: 7 },
  { element: 'assigned_to', position: 8 },
  { element: 'partner_company', position: 9 },
];

// ============================================================================
// LIST 1 — Third-Party Debt Notice (Default List)
// Columns: number, state, nature, type, amount, treasury, bank_reporting_date,
//          assignment_group, assigned_to, partner_company
// ============================================================================
List({
  table: 'x_snc_atd_or_notice',
  view: default_view,
  columns: NOTICE_COLUMNS,
});

// ============================================================================
// LIST 2 — My ATD Notices (custom view)
// Same columns as default, filtered by current user assignment via nav module
// ============================================================================
List({
  table: 'x_snc_atd_or_notice',
  view: myAtdView,
  columns: NOTICE_COLUMNS,
});

// ============================================================================
// LIST 3 — DGFIP Structure (Default List)
// ============================================================================
List({
  table: 'x_snc_atd_or_dgfip_structure',
  view: default_view,
  columns: [
    { element: 'label', position: 0 },
  ],
});

// ============================================================================
// LIST 4 — Third-Party Debt Notice Type (Default List)
// ============================================================================
List({
  table: 'x_snc_atd_or_type',
  view: default_view,
  columns: [
    { element: 'type', position: 0 },
    { element: 'active', position: 1 },
    { element: 'description', position: 2 },
  ],
});
