const fs = require("fs");
const { MongoClient } = require("mongodb");

// Configuración
const inputFilePath = `${__dirname}/codes-mapper.json`;
const BATCH_SIZE = 5000; // Tamaño del lote
const uri = "mongodb://ramses_delapena:Sl9F731sEZCfm9cABBQtKCzNZ@localhost:27018/locator?directConnection=true";
const dbName = "locator";
const collectionName = "campaign_boxes";

// Lista de valores permitidos para `prizeType`
const allowedPrizeTypes = [
  "OXXO_COUPON_ANDATTI",
  "OXXO_COUPON_CACAHUATES",
  "OXXO_COUPON_RUFLES",
  "OXXO_COUPON_VITAWA_1L",
];

// Función para dividir los datos en lotes
function splitIntoBatches(data, batchSize) {
  const batches = [];
  for (let i = 0; i < data.length; i += batchSize) {
    batches.push(data.slice(i, i + batchSize));
  }
  return batches;
}

// Función principal
async function updateSequentially() {
  const startTime = new Date();
  let totalMatchedCount = 0;
  let totalModifiedCount = 0;

  const client = new MongoClient(uri);

  try {
    // Conexión a MongoDB
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    console.log("Conectado a MongoDB");

    // Leer y parsear el archivo JSON
    console.time("Tiempo de lectura del JSON");
    const updates = JSON.parse(fs.readFileSync(inputFilePath, "utf8"));
    const entries = Object.entries(updates);
    console.timeEnd("Tiempo de lectura del JSON");

    console.log(`Total de actualizaciones: ${entries.length}`);

    // Buscar los registros que coincidan con el filtro
    console.time("Tiempo de búsqueda en MongoDB");
    const matchingDocuments = await collection
      .find({
        state: "OPEN",
        "prizeType": { $in: allowedPrizeTypes },
      })
      .toArray();
    console.timeEnd("Tiempo de búsqueda en MongoDB");

    console.log(`Total de documentos encontrados: ${matchingDocuments.length}`);

    // Filtrar y preparar las actualizaciones
    const updatesToApply = [];
    for (const doc of matchingDocuments) {
      const updatedPrizeCodes = doc.prize.prize_codes.map((code) =>
        updates[code] ? updates[code] : code
      );

      // Verificar si hubo cambios en los códigos
      if (JSON.stringify(updatedPrizeCodes) !== JSON.stringify(doc.prize.prize_codes)) {
        updatesToApply.push({
          filter: { _id: doc._id },
          update: { $set: { "prize.prize_codes": updatedPrizeCodes } },
        });
      }
    }

    console.log(`Total de actualizaciones a aplicar: ${updatesToApply.length}`);

    // Dividir las actualizaciones en lotes
    const batches = splitIntoBatches(updatesToApply, BATCH_SIZE);

    // Procesar los lotes secuencialmente
    console.time("Tiempo total de procesamiento");
    for (let i = 0; i < batches.length; i++) {
      const batch = batches[i];

      console.time(`Tiempo del lote ${i + 1}`);
      const bulkOps = batch.map(({ filter, update }) => ({
        updateOne: { filter, update },
      }));

      const result = await collection.bulkWrite(bulkOps);
      totalMatchedCount += batch.length;
      totalModifiedCount += result.modifiedCount;
      console.timeEnd(`Tiempo del lote ${i + 1}`);
      console.log(`Lote ${i + 1} procesado: ${result.modifiedCount} documentos actualizados`);

      // Mostrar progreso
      const progress = (((i + 1) / batches.length) * 100).toFixed(2);
      console.log(`Progreso: ${progress}% (${i + 1}/${batches.length} lotes completados)`);
    }
    console.timeEnd("Tiempo total de procesamiento");

    const endTime = new Date();
    const totalTime = (endTime - startTime) / 1000; // Convertir a segundos
    const minutes = Math.floor(totalTime / 60);
    const seconds = Math.floor(totalTime % 60);

    console.log("\n========================================");
    console.log("📊 RESUMEN DE LA OPERACIÓN");
    console.log("========================================");
    console.log(`🕐 Hora de inicio: ${startTime.toLocaleString()}`);
    console.log(`🕐 Hora de fin: ${endTime.toLocaleString()}`);
    console.log(`⏱️ Tiempo total: ${minutes} minutos y ${seconds} segundos`);
    console.log(`📝 Total de registros a actualizar (JSON): ${entries.length.toLocaleString("en-US")}`);
    console.log(`🔍 Total de registros encontrados (DB): ${totalMatchedCount.toLocaleString("en-US")}`);
    console.log(`✅ Total de registros actualizados (DB): ${totalModifiedCount.toLocaleString("en-US")}`);
    console.log("========================================\n");

    console.log("Actualización completada.");
  } catch (error) {
    console.error("Error durante la ejecución:", error);
  } finally {
    await client.close();
    console.log("Conexión cerrada.");
  }
}

// Ejecutar la función
updateSequentially();