import { useEffect } from 'react';
import { SEO_CATALOG_CATEGORIES } from '../data/catalog';

const SITE_URL = 'https://www.krisnamandiriperkasa.com';
const WHATSAPP_URL = 'https://wa.me/6289659586363';
const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Krisna Mandiri Perkasa',
  alternateName: ['KMP', 'CV. Krisna Mandiri Perkasa'],
  legalName: 'CV. Krisna Mandiri Perkasa',
  url: `${SITE_URL}/`,
  description: 'CV. Krisna Mandiri Perkasa (KMP) adalah pemasok sparepart mesin industri dan komponen pneumatik di Indonesia, termasuk air cylinder, solenoid valve, FRL, pressure switch, fitting, dan tubing.',
  knowsAbout: [
    'Sparepart mesin industri',
    'Komponen pneumatik',
    'Air cylinder',
    'Solenoid valve',
    'Filter regulator lubricator (FRL)',
    'Pressure switch',
    'Fitting dan tubing industri',
  ],
  logo: `${SITE_URL}/logo-kmp.png`,
  telephone: '+6289659586363',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+6289659586363',
    contactType: 'sales',
    availableLanguage: ['Indonesian'],
  },
  areaServed: { '@type': 'Country', name: 'Indonesia' },
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'Kemantren II RT. 03 / IV, Jl. Koptu Suyono',
      addressLocality: 'Semarang',
      addressCountry: 'ID',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Gading Fajar 1, Siwalanpanji, Buduran',
      addressLocality: 'Sidoarjo',
      addressCountry: 'ID',
    },
  ],
};

const CATEGORY_GUIDES = {
  'air-cylinder-pneumatic': [
    'Diameter bore dan panjang stroke',
    'Single atau double acting serta tekanan kerja',
    'Jenis mounting, ukuran port, dan bantalan ujung',
  ],
  'solenoid-valve': [
    'Fungsi dan konfigurasi valve, misalnya 3/2 atau 5/2-way',
    'Tegangan koil, jenis aktuasi, dan ukuran port',
    'Media, rentang tekanan, dan kebutuhan aliran',
  ],
  frl: [
    'Kebutuhan aliran dan ukuran port jalur udara',
    'Tingkat filtrasi dan rentang tekanan regulator',
    'Konfigurasi unit, jenis drain, serta kebutuhan lubricator',
  ],
  'pressure-switch': [
    'Media dan rentang tekanan yang dipantau',
    'Set point, differential, dan tipe output/kontak',
    'Koneksi proses, koneksi listrik, dan kondisi lingkungan',
  ],
  'fitting-tubing-accessories': [
    'Diameter luar tube dan ukuran/standar ulir port',
    'Jenis fitting, material, serta media yang digunakan',
    'Batas tekanan dan temperatur sesuai datasheet',
  ],
};

function StructuredData({ data }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

function ProductSchema({ category, product, path }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    category: category.name,
    brand: { '@type': 'Brand', name: product.brand },
    url: `${SITE_URL}${path}`,
    seller: { '@id': `${SITE_URL}/#organization` },
    additionalProperty: [
      ...Object.entries(product.technicalSpecs || {}).map(([name, value]) => ({
        '@type': 'PropertyValue',
        name,
        value,
      })),
      ...(product.applications?.length ? [{
        '@type': 'PropertyValue',
        name: 'Aplikasi',
        value: product.applications.join('; '),
      }] : []),
      ...(product.compatibility?.length ? [{
        '@type': 'PropertyValue',
        name: 'Kompatibilitas',
        value: product.compatibility.join('; '),
      }] : []),
      ...(product.isVerified === false ? [{
        '@type': 'PropertyValue',
        name: 'Status verifikasi data',
        value: 'Contoh data; belum diverifikasi',
      }] : []),
    ],
  };

  return <StructuredData data={schema} />;
}

function SelectionGuide({ category }) {
  const points = CATEGORY_GUIDES[category.slug] || [];
  if (!points.length) return null;

  return (
    <section className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6" aria-labelledby="selection-guide-title">
      <h2 id="selection-guide-title" className="text-xl font-bold text-slate-900">Panduan memilih {category.name}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-700">Siapkan informasi berikut agar tim KMP dapat membantu mencocokkan part:</p>
      <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-6 text-slate-700">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </section>
  );
}

