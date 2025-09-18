let amigos = [];

function agregarAmigo() {
    const nombreDeAmigo = document.getElementById('amigo');
    const nombre = nombreDeAmigo.value.trim();

    
    if (nombre === '') {
        alert('El campo de nombre no puede estar vacío.');
        return; 
    }
    amigos.push(nombre);
    mostrarAmigos();
    nombreDeAmigo.value = '';
    nombreDeAmigo.focus();
}
function mostrarAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; 

    amigos.forEach(friend => {
        const li = document.createElement('li');
        li.textContent = friend;
        li.className = "name-list-item"; 
        lista.appendChild(li);
    });
}
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; 
    if (amigos.length < 2) {
        const p = document.createElement('p');
        p.textContent = 'Necesitas al menos 2 amigos para sortear.';
        resultado.appendChild(p);
        return;
    }
    const randomIndex = Math.floor(Math.random() * amigos.length);
    const secretFriend = amigos[randomIndex];
    const p = document.createElement('p');
    p.textContent = `Tu amigo secreto es: ${secretFriend}`;
    p.className = "result-text"; 
    resultado.appendChild(p);
}


