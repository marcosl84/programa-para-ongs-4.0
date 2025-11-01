export class TemplateEngine {
    render(template, data) {
        return template.replace(/\{\{(\w+)\}\}/g, (match, key) => data[key] || '');
    }
}