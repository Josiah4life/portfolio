import { CustomError } from "./custom-error";


/**
 * HTTP 400 Bad Request indicates that the server cannot or will not process the 
 * request due to something perceived to be a client-side error 
 * (e.g., malformed request syntax, invalid request message framing, or
 * deceptive request routing).
 */
export class BadRequestError extends CustomError {
  statusCode = 400;

  constructor(public message: string) {
    super(message);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}
