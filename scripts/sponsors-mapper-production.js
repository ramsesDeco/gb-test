const {
  TEMPLATES,
  SPONSORS,
  TYPE_OF_CODES_MAPPER
} = require("./constants");

var SPONSOR_FILES_MAPPER_P9 = {
  [SPONSORS.OXXO_GAS]: {
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_5.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '5SPOXG',
        total: 87500,
        digits: 8, // ej: 00000001 or 00080750
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_10.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '10SPOXG',
        total: 98000,
        digits: 8, // ej: 00000001 or 00098000
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_15.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '15SPOXG',
        total: 94705,
        digits: 8, // ej: 00000001 or 00094705
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_25.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '25SPOXG',
        total: 50715,
        digits: 8, // ej: 00000001 or 00050715
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_50.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '50SPOXG',
        total: 10500,
        digits: 8, // ej: 00000001 or 00010500
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_100.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '100SPOXG',
        total: 3500,
        digits: 8, // ej: 00000001 or 00003500
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_150.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '150SPOXG',
        total: 1750,
        digits: 8, // ej: 00000001 or 00001750
      }
    },
    [TEMPLATES.OXG_VOUCHER_25.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales OXG 3330.txt',
      value: 25,
    },
    [TEMPLATES.OXG_VOUCHER_50.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales OXG 3330.txt',
      value: 50,
    },
    [TEMPLATES.OXG_VOUCHER_100.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales OXG 3330.txt',
      value: 100,
    },
    [TEMPLATES.OXG_VOUCHER_200.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales OXG 3330.txt',
      value: 200,
    },
    [TEMPLATES.OXG_VOUCHER_500.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales OXG 3330.txt',
      value: 500,
    },
    [TEMPLATES.OXG_VOUCHER_1000.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales OXG 3330.txt',
      value: 1000,
    }
  },
  [SPONSORS.SOL_CLAMATO]: {
    [TEMPLATES.SOL_CLAMATO_EMPTY_RULE.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: 'SOLNP',
        total: 4714,
        digits: 5, // ej: 00001 or 04715
      }
    },
    [TEMPLATES.SOL_CLAMATO_POINTS_20.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '20SPSOL',
        total: 10000,
        digits: 8, // ej: 00000001 or 00010000
      }
    },
    [TEMPLATES.SOL_CLAMATO_POINTS_200.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '200SPSOL',
        total: 100,
        digits: 8, // ej: 00000001 or 00000100
      }
    },
    [TEMPLATES.SOL_CLAMATO_POINTS_3000.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '3000SPSOL',
        total: 10,
        digits: 8, // ej: 00000001 or 00000010
      }
    },
    [TEMPLATES.OXXO_COUPON_SOL_CLAMATO_2X1_473ML.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '2x1 Sol Clamato 473ml 6000.txt',
    },
    [TEMPLATES.OXXO_COUPON_SOL_CLAMATO_3X2_473ML.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '3x2 Sol Clamato 473ml 11000.txt',
    },
    [TEMPLATES.OXXO_COUPON_SOL_CLAMATO_4X3_473ML.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '4x3 Sol Clamato 473ml 18000.txt',
    },
    [TEMPLATES.OXXO_COUPON_SOL_CLAMATO_PHYSICAL_GIFT_AIRBNB_DIGITAL_WALLET_2500_MXN.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Monedero Airbnb 2.5k 111.txt',
    },
    [TEMPLATES.OXXO_COUPON_SOL_CLAMATO_PHYSICAL_GIFT_AIRBNB_DIGITAL_WALLET_5000_MXN.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Monedero Airbnb 5k 65.txt',
    },
  },
  [SPONSORS.OXXO_CEL]: {
    [TEMPLATES.OXXO_CEL_EMPTY_RULE.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: 'OXXO_CEL_NP',
        total: 8000,
        digits: 5, // ej: 00001 or 04715
      }
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_BIOLEVE_500ML.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Gratis Agua Bioleve 500ml 2000.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_COLD_ANDATTI.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Gratis Andatti Frio Vainilla 16oz 500.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_HOT_ANDATTI.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Gratis Andatti americano regular 160oz 1000.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_FREE_CACAHUATES_BITZ.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Gratis Cacahuates bitz 2500.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_15_SMART_WATCH.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '15% off SmartWatch 20000.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_30_MAXON_MX50_PHONE.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '30% Maxon MX50 60000.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_30_MAXON_MX70_PHONE.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '30% off Maxon MX70 500.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_50_MAXON_MX50_PHONE.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '50% Maxon MX50 200.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_DISCOUNT_50_MAXON_MX70_PHONE.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: '50% off Maxon MX70 200.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_MAXON_MX50_PHONE.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Free Maxon MX50 60.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_MAXON_MX70_PHONE.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Free Maxon MX70 20.txt',
    },
    [TEMPLATES.OXXO_COUPON_OXXO_CEL_PHYSICAL_GIFT_SMART_WATCH.name]: {
      type: TYPE_OF_CODES_MAPPER.FILE,
      file_name: 'Free SmartWatch 20.txt',
    },
  },
}

var SPONSOR_FILES_MAPPER = {
  [SPONSORS.OXXO_GAS]: {
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_5.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '5SPOXG',
        total: 52510,
        digits: 8, // ej: 00000001 or 00080750
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_10.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '10SPOXG',
        total: 87500,
        digits: 8, // ej: 00000001 or 00098000
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_15.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '15SPOXG',
        total: 87500,
        digits: 8, // ej: 00000001 or 00094705
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_25.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '25SPOXG',
        total: 47320,
        digits: 8, // ej: 00000001 or 00050715
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_50.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '50SPOXG',
        total: 10500,
        digits: 8, // ej: 00000001 or 00010500
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_100.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '100SPOXG',
        total: 3500,
        digits: 8, // ej: 00000001 or 00003500
      }
    },
    [TEMPLATES.OXG_SPIN_PREMIA_POINTS_150.name]: {
      type: TYPE_OF_CODES_MAPPER.GENERATED,
      generated: {
        prefix: '150SPOXG',
        total: 1750,
        digits: 8, // ej: 00000001 or 00001750
      }
    },
    [TEMPLATES.OXG_VOUCHER_25.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales GoldelBox 28-08-2025.txt',
      value: 25,
    },
    [TEMPLATES.OXG_VOUCHER_50.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales GoldelBox 28-08-2025.txt',
      value: 50,
    },
    [TEMPLATES.OXG_VOUCHER_100.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales GoldelBox 28-08-2025.txt',
      value: 100,
    },
    [TEMPLATES.OXG_VOUCHER_200.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales GoldelBox 28-08-2025.txt',
      value: 200,
    },
    [TEMPLATES.OXG_VOUCHER_500.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales GoldelBox 28-08-2025.txt',
      value: 500,
    },
    [TEMPLATES.OXG_VOUCHER_1000.name]: {
      type: TYPE_OF_CODES_MAPPER.GAS_VOUCHER,
      file_name: 'Vales GoldelBox 28-08-2025.txt',
      value: 1000,
    }
  },
}

module.exports = { SPONSOR_FILES_MAPPER };
