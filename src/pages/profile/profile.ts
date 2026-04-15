import Handlebars from 'handlebars';
import profileTemplateStr from './profile.hbs?raw';
import './profile.css';

const profileData = {
    name: "Ivan",
    fields: [
        { label: "Correo electronico", value: "pochta@gmail.com" },
        { label: "Login", value: "ivanivanov" },
        { label: "Nombre", value: "Ivan" },
        { label: "Apellido", value: "Ivanov" },
        { label: "Nombre en el chat", value: "Ivan" },
        { label: "Telefono Celular", value: "+591 7654321" }
    ]
};

export function renderProfile(): string {
    const template = Handlebars.compile(profileTemplateStr);
    return template(profileData);
}