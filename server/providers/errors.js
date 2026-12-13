export class DomainSearchError extends Error {
  constructor(code, message, statusCode = 500) {
    super(message);
    this.name = "DomainSearchError";
    this.code = code;
    this.statusCode = statusCode;
  }
}
