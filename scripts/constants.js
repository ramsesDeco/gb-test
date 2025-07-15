/**
 * @file constants.js
 * @description Constantes globales para los scripts.
 */

const path = require("path");

// Campaña activa
const CAMPAIGN_PERIOD = "p8";
const CAMPAIGN_PERIOD_DATE = {
  startDate: "2025-07-18",
  endDate: "2025-08-21",
};

// Directorios base
const BASE_DIR = path.join(__dirname, "../");
const JSON_DIR = path.join(BASE_DIR, "jsons", CAMPAIGN_PERIOD);
const TXT_DIR = path.join(BASE_DIR, "txt", CAMPAIGN_PERIOD);

// Sponsors
const SPONSORS = {
  OXXO_GAS: "OXXO GAS",
  COCA_COLA: "Coca Cola",
  SPIN: "Spin",
  TECATE: "TECATE",
};

// Importar los templates
const TEMPLATES = {
  ...require("../templates/coca-cola.json"),
  ...require("../templates/oxxo-gas.json"),
  ...require("../templates/spin.json"),
  ...require("../templates/tecate.json"),
};

const DEFAULT_TEMPLATE = {
  company: "default",
  fullDescription: "default",
  sponsor: "default",
  prizeDetails: "default",
  state: "Nationwide",
  prizeItem: "default",
  spinPremiaPoints: 0,
  golden: false,
  qr: false,
};

module.exports = {
  CAMPAIGN_PERIOD,
  CAMPAIGN_PERIOD_DATE,
  JSON_DIR,
  TXT_DIR,
  SPONSORS,
  TEMPLATES,
  DEFAULT_TEMPLATE,
};
