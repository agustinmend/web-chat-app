import Handlebars from 'handlebars';
import chatTemplateStr from './chat.hbs?raw';
import conversationTemplateStr from '../../block/conversation/conversation.hbs?raw';
import './chat.css';

const chatData = {
    chats: [
        { name: "Andrey", time: "10:49", lastMessage: "Imagen", unread: 2, isSticker: false },
        { name: "CineCenter", time: "12:00", isSticker: true },
        { name: "Jesus", time: "15:12", lastMessage: "¡Amigos, tengo para ustedes un boletín especial de noticias!...", unread: 4, isSticker: false },
        { name: "Pedro", time: "Viernes", lastMessage: "Tu: Super!", isSticker: false, isSelected: true },
        { name: "ChatGPT", time: "Miercoles", lastMessage: "Tanto las Human Interface Guidelines como Material...", isSticker: false },
        { name: "1, 2, 3", time: "Lunes", lastMessage: "Millones de bolivianos pasan decenas de horas al día en su...", isSticker: false },
        { name: "Design Destroyer", time: "Lunes", lastMessage: "En 2008, el artista Jon Rafman comenzó a recopilar...", isSticker: false },
        { name: "Day.", time: "1 Mayo 2025", lastMessage: "Se entusiasme tanto con el trabajo del curso que olvidé ...", isSticker: false },
        { name: "Jose", time: "12 Abril 2025", lastMessage: "Puede ser hoy o mañana por la tarde...", isSticker: false }
    ]
};

export function renderChat(): string {
    const template = Handlebars.compile(chatTemplateStr);
    return template(chatData);
}

export function initChatController(): void {
    const chatList = document.querySelector('.chat-list');
    const activeChatContainer = document.getElementById('active-chat-container');

    if (!chatList || !activeChatContainer) return;

    const convTemplate = Handlebars.compile(conversationTemplateStr);

    activeChatContainer.innerHTML = convTemplate({ isPlaceholder: true });

    chatList.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        const chatItem = target.closest('.chat-item');

        if (chatItem) {
            const chatName = chatItem.getAttribute('data-name');
            activeChatContainer.innerHTML = convTemplate({ 
                isPlaceholder: false, 
                name: chatName 
            });
        }
    });
}