function closeSkipped() {
    var reason = prompt('Veuillez indiquer la raison pour ignorer cet ATD (obligatoire) :');
    if (!reason || reason.trim() === '') {
        alert('Une raison est requise pour ignorer cet ATD.');
        return false;
    }
    g_form.setValue('state', '12');
    g_form.setValue('work_notes', 'ATD ignoré - Raison : ' + reason + ' - par ' + g_user.getFullName());
    gsftSubmit(null, g_form.getFormElement(), 'x_snc_atd_or_close_skipped');
}
