document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('form').addEventListener('submit', function(e) {
        e.preventDefault();
        let numero = parseInt(document.getElementById('numeroMaximo').value);
        let aleatorio = Math.ceil(Math.random() * numero);

        document.getElementById('valor-sorteado').innerHTML = aleatorio
        document.querySelector('.valor').style.display = 'block'
    })
})