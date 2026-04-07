import { Record } from '@servicenow/sdk/core';

const VIEW = 'Default view';

// ============================================================================
// DGFIP STRUCTURE FORM — Default View
// Table: x_snc_atd_or_dgfip_structure  |  1 section, 1 field
// ============================================================================
const dgfipForm = Record({
  $id: Now.ID['d_form'],
  table: 'sys_ui_form',
  data: { name: 'x_snc_atd_or_dgfip_structure', view: VIEW },
});

const dSec1 = Record({
  $id: Now.ID['d_sec1'],
  table: 'sys_ui_section',
  data: { name: 'x_snc_atd_or_dgfip_structure', view: VIEW, caption: '', position: 0 },
});

Record({ $id: Now.ID['d_fs1'], table: 'sys_ui_form_section', data: { sys_ui_form: dgfipForm, sys_ui_section: dSec1, position: 0 } });
Record({ $id: Now.ID['d_e10'], table: 'sys_ui_element', data: { sys_ui_section: dSec1, element: 'label', type: 'element', position: 0 } });

// ============================================================================
// ATD TYPE FORM — Default View
// Table: x_snc_atd_or_type  |  1 section: split(type | active) + full description
// ============================================================================
const typeForm = Record({
  $id: Now.ID['t_form'],
  table: 'sys_ui_form',
  data: { name: 'x_snc_atd_or_type', view: VIEW },
});

const tSec1 = Record({
  $id: Now.ID['t_sec1'],
  table: 'sys_ui_section',
  data: { name: 'x_snc_atd_or_type', view: VIEW, caption: '', position: 0 },
});

Record({ $id: Now.ID['t_fs1'], table: 'sys_ui_form_section', data: { sys_ui_form: typeForm, sys_ui_section: tSec1, position: 0 } });

Record({ $id: Now.ID['t_e00'], table: 'sys_ui_element', data: { sys_ui_section: tSec1, element: '.begin_split', type: '.begin_split', position: 0 } });
Record({ $id: Now.ID['t_e10'], table: 'sys_ui_element', data: { sys_ui_section: tSec1, element: 'type', type: 'element', position: 10 } });
Record({ $id: Now.ID['t_e20'], table: 'sys_ui_element', data: { sys_ui_section: tSec1, element: '.split', type: '.split', position: 20 } });
Record({ $id: Now.ID['t_e30'], table: 'sys_ui_element', data: { sys_ui_section: tSec1, element: 'active', type: 'element', position: 30 } });
Record({ $id: Now.ID['t_e40'], table: 'sys_ui_element', data: { sys_ui_section: tSec1, element: '.end_split', type: '.end_split', position: 40 } });
Record({ $id: Now.ID['t_e50'], table: 'sys_ui_element', data: { sys_ui_section: tSec1, element: 'description', type: 'element', position: 50 } });
