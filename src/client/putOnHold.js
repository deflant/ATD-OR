function putOnHold() {
    var pendingReason = g_form.getValue('pending_reason');
    if (!pendingReason || pendingReason === '') {
        alert('Veuillez sélectionner une Raison de mise en attente (Pending Reason) avant de continuer.');
        return false;
    }
    g_form.setValue('state', '3');
    g_form.setValue('work_notes', 'Mis en attente - Raison : ' + g_form.getDisplayValue('pending_reason') + ' - par ' + g_user.getFullName());
    gsftSubmit(null, g_form.getFormElement(), 'x_snc_atd_or_put_on_hold');
}
