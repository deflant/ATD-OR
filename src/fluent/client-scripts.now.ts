import { ClientScript } from '@servicenow/sdk/core';

// ============================================================================
// Client Script: Auto-populate Assignment Group from ATD Type
// Type: onChange on "type" field
// Logic: When type is selected and assignment_group is empty, attempt to
//        retrieve default_assignment_group from the type record.
//        Forward-compatible — activates when the field is added to the type table.
// ============================================================================
ClientScript({
  $id: Now.ID['cs_type_change'],
  name: 'ATD - Auto-populate Assignment Group from Type',
  table: 'x_snc_atd_or_notice',
  type: 'onChange',
  field: 'type',
  active: true,
  global: true,
  uiType: 'all',
  description: 'When the ATD type is selected and assignment_group is empty, auto-populates assignment_group from the default_assignment_group field on the type record (if the field exists).',
  script: Now.include('../client/atdTypeChange.js'),
});
