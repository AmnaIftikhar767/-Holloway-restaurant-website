// Small helpers to clean and check form input on the server

export function text(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isPhone(value: string) {
  return value.replace(/\D/g, "").length >= 7;
}

export function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}
