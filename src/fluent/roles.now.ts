import { Role, Applicability } from '@servicenow/sdk/core';

// ============================================================================
// Role 1: ATD Agent (Fulfiller)
// Agents who process ATD notices daily
// Permissions: Create/Read/Update on notices, Read on reference tables
// canvas_user: Required for App Engine workspace access
// ============================================================================
export const atd_agent = Role({
  name: 'x_snc_atd_or.agent',
  description: 'ATD Agent (Fulfiller) - Agents who process Third-Party Debt Notices daily. Can create, read, and update ATD notices. Read-only access to DGFIP structures and ATD types.',
  containsRoles: ['canvas_user'],
});

// ============================================================================
// Role 2: ATD Functional Administrator
// Full administrative access to all ATD tables and configuration
// Contains the agent role for inherited permissions
// canvas_admin: Required for workspace administration
// ============================================================================
export const atd_admin = Role({
  name: 'x_snc_atd_or.admin',
  description: 'ATD Functional Administrator - Full CRUD access to all ATD tables including DGFIP structures and ATD types management. Access to application configuration.',
  containsRoles: [atd_agent, 'canvas_admin'],
});

// ============================================================================
// Applicability: All ATD Users (Agent + Admin)
// Used by workspace navigation to control list visibility
// ============================================================================
export const atd_all_users = Applicability({
  $id: Now.ID['atd_all_users_applicability'],
  name: 'ATD All Users',
  roles: [atd_agent, atd_admin],
});

// ============================================================================
// Applicability: ATD Admins Only
// Used for admin-only workspace navigation items (Configuration)
// ============================================================================
export const atd_admin_only = Applicability({
  $id: Now.ID['atd_admin_applicability'],
  name: 'ATD Admins Only',
  roles: [atd_admin],
});
