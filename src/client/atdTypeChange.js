function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading || newValue === '') {
        return;
    }

    // Only auto-populate if assignment_group is currently empty
    var currentGroup = g_form.getValue('assignment_group');
    if (currentGroup !== '') {
        return;
    }

    // Get the referenced ATD type record and check for default_assignment_group
    // This is forward-compatible: if default_assignment_group is added to the type
    // table in the future, this script will automatically use it.
    g_form.getReference('type', function(ref) {
        if (ref && ref.default_assignment_group) {
            g_form.setValue('assignment_group', ref.default_assignment_group);
        }
    });
}
