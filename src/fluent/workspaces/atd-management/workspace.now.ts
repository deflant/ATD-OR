import { Workspace, Acl } from '@servicenow/sdk/core';
import { atdListMenuConfig } from './list-menu.now';

// ============================================================================
// ATD Management Workspace
// Path: /now/atd-management/home
// Tables: notice, dgfip_structure, type, sys_user_group
// ============================================================================
export const atdWorkspace = Workspace({
  $id: Now.ID['atd_management_workspace'],
  title: 'ATD Management',
  path: 'atd-management',
  tables: [
    'x_snc_atd_or_notice',
    'x_snc_atd_or_dgfip_structure',
    'x_snc_atd_or_type',
    'sys_user_group',
  ],
  listConfig: atdListMenuConfig,
});

// ============================================================================
// Workspace Route ACL
// Secures /now/atd-management/* for agent and admin roles
// ============================================================================
Acl({
  $id: Now.ID['acl_atd_workspace_route'],
  localOrExisting: 'Existing',
  type: 'ux_route',
  operation: 'read',
  roles: ['x_snc_atd_or.agent', 'x_snc_atd_or.admin'],
  table: 'now',
  field: 'atd-management.*',
});
