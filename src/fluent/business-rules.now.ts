import { BusinessRule } from '@servicenow/sdk/core';
import { setClosedAtOnClose, validatePendingReason, validateBankAccount, validateStateTransition } from '../server/atdBusinessRules';

// ============================================================================
// BR1: Auto-set closed_at when state changes to Closed (10, 11, 12)
// Timing: before update - sets closed_at before the record is saved
// ============================================================================
BusinessRule({
  $id: Now.ID['br_set_closed_at'],
  name: 'ATD - Set Closed At on Close',
  table: 'x_snc_atd_or_notice',
  when: 'before',
  action: ['update'],
  order: 100,
  active: true,
  filterCondition: 'stateIN10,11,12^stateVALCHANGES',
  script: setClosedAtOnClose,
  description: 'Automatically sets the closed_at field to the current date/time when the ATD state changes to a Closed state (Closed Complete, Closed Incomplete, or Closed Skipped).',
});

// ============================================================================
// BR2: Validate pending_reason is required when state = Pending (3)
// Timing: before insert/update - aborts if validation fails
// ============================================================================
BusinessRule({
  $id: Now.ID['br_validate_pending'],
  name: 'ATD - Validate Pending Reason',
  table: 'x_snc_atd_or_notice',
  when: 'before',
  action: ['insert', 'update'],
  order: 200,
  active: true,
  script: validatePendingReason,
  description: 'Validates that a Pending Reason is provided when the ATD state is set to Pending. Aborts the save if the reason is missing.',
});

// ============================================================================
// BR3: Validate bank_account required when bank is provided
// Timing: before insert/update - aborts if validation fails
// ============================================================================
BusinessRule({
  $id: Now.ID['br_validate_bank'],
  name: 'ATD - Validate Bank Account',
  table: 'x_snc_atd_or_notice',
  when: 'before',
  action: ['insert', 'update'],
  order: 200,
  active: true,
  script: validateBankAccount,
  description: 'Validates that Bank Account is provided when Bank is specified. Aborts the save if bank account is missing.',
});

// ============================================================================
// BR4: Validate State Transitions follow ATD workflow
// Timing: before update - blocks invalid transitions with setAbortAction
// Allowed: New→WIP/Pending/ClosedSkipped, WIP→Pending/ClosedAll,
//          Pending→WIP/ClosedAll, Closed→NONE (no reopen)
// ============================================================================
BusinessRule({
  $id: Now.ID['br_validate_state_transition'],
  name: 'ATD - Validate State Transition',
  table: 'x_snc_atd_or_notice',
  when: 'before',
  action: ['update'],
  order: 50,
  active: true,
  filterCondition: 'stateVALCHANGES',
  script: validateStateTransition,
  description: 'Validates that state transitions follow the defined ATD workflow. Blocks invalid transitions (e.g., closed ATDs cannot be reopened, New cannot go directly to Closed Complete).',
});
