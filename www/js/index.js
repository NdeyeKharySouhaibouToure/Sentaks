function ajouterTache() {
    const taskField = document.getElementById('taskField');
    const taskListEnCours = document.getElementById('taskListEnCours');

    if (taskField.value.trim()) {
        const newTask = $('<li></li>').text(taskField.value.trim());
        $(taskListEnCours).append(newTask);
        $(taskListEnCours).listview('refresh');
        taskField.value = '';
        taskField.focus();
    }
}

$(document).on("pagecreate", function () {

    // SWIPE RIGHT sur une tâche EN COURS → passe dans Terminé
    $(document).on("swiperight", "#taskListEnCours li", function () {
        const $task = $(this);
        const taskText = $task.text();

        $task.css("background-color", "#aad4f5");
        $task.fadeOut(400, function () {
            $task.remove();
            $("#taskListEnCours").listview("refresh");

            const $newTask = $('<li></li>').text(taskText);
            $("#taskListTermine").append($newTask);
            $("#taskListTermine").listview("refresh");
        });
    });

    // SWIPE RIGHT sur une tâche TERMINÉE → revient dans En cours
    $(document).on("swiperight", "#taskListTermine li", function () {
        const $task = $(this);
        const taskText = $task.text();

        $task.css("background-color", "#aad4f5");
        $task.fadeOut(400, function () {
            $task.remove();
            $("#taskListTermine").listview("refresh");

            const $newTask = $('<li></li>').text(taskText);
            $("#taskListEnCours").append($newTask);
            $("#taskListEnCours").listview("refresh");
        });
    });

    // SWIPE LEFT partout → supprime la tâche
    $(document).on("swipeleft", "#taskListEnCours li, #taskListTermine li", function () {
        const $task = $(this);
        const listId = $task.closest("ul").attr("id");

        $task.css("background-color", "#ff4d4d");
        $task.fadeOut(400, function () {
            $task.remove();
            $("#" + listId).listview("refresh");
        });
    });

});

function reinitialiser() {
    const taskField = document.getElementById('taskField');
    document.getElementById('taskListEnCours').innerHTML = '';
    document.getElementById('taskListTermine').innerHTML = '';
    taskField.value = '';
    taskField.focus();
    $("#taskListEnCours").listview("refresh");
    $("#taskListTermine").listview("refresh");
}
