function escapeText(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n?|\n/g, "\\n")
    .replace(/[;,]/g, "\\$&");
}

// Continuation lines start with one space. Never split a UTF-8 character.
function fold(line) {
  const encoder = new TextEncoder();
  let result = "",
    bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (bytes + size > 75) {
      result += "\r\n ";
      bytes = 1;
    }
    result += char;
    bytes += size;
  }
  return result;
}

export function vCard({ name, role, email, portfolio }) {
  if (!name.trim() || !role.trim()) throw new Error("Missing profile data");
  const [given, ...family] = name.trim().split(/\s+/);
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeText(family.join(" "))};${escapeText(given)};;;`,
    "FN:" + escapeText(name),
    "TITLE:" + escapeText(role),
  ];
  if (email) {
    if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email))
      throw new Error("Invalid email");
    lines.push("EMAIL;TYPE=INTERNET:" + escapeText(email));
  }
  if (portfolio) {
    const url = new URL(portfolio);
    if (
      !["http:", "https:"].includes(url.protocol) ||
      /[\r\n]/.test(portfolio) ||
      url.username ||
      url.password
    )
      throw new Error("Invalid portfolio");
    lines.push("URL:" + url.href);
  }
  return [...lines, "END:VCARD", ""].map(fold).join("\r\n");
}

export function downloadContact(profile) {
  const link = document.createElement("a");
  link.download =
    (profile.name.trim().replace(/[^\p{L}\p{N}]+/gu, "-") || "contact") +
    ".vcf";
  const url = URL.createObjectURL(
    new Blob([vCard(profile)], { type: "text/vcard;charset=utf-8" }),
  );
  try {
    link.href = url;
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
