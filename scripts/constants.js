/**
 * @file constants.js
 * @description Constantes globales para los scripts.
 */

const path = require("path");

// Campaña activa
const CAMPAIGN_PERIOD = "p10";
const CAMPAIGN_PERIOD_DATE = {
  startDate: "2025-09-19",
  endDate: "2025-10-16",
};

// Directorios base
const BASE_DIR = path.join(__dirname, "../");
const JSON_DIR = path.join(BASE_DIR, "jsons", CAMPAIGN_PERIOD);
const TXT_DIR = path.join(BASE_DIR, "txt", CAMPAIGN_PERIOD);

// Sponsors Directory
const SPONSORS = {
  OXXO_GAS: "OXXO GAS",
  COCA_COLA: "Coca Cola",
  SPIN: "Spin",
  TECATE: "TECATE",
  SOL_CLAMATO: "Sol Clamato",
  OXXO_CEL: "OXXO CEL",
};

// Importar los templates
const TEMPLATES = {
  ...require("../templates/coca-cola.json"),
  ...require("../templates/oxxo-gas.json"),
  ...require("../templates/spin.json"),
  ...require("../templates/tecate.json"),
  ...require("../templates/sol-clamato.json"),
  ...require("../templates/oxxo-cel.json"),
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

const TYPE_OF_CODES_MAPPER = {
  FILE: 'file',
  GENERATED: 'generated',
  GAS_VOUCHER: 'gas_voucher',
}


module.exports = {
  CAMPAIGN_PERIOD,
  CAMPAIGN_PERIOD_DATE,
  JSON_DIR,
  TXT_DIR,
  SPONSORS,
  TEMPLATES,
  DEFAULT_TEMPLATE,
  TYPE_OF_CODES_MAPPER,
};
