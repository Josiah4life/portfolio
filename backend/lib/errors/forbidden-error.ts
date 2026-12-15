import { CustomError } from "./custom-error";


/**
 * Error thrown when a user is authenticated but not allowed to access a resource.
 * Status code: 403 (Forbidden)
 */
export class ForbiddenError extends CustomError {
  statusCode = 403;

  constructor(message = "Forbidden. You do not have permission to perform this action.") {
    super(message);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}
