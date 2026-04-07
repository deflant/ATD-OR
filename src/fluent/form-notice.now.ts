import { Record } from '@servicenow/sdk/core';

// ============================================================================
// NOTICE FORM — Default View Layout
// Table: x_snc_atd_or_notice
// 6 sections with 2-column split layouts and activity formatter
// ============================================================================

const TABLE = 'x_snc_atd_or_notice';
const VIEW = 'Default view';

// --- Form Container ---
const noticeForm = Record({
  $id: Now.ID['n_form'],
  table: 'sys_ui_form',
  data: { name: TABLE, view: VIEW },
});

// ==========================================================================
// SECTION 1 — ATD Information  (first section: empty caption)
// Layout: split(number,nature,type | state,impacted_dept,partner) + full-width desc
// ==========================================================================
const sec1 = Record({
  $id: Now.ID['n_sec1'],
  table: 'sys_ui_section',
  data: { name: TABLE, view: VIEW, caption: '', position: 0 },
});
Record({ $id: Now.ID['n_fs1'], table: 'sys_ui_form_section', data: { sys_ui_form: noticeForm, sys_ui_section: sec1, position: 0 } });

Record({ $id: Now.ID['s1e00'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: '.begin_split', type: '.begin_split', position: 0 } });
Record({ $id: Now.ID['s1e10'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'number', type: 'element', position: 10 } });
Record({ $id: Now.ID['s1e20'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'nature', type: 'element', position: 20 } });
Record({ $id: Now.ID['s1e30'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'type', type: 'element', position: 30 } });
Record({ $id: Now.ID['s1e40'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: '.split', type: '.split', position: 40 } });
Record({ $id: Now.ID['s1e50'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'state', type: 'element', position: 50 } });
Record({ $id: Now.ID['s1e60'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'impacted_department', type: 'element', position: 60 } });
Record({ $id: Now.ID['s1e70'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'partner_company', type: 'element', position: 70 } });
Record({ $id: Now.ID['s1e80'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: '.end_split', type: '.end_split', position: 80 } });
Record({ $id: Now.ID['s1e90'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'short_description', type: 'element', position: 90 } });
Record({ $id: Now.ID['s1e100'], table: 'sys_ui_element', data: { sys_ui_section: sec1, element: 'description', type: 'element', position: 100 } });

// ==========================================================================
// SECTION 2 — DGFIP & Banking Details
// Layout: split(treasury,doc_ref,bank,bank_rpt_date | collectivity,site,bank_acct,dd_date)
//         + full-width last_reminder_date
// ==========================================================================
const sec2 = Record({
  $id: Now.ID['n_sec2'],
  table: 'sys_ui_section',
  data: { name: TABLE, view: VIEW, caption: 'DGFIP & Banking Details', position: 1 },
});
Record({ $id: Now.ID['n_fs2'], table: 'sys_ui_form_section', data: { sys_ui_form: noticeForm, sys_ui_section: sec2, position: 1 } });

Record({ $id: Now.ID['s2e00'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: '.begin_split', type: '.begin_split', position: 0 } });
Record({ $id: Now.ID['s2e10'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'treasury', type: 'element', position: 10 } });
Record({ $id: Now.ID['s2e20'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'document_reference', type: 'element', position: 20 } });
Record({ $id: Now.ID['s2e30'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'bank', type: 'element', position: 30 } });
Record({ $id: Now.ID['s2e40'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'bank_reporting_date', type: 'element', position: 40 } });
Record({ $id: Now.ID['s2e50'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: '.split', type: '.split', position: 50 } });
Record({ $id: Now.ID['s2e60'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'collectivity', type: 'element', position: 60 } });
Record({ $id: Now.ID['s2e70'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'site', type: 'element', position: 70 } });
Record({ $id: Now.ID['s2e80'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'bank_account', type: 'element', position: 80 } });
Record({ $id: Now.ID['s2e90'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'direct_debit_date', type: 'element', position: 90 } });
Record({ $id: Now.ID['s2e100'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: '.end_split', type: '.end_split', position: 100 } });
Record({ $id: Now.ID['s2e110'], table: 'sys_ui_element', data: { sys_ui_section: sec2, element: 'last_reminder_date', type: 'element', position: 110 } });

// ==========================================================================
// SECTION 3 — Financial Information
// Layout: split(amount,unjustified | pending_alloc,refunded)
// ==========================================================================
const sec3 = Record({
  $id: Now.ID['n_sec3'],
  table: 'sys_ui_section',
  data: { name: TABLE, view: VIEW, caption: 'Financial Information', position: 2 },
});
Record({ $id: Now.ID['n_fs3'], table: 'sys_ui_form_section', data: { sys_ui_form: noticeForm, sys_ui_section: sec3, position: 2 } });

