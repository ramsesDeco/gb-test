/**
 * @file generate-qa-campaign.js
 * @description Genera un archivo JSON de configuración de campaña para QA basado en premios definidos.
 */

const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const {
  JSON_DIR,
  SPONSORS,
  CAMPAIGN_PERIOD,
  TEMPLATES,
  DEFAULT_TEMPLATE,
} = require("./constants");

const QA_CAMPAIGN_PRIZES = {
  // [SPONSORS.SPIN]: {
  //   SPIN_PREMIA_EMPTY_RULE: 5,
  //   OXXO_COUPON_SPIN_PREMIA_2X1_HORMIGUITAS_INDY: 5,
  //   OXXO_COUPON_SPIN_PREMIA_DISCOUNT_30_GALLETAS_CRACKETS: 5,
  //   OXXO_COUPON_SPIN_PREMIA_DISCOUNT_35_CARLOS_V: 5,
  //   OXXO_COUPON_SPIN_PREMIA_DISCOUNT_50_REBANADAS_BIMBO: 5,
  //   OXXO_COUPON_VITAWA_1L: 5,
  //   OXXO_COUPON_CACAHUATES: 5,
  //   OXXO_COUPON_ANDATTI: 5,
  //   OXXO_COUPON_COLA_3L: 5,
  //   OXXO_COUPON_COLA_600ML: 5,
  //   OXXO_COUPON_PASTELITO: 5,
  //   OXXO_COUPON_RUFLES: 5,
  //   SPIN_PREMIA_POINTS_40: 5,
  //   SPIN_PREMIA_POINTS_50: 5,
  //   SPIN_PREMIA_POINTS_100: 5,
  //   SPIN_PREMIA_POINTS_500: 5,
  //   SPIN_PREMIA_POINTS_1000: 5,
  //   SPIN_PREMIA_POINTS_2000: 5,
  // },
  [SPONSORS.OXXO_GAS]: {
    OXG_VOUCHER_25: 5,
    OXG_VOUCHER_50: 5,
    OXG_VOUCHER_100: 5,
    OXG_VOUCHER_200: 5,
    OXG_VOUCHER_500: 5,
    OXG_VOUCHER_1000: 5,
    OXG_SPIN_PREMIA_POINTS_5: 5,
    OXG_SPIN_PREMIA_POINTS_10: 5,
    OXG_SPIN_PREMIA_POINTS_15: 5,
    OXG_SPIN_PREMIA_POINTS_25: 5,
    OXG_SPIN_PREMIA_POINTS_50: 5,
    OXG_SPIN_PREMIA_POINTS_100: 5,
    OXG_SPIN_PREMIA_POINTS_150: 5,
    OXG_SPIN_PREMIA_POINTS_1000: 5,
    OXG_SPIN_PREMIA_POINTS_2000: 5,
  },
  // [SPONSORS.COCA_COLA]: {
  //   OXXO_COUPON_COCA_COLA_FREE_CIEL_WATER_600ML_BY_1_POWERADE_1L: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_15_ZERO: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_15_SPRITE: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_20_ZERO: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_20_SPRITE: 5,
  //   OXXO_COUPON_COCA_COLA_2X1_FLAVORED_SANTA_CLARA_MILK_200ML: 5,
  //   OXXO_COUPON_COCA_COLA_2X1_VITAWATER_2500ML: 5,
  //   OXXO_COUPON_COCA_COLA_2X1_FLASHLYTE_SUERO_625ML: 5,
  //   OXXO_COUPON_COCA_COLA_2X40_ARTDS_355ML: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_30_ZERO: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_30_SPRITE: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_30_FUZE_TEA: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_30_STANTA_CLARA_MILK_1L: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_30_FLASHLYTE_SUERO: 5,
  //   OXXO_COUPON_COCA_COLA_3X2_POWERADE_1L: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_50_ZERO: 5,
  //   OXXO_COUPON_COCA_COLA_DISCOUNT_50_SPRITE: 5,
  //   OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_APPLE_WATCH: 5,
  //   OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_GO_PRO: 5,
  //   OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_APPLE_IPAD: 5,
  //   OXXO_COUPON_COCA_COLA_JUICE_413M_FOR_15_MXN: 5,
  //   OXXO_COUPON_COCA_COLA_FLAVORED_MILK_250ML_FOR_17_MXN: 5,
  //   OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_ADIDAS_DIGITAL_WALLET_5000_MXN: 5,
  //   OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_LIVERPOOL_DIGITAL_WALLET_2000_MXN: 5,
  //   OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_PORTABLE_PLAYSTATION: 5
  // },
  // [SPONSORS.TECATE]: {
  //   TECATE_EMPTY_RULE: 5,
  //   OXXO_COUPON_TECATE_12_PACK_FOR_120_MXN: 5,
  //   OXXO_COUPON_TECATE_12_PACK_FOR_80_MXN: 5,
  //   OXXO_COUPON_TECATE_2X1_473ML: 5,
  //   OXXO_COUPON_TECATE_3X2_473ML: 5,
  //   TECATE_SPIN_PREMIA_POINTS_20: 5,
  //   TECATE_SPIN_PREMIA_POINTS_40: 5,
  //   TECATE_SPIN_PREMIA_POINTS_200: 5,
  //   TECATE_SPIN_PREMIA_POINTS_3000: 5,
  // },
  [SPONSORS.SOL_CLAMATO]: {
    SOL_CLAMATO_EMPTY_RULE: 5,
    SOL_CLAMATO_POINTS_20: 5,
    SOL_CLAMATO_POINTS_200: 5,
    SOL_CLAMATO_POINTS_3000: 5,
    OXXO_COUPON_SOL_CLAMATO_2X1_473ML: 5,
    OXXO_COUPON_SOL_CLAMATO_3X2_473ML: 5,
    OXXO_COUPON_SOL_CLAMATO_4X3_473ML: 5,
    OXXO_COUPON_SOL_CLAMATO_PHYSICAL_GIFT_AIRBNB_DIGITAL_WALLET_2500_MXN: 5,
    OXXO_COUPON_SOL_CLAMATO_PHYSICAL_GIFT_AIRBNB_DIGITAL_WALLET_5000_MXN: 5,
  },
  [SPONSORS.OXXO_CEL]: {
    OXXO_CEL_EMPTY_RULE: 5,
    OXXO_COUPON_OXXO_CEL_FREE_BIOLEVE_500ML: 5,
    OXXO_COUPON_OXXO_CEL_FREE_COLD_ANDATTI_20OZ: 5,
    OXXO_COUPON_OXXO_CEL_FREE_HOT_ANDATTI_20OZ: 5,
    OXXO_COUPON_OXXO_CEL_FREE_CACAHUATES_BITZ: 5,
    OXXO_COUPON_OXXO_CEL_DISCOUNT_15_SMART_WATCH: 5,
    OXXO_COUPON_OXXO_CEL_DISCOUNT_30_MAXON_MX50_PHONE: 5,
    OXXO_COUPON_OXXO_CEL_DISCOUNT_30_MAXON_MX70_PHONE: 5,
    OXXO_COUPON_OXXO_CEL_DISCOUNT_50_MAXON_MX50_PHONE: 5,
    OXXO_COUPON_OXXO_CEL_DISCOUNT_50_MAXON_MX70_PHONE: 5,
    OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_MAXON_MX50_PHONE: 5,
    OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_MAXON_MX70_PHONE: 5,
    OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_SMART_WATCH: 5,
  },

};

