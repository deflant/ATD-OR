import { Acl } from '@servicenow/sdk/core';
import { atd_agent, atd_admin } from './roles.now';
import { atdAgentWriteCheck } from '../server/atdAclScript';

// ============================================================================
// ACLs for x_snc_atd_or_notice (Third-Party Debt Notice)
// ============================================================================

// Create: Agent OR Admin
Acl({
  $id: Now.ID['acl_notice_create'],
  type: 'record',
  table: 'x_snc_atd_or_notice',
  operation: 'create',
  roles: [atd_agent, atd_admin],
});

// Read: Agent OR Admin
Acl({
  $id: Now.ID['acl_notice_read'],
  type: 'record',
  table: 'x_snc_atd_or_notice',
  operation: 'read',
  roles: [atd_agent, atd_admin],
});

// Write: Admin (full access)
Acl({
  $id: Now.ID['acl_notice_write_admin'],
  type: 'record',
  table: 'x_snc_atd_or_notice',
  operation: 'write',
  roles: [atd_admin],
});

// Write: Agent (conditional - assigned_to or assignment_group member)
Acl({
  $id: Now.ID['acl_notice_write_agent'],
  type: 'record',
  table: 'x_snc_atd_or_notice',
  operation: 'write',
  roles: [atd_agent],
  script: atdAgentWriteCheck,
});

// Delete: Admin only
Acl({
  $id: Now.ID['acl_notice_delete'],
  type: 'record',
  table: 'x_snc_atd_or_notice',
  operation: 'delete',
  roles: [atd_admin],
});

// ============================================================================
// ACLs for x_snc_atd_or_dgfip_structure (DGFIP Structure)
// ============================================================================

// Read: Agent OR Admin
Acl({
  $id: Now.ID['acl_dgfip_read'],
  type: 'record',
  table: 'x_snc_atd_or_dgfip_structure',
  operation: 'read',
  roles: [atd_agent, atd_admin],
});

// Create: Admin only
Acl({
  $id: Now.ID['acl_dgfip_create'],
  type: 'record',
  table: 'x_snc_atd_or_dgfip_structure',
  operation: 'create',
  roles: [atd_admin],
});

// Write: Admin only
Acl({
  $id: Now.ID['acl_dgfip_write'],
  type: 'record',
  table: 'x_snc_atd_or_dgfip_structure',
  operation: 'write',
  roles: [atd_admin],
});

// Delete: Admin only
Acl({
  $id: Now.ID['acl_dgfip_delete'],
  type: 'record',
  table: 'x_snc_atd_or_dgfip_structure',
  operation: 'delete',
  roles: [atd_admin],
});

// ============================================================================
// ACLs for x_snc_atd_or_type (Third-Party Debt Notice Type)
// ============================================================================

// Read: Agent OR Admin
Acl({
  $id: Now.ID['acl_type_read'],
  type: 'record',
  table: 'x_snc_atd_or_type',
  operation: 'read',
  roles: [atd_agent, atd_admin],
});

// Create: Admin only
Acl({
  $id: Now.ID['acl_type_create'],
  type: 'record',
  table: 'x_snc_atd_or_type',
  operation: 'create',
  roles: [atd_admin],
});

// Write: Admin only
Acl({
  $id: Now.ID['acl_type_write'],
  type: 'record',
  table: 'x_snc_atd_or_type',
  operation: 'write',
  roles: [atd_admin],
});

// Delete: Admin only
Acl({
  $id: Now.ID['acl_type_delete'],
  type: 'record',
  table: 'x_snc_atd_or_type',
  operation: 'delete',
  roles: [atd_admin],
});