Record({ $id: Now.ID['s3e00'], table: 'sys_ui_element', data: { sys_ui_section: sec3, element: '.begin_split', type: '.begin_split', position: 0 } });
Record({ $id: Now.ID['s3e10'], table: 'sys_ui_element', data: { sys_ui_section: sec3, element: 'amount', type: 'element', position: 10 } });
Record({ $id: Now.ID['s3e20'], table: 'sys_ui_element', data: { sys_ui_section: sec3, element: 'unjustified_amount', type: 'element', position: 20 } });
Record({ $id: Now.ID['s3e30'], table: 'sys_ui_element', data: { sys_ui_section: sec3, element: '.split', type: '.split', position: 30 } });
Record({ $id: Now.ID['s3e40'], table: 'sys_ui_element', data: { sys_ui_section: sec3, element: 'amount_pending_allocation', type: 'element', position: 40 } });
Record({ $id: Now.ID['s3e50'], table: 'sys_ui_element', data: { sys_ui_section: sec3, element: 'refunded_amount', type: 'element', position: 50 } });
Record({ $id: Now.ID['s3e60'], table: 'sys_ui_element', data: { sys_ui_section: sec3, element: '.end_split', type: '.end_split', position: 60 } });

// ==========================================================================
// SECTION 4 — Assignment & Status
// Layout: split(assignment_group,pending_reason | assigned_to,closed_at)
// ==========================================================================
const sec4 = Record({
  $id: Now.ID['n_sec4'],
  table: 'sys_ui_section',
  data: { name: TABLE, view: VIEW, caption: 'Assignment & Status', position: 3 },
});
Record({ $id: Now.ID['n_fs4'], table: 'sys_ui_form_section', data: { sys_ui_form: noticeForm, sys_ui_section: sec4, position: 3 } });

Record({ $id: Now.ID['s4e00'], table: 'sys_ui_element', data: { sys_ui_section: sec4, element: '.begin_split', type: '.begin_split', position: 0 } });
Record({ $id: Now.ID['s4e10'], table: 'sys_ui_element', data: { sys_ui_section: sec4, element: 'assignment_group', type: 'element', position: 10 } });
Record({ $id: Now.ID['s4e20'], table: 'sys_ui_element', data: { sys_ui_section: sec4, element: 'pending_reason', type: 'element', position: 20 } });
Record({ $id: Now.ID['s4e30'], table: 'sys_ui_element', data: { sys_ui_section: sec4, element: '.split', type: '.split', position: 30 } });
Record({ $id: Now.ID['s4e40'], table: 'sys_ui_element', data: { sys_ui_section: sec4, element: 'assigned_to', type: 'element', position: 40 } });
Record({ $id: Now.ID['s4e50'], table: 'sys_ui_element', data: { sys_ui_section: sec4, element: 'closed_at', type: 'element', position: 50 } });
Record({ $id: Now.ID['s4e60'], table: 'sys_ui_element', data: { sys_ui_section: sec4, element: '.end_split', type: '.end_split', position: 60 } });

// ==========================================================================
// SECTION 5 — XRT Import Information (collapsible)
// Layout: split(xrt_imported | xrt_import_date) + full-width xrt_reference
// ==========================================================================
const sec5 = Record({
  $id: Now.ID['n_sec5'],
  table: 'sys_ui_section',
  data: { name: TABLE, view: VIEW, caption: 'XRT Import Information', position: 4 },
});
Record({ $id: Now.ID['n_fs5'], table: 'sys_ui_form_section', data: { sys_ui_form: noticeForm, sys_ui_section: sec5, position: 4 } });

Record({ $id: Now.ID['s5e00'], table: 'sys_ui_element', data: { sys_ui_section: sec5, element: '.begin_split', type: '.begin_split', position: 0 } });
Record({ $id: Now.ID['s5e10'], table: 'sys_ui_element', data: { sys_ui_section: sec5, element: 'xrt_imported', type: 'element', position: 10 } });
Record({ $id: Now.ID['s5e20'], table: 'sys_ui_element', data: { sys_ui_section: sec5, element: '.split', type: '.split', position: 20 } });
Record({ $id: Now.ID['s5e30'], table: 'sys_ui_element', data: { sys_ui_section: sec5, element: 'xrt_import_date', type: 'element', position: 30 } });
Record({ $id: Now.ID['s5e40'], table: 'sys_ui_element', data: { sys_ui_section: sec5, element: '.end_split', type: '.end_split', position: 40 } });
Record({ $id: Now.ID['s5e50'], table: 'sys_ui_element', data: { sys_ui_section: sec5, element: 'xrt_reference', type: 'element', position: 50 } });

// ==========================================================================
// SECTION 6 — Notes & Comments + Activity Stream
// Layout: full-width journal fields + activity formatter
// ==========================================================================
const sec6 = Record({
  $id: Now.ID['n_sec6'],
  table: 'sys_ui_section',
  data: { name: TABLE, view: VIEW, caption: 'Notes & Comments', position: 5 },
});
Record({ $id: Now.ID['n_fs6'], table: 'sys_ui_form_section', data: { sys_ui_form: noticeForm, sys_ui_section: sec6, position: 5 } });

Record({ $id: Now.ID['s6e00'], table: 'sys_ui_element', data: { sys_ui_section: sec6, element: 'work_notes', type: 'element', position: 0 } });
Record({ $id: Now.ID['s6e10'], table: 'sys_ui_element', data: { sys_ui_section: sec6, element: 'additional_comments', type: 'element', position: 10 } });
// Activity stream formatter (built-in, no need to create sys_ui_formatter record)
Record({ $id: Now.ID['s6e99'], table: 'sys_ui_element', data: { sys_ui_section: sec6, element: 'activity.xml', type: 'formatter', position: 99 } });
