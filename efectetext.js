
// RELLOTGEEE
document.addEventListener("DOMContentLoaded", () => {

    const canvitext = document.getElementById("canvitext");

    if (canvitext) {
        canvitext.onmouseover = function() {
            this.style.backgroundColor = "#fafafaff";  
            this.style.color = "#000000";            
        
            const span = this.querySelector(".textinvisible");
            if(span) span.style.display = "inline";
        };

        canvitext.onmouseout = function() {
            this.style.backgroundColor = "";
            this.style.color = "";
            
            const span = this.querySelector(".textinvisible");
            if(span) span.style.display = "none";
        };
    }

    // FORMULARII
    const botoCambiar = document.getElementById("botoCambiar");
    const mensaje = document.getElementById("mensaje");

    botoCambiar.addEventListener("click", () => {

        const pwd1 = document.getElementById("password1").value;
        const pwd2 = document.getElementById("password2").value;

        if (pwd1.length < 8) {
            mensaje.style.color = "red";
            mensaje.textContent = "Error: La contraseña debe tener mínimo 8 caracteres.";
            return;
        }

        if (pwd1 !== pwd2) {
            mensaje.style.color = "red";
            mensaje.textContent = "Error: Las contraseñas no coinciden.";
            return;
        }

        mensaje.style.color = "green";
        mensaje.textContent = "Se ha cambiado correctamente la contraseña.";

        document.getElementById("password1").value = "";
        document.getElementById("password2").value = "";
    });
});