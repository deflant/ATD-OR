import { UxListMenuConfig } from '@servicenow/sdk/core';
import { atd_all_users, atd_admin_only } from '../../roles.now';

// ============================================================================
// ATD Management Workspace — List Menu Configuration
// Defines sidebar navigation categories and filtered list views
// ============================================================================

const ATD_NOTICE_COLS = 'number,state,nature,type,amount,treasury,bank_reporting_date,assignment_group,assigned_to,partner_company';

export const atdListMenuConfig = UxListMenuConfig({
  $id: Now.ID['atd_list_menu_config'],
  name: 'ATD Management List Configuration',
  description: 'Navigation for the ATD Management Workspace',
  categories: [
    // ================================================================
    // Category 1: ATD Notices  (visible to all ATD users)
    // ================================================================
    {
      $id: Now.ID['cat_atd_notices'],
      title: 'ATD Notices',
      order: 10,
      lists: [
        // --- My Active ATD ---
        {
          $id: Now.ID['list_my_active_atd'],
          title: 'My Active ATD',
          order: 10,
          table: 'x_snc_atd_or_notice',
          condition: 'assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^stateNOT IN10,11,12^EQ',
          columns: ATD_NOTICE_COLS,
          applicabilities: [
            { $id: Now.ID['app_my_active'], applicability: atd_all_users },
          ],
        },
        // --- My Pending ATD ---
        {
          $id: Now.ID['list_my_pending_atd'],
          title: 'My Pending ATD',
          order: 20,
          table: 'x_snc_atd_or_notice',
          condition: 'state=3^assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^EQ',
          columns: 'number,pending_reason,last_reminder_date,amount,bank_reporting_date',
          applicabilities: [
            { $id: Now.ID['app_my_pending'], applicability: atd_all_users },
          ],
        },
        // --- All ATD ---
        {
          $id: Now.ID['list_all_atd'],
          title: 'All ATD',
          order: 30,
          table: 'x_snc_atd_or_notice',
          condition: '',
          columns: ATD_NOTICE_COLS,
          applicabilities: [
            { $id: Now.ID['app_all_atd'], applicability: atd_all_users },
          ],
        },
      ],
    },
    // ================================================================
    // Category 2: Configuration  (admin only)
    // ================================================================
    {
      $id: Now.ID['cat_configuration'],
      title: 'Configuration',
      order: 20,
      lists: [
        // --- DGFIP Structures ---
        {
          $id: Now.ID['list_dgfip'],
          title: 'DGFIP Structures',
          order: 10,
          table: 'x_snc_atd_or_dgfip_structure',
          condition: '',
          columns: 'label',
          applicabilities: [
            { $id: Now.ID['app_dgfip'], applicability: atd_admin_only },
          ],
        },
        // --- ATD Types ---
        {
          $id: Now.ID['list_types'],
          title: 'ATD Types',
          order: 20,
          table: 'x_snc_atd_or_type',
          condition: 'active=true^EQ',
          columns: 'type,active,description',
          applicabilities: [
            { $id: Now.ID['app_types'], applicability: atd_admin_only },
          ],
        },
        // --- Assignment Groups ---
        {
          $id: Now.ID['list_groups'],
          title: 'Assignment Groups',
          order: 30,
          table: 'sys_user_group',
          condition: 'nameLIKEATD^ORnameLIKEOR_GSP_ATD^EQ',
          columns: 'name,description,manager,active',
          applicabilities: [
            { $id: Now.ID['app_groups'], applicability: atd_admin_only },
          ],
        },
      ],
    },
  ],
});
