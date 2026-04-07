import { renderChat, initChatController } from './pages/chat/chat.ts';
import "./block/conversation/conversation.css";
const app = document.getElementById('chats');

if (app) {
    app.innerHTML = renderChat();
    initChatController()
} else {
    console.error('Error fatal: No se encontró el contenedor #app en el DOM.');
}