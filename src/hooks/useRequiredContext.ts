import { use, type Context } from "react";

export function useRequiredContext<T>(context: Context<T | null>, name: string): T {
  const value = use(context);
  if (value === null) throw new Error(`${name} precisa estar dentro do seu Provider.`);
  return value;
}
