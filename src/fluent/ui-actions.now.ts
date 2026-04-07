import '@servicenow/sdk/global';
import { UiAction } from '@servicenow/sdk/core';

const TABLE = 'x_snc_atd_or_notice';

// ============================================================================
// UI ACTION 1: Start Work
// Transitions: New (1) or Pending (3) → Work in Progress (2)
// Server-side: sets state, auto-assigns current user if needed, adds work note
// ============================================================================
UiAction({
  $id: Now.ID['ua_start_work'],
  table: TABLE,
  name: 'Start Work',
  actionName: 'x_snc_atd_or_start_work',
  active: true,
  showUpdate: true,
  order: 100,
  form: { showButton: true, style: 'primary' },
  condition: 'current.state == 1 || current.state == 3',
  script: `
    current.state = 2;
    if (current.assigned_to.nil()) {
        current.assigned_to = gs.getUserID();
    }
    current.work_notes = 'Traitement démarré par ' + gs.getUserDisplayName() + ' le ' + new GlideDateTime().getDisplayValue();
    action.setRedirectURL(current);
  `,
});

// ============================================================================
// UI ACTION 2: Put on Hold
// Transitions: Work in Progress (2) → Pending (3)
// Client-side: validates pending_reason is selected, then submits
// ============================================================================
UiAction({
  $id: Now.ID['ua_put_on_hold'],
  table: TABLE,
  name: 'Put on Hold',
  actionName: 'x_snc_atd_or_put_on_hold',
  active: true,
  showUpdate: true,
  order: 200,
  form: { showButton: true, style: 'unstyled' },
  condition: 'current.state == 2',
  client: { isClient: true, onClick: 'putOnHold()' },
  script: Now.include('../client/putOnHold.js'),
});

// ============================================================================
// UI ACTION 3: Close Complete
// Transitions: Work in Progress (2) → Closed Complete (10)
// Client-side: validates financial fields (refunded or unjustified amount)
// ============================================================================
UiAction({
  $id: Now.ID['ua_close_complete'],
  table: TABLE,
  name: 'Close Complete',
  actionName: 'x_snc_atd_or_close_complete',
  active: true,
  showUpdate: true,
  order: 300,
  form: { showButton: true, style: 'primary' },
  condition: 'current.state == 2',
  client: { isClient: true, onClick: 'closeComplete()' },
  script: Now.include('../client/closeComplete.js'),
});

// ============================================================================
// UI ACTION 4: Close Incomplete
// Transitions: Work in Progress (2) or Pending (3) → Closed Incomplete (11)
// Client-side: prompts for mandatory comment before closing
// ============================================================================
UiAction({
  $id: Now.ID['ua_close_incomplete'],
  table: TABLE,
  name: 'Close Incomplete',
  actionName: 'x_snc_atd_or_close_incomplete',
  active: true,
  showUpdate: true,
  order: 400,
  form: { showButton: true, style: 'destructive' },
  condition: 'current.state == 2 || current.state == 3',
  client: { isClient: true, onClick: 'closeIncomplete()' },
  script: Now.include('../client/closeIncomplete.js'),
});

// ============================================================================
// UI ACTION 5: Close Skipped
// Transitions: New (1), WIP (2), or Pending (3) → Closed Skipped (12)
// Client-side: prompts for mandatory reason before skipping
// ============================================================================
UiAction({
  $id: Now.ID['ua_close_skipped'],
  table: TABLE,
  name: 'Close Skipped',
  actionName: 'x_snc_atd_or_close_skipped',
  active: true,
  showUpdate: true,
  order: 500,
  form: { showButton: true, style: 'destructive' },
  condition: 'current.state == 1 || current.state == 2 || current.state == 3',
  client: { isClient: true, onClick: 'closeSkipped()' },
  script: Now.include('../client/closeSkipped.js'),
});

// ============================================================================
// UI ACTION 6: Resume Work
// Transitions: Pending (3) → Work in Progress (2)
// Server-side: sets state back to WIP and adds work note
// ============================================================================
UiAction({
  $id: Now.ID['ua_resume_work'],
  table: TABLE,
  name: 'Resume Work',
  actionName: 'x_snc_atd_or_resume_work',
  active: true,
  showUpdate: true,
  order: 150,
  form: { showButton: true, style: 'primary' },
  condition: 'current.state == 3',
  script: `
    current.state = 2;
    current.work_notes = 'Traitement repris par ' + gs.getUserDisplayName();
    action.setRedirectURL(current);
  `,
});
