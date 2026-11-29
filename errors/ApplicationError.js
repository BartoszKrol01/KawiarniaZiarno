export class ApplicationError extends Error {
    status;
    detail;

    constructor(status, message, detail) {
        super(message);
        this.name = 'ApplicationError';
        this.status = status;
        this.detail = detail;
    }
}
