// ฐานข้อมูลราคากลาง Unicity Thailand (Order Form SEPTEMBER 2026 Rev 1 × Product Catalog Sep 2026)
// สำหรับโปรแกรมคำนวณราคาต่อหน่วยและต้นทุนแบ่งขายหน้างานใน “หนังสือคลังความรู้พี่ดาว”
// อัปเดต: 18 ธันวาคม 2026 — ตรวจทานตัวเลขตรงจากใบ Order Form และแค็ตตาล็อกต้นฉบับ 100%

window.DAO_PRICE_DATA = {
  meta: {
    title: "เครื่องคิดเลขต้นทุนแบ่งซอง & ราคากลาง Unicity (Sep 2026 Rev 1)",
    orderFormRef: "Business Associate ORDER FORM - THAILAND · SEPTEMBER 2026 Rev 1",
    catalogRef: "Unicity Product Catalog Sep 2026 (42 หน้า)",
    updatedAt: "18 ธันวาคม 2026",
    priceAlert: "หมายเหตุตรวจพบจุดอัปเดต: Soy Protein Beverage (รหัส 30268) ในใบ Order Form Sep 2026 Rev 1 ปรับราคาส่งเป็น 1,480 บาท (จากเดิมในแค็ตตาล็อกพิมพ์ 1,410 บาท) — ระบบนี้ยึดราคาส่ง 1,480 บาทตามใบ Order Form ล่าสุดเป็นหลักค่ะ"
  },

  presets: [
    {
      id: "preset-fg-5",
      label: "⚡ Feel Great 5 วัน (S 5 + Unimate 5)",
      desc: "ชุดแบ่งลองยอดฮิต 5 ซองคู่",
      lines: [
        { code: "24288", qty: 5, mode: "unit" },
        { code: "34275", qty: 5, mode: "unit" }
      ]
    },
    {
      id: "preset-fg-7",
      label: "⚡ Feel Great 7 วัน (S 14 + Unimate 7)",
      desc: "ชุดลอง 1 สัปดาห์เต็ม (S วันละ 2 ซอง · Unimate วันละ 1 ซอง)",
      lines: [
        { code: "24288", qty: 14, mode: "unit" },
        { code: "34275", qty: 7, mode: "unit" }
      ]
    },
    {
      id: "preset-fg-10",
      label: "⚡ Feel Great 10 วัน (S 20 + Unimate 10)",
      desc: "ชุดลอง 10 วัน (1 กล่องเล็ก Unimate + S 20 ซอง)",
      lines: [
        { code: "24288", qty: 20, mode: "unit" },
        { code: "34275", qty: 10, mode: "unit" }
      ]
    },
    {
      id: "preset-lc-5",
      label: "⚡ LC แบ่งลอง 5 ซอง",
      desc: "แอลซี 5 ซอง (จากกล่อง 20 ซอง · 2,200 บ.)",
      lines: [
        { code: "26250", qty: 5, mode: "unit" }
      ]
    },
    {
      id: "preset-fg-1m",
      label: "📦 Feel Great เต็มเดือน (S 1 + Unimate 1 กล่อง)",
      desc: "ชุดมาตรฐาน 1 เดือนเต็ม",
      lines: [
        { code: "24288", qty: 1, mode: "pack" },
        { code: "34275", qty: 1, mode: "pack" }
      ]
    }
  ],

  items: [
    {
      code: "24288",
      name: "Bios Life S",
      thName: "ไบออส ไลฟ์ เอส (60 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "60 pkts",
      unitsPerPack: 60,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 50,
      wholesale: 3470,
      retail: 4338,
      popular: true,
      note: "1 กล่อง = 60 ซอง (7.25 ก./ซอง)"
    },
    {
      code: "34275",
      name: "Unimate Lemon Flavored Mate",
      thName: "ยูนิเมต เลมอน เฟลเวอร์ เมท (30 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "30 pkts",
      unitsPerPack: 30,
      unitName: "ซอง",
      packName: "ชุด (3 กล่องเล็ก)",
      pv: 51,
      wholesale: 3920,
      retail: 4900,
      popular: true,
      note: "1 ชุด = 30 ซอง (10 ซอง × 3 กล่องเล็ก)"
    },
    {
      code: "26250",
      name: "LC",
      thName: "แอลซี กลิ่นวานิลลา (20 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "20 pkts",
      unitsPerPack: 20,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 25,
      wholesale: 2200,
      retail: 2750,
      popular: true,
      note: "1 กล่อง = 20 ซอง (30 ก./ซอง)"
    },
    {
      code: "25735",
      name: "Bios Life E",
      thName: "ไบออส ไลฟ์ อี (30 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "30 pkts",
      unitsPerPack: 30,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 35,
      wholesale: 2510,
      retail: 3138,
      popular: true,
      note: "1 กล่อง = 30 ซอง (9 ก./ซอง)"
    },
    {
      code: "23256",
      name: "Bios Life C",
      thName: "ไบออส ไลฟ์ ซี (60 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "60 pkts",
      unitsPerPack: 60,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 50,
      wholesale: 3600,
      retail: 4500,
      popular: true,
      note: "1 กล่อง = 60 ซอง (6.5 ก./ซอง)"
    },
    {
      code: "36054",
      name: "Omega Life 3",
      thName: "โอเมก้า ไลฟ์ 3 (120 ซอฟเจล)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "120 ct",
      unitsPerPack: 120,
      unitName: "ซอฟเจล",
      packName: "ขวด",
      pv: 18,
      wholesale: 1680,
      retail: 2100,
      popular: true,
      note: "1 ขวด = 120 ซอฟเจล (ทานวันละ 2 ซอฟเจล = 60 วัน)"
    },
    {
      code: "37197",
      name: "Probionic X",
      thName: "โปรไบโอนิค เอ็กซ์ (30 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "30 pkts",
      unitsPerPack: 30,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 16,
      wholesale: 1350,
      retail: 1688,
      popular: true,
      note: "1 กล่อง = 30 ซอง (2 ก./ซอง)"
    },
    {
      code: "36173",
      name: "Bio-C",
      thName: "ไบโอ-ซี (60 เม็ด)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "60 ct",
      unitsPerPack: 60,
      unitName: "เม็ด",
      packName: "ขวด",
      pv: 10,
      wholesale: 980,
      retail: 1225,
      popular: false,
      note: "1 ขวด = 60 เม็ด (ทานวันละ 2 เม็ด = 30 วัน)"
    },
    {
      code: "19852",
      name: "Bioreishi Coffee",
      thName: "กาแฟไบโอรีชี่ กล่องน้ำตาล (20 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "20 pkts",
      unitsPerPack: 20,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 3,
      wholesale: 430,
      retail: 538,
      popular: false,
      note: "1 กล่อง = 20 ซอง (21 ก./ซอง)"
    },
    {
      code: "30334",
      name: "Bioreishi Coffee (VN Formula)",
      thName: "กาแฟไบโอรีชี่ สูตรเวียดนาม กล่องน้ำเงิน (20 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "20 pkts",
      unitsPerPack: 20,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 3,
      wholesale: 410,
      retail: 513,
      popular: false,
      note: "1 กล่อง = 20 ซอง (21 ก./ซอง)"
    },
    {
      code: "27018",
      name: "Calcium Magnesium Plus",
      thName: "แคลเซียม แมกนีเซียม พลัส (210 กรัม)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "210 g",
      unitsPerPack: 30,
      unitName: "ช้อน (7 ก.)",
      packName: "กระปุก",
      pv: 8,
      wholesale: 1090,
      retail: 1363,
      popular: false,
      note: "210 กรัม ÷ 7 กรัม/ช้อน = 30 ช้อน"
    },
    {
      code: "21781",
      name: "ChloroSpirulina",
      thName: "คลอโรสไปรูลิน่า (60 เม็ด)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "60 ct",
      unitsPerPack: 60,
      unitName: "เม็ด",
      packName: "ขวด",
      pv: 14,
      wholesale: 1095,
      retail: 1369,
      popular: false,
      note: "1 ขวด = 60 เม็ด"
    },
    {
      code: "28168",
      name: "Colla Flex",
      thName: "คอลลา เฟล็กซ์ (30 แคปซูล)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "30 ct",
      unitsPerPack: 30,
      unitName: "แคปซูล",
      packName: "ขวด",
      pv: 20,
      wholesale: 1520,
      retail: 1900,
      popular: false,
      note: "1 ขวด = 30 แคปซูล"
    },
    {
      code: "17762",
      name: "Daily Produce 24",
      thName: "เดลี่ โปรดิวส์ 24 (เซ็ต Fruit 60 + Veg 60)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "60 ct (เซ็ต 2 กระปุก)",
      unitsPerPack: 60,
      unitName: "คู่ (Fruit+Veg)",
      packName: "เซ็ต",
      pv: 25,
      wholesale: 1730,
      retail: 2163,
      popular: false,
      note: "1 เซ็ตมี 2 กระปุก × 60 แคปซูล = 60 คู่ (หรือเฉลี่ย 14.42 บ./แคปซูล)"
    },
    {
      code: "30301",
      name: "Hawaiian Noni Powder Beverage",
      thName: "เครื่องดื่มผงลูกยอ ฮาวายเอี้ยน (30 ซอง)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "30 pkts",
      unitsPerPack: 30,
      unitName: "ซอง",
      packName: "กล่อง",
      pv: 30,
      wholesale: 2100,
      retail: 2625,
      popular: false,
      note: "1 กล่อง = 30 ซอง (15 ก./ซอง)"
    },
    {
      code: "35681",
      name: "LiFiber",
      thName: "ไลไฟเบอร์ (288 กรัม)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "288 g",
      unitsPerPack: 30,
      unitName: "ช้อน (9.6 ก.)",
      packName: "กระปุก",
      pv: 24,
      wholesale: 1850,
      retail: 2313,
      popular: false,
      note: "288 กรัม ÷ 9.6 กรัม/ช้อน = 30 ช้อน"
    },
    {
      code: "30264",
      name: "Mannos",
      thName: "แมนนอส (60 แคปซูล)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "60 ct",
      unitsPerPack: 60,
      unitName: "แคปซูล",
      packName: "ขวด",
      pv: 14,
      wholesale: 1000,
      retail: 1250,
      popular: false,
      note: "1 ขวด = 60 แคปซูล"
    },
    {
      code: "30268",
      name: "Soy Protein Beverage",
      thName: "เครื่องดื่มโปรตีนจากถั่วเหลือง (480 กรัม)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "480 g",
      unitsPerPack: 30,
      unitName: "ช้อน (16 ก.)",
      packName: "กระปุก",
      pv: 18,
      wholesale: 1480,
      retail: 1763,
      popular: false,
      note: "480 กรัม ÷ 16 กรัม/ช้อน = 30 ช้อน · ราคาส่งอัปเดตเป็น 1,480 บ. ตาม Order Form Sep 2026 Rev 1 (ในแค็ตตาล็อกพิมพ์ 1,410 บ.)"
    },
    {
      code: "27230",
      name: "Ubiquinol - CoQ10",
      thName: "ยูบิควินอล โคคิวเท็น (60 ซอฟเจล)",
      category: "หมวดผลิตภัณฑ์อาหาร",
      sizeLabel: "60 ct",
      unitsPerPack: 60,
      unitName: "ซอฟเจล",
      packName: "ขวด",
      pv: 13,
      wholesale: 1245,
      retail: 1556,
      popular: false,
      note: "1 ขวด = 60 ซอฟเจล"
    },
    {
      code: "32107",
      name: "Unicity Replacement Filter",
      thName: "ไส้กรองเครื่องฟอกอากาศแบบใหม่",
      category: "เครื่องฟอกอากาศ & อะไหล่",
      sizeLabel: "1 pcs",
      unitsPerPack: 1,
      unitName: "ชิ้น",
      packName: "ชิ้น",
      pv: 22,
      wholesale: 1990,
      retail: null,
      popular: false,
      note: "ไม่อยู่ในแค็ตตาล็อกอาหารเสริม (มีเฉพาะราคาส่ง Order Form)"
    },
    {
      code: "35280",
      name: "Unicity Recycle Bag",
      thName: "ถุงผ้ายูนิซิตี้",
      category: "อุปกรณ์ส่งเสริมการขาย",
      sizeLabel: "1 pcs",
      unitsPerPack: 1,
      unitName: "ใบ",
      packName: "ใบ",
      pv: 0,
      wholesale: 15,
      retail: null,
      popular: false,
      note: "อุปกรณ์ส่งเสริมการขาย"
    }
  ],

  easyShipSets: [
    {
      setName: "SET 100-A",
      code: "23426",
      totalPrice: 7200,
      totalPv: 100,
      contents: [
        { name: "Bios Life C", qty: 2, unitPrice: 3600, pv: 100 }
      ]
    },
    {
      setName: "SET 100-H",
      code: "24736",
      totalPrice: 6940,
      totalPv: 100,
      contents: [
        { name: "Bios Life S", qty: 2, unitPrice: 3470, pv: 100 }
      ]
    },
    {
      setName: "SET 100-I 4",
      code: "36404",
      totalPrice: 8710,
      totalPv: 104,
      contents: [
        { name: "Bio-C", qty: 2, unitPrice: 980, pv: 20 },
        { name: "Mannos", qty: 1, unitPrice: 1000, pv: 14 },
        { name: "Ubiquinol-CoQ10", qty: 1, unitPrice: 1245, pv: 13 },
        { name: "Daily Produce 24", qty: 1, unitPrice: 1730, pv: 25 },
        { name: "Omega Life 3", qty: 1, unitPrice: 1680, pv: 18 },
        { name: "ChloroSpirulina", qty: 1, unitPrice: 1095, pv: 14 }
      ]
    },
    {
      setName: "SET 100-BJ",
      code: "37343",
      totalPrice: 9360,
      totalPv: 102,
      contents: [
        { name: "Colla Flex", qty: 2, unitPrice: 1520, pv: 40 },
        { name: "Calcium Magnesium Plus", qty: 2, unitPrice: 1090, pv: 16 },
        { name: "Soy Protein", qty: 1, unitPrice: 1480, pv: 18 },
        { name: "Omega Life 3", qty: 1, unitPrice: 1680, pv: 18 },
        { name: "Bio-C", qty: 1, unitPrice: 980, pv: 10 }
      ]
    },
    {
      setName: "SET 100-N 3",
      code: "36406",
      totalPrice: 8160,
      totalPv: 101,
      contents: [
        { name: "Bios Life E", qty: 1, unitPrice: 2510, pv: 35 },
        { name: "Hawaiian Noni", qty: 1, unitPrice: 2100, pv: 30 },
        { name: "Calcium Magnesium Plus", qty: 1, unitPrice: 1090, pv: 8 },
        { name: "Soy Protein", qty: 1, unitPrice: 1480, pv: 18 },
        { name: "Bio-C", qty: 1, unitPrice: 980, pv: 10 }
      ]
    },
    {
      setName: "SET 100-PE",
      code: "37345",
      totalPrice: 8575,
      totalPv: 100,
      contents: [
        { name: "Bios Life E", qty: 1, unitPrice: 2510, pv: 35 },
        { name: "LC", qty: 1, unitPrice: 2200, pv: 25 },
        { name: "Calcium Magnesium Plus", qty: 1, unitPrice: 1090, pv: 8 },
        { name: "ChloroSpirulina", qty: 1, unitPrice: 1095, pv: 14 },
        { name: "Omega Life 3", qty: 1, unitPrice: 1680, pv: 18 }
      ]
    },
    {
      setName: "SET 100-AF",
      code: "37347",
      totalPrice: 8110,
      totalPv: 104,
      contents: [
        { name: "Unimate", qty: 1, unitPrice: 3920, pv: 51 },
        { name: "Bios Life E", qty: 1, unitPrice: 2510, pv: 35 },
        { name: "Omega Life 3", qty: 1, unitPrice: 1680, pv: 18 }
      ]
    },
    {
      setName: "SET 100-TB",
      code: "37349",
      totalPrice: 8935,
      totalPv: 100,
      contents: [
        { name: "Bio-C", qty: 2, unitPrice: 980, pv: 20 },
        { name: "Omega Life 3", qty: 1, unitPrice: 1680, pv: 18 },
        { name: "Ubiquinol-CoQ10", qty: 1, unitPrice: 1245, pv: 13 },
        { name: "LC", qty: 1, unitPrice: 2200, pv: 25 },
        { name: "LiFiber", qty: 1, unitPrice: 1850, pv: 24 }
      ]
    }
  ],

  easyShipNotes: [
    "รายการ Easy Ship ทุกชุดสามารถซื้อได้ที่ยูนิซิตี้ สำนักงานใหญ่ และช่องทางออนไลน์ (USHOP.UNICITY.COM)",
    "เมื่อนักธุรกิจสั่งซื้อชุด Easy Ship Set 100 ชุดใดก็ได้ 1 ชุด เป็นเวลา 6 เดือนติดต่อกัน รับชุด Easy Ship Set 100 ฟรีทันที 1 ชุด (มูลค่าน้อยที่สุด)",
    "การรับประกันผล ผลิตภัณฑ์ Bios Life C และ Bios Life S ในรายการ Easy Ship ที่ทางบริษัทฯ พิจารณาคืนเงินเต็มจำนวนให้กับนักธุรกิจแล้ว จะไม่สามารถนำชุด Easy Ship ดังกล่าว มานับรวมในการขอรับชุด Easy Ship ฟรีได้",
    "บริษัทขอสงวนสิทธิ์ในการเปลี่ยนแปลงเงื่อนไขโดยไม่ต้องแจ้งให้ทราบล่วงหน้า"
  ]
};
