/**
 * @file merge-campaings.js
 * @description este script combina los JSONs de las campañas para genera el archivo JSON final de configuración de campaña.
 */

const fs = require("fs");
const path = require("path");
const {
  JSON_DIR,
  SPONSORS,
  CAMPAIGN_PERIOD,
  CAMPAIGN_PERIOD_DATE,
} = require("./constants");

const inputDirs = Object.values(SPONSORS)
  .map((dir) => path.join(JSON_DIR, dir))
  .filter((dirPath) => fs.existsSync(dirPath));

function loadJsonsFromDirectory(dirPath) {
  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith(".json"));

  return files
    .map((file) => {
      const filePath = path.join(dirPath, file);
      const content = fs.readFileSync(filePath, "utf-8");
      try {
        return JSON.parse(content);
      } catch (err) {
        console.error(`❌ Error al parsear ${filePath}: ${err.message}`);
        return null;
      }
    })
    .filter(Boolean);
}

let allPrizeConfigs = [];
inputDirs.forEach((dir) => {
  const configs = loadJsonsFromDirectory(dir);
  allPrizeConfigs = allPrizeConfigs.concat(configs);
});

const finalOutput = {
  name: `${CAMPAIGN_PERIOD}-2025 Prod campaign`,
  startDate: CAMPAIGN_PERIOD_DATE.startDate,
  endDate: CAMPAIGN_PERIOD_DATE.endDate,
  allowedStations: [],
  prizeTypeConfig: allPrizeConfigs,
  nationWide: true,
};

const outputPath = path.join(JSON_DIR, `${CAMPAIGN_PERIOD}-2025-prod-campaign.json`);
fs.writeFileSync(outputPath, JSON.stringify(finalOutput, null, 2));

console.log(
  `✅ Archivo generado con ${allPrizeConfigs.length} bloques de configuración en "prizeTypeConfig".`
);
