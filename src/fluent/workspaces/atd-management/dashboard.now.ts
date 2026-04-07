import { Dashboard } from '@servicenow/sdk/core';
import { atdWorkspace } from './workspace.now';

// ============================================================================
// ATD Management Dashboard — Workspace Landing Page
// Tab 1: Overview  — score cards + charts
// Tab 2: Trends    — (placeholder for future trend widgets)
// ============================================================================

const NOTICE_TABLE = 'x_snc_atd_or_notice';

Dashboard({
  $id: Now.ID['atd_dashboard'],
  name: 'ATD Management Dashboard',
  tabs: [
    {
      $id: Now.ID['atd_dash_overview_tab'],
      name: 'Overview',
      widgets: [
        // ────────────────────────────────────────────
        // Row 1: Three score cards (16 + 16 + 16 = 48)
        // ────────────────────────────────────────────

        // Score 1: Total Active ATD (assigned to current user, not closed)
        {
          $id: Now.ID['w_total_active'],
          component: 'single-score',
          componentProps: {
            dataSources: [
              {
                label: 'Active ATD',
                sourceType: 'table',
                tableOrViewName: NOTICE_TABLE,
                filterQuery: 'stateNOT IN10,11,12',
                id: 'ds_active',
              },
            ],
            headerTitle: 'Total Active ATD',
            metrics: [
              {
                dataSource: 'ds_active',
                id: 'metric_active_count',
                aggregateFunction: 'COUNT',
                axisId: 'primary',
              },
            ],
            sortBy: 'value',
          },
          height: 14,
          width: 16,
          position: { x: 0, y: 0 },
        },

        // Score 2: Total Pending ATD
        {
          $id: Now.ID['w_total_pending'],
          component: 'single-score',
          componentProps: {
            dataSources: [
              {
                label: 'Pending ATD',
                sourceType: 'table',
                tableOrViewName: NOTICE_TABLE,
                filterQuery: 'state=3',
                id: 'ds_pending',
              },
            ],
            headerTitle: 'Pending ATD',
            metrics: [
              {
                dataSource: 'ds_pending',
                id: 'metric_pending_count',
                aggregateFunction: 'COUNT',
                axisId: 'primary',
              },
            ],
            sortBy: 'value',
          },
          height: 14,
          width: 16,
          position: { x: 16, y: 0 },
        },

        // Score 3: Total Amount (sum)
        {
          $id: Now.ID['w_total_amount'],
          component: 'single-score',
          componentProps: {
            dataSources: [
              {
                label: 'ATD Amounts',
                sourceType: 'table',
                tableOrViewName: NOTICE_TABLE,
                filterQuery: 'stateNOT IN10,11,12',
                id: 'ds_amount',
              },
            ],
            headerTitle: 'Total Amount (Active)',
            metrics: [
              {
                dataSource: 'ds_amount',
                id: 'metric_amount_sum',
                aggregateFunction: 'SUM',
                aggregateField: 'amount',
                axisId: 'primary',
              },
            ],
            sortBy: 'value',
          },
          height: 14,
          width: 16,
          position: { x: 32, y: 0 },
        },

        // ────────────────────────────────────────────
        // Row 2: Two charts (24 + 24 = 48)
        // ────────────────────────────────────────────

        // Chart 1: ATD by State (vertical bar)
        {
          $id: Now.ID['w_atd_by_state'],
          component: 'vertical-bar',
          componentProps: {
            dataSources: [
              {
                label: 'ATD',
                sourceType: 'table',
                tableOrViewName: NOTICE_TABLE,
                filterQuery: '',
                id: 'ds_by_state',
              },
            ],
            headerTitle: 'ATD by State',
            metrics: [
              {
                dataSource: 'ds_by_state',
                id: 'metric_state_count',
                aggregateFunction: 'COUNT',
                axisId: 'primary',
              },
            ],
            groupBy: [
              {
                groupBy: [
                  {
                    dataSource: 'ds_by_state',
                    groupByField: 'state',
                  },
                ],
                maxNumberOfGroups: 10,
                showOthers: false,
              },
            ],
            sortBy: 'value',
          },
          height: 18,
          width: 24,
          position: { x: 0, y: 14 },
        },

        // Chart 2: ATD by Nature (donut)
        {
          $id: Now.ID['w_atd_by_nature'],
          component: 'donut',
          componentProps: {
            dataSources: [
              {
                label: 'ATD',
                sourceType: 'table',
                tableOrViewName: NOTICE_TABLE,
                filterQuery: 'stateNOT IN10,11,12',
                id: 'ds_by_nature',
              },
            ],
            headerTitle: 'Active ATD by Nature',
            metrics: [
              {
                dataSource: 'ds_by_nature',
                id: 'metric_nature_count',
                aggregateFunction: 'COUNT',
                axisId: 'primary',
              },
            ],
            groupBy: [
              {
                groupBy: [
                  {
                    dataSource: 'ds_by_nature',
                    groupByField: 'nature',
                  },
                ],
                maxNumberOfGroups: 10,
                showOthers: false,
              },
            ],
            sortBy: 'value',
          },
          height: 18,
          width: 24,
          position: { x: 24, y: 14 },
        },

        // ────────────────────────────────────────────
        // Row 3: ATD by Partner Company (horizontal bar, full width)
        // ────────────────────────────────────────────
        {
          $id: Now.ID['w_atd_by_partner'],
          component: 'horizontal-bar',
          componentProps: {
            dataSources: [
              {
                label: 'ATD',
                sourceType: 'table',
                tableOrViewName: NOTICE_TABLE,
                filterQuery: 'stateNOT IN10,11,12',
                id: 'ds_by_partner',
              },
            ],
            headerTitle: 'Active ATD by Partner Company',
            metrics: [
              {
                dataSource: 'ds_by_partner',
                id: 'metric_partner_count',
                aggregateFunction: 'COUNT',
                axisId: 'primary',
              },
            ],
            groupBy: [
              {
                groupBy: [
                  {
                    dataSource: 'ds_by_partner',
                    groupByField: 'partner_company',
                  },
                ],
                maxNumberOfGroups: 10,
                showOthers: false,
              },
            ],
            sortBy: 'value',
          },
          height: 16,
          width: 48,
          position: { x: 0, y: 32 },
        },
      ],
    },
    {
      $id: Now.ID['atd_dash_trends_tab'],
      name: 'Trends',
      widgets: [],
    },
  ],
  visibilities: [
    {
      $id: Now.ID['atd_dash_visibility'],
      experience: atdWorkspace,
    },
  ],
  permissions: [],
});
