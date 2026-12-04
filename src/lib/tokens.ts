import { customAlphabet } from "nanoid";

// Alfabeto legible sin caracteres confusos (sin 0, O, I, 1)
const nanoid = customAlphabet("23456789ABCDEFGHJKLMNPQRSTUVWXYZ", 4);

/** Genera un identificador interno único para órdenes de trabajo */
export function generatePublicToken(): string {
  return `TJ-${nanoid()}-${nanoid()}`;
}
