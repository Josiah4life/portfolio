import { CustomError } from "./custom-error";


/**
 * Error thrown when a user not regonized as authorized tries to access a resource that requires authorization.
 * Status code: 401 (Unauthorized)
 */
export class NotAuthorizedError extends CustomError {
  statusCode = 401;

  constructor(message = "Not authorized. Please log in to continue.") {
    super(message);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}
