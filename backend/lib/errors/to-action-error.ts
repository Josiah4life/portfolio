import { CustomError } from "./custom-error";

export type ActionErrorResult = {
  success: false;
  message: string;
  errors?: { message: string; field?: string }[];
};

/**
 * Converts any thrown error into a structured object for Server Actions.
 * - For CustomErrors: extracts the message and the optional field-level errors array.
 * - For unexpected crashes (Prisma, Node, TypeError): logs raw error to server and masks it.
 */
export function toActionError(
  error: unknown,
  fallbackMessage = "Something went wrong. Please try again later."
): ActionErrorResult {
  if (error instanceof CustomError) {
    const errors = error.serializeErrors();
    return {
      success: false,
      message: errors[0]?.message ?? fallbackMessage,
      errors,
    };
  }

  // For admin/dev diagnotics only
  console.error("[Action Security Filter - Unhandled Exception]:", error);

  // Never leak raw exception messages or database internals over the wire
  return {
    success: false,
    message: fallbackMessage,
  };
}

/**
 * Returns a single, clean error string for actions that return:
 * { success: false, error: string }
 */
export function getSanitizedErrorMessage(
  error: unknown,
  fallbackMessage = "An unexpected error occurred. Please try again."
): string {
  if (error instanceof CustomError) {
    const errors = error.serializeErrors();
    return errors[0]?.message || fallbackMessage;
  }

  console.error("[Action Security Filter - Unexpected Crash]:", error);
  return fallbackMessage;
}
