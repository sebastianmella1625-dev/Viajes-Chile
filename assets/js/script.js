$(document).ready (function() {

var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
});

$('#btnEnviar').click(function(event) {
        event.preventDefault(); // Evita que la página se recargue
        alert("¡Tu mensaje ha sido enviado con éxito! Nos pondremos en contacto a la brevedad.");
    });

    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $("#menuNavegacion").removeClass("bg-transparent");
            $("#menuNavegacion").addClass("navbar-scrolled");
        } else {
            $("#menuNavegacion").removeClass("navbar-scrolled");
            $("#menuNavegacion").addClass("bg-transparent");
        }
    });

});