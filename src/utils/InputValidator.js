// src/utils/InputValidator.js

function validateActivity(activity) {
  if (!activity || typeof activity !== "object") {
    throw new Error("Activity inválida: objeto em falta.");
  }

  if (!activity.type || typeof activity.type !== "string") {
    throw new Error("Activity inválida: campo 'type' em falta ou inválido.");
  }
}

function validateCode(code) {
  if (Array.isArray(code)) return;

  if (typeof code === "string") return;

  throw new Error("Código inválido: deve ser um array ou string.");
}

function normalizeCode(code) {
  if (Array.isArray(code)) return code;

  return code
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

module.exports = {
  validateActivity,
  validateCode,
  normalizeCode,
};
