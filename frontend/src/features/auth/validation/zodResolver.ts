import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";
import type { ZodType, ZodTypeDef } from "zod";

/**
 * Local typed React Hook Form resolver using existing zod dependency
 * without adding unapproved @hookform/resolvers package.
 */
export function zodFormResolver<T extends FieldValues>(
  schema: ZodType<T, ZodTypeDef, T>
): Resolver<T> {
  return async (values) => {
    const parsed = schema.safeParse(values);
    if (parsed.success) {
      return { values: parsed.data, errors: {} };
    }

    const errors: FieldErrors<T> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in errors)) {
        (errors as Record<string, { type: string; message: string }>)[key] = {
          type: issue.code,
          message: issue.message,
        };
      }
    }

    return {
      values: {} as Record<string, never>,
      errors,
    };
  };
}