// Generar configuración de premios
let prizeTypeConfig = [];
const generatedCodes = new Set(); // Usar un conjunto para garantizar unicidad

Object.entries(QA_CAMPAIGN_PRIZES).forEach(([sponsor, prizes]) => {
  Object.entries(prizes).forEach(([prizeName, quantity]) => {
    const template = TEMPLATES[prizeName] || {
      ...DEFAULT_TEMPLATE,
      name: prizeName,
      sponsor,
    };

    const instances = Array.from({ length: quantity }, () => {
      let code;
      do {
        code = uuidv4().replace(/-/g, "").slice(0, 9).toUpperCase();
      } while (generatedCodes.has(code)); // Asegurar que el código sea único
      generatedCodes.add(code); // Agregar el código al conjunto
      const instance = { ticketDetails: null, code };
      if (sponsor === SPONSORS.OXXO_GAS) {
        instance.code = uuidv4().replace(/-/g, "").toUpperCase();
        instance.backupCode = uuidv4().replace(/-/g, "").slice(0, 9).toUpperCase();
      }

      return instance;

    });

    prizeTypeConfig.push({ ...template, instances });
  });
});

// Crear el archivo JSON final
const finalOutput = {
  name: `QA Campaign - ${uuidv4().replace(/-/g, "").slice(0, 9).toUpperCase()}`,
  startDate: "2025-08-11",
  endDate: "2025-09-21",
  allowedStations: [],
  prizeTypeConfig,
  nationWide: true,
};

const outputPath = path.join(JSON_DIR, `${CAMPAIGN_PERIOD}-qa-campaign.json`);
fs.writeFileSync(outputPath, JSON.stringify(finalOutput, null, 2));

let totalCodes = 0;
prizeTypeConfig.forEach((prize) => {
  if (Array.isArray(prize.instances)) {
    totalCodes += prize.instances.length;
  }
});

console.log("\n===============================");
console.log(
  `✅ Archivo generado con ${prizeTypeConfig.length} bloques de configuración en "prizeTypeConfig".`
);
console.log("📊 Resumen de códigos generados:");
console.log(
  `   Total de códigos generados: ${totalCodes.toLocaleString("en-US")}`
);
console.log("===============================\n");
