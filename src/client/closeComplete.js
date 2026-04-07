function closeComplete() {
    var refunded = g_form.getValue('refunded_amount');
    var unjustified = g_form.getValue('unjustified_amount');

    var hasRefunded = refunded && refunded !== '' && refunded !== '0';
    var hasUnjustified = unjustified && unjustified !== '' && unjustified !== '0';

    if (!hasRefunded && !hasUnjustified) {
        alert('Impossible de clôturer comme Complet : veuillez renseigner au moins un montant (Montant remboursé ou Montant injustifié).');
        return false;
    }

    g_form.setValue('state', '10');
    g_form.setValue('work_notes', 'ATD clôturé avec succès par ' + g_user.getFullName());
    gsftSubmit(null, g_form.getFormElement(), 'x_snc_atd_or_close_complete');
}
