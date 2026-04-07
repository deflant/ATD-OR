function closeIncomplete() {
    var comment = prompt('Veuillez fournir un commentaire pour la clôture incomplète (obligatoire) :');
    if (!comment || comment.trim() === '') {
        alert('Un commentaire est requis pour clôturer comme Incomplet.');
        return false;
    }
    g_form.setValue('state', '11');
    g_form.setValue('work_notes', 'ATD clôturé comme Incomplet par ' + g_user.getFullName() + ' - Commentaire : ' + comment);
    gsftSubmit(null, g_form.getFormElement(), 'x_snc_atd_or_close_incomplete');
}
