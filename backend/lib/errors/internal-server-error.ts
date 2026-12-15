import { CustomError } from "./custom-error";

export class InternalServerError extends CustomError {
  statusCode = 500;

  constructor(message = "An unexpected error occurred. Please try again.") {
    super(message);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}
