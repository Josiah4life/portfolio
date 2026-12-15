/**
 * Abstract base class for all domain-specific application errors.
 * Ensures consistent serialization across Server Actions and API endpoints.
 */
export abstract class CustomError extends Error {
  abstract statusCode: number;

  constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }

  abstract serializeErrors(): { message: string; field?: string }[];
}
