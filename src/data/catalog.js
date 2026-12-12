/**
 * Seed data kategori dan contoh produk untuk landing page katalog/SEO.
 * Spesifikasi yang bergantung pada varian ditandai "sesuai model" agar data
 * contoh tidak terbaca sebagai jaminan spesifikasi atau stok produk tertentu.
 */
export const SEO_CATALOG_CATEGORIES = [
  {
    slug: 'air-cylinder-pneumatic',
    name: 'Air Cylinder Pneumatic',
    description:
      'Silinder pneumatik untuk mengubah energi udara bertekanan menjadi gerak linear pada mesin dan sistem otomasi industri.',
    items: [
      {
        slug: 'aventics-191-00030-208h-pneumatic-cylinder',
        name: 'Aventics Seri 191 / 183 Pneumatic Cylinder',
        brand: 'Aventics',
        technicalSpecs: {
          model: '191-00030-208H (183R311)',
          construction: 'Round body, heavy-duty cylinder',
          mounting: 'Threaded nose mount dan port end cap',
          application: 'Otomasi pabrik, packaging, dan manufaktur',
        },
        description:
          'Silinder pneumatik Aventics dengan konstruksi round-body untuk kebutuhan aktuasi mesin industri. Pastikan model, mounting, bore, dan stroke cocok dengan unit yang akan diganti.',
        applications: ['Aktuasi pada otomasi pabrik, packaging, dan manufaktur; verifikasi terhadap kebutuhan mesin.'],
        compatibility: ['Cocokkan kode model lengkap, bore, stroke, mounting, port, dan tekanan kerja.'],
        isVerified: false,
      },
      {
        slug: 'silinder-pneumatik-iso-15552',
        name: 'Silinder Pneumatik Standar ISO 15552',
        brand: 'Airtac',
        technicalSpecs: {
          standard: 'ISO 15552 (konfirmasi pada model terpilih)',
          action: 'Double acting atau single acting, sesuai varian',
          boreAndStroke: 'Pilih berdasarkan kebutuhan aplikasi dan model',
          cushioning: 'Pilih tipe bantalan sesuai varian',
        },
        description:
          'Contoh seri silinder profil standar untuk gerak linear pada mesin produksi. Cocokkan bore, stroke, jenis bantalan, port, dan pola mounting sebelum pemesanan.',
        applications: [],
        compatibility: ['Validasi standar, bore, stroke, bantalan, mounting, port, serta tekanan pada datasheet model yang dipilih.'],
        isVerified: false,
      },
    ],
  },
  {
    slug: 'solenoid-valve',
    name: 'Solenoid Valve',
    description:
      'Katup solenoid untuk mengendalikan arah dan aliran udara bertekanan pada rangkaian pneumatik dan otomasi.',
    items: [
      {
        slug: 'asco-numatics-l12-l12ba452bg00061',
        name: 'ASCO Numatics L12 Series 5/2-Way',
        brand: 'ASCO / Numatics',
        technicalSpecs: {
          model: 'L12BA452BG00061',
          configuration: '5/2-way, single solenoid spring return',
          coil: 'Numatics 226-749B, 24 VDC, 0.15 A',
          operatingPressure: '1–10 bar',
        },
        description:
          'Katup kontrol arah ASCO Numatics L12 untuk sistem pneumatik. Periksa kode lengkap, tegangan koil, tekanan kerja, dan koneksi sebelum memastikan kompatibilitas.',
        applications: ['Kontrol arah pada rangkaian pneumatik; konfirmasi kecocokan dengan rangkaian dan aktuator.'],
        compatibility: ['Cocokkan kode valve dan koil, konfigurasi port, tegangan kontrol, tekanan, serta koneksi.'],
        isVerified: false,
      },
      {
        slug: 'solenoid-valve-pneumatik-5-2-way',
        name: 'Solenoid Valve Pneumatik 5/2-Way',
        brand: 'Airtac',
        technicalSpecs: {
          configuration: '5/2-way; varian single atau double solenoid',
          coilVoltage: 'Pilih tegangan sesuai koil dan rangkaian kontrol',
          portSize: 'Pilih berdasarkan seri dan kebutuhan aliran',
          actuation: 'Solenoid atau pilot, sesuai varian',
        },
        description:
          'Contoh kategori katup kontrol arah untuk mengoperasikan aktuator pneumatik. Konfirmasi simbol valve, ukuran port, tekanan, dan spesifikasi koil pada datasheet model yang dipilih.',
        applications: [],
        compatibility: ['Validasi simbol valve, port, tekanan, aktuasi, dan tegangan koil dari datasheet model aktual.'],
        isVerified: false,
      },
    ],
  },
  {
    slug: 'frl',
    name: 'Filter, Regulator & Lubricator (FRL)',
    description:
      'Komponen persiapan udara untuk menyaring kontaminan, mengatur tekanan, dan memberi pelumasan pada sistem pneumatik.',
    items: [
      {
        slug: 'airtac-ac-series-frl-unit',
        name: 'Airtac AC Series Filter Regulator Lubricator',
        brand: 'Airtac',
        technicalSpecs: {
          configuration: 'Filter, regulator, dan lubricator; konfigurasi sesuai varian',
          portSize: 'Pilih sesuai seri dan jalur suplai udara',
          filtration: 'Elemen filter sesuai varian produk',
          pressureRange: 'Konfirmasi rentang pada datasheet model',
        },
        description:
          'Contoh unit persiapan udara modular Airtac untuk membantu menjaga kualitas dan tekanan suplai pneumatik. Pilih ukuran port, tingkat filtrasi, dan rentang tekanan sesuai sistem.',
        applications: ['Persiapan udara suplai untuk rangkaian pneumatik; verifikasi kebutuhan sistem.'],
        compatibility: ['Cocokkan aliran, port, tingkat filtrasi, tekanan kerja, dan susunan unit terhadap datasheet.'],
        isVerified: false,
      },
      {
        slug: 'modular-air-filter-regulator',
        name: 'Modular Air Filter & Regulator',
        brand: 'Airtac',
        technicalSpecs: {
          function: 'Penyaringan udara dan pengaturan tekanan',
          filterElement: 'Pilih tingkat filtrasi sesuai kebutuhan sistem',
          pressureGauge: 'Tipe dan rentang gauge sesuai model',
          connection: 'Ukuran port sesuai seri produk',
        },
        description:
          'Contoh filter-regulator modular untuk menyiapkan udara sebelum masuk ke valve dan aktuator. Pastikan kebutuhan aliran dan tekanan kerja sistem sesuai spesifikasi produk.',
        applications: ['Penyaringan dan pengaturan tekanan udara sebelum valve atau aktuator; verifikasi kebutuhan sistem.'],
        compatibility: ['Cocokkan aliran, port, tingkat filtrasi, tekanan, gauge, dan koneksi dengan sistem.'],
        isVerified: false,
      },
    ],
  },
  {
    slug: 'pressure-switch',
    name: 'Pressure Switch',
    description:
      'Saklar tekanan untuk memantau tekanan dan mengirim sinyal kendali atau alarm pada sistem industri.',
    items: [
      {
        slug: 'barksdale-industrial-pressure-switch',
        name: 'Pressure Switch Industri',
        brand: 'Barksdale',
        technicalSpecs: {
          pressureRange: 'Pilih rentang sesuai model dan aplikasi',
          switchingFunction: 'Pilih aksi kontak sesuai rangkaian kontrol',
          electricalConnection: 'Tipe koneksi sesuai model',
          processConnection: 'Ukuran dan jenis koneksi sesuai model',
        },
        description:
          'Contoh pressure switch Barksdale untuk pemantauan tekanan pada sistem industri. Tentukan media, rentang tekanan, tipe kontak, dan koneksi sebelum memilih model.',
        applications: [],
        compatibility: ['Cocokkan media, rentang tekanan, set point, tipe kontak/output, serta koneksi pada datasheet model.'],
        isVerified: false,
      },
      {
        slug: 'pressure-switch-pneumatik-adjustable',
        name: 'Adjustable Pneumatic Pressure Switch',
        brand: 'Barksdale',
        technicalSpecs: {
          medium: 'Udara atau media yang diizinkan datasheet',
          setPoint: 'Rentang dan differential sesuai model',
          output: 'Tipe kontak/output sesuai model',
          mounting: 'Tipe pemasangan dan koneksi sesuai seri',
        },
        description:
          'Contoh saklar tekanan untuk memberi sinyal ketika tekanan mencapai titik setel. Verifikasi set point, differential, rating listrik, dan kompatibilitas media dari datasheet.',
        applications: ['Pemantauan tekanan dan sinyal kendali; verifikasi media serta kondisi operasional terhadap datasheet.'],
        compatibility: ['Cocokkan set point, differential, rating listrik, media, dan tipe koneksi.'],
        isVerified: false,
      },
    ],
  },
  {
    slug: 'fitting-tubing-accessories',
    name: 'Fitting, Tubing & Accessories',
    description:
      'Konektor, selang pneumatik, dan aksesori untuk menghubungkan serta mendukung instalasi komponen otomasi udara.',
    items: [
      {
        slug: 'airtac-pc6-01-one-touch-fitting',
        name: 'Airtac PC6-01 One-Touch Fitting',
        brand: 'Airtac',
        technicalSpecs: {
          fittingType: 'Straight male one-touch',
          tubeOuterDiameter: '6 mm',
          thread: 'R 1/8 (PT 1/8)',
          connection: 'Tube pneumatik ke port berulir',
        },
        description:
          'Konektor one-touch lurus untuk menghubungkan tube pneumatik 6 mm ke port ulir R 1/8. Periksa standar ulir dan ukuran tube pada komponen pasangan.',
        applications: ['Sambungan tube pneumatik ke port berulir; pastikan ulir dan ukuran cocok dengan komponen pasangan.'],
        compatibility: ['Pastikan diameter luar tube 6 mm dan standar/ukuran ulir port sesuai komponen pasangan.'],
        isVerified: false,
      },
      {
        slug: 'polyurethane-pneumatic-tubing',
        name: 'Polyurethane Pneumatic Tubing',
        brand: 'Airtac',
        technicalSpecs: {
          material: 'Polyurethane (PU)',
          outerAndInnerDiameter: 'Pilih ukuran tube sesuai fitting dan kebutuhan aliran',
          color: 'Pilih warna sesuai varian yang tersedia',
          operatingLimits: 'Tekanan dan temperatur sesuai datasheet ukuran terpilih',
        },
        description:
          'Contoh tubing PU untuk jalur udara pneumatik dan sambungan ke fitting push-in. Pastikan diameter luar cocok dengan fitting serta batas tekanan dan temperatur sesuai aplikasi.',
        applications: ['Jalur udara pneumatik; verifikasi media dan kondisi operasional terhadap datasheet.'],
        compatibility: ['Cocokkan diameter luar tube dengan fitting serta batas tekanan dan temperatur.'],
        isVerified: false,
      },
    ],
  },
];
