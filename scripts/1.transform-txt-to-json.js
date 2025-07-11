/**
 * @file transform-txt-to-json.js
 * @description Este script transforma los archivos .txt de códigos de premios en archivos .json para la configuración de campaña con el formato adecuado.
 */
const fs = require("fs");
const path = require("path");

const {
  TEMPLATES,
  DEFAULT_TEMPLATE,
  TXT_DIR,
  JSON_DIR,
  SPONSORS,
} = require("./constants");


var SPONSOR_FILES_MAPPER = {
  [SPONSORS.COCA_COLA]: {
    "1 Powerade 1lt y gratis Agua Ciel 2500.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_FREE_CIEL_WATER_600ML_BY_1_POWERADE_1L.name,
    "15% Coca Zero 144375.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_15_ZERO.name,
    "15% Sprite 61875.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_15_SPRITE.name,
    "20% Coca Zero 65625.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_20_ZERO.name,
    "20% Sprite 28125.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_20_SPRITE.name,
    "2x1 Leche saborizada 5000.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_2X1_FLAVORED_SANTA_CLARA_MILK_200ML.name,
    "2x1 Vitaminwater 2500.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_2X1_VITAWATER_2500ML.name,
    "2x1 flashlyte 3725.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_2X1_FLASHLYTE_SUERO_625ML.name,
    "2x40 Artds 20000.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_2X40_ARTDS_355ML.name,
    "30% Coca Zero 39375.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_30_ZERO.name,
    "30% Sprite 16875.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_30_SPRITE.name,
    "30% Variedad fuze tea 2500.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_30_FUZE_TEA.name,
    "30% Variedad leche 1lt 25000.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_30_STANTA_CLARA_MILK_1L.name,
    "30% flashlyte 25000.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_30_FLASHLYTE_SUERO.name,
    "3x2 Powerade 1lt 2500.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_3X2_POWERADE_1L.name,
    "50% Coca Zero 13125.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_50_ZERO.name,
    "50% Sprite 5625.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_DISCOUNT_50_SPRITE.name,
    "Apple watch 5.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_APPLE_WATCH.name,
    "Go Pro 12.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_GO_PRO.name,
    "Ipad 5.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_APPLE_IPAD.name,
    "Jugo variedades $15Cu 12500.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_JUICE_413M_FOR_15_MXN.name,
    "Leche saborizada $17Cu 25000.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_FLAVORED_MILK_250ML_FOR_17_MXN.name,
    "Monedero Adidas $5,000 - 30.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_ADIDAS_DIGITAL_WALLET_5000_MXN.name,
    "Monedero Liverpool $2000 - 15.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_LIVERPOOL_DIGITAL_WALLET_2000_MXN.name,
    "Play station portatil 2.txt": TEMPLATES.OXXO_COUPON_COCA_COLA_PHYSICAL_GIFT_PORTABLE_PLAYSTATION.name,
  },
  [SPONSORS.OXXO_GAS]: {},
  [SPONSORS.SPIN]: {},
  [SPONSORS.TECATE]: {},
}

// Obtener las rutas de los directorios de cada sponsor
const inputDirs = Object.values(SPONSORS).map((dir) => path.join(TXT_DIR, dir));

inputDirs.forEach((inputDir, index) => {
  const sponsorKey = Object.keys(SPONSORS)[index]; // Obtener la llave del sponsor (COCA_COLA, etc)
  const sponsorName = SPONSORS[sponsorKey]; // Obtener el valor del sponsor ("Coca Cola", etc)
  
  if (!fs.existsSync(inputDir)) {
    console.warn(
      `⚠️ El directorio para el sponsor "${sponsorName}" no existe: ${inputDir}`
    );
    return;
  }

  console.log(`\n📂 Procesando archivos para el sponsor: ${sponsorKey}`);
  console.log("========================================");

  const files = fs
    .readdirSync(inputDir)
    .filter((file) => file.endsWith(".txt"));

  let totalCodes = 0; // Inicializar contador de códigos

  files.forEach((file) => {
    const filePath = path.join(inputDir, file);
    const baseName = path.parse(file).name;
    
    // Obtener el template name del mapper usando la llave del sponsor
    const templateName = SPONSOR_FILES_MAPPER[sponsorName]?.[`${baseName}.txt`];
    if (!templateName) {
      console.warn(
        `⚠️ No se encontró un template para el archivo: ${file} en el sponsor: ${sponsorKey}`
      );
      return;
    }

    // Obtener el template correspondiente
    const template = TEMPLATES[templateName] || DEFAULT_TEMPLATE;

    const rawData = fs.readFileSync(filePath, "utf-8");
    let codes = rawData
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    totalCodes += codes.length;

    // Crear el output basado en el template
    const output = {
      ...template,
      instances: codes.map((code) => ({
        ticketDetails: null,
        code,
      })),
    };

    const outputDir = path.join(JSON_DIR, sponsorName);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Usar el nombre del template para el archivo de salida
    const outputPath = path.join(outputDir, `${templateName}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

    console.log("----------------------------------------");
    console.log(`   ➡️ Usando template: ${template.name}`);
    console.log(
      `   📊 Códigos procesados: ${codes.length.toLocaleString("en-US")}`
    );
    console.log(`   ✅ Archivo generado: ${baseName}.json`);
    console.log("----------------------------------------");
  });

  console.log(`📊 Total de códigos procesados para ${sponsorName}: ${totalCodes.toLocaleString("en-US")}`);
  console.log("========================================\n");
});
