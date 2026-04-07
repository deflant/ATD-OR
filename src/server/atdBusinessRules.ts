import { gs, GlideDateTime } from '@servicenow/glide';

/**
 * Allowed state transitions map.
 * Key = previous state, Value = array of allowed target states.
 */
const ALLOWED_TRANSITIONS: { [key: string]: string[] } = {
    '1':  ['2', '3', '12'],          // New → WIP, Pending, Closed Skipped
    '2':  ['3', '10', '11', '12'],   // WIP → Pending, Closed Complete/Incomplete/Skipped
    '3':  ['2', '10', '11', '12'],   // Pending → WIP, Closed Complete/Incomplete/Skipped
    '10': [],                         // Closed Complete → NONE
    '11': [],                         // Closed Incomplete → NONE
    '12': [],                         // Closed Skipped → NONE
};

/**
 * Business Rule: Validate that state transitions follow the defined ATD workflow.
 * Timing: before | Actions: update (only when state changes)
 * Blocks the save if the transition is not allowed.
 */
export function validateStateTransition(current: any, previous: any) {
    var newState = current.getValue('state') + '';
    var oldState = previous.getValue('state') + '';

    if (newState == oldState) return;

    var validTargets = ALLOWED_TRANSITIONS[oldState];
    if (!validTargets || validTargets.indexOf(newState) === -1) {
        gs.addErrorMessage("Transition d'état invalide. Veuillez suivre le workflow défini.");
        current.setAbortAction(true);
    }
}

/**
 * Business Rule: Auto-set closed_at when state changes to a Closed state (10, 11, 12).
 * Timing: before | Actions: update
 */
export function setClosedAtOnClose(current: any) {
    var state = current.getValue('state');
    // States 10, 11, 12 are closed states
    if (state == '10' || state == '11' || state == '12') {
        if (current.closed_at.nil()) {
            current.closed_at = new GlideDateTime();
        }
    }
}

/**
 * Business Rule: Validate that pending_reason is filled when state is Pending (3).
 * Timing: before | Actions: insert, update
 * Aborts the transaction if validation fails.
 */
export function validatePendingReason(current: any) {
    var state = current.getValue('state');
    if (state == '3' && current.pending_reason.nil()) {
        gs.addErrorMessage('Pending Reason is required when the state is set to Pending.');
        current.setAbortAction(true);
    }
}

/**
 * Business Rule: Validate that bank_account is filled when bank is provided.
 * Timing: before | Actions: insert, update
 * Aborts the transaction if validation fails.
 */
export function validateBankAccount(current: any) {
    if (!current.bank.nil() && current.bank_account.nil()) {
        gs.addErrorMessage('Bank Account is required when Bank is specified.');
        current.setAbortAction(true);
    }
}
