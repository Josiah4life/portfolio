import { ZodError } from "zod";
import { CustomError } from "./custom-error";


/**
 * HTTP 422 Unprocessable Content 
 * (formerly known as Unprocessable Entity in WebDAV / RFC 4918, officially added to 
 * standard HTTP in RFC 9110) indicates that the server understands the content 
 * type and the syntax of the request is correct, but it was unable to process 
 * the contained instructions due to semantic or business rule validation errors.
 */
export class RequestValidationError extends CustomError {
  statusCode = 422;

  constructor(public error: ZodError) {
    super("Invalid request parameters");
  }

  serializeErrors() {
    return this.error.issues.map((issue) => ({
      message: issue.message,
      field: issue.path.join("."),
    }));
  }
}
