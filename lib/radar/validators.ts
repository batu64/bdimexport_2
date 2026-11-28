// Deterministik Matematiksel Doğrulama Motorları (USCC Mod-31, VKN Mod-10, TCKN, INN Mod-11, ISO 13616 IBAN Mod-97, ACS CAS Mod-10, EINECS Mod-11)

const USCC_ALPHABET = "0123456789ABCDEFGHJKLMNPQRTUWXY";
const USCC_WEIGHTS = [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28];

export interface UsccCheckResult {
  validFormat: boolean;
  validChecksum: boolean;
  expectedCheckChar?: string;
  entityPrefix?: string;
  entityTypeCode?: "company" | "individual_workshop" | "cooperative" | "ngo_or_other";
  provinceCode?: string;
  cityCode?: string;
  districtCode?: string;
}

export function verifyChinaUscc(raw: string): UsccCheckResult {
  const code = raw.trim().toUpperCase().replace(/[\s-]+/g, "");
  if (code.length !== 18) {
    return { validFormat: false, validChecksum: false };
  }
  for (let i = 0; i < 18; i++) {
    if (!USCC_ALPHABET.includes(code[i])) {
      return { validFormat: false, validChecksum: false };
    }
  }
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    sum += USCC_ALPHABET.indexOf(code[i]) * USCC_WEIGHTS[i];
  }
  const rem = (31 - (sum % 31)) % 31;
  const expectedCheckChar = USCC_ALPHABET[rem];
  const prefix = code.slice(0, 2);
  let entityTypeCode: UsccCheckResult["entityTypeCode"] = "ngo_or_other";
  if (prefix === "91") entityTypeCode = "company";
  else if (prefix === "92") entityTypeCode = "individual_workshop";
  else if (prefix === "93") entityTypeCode = "cooperative";

  const districtCode = code.slice(2, 8);
  const cityCode = `${districtCode.slice(0, 4)}00`;
  const provinceCode = `${districtCode.slice(0, 2)}0000`;

  return {
    validFormat: true,
    validChecksum: code[17] === expectedCheckChar,
    expectedCheckChar,
    entityPrefix: prefix,
    entityTypeCode,
    provinceCode,
    cityCode,
    districtCode,
  };
}

export function verifyTurkishVkn(raw: string): boolean {
  const vkn = raw.trim().replace(/\s+/g, "");
  if (!/^\d{10}$/.test(vkn)) return false;
  const d = vkn.split("").map(Number);
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const tmp = (d[i] + (9 - i)) % 10;
    let v = (tmp * Math.pow(2, 9 - i)) % 9;
    if (tmp !== 0 && v === 0) v = 9;
    sum += v;
  }
  const check = (10 - (sum % 10)) % 10;
  return d[9] === check;
}

export function verifyTurkishTckn(raw: string): boolean {
  const tc = raw.trim().replace(/\s+/g, "");
  if (!/^[1-9]\d{10}$/.test(tc)) return false;
  const d = tc.split("").map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  const c10 = ((odd * 7 - even) % 10 + 10) % 10;
  const c11 = d.slice(0, 10).reduce((a, b) => a + b, 0) % 10;
  return d[9] === c10 && d[10] === c11;
}

export function verifyRussianInn(raw: string): boolean {
  const inn = raw.trim().replace(/\s+/g, "");
  if (!/^\d{10}$|^\d{12}$/.test(inn)) return false;
  const d = inn.split("").map(Number);
  if (d.length === 10) {
    const w = [2, 4, 10, 3, 5, 9, 4, 6, 8];
    const c = (w.reduce((acc, k, idx) => acc + k * d[idx], 0) % 11) % 10;
    return d[9] === c;
  }
  const w1 = [7, 2, 4, 10, 3, 5, 9, 4, 6, 8];
  const w2 = [3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8];
  const c1 = (w1.reduce((acc, k, idx) => acc + k * d[idx], 0) % 11) % 10;
  const c2 = (w2.reduce((acc, k, idx) => acc + k * d[idx], 0) % 11) % 10;
  return d[10] === c1 && d[11] === c2;
}

export function verifyIbanMod97(raw: string): { normalized: string; countryCode: string; validMod97: boolean } {
  const normalized = raw.trim().toUpperCase().replace(/[\s-]+/g, "");
  const countryCode = normalized.slice(0, 2);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(normalized)) {
    return { normalized, countryCode, validMod97: false };
  }
  const rearranged = normalized.slice(4) + normalized.slice(0, 4);
  let numeric = "";
  for (let i = 0; i < rearranged.length; i++) {
    const ch = rearranged.charCodeAt(i);
    if (ch >= 65 && ch <= 90) numeric += String(ch - 55);
    else numeric += rearranged[i];
  }
  let rem = 0;
  for (let i = 0; i < numeric.length; i++) {
    rem = (rem * 10 + Number(numeric[i])) % 97;
  }
  return { normalized, countryCode, validMod97: rem === 1 };
}

export function verifyCasMod10(raw: string): { normalized: string; validFormat: boolean; validChecksum: boolean } {
  const normalized = raw.trim().replace(/\s+/g, "");
  const m = normalized.match(/^(\d{2,7})-(\d{2})-(\d)$/);
  if (!m) return { normalized, validFormat: false, validChecksum: false };
  const digits = m[1] + m[2];
  const check = Number(m[3]);
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    const d = Number(digits[digits.length - 1 - i]);
    sum += d * (i + 1);
  }
  return { normalized, validFormat: true, validChecksum: sum % 10 === check };
}

export function verifyEcMod11(raw: string): { normalized: string; validFormat: boolean; validChecksum: boolean } {
  const normalized = raw.trim().replace(/\s+/g, "");
  const m = normalized.match(/^(\d{3})-(\d{3})-(\d)$/);
  if (!m) return { normalized, validFormat: false, validChecksum: false };
  const digits = m[1] + m[2];
  const check = Number(m[3]);
  let sum = 0;
  for (let i = 0; i < 6; i++) {
    sum += Number(digits[i]) * (i + 1);
  }
  return { normalized, validFormat: true, validChecksum: sum % 11 === check };
}
