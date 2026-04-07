import { renderChat } from '../pages/chat/chat.ts';

const app = document.getElementById('chats');

if (app) {
    app.innerHTML = renderChat();
} else {
    console.error('Error fatal: No se encontró el contenedor #app en el DOM.');
}