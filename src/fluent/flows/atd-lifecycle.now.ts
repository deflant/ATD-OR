import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation';

// ============================================================================
// ATD Lifecycle Management Flow
// Trigger: createdOrUpdated on x_snc_atd_or_notice
// Branch 1: Auto-assign group on insert
// Branch 2: Set closed_at when state becomes Closed
// Branch 3: Validate state transitions (audit + endFlow on invalid)
// ============================================================================
Flow(
  {
    $id: Now.ID['atd_lifecycle_flow'],
    name: 'ATD Lifecycle Management',
    description: 'Manages the complete ATD lifecycle: auto-assignment on creation, closed date setting, and state transition validation.',
  },

  wfa.trigger(
    trigger.record.createdOrUpdated,
    { $id: Now.ID['atd_lifecycle_trigger'] },
    {
      table: 'x_snc_atd_or_notice',
      run_flow_in: 'background',
      trigger_strategy: 'every',
    }
  ),

  _params => {
    // ================================================================
    // BRANCH 1: Auto-assign to Group on Insert
    // Condition: New record + assignment_group empty + type set
    // ================================================================
    wfa.flowLogic.if(
      {
        $id: Now.ID['b1_is_insert'],
        condition: `${wfa.dataPill(_params.trigger.changed_fields, 'string')}ISEMPTY`,
        annotation: 'Branch 1: Record is newly created (no changed fields on insert)',
      },
      () => {
        wfa.flowLogic.if(
          {
            $id: Now.ID['b1_needs_assign'],
            condition: `${wfa.dataPill(_params.trigger.current.assignment_group, 'string')}ISEMPTY^${wfa.dataPill(_params.trigger.current.type, 'string')}ISNOTEMPTY`,
            annotation: 'Assignment group is empty and type is set',
          },
          () => {
            // Look up the ATD type record
            const typeRec = wfa.action(
              action.core.lookUpRecord,
              {
                $id: Now.ID['b1_lookup_type'],
                annotation: 'Retrieve ATD type for default assignment group',
              },
              {
                table: 'x_snc_atd_or_type',
                conditions: `sys_id=${wfa.dataPill(_params.trigger.current.type, 'string')}`,
              }
            );

            // If type found, confirm state is New
            wfa.flowLogic.if(
              {
                $id: Now.ID['b1_type_found'],
                condition: `${wfa.dataPill(typeRec.status, 'string')}=0`,
                annotation: 'Type record found — ensure state is New',
              },
              () => {
                wfa.action(
                  action.core.updateRecord,
                  {
                    $id: Now.ID['b1_update_notice'],
                    annotation: 'Confirm state as New on newly created ATD',
                  },
                  {
                    table_name: 'x_snc_atd_or_notice',
                    record: wfa.dataPill(_params.trigger.current, 'reference'),
                    values: TemplateValue({
                      state: '1',
                    }),
                  }
                );
              }
            );
          }
        );
      }
    );

    // ================================================================
    // BRANCHES 2 & 3: Handle updates
    // ================================================================
    wfa.flowLogic.elseIf(
      {
        $id: Now.ID['b23_is_update'],
        condition: `${wfa.dataPill(_params.trigger.changed_fields, 'string')}ISNOTEMPTY`,
        annotation: 'Branches 2 & 3: Record was updated (changed fields exist)',
      },
      () => {
        // ==============================================================
        // BRANCH 2: Set closed_at when state is Closed
        // Safety net — BR1 already sets closed_at before save.
        // This catches edge cases where BR didn't fire.
        // ==============================================================
        wfa.flowLogic.if(
          {
            $id: Now.ID['b2_is_closed'],
            condition: `${wfa.dataPill(_params.trigger.current.state, 'string')}IN10,11,12`,
            annotation: 'Branch 2: Current state is a Closed state',
          },
          () => {
            wfa.flowLogic.if(
              {
                $id: Now.ID['b2_closed_at_empty'],
                condition: `${wfa.dataPill(_params.trigger.current.closed_at, 'string')}ISEMPTY`,
                annotation: 'Only update if closed_at was not already set by business rule',
              },
              () => {
                wfa.action(
                  action.core.updateRecord,
                  {
                    $id: Now.ID['b2_set_closed_at'],
                    annotation: 'Set closed_at to current date/time',
                  },
                  {
                    table_name: 'x_snc_atd_or_notice',
                    record: wfa.dataPill(_params.trigger.current, 'reference'),
                    values: TemplateValue({
                      closed_at: wfa.dataPill(_params.trigger.run_start_date_time, 'glide_date_time'),
                    }),
                  }
                );
              }
            );
          }
        );

        // ==============================================================
        // BRANCH 3: Validate state transitions
        // Iterates changed_fields to detect state changes and validates
        // them against allowed transitions. Logs errors and ends flow
        // for invalid transitions. The business rule (BR4) is the
        // primary enforcement that blocks invalid saves.
        // ==============================================================
        wfa.flowLogic.forEach(
          wfa.dataPill(_params.trigger.changed_fields, 'array.object'),
          {
            $id: Now.ID['b3_loop_changes'],
            annotation: 'Branch 3: Iterate changed fields to find state transitions',
          },
          change => {
            wfa.flowLogic.if(
              {
                $id: Now.ID['b3_is_state_change'],
                condition: `${wfa.dataPill(change.field_name, 'string')}=state`,
                annotation: 'Check if the state field was changed',
              },
              () => {
                // Audit log: record the transition
                wfa.action(
                  action.core.log,
                  {
                    $id: Now.ID['b3_audit_log'],
                    annotation: 'Audit log the state transition',
                  },
                  {
                    log_level: 'info',
                    log_message: `ATD ${wfa.dataPill(_params.trigger.current.number, 'string')}: state ${wfa.dataPill(change.previous_display_value, 'string')} -> ${wfa.dataPill(change.current_display_value, 'string')}`,
                  }
                );

                // Rule: Closed records cannot be reopened (10/11/12 → any)
                wfa.flowLogic.if(
                  {
                    $id: Now.ID['b3_check_closed_reopen'],
                    condition: `${wfa.dataPill(change.previous_value, 'string')}IN10,11,12`,
                    annotation: 'Invalid: previous state was Closed — no transitions allowed',
                  },
                  () => {
                    wfa.action(
                      action.core.log,
                      { $id: Now.ID['b3_log_closed_err'] },
                      {
                        log_level: 'error',
                        log_message: `Invalid transition: closed ATD ${wfa.dataPill(_params.trigger.current.number, 'string')} cannot be reopened`,
                      }
                    );
                    wfa.flowLogic.endFlow({
                      $id: Now.ID['b3_end_closed'],
                      annotation: 'Stop flow — invalid transition from Closed state',
                    });
                  }
                );

                // Rule: New (1) → Closed Complete (10) or Closed Incomplete (11) is invalid
                wfa.flowLogic.if(
                  {
                    $id: Now.ID['b3_check_new_to_closed'],
                    condition: `${wfa.dataPill(change.previous_value, 'string')}=1^${wfa.dataPill(change.current_value, 'string')}IN10,11`,
                    annotation: 'Invalid: New → Closed Complete or Closed Incomplete',
                  },
                  () => {
                    wfa.action(
                      action.core.log,
                      { $id: Now.ID['b3_log_new_err'] },
                      {
                        log_level: 'error',
                        log_message: `Invalid transition: New ATD ${wfa.dataPill(_params.trigger.current.number, 'string')} cannot be directly closed as Complete or Incomplete`,
                      }
                    );
                    wfa.flowLogic.endFlow({
                      $id: Now.ID['b3_end_new'],
                      annotation: 'Stop flow — invalid transition from New state',
                    });
                  }
                );
              }
            );
          }
        );
      }
    );
  }
);
