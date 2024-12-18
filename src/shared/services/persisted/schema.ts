import { z } from "zod";

const accountSchema = z.object({
  jwt: z.string().optional(),
});
export type PersistedAccount = z.infer<typeof accountSchema>;

const currentAccountSchema = accountSchema.extend({});
export type PersistedCurrentAccount = z.infer<typeof currentAccountSchema>;

const schema = z.object({
  session: z
    .object({
      jwt: z.string(),
    })
    .optional(),
});
export type Schema = z.infer<typeof schema>;

export const defaults: Schema = {
  session: undefined,
};

export function tryParse(rawData: string): Schema | undefined {
  let objData;
  try {
    objData = JSON.parse(rawData);
  } catch (e) {
    console.error("persisted state: failed to parse root state from storage", {
      message: e,
    });
  }
  if (!objData) {
    return undefined;
  }
  const parsed = schema.safeParse(objData);
  if (parsed.success) {
    return objData;
  } else {
    const errors =
      parsed.error?.errors?.map((e) => ({
        code: e.code,
        // @ts-ignore exists on some types
        expected: e?.expected,
        path: e.path?.join("."),
      })) || [];
    console.error(`persisted store: data failed validation on read`, {
      errors,
    });
    return undefined;
  }
}

export function tryStringify(value: Schema): string | undefined {
  try {
    schema.parse(value);
    return JSON.stringify(value);
  } catch (e) {
    console.error(`persisted state: failed stringifying root state`, {
      message: e,
    });
    return undefined;
  }
}
