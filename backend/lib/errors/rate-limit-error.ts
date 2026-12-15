import { CustomError } from "./custom-error";


/**
 * HTTP 429 Too Many Request indicates that the user or client has sent too many requests in a given
 * amount of time "rate limiting"
 */
export class RateLimitError extends CustomError {
  statusCode = 429;

  constructor(public message = "Too many requests. Please try again later.") {
    super(message);
  }

  serializeErrors() {
    return [{ message: this.message }];
  }
}