function ShortFaq({ category, product }) {
  const productName = product?.name || category.name;
  const faqs = [
    {
      question: `Informasi apa yang diperlukan untuk mencocokkan ${productName}?`,
      answer: product
        ? 'Kirim kode model lengkap, foto label atau part lama, dan spesifikasi sistem yang relevan. Tim KMP dapat membantu memeriksa kecocokan sebelum penawaran.'
        : 'Siapkan merek, kode model/part, spesifikasi aplikasi, dan foto label atau komponen lama bila tersedia.',
    },
    {
      question: `Bagaimana meminta penawaran ${productName}?`,
      answer: 'Hubungi tim KMP melalui WhatsApp dan sertakan model/nomor part, jumlah kebutuhan, serta kota tujuan pengiriman.',
    },
  ];

  return (
    <section className="mt-10" aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-xl font-bold text-slate-900">FAQ singkat</h2>
      <dl className="mt-4 space-y-4">
        {faqs.map(({ question, answer }) => (
          <div key={question} className="rounded-xl border border-slate-200 bg-white p-5">
            <dt className="font-semibold text-slate-900">{question}</dt>
            <dd className="mt-2 text-sm leading-6 text-slate-600">{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function QuoteActions({ product, category }) {
  const itemName = product?.name || category.name;
  const quoteMessage = encodeURIComponent(`Halo KMP, saya ingin meminta penawaran untuk ${itemName}. Mohon info kecocokan dan ketersediaannya.`);
  const consultMessage = encodeURIComponent(`Halo KMP, saya ingin konsultasi spesifikasi untuk ${itemName}.`);

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a
        href={`${WHATSAPP_URL}?text=${quoteMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#DC2626] px-6 py-3 font-bold text-white hover:bg-[#B91C1C]"
      >
        Minta Penawaran via WhatsApp
      </a>
      <a
        href={`${WHATSAPP_URL}?text=${consultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 font-bold text-slate-800 hover:bg-slate-100"
      >
        Konsultasi Spesifikasi
      </a>
    </div>
  );
}

function usePageMetadata(title, description, path) {
  useEffect(() => {
    document.title = title;

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.content = description;

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = `${SITE_URL}${path}`;
  }, [title, description, path]);
}

function PageLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      className={`text-[#B91C1C] underline decoration-red-200 underline-offset-4 hover:text-red-800 ${className}`}
    >
      {children}
    </a>
  );
}

export function CatalogCategoryLinks() {
  return (
    <section
      id="kategori-seo"
      aria-labelledby="kategori-seo-title"
      className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <p className="text-sm font-bold uppercase tracking-wider text-[#B91C1C]">
        Katalog KMP
      </p>
      <h2 id="kategori-seo-title" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
        Kategori Sparepart Pneumatik dan Industri
      </h2>
      <p className="mt-3 max-w-3xl text-slate-600">
        Jelajahi kategori produk dan contoh seri. Hubungi tim KMP untuk memastikan
        tipe, spesifikasi, dan ketersediaannya.
      </p>
      <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SEO_CATALOG_CATEGORIES.map((category) => (
          <li key={category.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              <PageLink href={`/kategori/${category.slug}/`} className="no-underline">
                {category.name}
              </PageLink>
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>
            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
              {category.items.map((item) => (
                <li key={item.slug}>
                  <PageLink href={`/produk/${item.slug}/`}>{item.name}</PageLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function getSeoPageMetadata({ category, product, notFound = false }) {
  const title = notFound
    ? 'Halaman Katalog Tidak Ditemukan | KMP'
    : product
      ? `${product.name} | ${product.brand} | Krisna Mandiri Perkasa (KMP)`
      : `${category.name} | Krisna Mandiri Perkasa (KMP)`;
  const description = notFound
    ? 'Halaman katalog yang Anda cari tidak ditemukan. Jelajahi kategori sparepart industri KMP atau hubungi tim kami.'
    : product
      ? `${product.description} Lihat spesifikasi ${product.name} dan konsultasikan kecocokan serta penawaran dengan Krisna Mandiri Perkasa (KMP).`
      : `${category.description} Lihat contoh produk dan spesifikasi ${category.name}, lalu konsultasikan kebutuhan pengadaan dengan Krisna Mandiri Perkasa (KMP).`;
  const path = notFound
    ? '/404/'
    : product
      ? `/produk/${product.slug}/`
      : `/kategori/${category.slug}/`;

  return { title, description, path };
}

export default function SeoCatalogPage({ category, product, notFound = false }) {
  const { title, description, path } = getSeoPageMetadata({ category, product, notFound });

  usePageMetadata(title, description, path);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6 lg:px-8">
      {!notFound && <StructuredData data={ORGANIZATION_SCHEMA} />}
      {product && <ProductSchema category={category} product={product} path={path} />}
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
          <PageLink href="/">Beranda KMP</PageLink>
          <span className="mx-2" aria-hidden="true">/</span>
          {product ? (
            <>
              <PageLink href={`/kategori/${category.slug}/`}>{category.name}</PageLink>
              <span className="mx-2" aria-hidden="true">/</span>
              <span aria-current="page">{product.name}</span>
            </>
          ) : (
            <span aria-current="page">{notFound ? 'Katalog' : category.name}</span>
          )}
        </nav>

        {notFound ? (
          <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12">
            <h1 className="text-3xl font-extrabold text-slate-900">Halaman katalog tidak ditemukan</h1>
            <p className="mt-4 text-slate-600">Silakan pilih kategori atau hubungi tim KMP untuk bantuan mencari part.</p>
            <p className="mt-6"><PageLink href="/">Kembali ke katalog utama</PageLink></p>
          </section>
        ) : product ? (
          <article className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <p className="text-sm font-bold uppercase tracking-wider text-[#B91C1C]">{category.name}</p>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">{product.name}</h1>
            <p className="mt-3 text-sm font-semibold text-slate-500">Merek: {product.brand}</p>
            <p className="mt-6 max-w-3xl leading-7 text-slate-700">{product.description}</p>

            <section className="mt-8" aria-labelledby="spec-title">
              <h2 id="spec-title" className="text-xl font-bold text-slate-900">Spesifikasi utama</h2>
              <dl className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
                {Object.entries(product.technicalSpecs || {}).map(([label, value]) => (
                  <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(10rem,0.7fr)_1.3fr] sm:gap-5">
                    <dt className="text-sm font-semibold text-slate-600">{label.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase())}</dt>
                    <dd className="text-sm text-slate-800">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="font-bold text-slate-900">Aplikasi</h2>
                {product.applications?.length ? (
                  <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-6 text-slate-700">
                    {product.applications.map((application) => <li key={application}>{application}</li>)}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-6 text-slate-600">Aplikasi spesifik belum dicantumkan; konfirmasikan kebutuhan mesin saat konsultasi.</p>
                )}
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="font-bold text-slate-900">Kompatibilitas</h2>
                {product.compatibility?.length ? (
                  <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-6 text-slate-700">
                    {product.compatibility.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-6 text-slate-600">Konfirmasikan model dan koneksi dengan tim KMP sebelum pemesanan.</p>
                )}
              </div>
            </section>

            {product.isVerified === false && (
              <p className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                <strong>Catatan verifikasi:</strong> Ini data contoh yang belum diverifikasi terhadap SKU dan datasheet aktual. Konfirmasikan kode model, spesifikasi, aplikasi, dan ketersediaannya kepada tim KMP sebelum pemesanan.
              </p>
            )}

            <SelectionGuide category={category} />
            <ShortFaq category={category} product={product} />
            <QuoteActions category={category} product={product} />
            <p className="mt-5"><PageLink href={`/kategori/${category.slug}/`}>Lihat seri lain di {category.name}</PageLink></p>
          </article>
        ) : (
          <>
            <header className="mt-10 max-w-3xl">
              <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">{category.name}</h1>
              <p className="mt-4 text-lg leading-8 text-slate-600">{category.description}</p>
              <p className="mt-3 leading-7 text-slate-600">
                KMP membantu pengadaan komponen pneumatik dan sparepart industri. Spesifikasi dapat berbeda menurut model; konfirmasikan kode part dan kebutuhan aplikasi sebelum pemesanan.
              </p>
            </header>
            <section className="mt-10" aria-labelledby="category-items-title">
              <h2 id="category-items-title" className="text-2xl font-extrabold text-slate-900">Contoh produk dan seri</h2>
              <ul className="mt-5 grid gap-5 md:grid-cols-2">
                {category.items.map((item) => (
                  <li key={item.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-semibold text-slate-500">{item.brand}</p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">
                      <PageLink href={`/produk/${item.slug}/`} className="no-underline">{item.name}</PageLink>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                    <ul className="mt-4 space-y-1 text-sm text-slate-700">
                      {Object.entries(item.technicalSpecs || {}).slice(0, 3).map(([label, value]) => (
                        <li key={label}><strong>{label.replace(/([A-Z])/g, ' $1')}: </strong>{value}</li>
                      ))}
                    </ul>
                    {item.isVerified === false && (
                      <p className="mt-3 text-xs font-semibold text-amber-800">Contoh data, belum diverifikasi terhadap SKU/datasheet aktual.</p>
                    )}
                    <p className="mt-5"><PageLink href={`/produk/${item.slug}/`}>Lihat detail produk</PageLink></p>
                  </li>
                ))}
              </ul>
            </section>
            <SelectionGuide category={category} />
            <ShortFaq category={category} />
            <QuoteActions category={category} />
            <section className="mt-10 border-t border-slate-200 pt-8">
              <h2 className="text-xl font-bold text-slate-900">Jelajahi kategori lain</h2>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {SEO_CATALOG_CATEGORIES.filter((entry) => entry.slug !== category.slug).map((entry) => (
                  <li key={entry.slug}><PageLink href={`/kategori/${entry.slug}/`}>{entry.name}</PageLink></li>
                ))}
              </ul>
            </section>
          </>
        )}

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-600">
          <PageLink href="/">Kembali ke katalog utama KMP</PageLink>
          <span className="mx-3" aria-hidden="true">·</span>
          <PageLink href="https://wa.me/6289659586363">Hubungi tim KMP</PageLink>
        </footer>
      </div>
    </main>
  );
}

