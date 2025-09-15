const fs = require("fs");
const path = require("path");

const {
  TEMPLATES,
  DEFAULT_TEMPLATE,
  TXT_DIR,
  JSON_DIR,
  SPONSORS,
  TYPE_OF_CODES_MAPPER
} = require("./constants");

const { SPONSOR_FILES_MAPPER } = require('./sponsors-mapper-production')

// Borrar todos los directorios de sponsors en JSON_DIR antes de procesar
if (fs.existsSync(JSON_DIR)) {
  fs.readdirSync(JSON_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .forEach(dirent => {
      const sponsorDir = path.join(JSON_DIR, dirent.name);
      fs.rmSync(sponsorDir, { recursive: true, force: true });
    });
}

// Eliminar inputDirs y files, ahora iteramos SPONSOR_FILES_MAPPER
Object.entries(SPONSOR_FILES_MAPPER).forEach(([sponsorName, templatesMap]) => {
  console.log(`\n📂 Procesando archivos para el sponsor: ${sponsorName}`);
  console.log("========================================");

  let totalCodes = 0;
  const summary = [];

  Object.entries(templatesMap).forEach(([templateName, config]) => {
    // Si el valor es string, es un templateName antiguo, saltar
    if (typeof config === "string") return;

    const template = TEMPLATES[templateName] || DEFAULT_TEMPLATE;
    let codes = [];

    switch (config.type) {
      case TYPE_OF_CODES_MAPPER.GENERATED: {
        const { prefix, total, digits } = config.generated;
        for (let i = 1; i <= total; i++) {
          codes.push(
            prefix + String(i).padStart(digits, "0")
          );
        }
        codes = codes.map(code => ({ ticketDetails: null, code }));
        break;
      }
      case TYPE_OF_CODES_MAPPER.FILE: {
        const inputDir = path.join(TXT_DIR, sponsorName);
        const filePath = path.join(inputDir, config.file_name);
        if (!fs.existsSync(filePath)) {
          console.warn(`⚠️ No existe el archivo: ${filePath}`);
          return;
        }
        const rawData = fs.readFileSync(filePath, "utf-8");
        codes = rawData
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => line.length > 0)
          .map(code => ({ ticketDetails: null, code }));
        break;
      }
      case TYPE_OF_CODES_MAPPER.GAS_VOUCHER: {
        const inputDir = path.join(TXT_DIR, sponsorName);
        const filePath = path.join(inputDir, config.file_name);
        if (!fs.existsSync(filePath)) {
          console.warn(`⚠️ No existe el archivo: ${filePath}`);
          return;
        }
        const rawData = fs.readFileSync(filePath, "utf-8");
        codes = rawData
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => line.length > 0)
          .map((line) => line.split("|"))
          .filter(parts => parts.length === 3 && String(parts[2]) === String(config.value))
          .map(parts => ({
            ticketDetails: null,
            code: parts[1],
            backupCode: `${parts[0]} - NIP:1020`
          }));
        break;
      }
      default:
        // Otros tipos no soportados aún
        return;
    }

    totalCodes += codes.length;

    // Guardar resumen para este template
    summary.push({
      templateName,
      codes: codes.length.toLocaleString("en-US"),
      matchTemplate: templateName === template.name ? "✅" : "❌"
    });

    const output = {
      ...template,
      instances: codes,
    };

    const outputDir = path.join(JSON_DIR, sponsorName);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(outputDir, `${templateName}.json`);
    fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
  });


  console.table(summary);
  console.log(`\nTOTAL: 📊  ${totalCodes.toLocaleString("en-US")}\n`);
  console.log("========================================\n");
});
