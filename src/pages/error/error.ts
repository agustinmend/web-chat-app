import Handlebars from 'handlebars';
import errorTemplateStr from './error.hbs?raw';
import './error.css';

interface ErrorPageData {
    code: string;
    message: string;
    linkText: string;
}

const template = Handlebars.compile(errorTemplateStr);

function renderErrorPage(data: ErrorPageData): string {
    return template(data);
}

export function render500(): string {
    return renderErrorPage({
        code: "500",
        message: "Ya lo estamos\nsolucionando",
        linkText: "Volver a los chats"
    });
}

export function render404(): string {
    return renderErrorPage({
        code: "404",
        message: "No llegamos a\nencontrar la página",
        linkText: "Volver a los chats"
    });
}