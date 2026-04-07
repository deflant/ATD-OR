import { gs, GlideRecord } from '@servicenow/glide';

/**
 * ACL script for ATD Notice write access by agents.
 * Grants write access if the current user is the assigned_to user
 * OR if the current user is a member of the assignment_group.
 */
export function atdAgentWriteCheck(current: any): boolean {
    var userId = gs.getUserID();
    if (current.assigned_to == userId) {
        return true;
    }
    if (!current.assignment_group.nil()) {
        var gr = new GlideRecord('sys_user_grmember');
        gr.addQuery('group', current.assignment_group);
        gr.addQuery('user', userId);
        gr.query();
        return gr.hasNext();
    }
    return false;
}
