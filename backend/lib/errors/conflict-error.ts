import { CustomError } from "./custom-error";


/**
 * This means HTTP 409 Conflict "client-side error" indicationg that the request could not be
 * completed because it conflict with the current state of the target resource on the server.
 */
export class ConflictError extends CustomError {
  statusCode = 409;

  constructor(public message = "A conflict occurred with the current state of this resource.") {
    super(message);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}
