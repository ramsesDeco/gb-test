### README

#### Descripción del Proyecto
Este proyecto está diseñado para gestionar la configuración de campañas promocionales mediante:
1. La transformación de archivos `.txt` en archivos `.json`.
2. La combinación de estos archivos en una configuración final.
3. La eliminación de códigos duplicados en caso de interrupciones durante la carga de datos.

---

### Requisitos y Configuración

#### 1. **Sponsors**
En el archivo [`constants.js`](scripts/constants.js), los sponsors deben mapearse con el nombre exacto de las carpetas o directorios donde se encuentran los archivos `.txt` y `.json`.

**Ejemplo:**
```javascript
const SPONSORS = {
  OXXO_GAS: "OXXO GAS",
  COCA_COLA: "Coca Cola Zero",
  SPIN: "Spin",
};
```
Aquí, `"OXXO GAS"`, `"Coca Cola Zero"` y `"Spin"` deben coincidir con los nombres de las carpetas en los directorios `p6`.

---

#### 2. **Templates**
Los templates definen la descripción y estructura de cada premio. Los archivos `.txt` deben incluir en su nombre el identificador del template que usarán para que el proceso sea automático.

**Ejemplo:**
Si el template se llama `SPIN_PREMIA_POINTS_500`, el archivo `.txt` debe contener `SPIN_PREMIA_POINTS_500` en su nombre, como `SPIN_PREMIA_POINTS_500-4500.txt`.

---

### Pasos para Ejecutar el Proyecto

#### 1. Transformar archivos `.txt` a `.json`
Ejecuta el script `transform-txt-to-json.js` para convertir los archivos `.txt` en archivos `.json` con el formato adecuado.

**Comando:**
```bash
node scripts/transform-txt-to-json.js
```

**Este script:**
- Lee los archivos `.txt` en las carpetas de cada sponsor.
- Busca el template correspondiente basado en el nombre del archivo.
- Genera un archivo `.json` para cada archivo `.txt`.

---

#### 2. Combinar archivos `.json` en una configuración final
Ejecuta el script `merge-campaings.js` para combinar todos los archivos `.json` generados en un único archivo de configuración final.

**Comando:**
```bash
node scripts/merge-campaings.js
```

**Este script:**
- Combina todos los archivos `.json` de las carpetas de cada sponsor.
- Genera un archivo final llamado `p6-prod-campaign.json` en el directorio `p6`.

---

#### 3. Eliminar códigos duplicados
Si la subida de información se ve interrumpida, usa el script `remove-duplicated-prize-code-in-csv-from-json.js` para filtrar o eliminar los códigos que ya se subieron.

**Comando:**
```bash
node scripts/remove-duplicated-prize-code-in-csv-from-json.js
```

**Este script:**
- Lee un archivo CSV con los códigos que ya se subieron.
- Filtra estos códigos del archivo de configuración inicial (`p6-prod-campaign.json`).
- Genera un nuevo archivo de configuración llamado `p6-prod-campaign-filtered.json` con los códigos restantes.

---

### Notas Importantes

#### Estructura de Carpetas
- Los archivos `.txt` deben estar organizados en carpetas por sponsor dentro de `p6`.
- Los archivos `.json` generados se guardarán en carpetas por sponsor dentro de `p6`.

#### Nombres de Archivos
Asegúrate de que los nombres de los archivos `.txt` incluyan el identificador del template correspondiente.

#### Orden de Ejecución
1. Ejecuta `transform-txt-to-json.js`.
2. Luego ejecuta `merge-campaings.js`.
3. Usa `remove-duplicated-prize-code-in-csv-from-json.js` solo si necesitas filtrar códigos ya subidos.

---

### Ejemplo de Flujo

#### Archivos `.txt` iniciales:
```
SPIN_PREMIA_POINTS_500-4500.txt
COCA_COLA_PROMO_2023-1000.txt
```

#### Ejecución de `transform-txt-to-json.js`:
Genera:
```
SPIN_PREMIA_POINTS_500-4500.json
COCA_COLA_PROMO_2023-1000.json
```

#### Ejecución de `merge-campaings.js`:
Genera:
```
p6-prod-campaign.json
```

#### Ejecución de `remove-duplicated-prize-code-in-csv-from-json.js` (si es necesario):
Genera:
```
p6-prod-campaign-filtered.json
```

Con esta guía, puedes gestionar de manera eficiente la configuración de campañas promocionales. 😊