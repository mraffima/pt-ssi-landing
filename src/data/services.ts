export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  category: 'payment-finance' | 'ai-intelligence' | 'commerce-digital' | 'integration-platform';
  icon: string;
  illustration: string;
  badge: string;
  badgeColor: 'cream' | 'steel' | 'ocean' | 'sky';
  caseStudy: {
    client: string;
    challenge: string;
    solution: string;
    result: string;
  };
}

export const services: Service[] = [
  {
    id: 'payment-gateway',
    title: 'Payment Gateway',
    shortDesc: 'VA, QRIS, kartu, dan e-wallet lewat satu integrasi.',
    longDesc: 'Terhubung ke Midtrans, Xendit, DOKU, dan bank langsung. Satu dashboard untuk rekonsiliasi, settlement, dan refund.',
    features: [
      'Multi-provider: Midtrans, Xendit, DOKU, bank langsung',
      'VA statis dan dinamis, QRIS, kartu, e-wallet, cicilan',
      'Rekonsiliasi otomatis dan settlement real-time',
      'Anti-fraud: 3DS, velocity check, device fingerprint',
      'Split payment dan escrow untuk marketplace',
      'Compliance PCI-DSS Level 1',
      'Dashboard dan API untuk tim finance dan tech',
    ],
    category: 'payment-finance',
    icon: 'credit-card',
    illustration: '/illustrations/payment-gateway.svg',
    badge: 'Siap pakai',
    badgeColor: 'steel',
    caseStudy: {
      client: 'Marketplace fashion, 500+ merchant',
      challenge: 'Butuh split payment ke merchant, VA per toko, dan settlement harian.',
      solution: 'Midtrans plus split payment engine dan VA pooling per merchant.',
      result: 'Onboarding merchant di bawah 1 hari. Chargeback di bawah 0,3%.',
    }
  },
  {
    id: 'ppob',
    title: 'PPOB & Voucher Digital',
    shortDesc: 'Pulsa, tagihan, dan voucher dari satu API.',
    longDesc: 'Pulsa, paket data, tagihan PLN, PDAM, BPJS, top-up e-wallet, dan voucher game. White-label dengan markup per produk.',
    features: [
      'Pulsa dan data: Telkomsel, XL, Indosat, Tri, Smartfren',
      'Tagihan: PLN, PDAM, BPJS, TV berbayar, internet',
      'Top-up e-wallet: GoPay, ShopeePay, Dana, OVO, LinkAja',
      'Voucher game: Steam, PlayStation, Xbox, Mobile Legends, PUBG',
      'Voucher lifestyle: Grab, GoFood, Tokopedia, Alfamart, Indomaret',
      'Travel: tiket pesawat, kereta, bus, hotel',
      'Markup per produk, komisi real-time, saldo pra-bayar',
    ],
    category: 'payment-finance',
    icon: 'smartphone',
    illustration: '/illustrations/ppob.svg',
    badge: 'Lengkap',
    badgeColor: 'cream',
    caseStudy: {
      client: 'Super app fintech, 2 juta pengguna',
      challenge: 'Ingin layanan PPOB lengkap tanpa kontrak ke banyak vendor.',
      solution: 'Satu API ke platform PPOB kami, markup diatur per kategori.',
      result: 'Live dalam 3 minggu. ARPU naik 22%, biaya operasional turun 60%.',
    }
  },
  {
    id: 'ai-analytics',
    title: 'AI Analytics & BI',
    shortDesc: 'Forecast dan dashboard dari data yang sudah Anda punya.',
    longDesc: 'ETL otomatis dari ERP, CRM, SQL, dan spreadsheet. Model forecast, deteksi anomali, dan query bahasa Indonesia.',
    features: [
      'Auto-ETL dari 20+ sumber: ERP, CRM, SQL, Sheets, API',
      'Forecast penjualan dan demand planning, akurasi 85%+',
      'Deteksi anomali: kecurangan, kebocoran biaya, outlier stok',
      'Dashboard eksekutif: drag-drop, real-time, role-based',
      'Natural language query dalam bahasa Indonesia',
      'Embedded analytics: tanam chart ke aplikasi internal',
      'Data governance: lineage, quality score, access control',
    ],
    category: 'ai-intelligence',
    icon: 'bar-chart-2',
    illustration: '/illustrations/ai-analytics.svg',
    badge: 'AI',
    badgeColor: 'sky',
    caseStudy: {
      client: 'Distributor FMCG nasional, 1.000+ SKU',
      challenge: 'Laporan manual 2 minggu per bulan, forecast tanpa dasar data.',
      solution: 'Data warehouse, auto-ETL dari ERP, model forecast, dashboard eksekutif.',
      result: 'Laporan jadi 5 menit. Akurasi forecast 89%, waste stok turun 18%.',
    }
  },
  {
    id: 'llm-ai',
    title: 'LLM AI & Generative AI',
    shortDesc: 'Chatbot dan document AI yang paham data perusahaan Anda.',
    longDesc: 'RAG dari dokumen internal, ekstraksi kontrak dan invoice, dan agent untuk alur kerja berulang. On-prem atau VPC.',
    features: [
      'RAG: knowledge base internal (PDF, Docs, Wiki, SQL)',
      'Customer support bot: 80% query terjawab otomatis',
      'Document AI: ekstrak data dari kontrak, invoice, PO, KTP',
      'Fine-tuning model domain: hukum, medis, finansial, teknis',
      'AI agent: alur multi-langkah (riset, draft, validasi, eksekusi)',
      'On-prem dan VPC: data tidak keluar lingkungan Anda',
      'Observability: token usage, latency, quality score, guardrails',
    ],
    category: 'ai-intelligence',
    icon: 'bot',
    illustration: '/illustrations/llm-ai.svg',
    badge: 'Enterprise',
    badgeColor: 'ocean',
    caseStudy: {
      client: 'Bank regional, core banking legacy',
      challenge: '5.000 tiket per bulan, knowledge base tersebar, regulasi ketat.',
      solution: 'RAG dari 2.000+ dokumen plus model bahasa Indonesia dan eskalasi ke agen.',
      result: '78% tiket selesai tanpa agen. AHT turun 45%, CSAT naik 15 poin.',
    }
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce & Omnichannel',
    shortDesc: 'Satu stok untuk web, marketplace, dan toko fisik.',
    longDesc: 'Headless storefront, PIM, OMS, POS, dan sinkronisasi marketplace. Satu stok, banyak saluran.',
    features: [
      'Headless frontend: Next.js, skor Lighthouse 90+',
      'PIM terpusat: satu produk, banyak channel, varian kompleks',
      'OMS: order routing, split shipment, return management',
      'Sinkronisasi: Tokopedia, Shopee, Lazada, TikTok Shop, Blibli',
      'POS offline: stok real-time, promo sinkron, bayar terintegrasi',
      'Loyalty dan membership: poin, tier, voucher, referral',
      'B2B dan B2C: harga tier, approval flow, PO management',
    ],
    category: 'commerce-digital',
    icon: 'shopping-bag',
    illustration: '/illustrations/ecommerce.svg',
    badge: 'Modular',
    badgeColor: 'steel',
    caseStudy: {
      client: 'Brand fashion, 80+ outlet dan 5 marketplace',
      challenge: 'Stok tidak sinkron, overselling di marketplace, closing 5 hari.',
      solution: 'PIM, OMS, POS, dan marketplace connector dengan satu stock pool.',
      result: 'Overselling nol. Closing stok 4 jam, GMV online naik 35%.',
    }
  },
  {
    id: 'custom-microservices',
    title: 'Custom Microservices',
    shortDesc: 'Hubungkan sistem lama ke aplikasi modern tanpa ganti semuanya.',
    longDesc: 'API gateway, event-driven, dan pola strangler untuk core banking, SAP, dan Oracle. Migrasi bertahap tanpa downtime.',
    features: [
      'Arsitektur: event-driven, CQRS, saga, outbox pattern',
      'API gateway: rate limit, JWT/OAuth, caching, circuit breaker',
      'Legacy integration: SAP BAPI/RFC, Oracle DBLink, SOAP, FTP',
      'Message queue: Kafka, RabbitMQ, Redis Streams, NATS',
      'Database: PostgreSQL, MongoDB, Redis, ClickHouse',
      'Observability: OpenTelemetry, Grafana, Loki, Tempo',
      'CI/CD GitOps: ArgoCD, blue-green, canary, chaos testing',
      'Security: mTLS, Vault, policy engine OPA',
    ],
    category: 'integration-platform',
    icon: 'code-2',
    illustration: '/illustrations/custom-microservices.svg',
    badge: 'Enterprise',
    badgeColor: 'ocean',
    caseStudy: {
      client: 'Bank regional, core banking AS/400',
      challenge: 'Core banking tidak bisa terhubung ke mobile app, fitur baru 6-12 bulan.',
      solution: 'API facade dan event bridge, microservice baru per fitur.',
      result: 'Mobile banking live 4 bulan. Biaya per transaksi turun 60%.',
    }
  },
];

export const categories = [
  { id: 'all', label: 'Semua Layanan', count: services.length },
  { id: 'payment-finance', label: 'Pembayaran & Keuangan', count: services.filter(s => s.category === 'payment-finance').length },
  { id: 'ai-intelligence', label: 'AI & Kecerdasan', count: services.filter(s => s.category === 'ai-intelligence').length },
  { id: 'commerce-digital', label: 'Komersial & Digital', count: services.filter(s => s.category === 'commerce-digital').length },
  { id: 'integration-platform', label: 'Integrasi & Platform', count: services.filter(s => s.category === 'integration-platform').length },
];
