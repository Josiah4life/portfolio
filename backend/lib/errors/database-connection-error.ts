import { CustomError } from "./custom-error";

/**
 * Error thrown when a database connection or query fails.
 * Status code: 500 (Internal Server Error)
 */
export class DatabaseConnectionError extends CustomError {
  statusCode = 500;

  constructor(public message = "Service temporarily unavailable. Please try again shortly.") {
    super(message);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}
