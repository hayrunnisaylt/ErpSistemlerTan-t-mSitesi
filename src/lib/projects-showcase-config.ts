export type ProjectAccentIcon = "package" | "activity" | "paw" | "layers";

export interface GaugeConfig {
  label: string;
  target: number;
  max: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  sublabel: string;
  statusText: string;
}

export interface StatTileConfig {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  hint: string;
}

export interface ChartConfig {
  title: string;
  subtitle: string;
  badgeText: string;
  points: number[];
  labels: string[];
}

export interface RowItemConfig {
  title: string;
  meta: string;
  value: string;
  isPositive?: boolean;
}

export interface ProjectScreenConfig {
  id: string;
  tabLabel: string;
  sidebarIndex: number;
  pageTitle: string;
  pageSubtitle: string;
  statusBadge: string;
  gauge: GaugeConfig;
  chart: ChartConfig;
  stats: [StatTileConfig, StatTileConfig, StatTileConfig];
  rowsTitle: string;
  rows: [RowItemConfig, RowItemConfig, RowItemConfig];
  toast: {
    title: string;
    detail: string;
  };
}

export interface ShowcaseProject {
  id: "ofy" | "fizyovita" | "pativet" | "zanaat";
  name: string;
  brandTitle: string;
  brandSub: string;
  sectorLabel: string;
  oneLiner: string;
  demoHref: string;
  icon: ProjectAccentIcon;
  domainLabel: string;
  userInitials: string;
  sidebarSections: {
    heading: string;
    items: { label: string; badge?: string }[];
  }[];
  screens: [ProjectScreenConfig, ProjectScreenConfig, ProjectScreenConfig];
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "ofy",
    name: "ÖFY Toptan Gıda",
    brandTitle: "ÖFY Toptan",
    brandSub: "Dağıtım ERP",
    sectorLabel: "Toptancı ERP",
    oneLiner: "Faturayı fotoğrafla, stok ve cari kendiliğinden güncellensin.",
    demoHref: "#vitrin-demo-ofy",
    icon: "package",
    domainLabel: "panel.ofygida.example",
    userInitials: "ÖK",
    sidebarSections: [
      {
        heading: "OPERASYON",
        items: [
          { label: "Genel Bakış" },
          { label: "Stok Uyarıları", badge: "4" },
          { label: "AI Fatura Okuma" },
          { label: "Müşteri Carisi" },
        ],
      },
      {
        heading: "FİNANS",
        items: [
          { label: "Canlı Kasa" },
          { label: "Tahsilatlar" },
        ],
      },
    ],
    screens: [
      {
        id: "overview",
        tabLabel: "Genel Bakış",
        sidebarIndex: 0,
        pageTitle: "Canlı Kasa & Ciro",
        pageSubtitle: "Anlık kasa bakiyesi ve günlük toptan satış özeti",
        statusBadge: "Canlı Senkron",
        gauge: {
          label: "Günlük Ciro Hedefi",
          target: 84,
          max: 100,
          suffix: "%",
          sublabel: "₺68.420 / ₺80.000",
          statusText: "Hedefte",
        },
        chart: {
          title: "Saatlik Satış Akışı",
          subtitle: "Son 6 sevkiyat dilimi",
          badgeText: "+%14,2",
          points: [24, 38, 34, 58, 72, 86],
          labels: ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"],
        },
        stats: [
          { label: "Canlı Kasa", value: 42850, prefix: "₺", hint: "Net nakit" },
          { label: "Günlük Ciro", value: 68420, prefix: "₺", hint: "22 sipariş" },
          { label: "Ort. Kâr Marjı", value: 19.4, prefix: "%", decimals: 1, hint: "Ağırlıklı" },
        ],
        rowsTitle: "Son Toptan Çıkışlar",
        rows: [
          { title: "Marmara Market A.Ş.", meta: "30'lu Yumurta · 85 Viyol", value: "₺11.900", isPositive: true },
          { title: "Kuzey Şarküteri", meta: "Maden Suyu · 40 Kasa", value: "₺5.200", isPositive: true },
          { title: "Anadolu Fırın", meta: "Krema & Yağ · 18 Koli", value: "₺8.460", isPositive: true },
        ],
        toast: {
          title: "Yeni satış · ₺1.240",
          detail: "Kuzey Şarküteri kasaya işlendi",
        },
      },
      {
        id: "stock",
        tabLabel: "Stok Uyarıları",
        sidebarIndex: 1,
        pageTitle: "Depo & Kritik Stok",
        pageSubtitle: "Tükenmek üzere olan kalemler otomatik izlenir",
        statusBadge: "4 Kritik Kalem",
        gauge: {
          label: "Depo Doluluk Oranı",
          target: 76,
          max: 100,
          suffix: "%",
          sublabel: "148 aktif ürün kartı",
          statusText: "Dengeli",
        },
        chart: {
          title: "Haftalık Stok Devir Hızı",
          subtitle: "Çıkış / giriş dengesi",
          badgeText: "2.8x",
          points: [42, 49, 55, 62, 70, 76],
          labels: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
        },
        stats: [
          { label: "Stok Değeri", value: 940, prefix: "₺", suffix: "K", hint: "Güncel maliyet" },
          { label: "Kritik Ürün", value: 4, suffix: " Kalem", hint: "Sipariş önerisi" },
          { label: "Giren İrsaliye", value: 14, suffix: " Adet", hint: "Bu hafta" },
        ],
        rowsTitle: "Kritik Seviye Bildirimleri",
        rows: [
          { title: "L Boy Gezen Yumurta", meta: "Kalan: 18 Viyol (Eşik: 50)", value: "Kritik" },
          { title: "Doğal Maden Suyu 24'lü", meta: "Kalan: 12 Kasa (Eşik: 30)", value: "Kritik" },
          { title: "Tam Yağlı Kaşar 2kg", meta: "Kalan: 44 Kalıp", value: "Normal", isPositive: true },
        ],
        toast: {
          title: "Stok uyarısı · 18 Viyol",
          detail: "L Boy Yumurta yeniden sipariş eşiğinde",
        },
      },
      {
        id: "invoice",
        tabLabel: "AI Fatura",
        sidebarIndex: 2,
        pageTitle: "AI Fatura Okuma",
        pageSubtitle: "PDF ve kamera fotoğrafından KDV dahil maliyet çıkarır",
        statusBadge: "Gemini AI Aktif",
        gauge: {
          label: "AI Eşleştirme Güveni",
          target: 99.4,
          max: 100,
          suffix: "%",
          decimals: 1,
          sublabel: "18 kalem · 2.3 sn",
          statusText: "Doğrulandı",
        },
        chart: {
          title: "Otomatik İşlenen Faturalar",
          subtitle: "Son 6 gün kalem adedi",
          badgeText: "312 Kalem",
          points: [32, 46, 51, 64, 78, 92],
          labels: ["Pzt", "Sal", "Çar", "Per", "Cum", "Bgn"],
        },
        stats: [
          { label: "Tarama Süresi", value: 2.3, suffix: " sn", decimals: 1, hint: "Ortalama" },
          { label: "Okunan Kalem", value: 18, suffix: " Satır", hint: "Tek faturada" },
          { label: "Zaman Kazancı", value: 145, suffix: " dk", hint: "Günlük tasarruf" },
        ],
        rowsTitle: "Son İşlenen Alış Satırları",
        rows: [
          { title: "L Boy Yumurta (30'lu)", meta: "KDV %1 · 120 Viyol", value: "₺140,00", isPositive: true },
          { title: "Maden Suyu (24x200ml)", meta: "KDV %10 · 45 Kasa", value: "₺130,00", isPositive: true },
          { title: "Şeftali Soğuk Çay 1L", meta: "KDV %10 · 30 Koli", value: "₺315,00", isPositive: true },
        ],
        toast: {
          title: "AI Fatura · 18 kalem",
          detail: "Maliyetler ve stoklar güncellendi",
        },
      },
    ],
  },
  {
    id: "fizyovita",
    name: "FizyoVita",
    brandTitle: "FizyoVita",
    brandSub: "Klinik ERP",
    sectorLabel: "Fizyoterapi Kliniği",
    oneLiner: "Seans paketlerini, terapist doluluğunu ve kalan taksitleri hatasız yönetin.",
    demoHref: "#vitrin-demo-fizyovita",
    icon: "activity",
    domainLabel: "klinik.fizyovita.example",
    userInitials: "EY",
    sidebarSections: [
      {
        heading: "KLİNİK",
        items: [
          { label: "Bugünkü Seanslar", badge: "14" },
          { label: "Seans Paketleri" },
          { label: "Randevu Takvimi" },
          { label: "VAS Ağrı Karnesi" },
        ],
      },
      {
        heading: "FİNANS",
        items: [
          { label: "Klinik Kasası" },
          { label: "Taksit Takibi" },
        ],
      },
    ],
    screens: [
      {
        id: "sessions",
        tabLabel: "Bugünkü Seanslar",
        sidebarIndex: 0,
        pageTitle: "Bugünkü Seanslar",
        pageSubtitle: "Oda ve fizyoterapist bazlı günlük doluluk durumu",
        statusBadge: "Klinik Açık",
        gauge: {
          label: "Terapist Doluluğu",
          target: 88,
          max: 100,
          suffix: "%",
          sublabel: "14 / 16 seans dolu",
          statusText: "Yüksek Verim",
        },
        chart: {
          title: "Haftalık Seans Yoğunluğu",
          subtitle: "Tamamlanan terapi sayısı",
          badgeText: "74 Seans",
          points: [45, 62, 58, 76, 84, 88],
          labels: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
        },
        stats: [
          { label: "Bugün Seans", value: 14, suffix: " Adet", hint: "2 boş saat" },
          { label: "Aktif Terapist", value: 4, suffix: " Uzman", hint: "Tam kadro" },
          { label: "Günlük Kasa", value: 18600, prefix: "₺", hint: "Seans + paket" },
        ],
        rowsTitle: "Sıradaki Randevular",
        rows: [
          { title: "Selin Karahan", meta: "14:00 · Manuel Terapi (7/10)", value: "Onaylı", isPositive: true },
          { title: "Burak Tuncel", meta: "15:00 · Klinik Pilates (4/10)", value: "Bekliyor" },
          { title: "Deniz Aksoy", meta: "16:30 · Postür Analizi", value: "Onaylı", isPositive: true },
        ],
        toast: {
          title: "Seans onaylandı · 7/10",
          detail: "Selin Karahan paketinden 1 seans düştü",
        },
      },
      {
        id: "packages",
        tabLabel: "Seans Paketleri",
        sidebarIndex: 1,
        pageTitle: "Seans Paket Takibi",
        pageSubtitle: "Son 2 seansı kalan danışanlar yenileme için işaretlenir",
        statusBadge: "3 Yenileme Yakın",
        gauge: {
          label: "Paket Yenileme Oranı",
          target: 79,
          max: 100,
          suffix: "%",
          sublabel: "Son 30 gün ortalaması",
          statusText: "Artışta",
        },
        chart: {
          title: "VAS Ağrı Skoru İyileşmesi",
          subtitle: "İlk geliş vs. 8. seans ort.",
          badgeText: "-%72 Ağrı",
          points: [85, 72, 60, 48, 34, 24],
          labels: ["1. S", "2. S", "4. S", "6. S", "7. S", "8. S"],
        },
        stats: [
          { label: "Aktif Paket", value: 38, suffix: " Kişi", hint: "8'li & 10'lu" },
          { label: "Son 2 Seans", value: 5, suffix: " Danışan", hint: "Hatırlatma hazır" },
          { label: "Kalan Taksit", value: 24500, prefix: "₺", hint: "Vadesinde" },
        ],
        rowsTitle: "Paket İlerleme Durumu",
        rows: [
          { title: "Emre Demirci", meta: "10'lu Bel Terapisi · 9/10", value: "Son 1 Seans" },
          { title: "Ece Yılmazer", meta: "10'lu Reformer · 8/10", value: "Son 2 Seans" },
          { title: "Hakan Şahin", meta: "12'li Rehabilitasyon · 5/12", value: "Devam", isPositive: true },
        ],
        toast: {
          title: "Paket uyarısı · Son 1 seans",
          detail: "Emre Demirci yenileme listesine eklendi",
        },
      },
      {
        id: "calendar",
        tabLabel: "Randevu Akışı",
        sidebarIndex: 2,
        pageTitle: "Randevu & Tahsilat",
        pageSubtitle: "Otomatik randevu hatırlatma ile iptalsiz klinik planı",
        statusBadge: "İptal Oranı %3",
        gauge: {
          label: "Randevu Devamlılığı",
          target: 96,
          max: 100,
          suffix: "%",
          sublabel: "Hatırlatma mesajı aktif",
          statusText: "Çok İyi",
        },
        chart: {
          title: "Aylık Tahsilat Trendi",
          subtitle: "Paket + tek seans toplamı",
          badgeText: "+%22",
          points: [38, 44, 58, 63, 74, 89],
          labels: ["H1", "H2", "H3", "H4", "H5", "H6"],
        },
        stats: [
          { label: "Aylık Ciro", value: 142800, prefix: "₺", hint: "Net tahsilat" },
          { label: "İptal Azalışı", value: 64, prefix: "%", hint: "Geçen aya göre" },
          { label: "Yeni Danışan", value: 19, suffix: " Kişi", hint: "Bu ay" },
        ],
        rowsTitle: "Güncel Tahsilat Hareketleri",
        rows: [
          { title: "10'lu Manuel Terapi Paketi", meta: "Kredi Kartı · 2. Taksit", value: "+₺4.500", isPositive: true },
          { title: "8'li Klinik Pilates", meta: "Havale / EFT", value: "+₺6.400", isPositive: true },
          { title: "Tek Seans Değerlendirme", meta: "Nakit Kasa", value: "+₺1.250", isPositive: true },
        ],
        toast: {
          title: "Yeni randevu · 15:30",
          detail: "Deniz Aksoy takvime eklendi",
        },
      },
    ],
  },
  {
    id: "pativet",
    name: "PatiVet",
    brandTitle: "PatiVet",
    brandSub: "Vet & Ecza ERP",
    sectorLabel: "Veteriner Kliniği",
    oneLiner: "Aşı takvimini, kritik ecza stoğunu ve çiftlik carilerini tek ekrandan takip edin.",
    demoHref: "#vitrin-demo-pativet",
    icon: "paw",
    domainLabel: "klinik.pativet.example",
    userInitials: "MK",
    sidebarSections: [
      {
        heading: "KLİNİK",
        items: [
          { label: "Aşı Takvimi", badge: "6" },
          { label: "Ecza Stoğu" },
          { label: "Randevular" },
          { label: "Hasta Karneleri" },
        ],
      },
      {
        heading: "TİCARİ",
        items: [
          { label: "Çiftlik Carisi" },
          { label: "Alış Faturaları" },
        ],
      },
    ],
    screens: [
      {
        id: "vaccines",
        tabLabel: "Aşı Takvimi",
        sidebarIndex: 0,
        pageTitle: "Aşı & Parazit Takvimi",
        pageSubtitle: "Yaklaşan pet ve büyükbaş uygulamaları otomatik sıralanır",
        statusBadge: "6 Yaklaşan Aşı",
        gauge: {
          label: "Zamanında Aşı Oranı",
          target: 91,
          max: 100,
          suffix: "%",
          sublabel: "42 / 46 hasta zamanında",
          statusText: "Takip Aktif",
        },
        chart: {
          title: "Haftalık Klinik İşlem",
          subtitle: "Aşı, muayene ve parazit",
          badgeText: "46 İşlem",
          points: [36, 48, 52, 69, 77, 91],
          labels: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
        },
        stats: [
          { label: "Planlı Aşı", value: 12, suffix: " Hasta", hint: "Önümüzdeki 7 gün" },
          { label: "Kayıtlı Hasta", value: 418, suffix: " Kart", hint: "Çip & küpe no" },
          { label: "Bugün Muayene", value: 9, suffix: " İşlem", hint: "2 saha ziyareti" },
        ],
        rowsTitle: "Önümüzdeki 48 Saat Aşı Listesi",
        rows: [
          { title: "Pamuk · British Shorthair", meta: "Kuduz + Karma · Çip: 900182", value: "Yarın 11:00", isPositive: true },
          { title: "Simental Düve #14", meta: "Şap Tekrarı · Küpe: TR-77", value: "2 Gün" },
          { title: "Duman · Golden Retriever", meta: "İç-Dış Parazit", value: "Bugün 17:00", isPositive: true },
        ],
        toast: {
          title: "Aşı hatırlatma hazır",
          detail: "Pamuk için 7 günlük takvim uyarısı",
        },
      },
      {
        id: "pharmacy",
        tabLabel: "Ecza Stoğu",
        sidebarIndex: 1,
        pageTitle: "Ecza & Soğuk Zincir Stoğu",
        pageSubtitle: "Kritik doz seviyeleri ve depo faturaları anlık işlenir",
        statusBadge: "2 Kritik Doz",
        gauge: {
          label: "Ecza Stok Sağlığı",
          target: 82,
          max: 100,
          suffix: "%",
          sublabel: "112 ilaç ve aşı kalemi",
          statusText: "Kontrollü",
        },
        chart: {
          title: "Aşı & İlaç Tüketimi",
          subtitle: "Son 6 hafta doz çıkışı",
          badgeText: "284 Doz",
          points: [40, 44, 59, 61, 72, 82],
          labels: ["H1", "H2", "H3", "H4", "H5", "H6"],
        },
        stats: [
          { label: "Kritik Uyarı", value: 2, suffix: " Aşı", hint: "Eşik altı" },
          { label: "Ecza Değeri", value: 164000, prefix: "₺", hint: "Soğuk zincir dahil" },
          { label: "SKT Yakın", value: 3, suffix: " Kutu", hint: "45 gün içinde" },
        ],
        rowsTitle: "Stok & Kritik Seviye Listesi",
        rows: [
          { title: "Kedi Karma Aşı (DHPPi)", meta: "Kalan: 4 Doz (Eşik: 10)", value: "Kritik" },
          { title: "Dış Parazit Damla 4-8kg", meta: "Kalan: 3 Kutu (Eşik: 8)", value: "Kritik" },
          { title: "Oksitetrasiklin 100ml", meta: "Kalan: 26 Şişe", value: "Yeterli", isPositive: true },
        ],
        toast: {
          title: "Ecza girişi · +20 Doz",
          detail: "Depo faturası stoka eklendi",
        },
      },
      {
        id: "appointments",
        tabLabel: "Randevular",
        sidebarIndex: 2,
        pageTitle: "Randevu & Çiftlik Carisi",
        pageSubtitle: "Klinik muayeneler ve saha çiftlik bakiyeleri tek yerde",
        statusBadge: "Kasa Dengeli",
        gauge: {
          label: "Tahsilat Başarısı",
          target: 86,
          max: 100,
          suffix: "%",
          sublabel: "Aylık cari dönüşü",
          statusText: "Sağlıklı",
        },
        chart: {
          title: "Klinik & Saha Cirosu",
          subtitle: "Haftalık gelir akışı",
          badgeText: "+%18",
          points: [34, 48, 52, 66, 79, 86],
          labels: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
        },
        stats: [
          { label: "Kasadaki Nakit", value: 28450, prefix: "₺", hint: "Bugün güncel" },
          { label: "Çiftlik Alacağı", value: 34200, prefix: "₺", hint: "4 aktif işletme" },
          { label: "Bugün Ciro", value: 7850, prefix: "₺", hint: "9 işlem" },
        ],
        rowsTitle: "Son Muayene & Saha İşlemleri",
        rows: [
          { title: "Yeşilova Çiftliği", meta: "Sürü Parazit Uygulaması", value: "₺2.450", isPositive: true },
          { title: "Kuzey Hayvancılık", meta: "Doğum & Antibiyotik", value: "₺1.850", isPositive: true },
          { title: "Melis Kaya (Köpük)", meta: "Genel Muayene + Röntgen", value: "₺1.350", isPositive: true },
        ],
        toast: {
          title: "Yeni muayene · ₺850",
          detail: "Yeşilova Çiftliği kaydı eklendi",
        },
      },
    ],
  },
  {
    id: "zanaat",
    name: "Zanaat Atölye",
    brandTitle: "Zanaat Atölye",
    brandSub: "Üretim ERP",
    sectorLabel: "Atölye",
    oneLiner: "Siparişleri, hammadde stoğunu ve aylık net gelir–gider farkını tek panelde görün.",
    demoHref: "#vitrin-demo-zanaat",
    icon: "layers",
    domainLabel: "erp.zanaatatolye.example",
    userInitials: "AT",
    sidebarSections: [
      {
        heading: "ÜRETİM",
        items: [
          { label: "Siparişler", badge: "8" },
          { label: "Malzeme Stoğu" },
          { label: "Aylık Gelir–Gider" },
          { label: "Müşteriler" },
        ],
      },
      {
        heading: "AYARLAR",
        items: [
          { label: "Ürün Reçeteleri" },
          { label: "Yedekleme" },
        ],
      },
    ],
    screens: [
      {
        id: "orders",
        tabLabel: "Siparişler",
        sidebarIndex: 0,
        pageTitle: "Atölye Sipariş Akışı",
        pageSubtitle: "Özel üretim siparişlerinin aşama ve teslimat kontrolü",
        statusBadge: "8 Aktif Sipariş",
        gauge: {
          label: "Zamanında Teslimat",
          target: 94,
          max: 100,
          suffix: "%",
          sublabel: "31 / 33 sipariş zamanında",
          statusText: "Yüksek",
        },
        chart: {
          title: "Haftalık Üretim Adedi",
          subtitle: "Tamamlanan iş emirleri",
          badgeText: "33 İş",
          points: [28, 42, 54, 66, 80, 94],
          labels: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"],
        },
        stats: [
          { label: "Açık Sipariş", value: 8, suffix: " İş", hint: "3 teslimat bugün" },
          { label: "Sipariş Geliri", value: 38400, prefix: "₺", hint: "Bu hafta" },
          { label: "Kapasite", value: 86, suffix: "%", hint: "Tezgah doluluğu" },
        ],
        rowsTitle: "Aktif Üretim Kuyruğu",
        rows: [
          { title: "Kuzey Kahve · 20 Ahşap Tepsi", meta: "Cila aşaması · Teslim: Yarın", value: "₺4.600", isPositive: true },
          { title: "Mavi Butik · Lazer Tabela", meta: "Montaj hazır", value: "₺2.850", isPositive: true },
          { title: "Ege Hediyelik · Kutu Seti", meta: "Ham kesim tamam", value: "₺1.900" },
        ],
        toast: {
          title: "Yeni sipariş · ₺1.300",
          detail: "Kuzey Kahve iş emri açıldı",
        },
      },
      {
        id: "materials",
        tabLabel: "Malzeme Stoğu",
        sidebarIndex: 1,
        pageTitle: "Hammadde & Sarf Stoğu",
        pageSubtitle: "Sipariş onaylandıkça reçete malzemeleri otomatik düşer",
        statusBadge: "Stok Kontrollü",
        gauge: {
          label: "Malzeme Yeterliliği",
          target: 81,
          max: 100,
          suffix: "%",
          sublabel: "42 hammadde kalemi",
          statusText: "Yeterli",
        },
        chart: {
          title: "Hammadde Kullanım Oranı",
          subtitle: "Son 6 iş günü",
          badgeText: "-12 Birim",
          points: [78, 72, 65, 58, 68, 81],
          labels: ["Pzt", "Sal", "Çar", "Per", "Cum", "Bgn"],
        },
        stats: [
          { label: "Malzeme Stoğu", value: 64200, prefix: "₺", hint: "Depo değeri" },
          { label: "Azalan Sarf", value: 3, suffix: " Kalem", hint: "Yenileme listesi" },
          { label: "Reçete Sayısı", value: 24, suffix: " Ürün", hint: "Otomatik düşüm" },
        ],
        rowsTitle: "Kritik Malzeme Durumu",
        rows: [
          { title: "Ceviz Masif Panel 18mm", meta: "Kalan: 14 Plaka", value: "Normal", isPositive: true },
          { title: "Mat Su Bazlı Vernik 5L", meta: "Kalan: 2 Kutu (Eşik: 4)", value: "Kritik" },
          { title: "Pirinç Kutu Menteşesi", meta: "Kalan: 140 Adet", value: "Normal", isPositive: true },
        ],
        toast: {
          title: "Malzeme düşüldü · -12 ad.",
          detail: "Sipariş reçetesi stoktan işlendi",
        },
      },
      {
        id: "ledger",
        tabLabel: "Gelir–Gider",
        sidebarIndex: 2,
        pageTitle: "Aylık Gelir–Gider",
        pageSubtitle: "Sipariş ve manuel harcamalar tek net kâr tablosunda",
        statusBadge: "Net Kâr Pozitif",
        gauge: {
          label: "Net Kâr Oranı",
          target: 68,
          max: 100,
          suffix: "%",
          sublabel: "₺46.200 net fark",
          statusText: "Kârlı Ay",
        },
        chart: {
          title: "Aylık Gelir – Gider Farkı",
          subtitle: "Son 6 aylık net bakiye",
          badgeText: "+%26",
          points: [36, 44, 49, 55, 61, 68],
          labels: ["Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas"],
        },
        stats: [
          { label: "Toplam Gelir", value: 68400, prefix: "₺", hint: "Sipariş + manuel" },
          { label: "Toplam Gider", value: 22200, prefix: "₺", hint: "Malzeme + atölye" },
          { label: "Gelir–Gider Farkı", value: 46200, prefix: "₺", hint: "Net nakit" },
        ],
        rowsTitle: "Son Gelir & Gider Kayıtları",
        rows: [
          { title: "Özel Tasarım Kutu Seti", meta: "Sipariş Tahsilatı", value: "+₺4.600", isPositive: true },
          { title: "Ahşap & Zımpara Alımı", meta: "Malzeme Gideri", value: "-₺2.150" },
          { title: "Kargo & Paketleme", meta: "Atölye Gideri", value: "-₺480" },
        ],
        toast: {
          title: "Gelir kaydedildi · +₺4.600",
          detail: "Aylık net fark otomatik güncellendi",
        },
      },
    ],
  },
];
