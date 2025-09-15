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
  CAMPAIGN_PERIOD_DATE,
} = require("./constants");

const PRIZES_FOR_PERIOD = {
  p9: {
    [SPONSORS.OXXO_GAS]: [
      TEMPLATES.OXG_VOUCHER_25.name,
      TEMPLATES.OXG_VOUCHER_50.name,
      TEMPLATES.OXG_VOUCHER_100.name,
      TEMPLATES.OXG_VOUCHER_200.name,
      TEMPLATES.OXG_VOUCHER_500.name,
      TEMPLATES.OXG_VOUCHER_1000.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_5.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_10.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_15.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_25.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_50.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_100.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_150.name,
    ],
    [SPONSORS.SOL_CLAMATO]: [
      TEMPLATES.SOL_CLAMATO_EMPTY_RULE.name,
      TEMPLATES.SOL_CLAMATO_POINTS_20.name,
      TEMPLATES.SOL_CLAMATO_POINTS_200.name,
      TEMPLATES.SOL_CLAMATO_POINTS_3000.name,
      TEMPLATES.OXXO_COUPON_SOL_CLAMATO_2X1_473ML.name,
      TEMPLATES.OXXO_COUPON_SOL_CLAMATO_3X2_473ML.name,
      TEMPLATES.OXXO_COUPON_SOL_CLAMATO_4X3_473ML.name,
      TEMPLATES.OXXO_COUPON_SOL_CLAMATO_PHYSICAL_GIFT_AIRBNB_DIGITAL_WALLET_2500_MXN.name,
      TEMPLATES.OXXO_COUPON_SOL_CLAMATO_PHYSICAL_GIFT_AIRBNB_DIGITAL_WALLET_5000_MXN.name,
    ],
    [SPONSORS.OXXO_CEL]: [
      TEMPLATES.OXXO_CEL_EMPTY_RULE.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_BIOLEVE_500ML.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_COLD_ANDATTI.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_HOT_ANDATTI.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_CACAHUATES_BITZ.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_15_SMART_WATCH.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_30_MAXON_MX50_PHONE.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_30_MAXON_MX70_PHONE.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_50_MAXON_MX50_PHONE.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_50_MAXON_MX70_PHONE.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_MAXON_MX50_PHONE.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_MAXON_MX70_PHONE.name,
      TEMPLATES.OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_SMART_WATCH.name,
    ]
  },
  p10: {
    [SPONSORS.OXXO_GAS]: [
      TEMPLATES.OXG_VOUCHER_25.name,
      TEMPLATES.OXG_VOUCHER_50.name,
      TEMPLATES.OXG_VOUCHER_100.name,
      TEMPLATES.OXG_VOUCHER_200.name,
      TEMPLATES.OXG_VOUCHER_500.name,
      TEMPLATES.OXG_VOUCHER_1000.name,

      TEMPLATES.OXG_SPIN_PREMIA_POINTS_5.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_10.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_15.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_25.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_50.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_100.name,
      TEMPLATES.OXG_SPIN_PREMIA_POINTS_150.name,

      TEMPLATES.OXG_COUPON_ANDATTI_COLD_2X20MXN.name,
      TEMPLATES.OXG_COUPON_ANDATTI_HOT_2X20MXN.name,
      TEMPLATES.OXG_COUPON_ANDATTI_COLD_DISCOUNT_20.name,
      TEMPLATES.OXG_COUPON_ANDATTI_HOT_DISCOUNT_20.name,
      TEMPLATES.OXG_COUPON_ANDATTI_CYH_FOR_20MXN.name,
      TEMPLATES.OXG_COUPON_ANDATTI_CYH_FREE.name,
    ],
  }
}

const QA_CAMPAIGN_PRIZES = Object.entries(PRIZES_FOR_PERIOD[CAMPAIGN_PERIOD])
  .reduce((acc, [sponsor, prizes]) => {
    acc[sponsor] = prizes.reduce((sponsorAcc, prizeName) => {
      sponsorAcc[prizeName] = 10;
      return sponsorAcc;
    }, {});

    return acc;
  }, {});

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
      if (sponsor === SPONSORS.OXXO_GAS && template.company === 'OXG_VOUCHER') {
        instance.code = uuidv4().replace(/-/g, "").toUpperCase();
        instance.backupCode = uuidv4().replace(/-/g, "").slice(0, 9).toUpperCase().concat(' - NIP:1020');
      }

      return instance;

    });

    prizeTypeConfig.push({ ...template, instances });
  });
});

// Crear el archivo JSON final
const finalOutput = {
  name: `${CAMPAIGN_PERIOD} QA Campaign - ${uuidv4().replace(/-/g, "").slice(0, 9).toUpperCase()}`,
  startDate: CAMPAIGN_PERIOD_DATE.startDate,
  startDate: "2025-09-15",
  endDate: CAMPAIGN_PERIOD_DATE.endDate,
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
