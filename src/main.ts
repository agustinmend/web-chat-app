import { renderChat, initChatController } from './pages/chat/chat.ts';
import { renderProfile } from './pages/profile/profile.ts';
import { render404 } from './pages/error/error.ts';
import { render500 } from './pages/error/error.ts';

import "./block/conversation/conversation.css";
const chat = document.getElementById('chats');

if (chat) {
    chat.innerHTML = renderChat();
    initChatController()
} else {
    console.error('Error fatal: No se encontro el contenedor chat en el DOM.');
}

const profile = document.getElementById('profile')
if(profile) {
    profile.innerHTML = renderProfile()
}
else {
    console.error('Error fatal: No se encontro el contenedor profile en el contenedor')
}

const error404 = document.getElementById('error-404')
if(error404) {
    error404.innerHTML = render404()
}
else {
    console.error('Error fatal: No se encontro el contenedor error-404 en el contenedor')
}

const error500 = document.getElementById('error-500')
if(error500) {
    error500.innerHTML = render500()
}
else {
    console.error('Error fatal: No se encontro el contenedor error-500 en el contenedor')
}
