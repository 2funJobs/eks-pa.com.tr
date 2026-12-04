// Price-free project names from Referans.xlsx; two duplicate source rows removed.
// Separate engagements with matching titles are intentionally retained.
export const projectCategories = {
  industrial: { tr: 'Endüstriyel Teknoloji Projeleri', en: 'Industrial Technology Projects' },
  software: { tr: 'Yazılım, Lisans ve Süreç Otomasyonu', en: 'Software, Licensing & Process Automation' },
  datacenter: { tr: 'Veri Merkezi, Sunucu ve Depolama', en: 'Data Center, Servers & Storage' },
  hardware: { tr: 'Donanım ve Uç Nokta Çözümleri', en: 'Hardware & Endpoint Solutions' },
  archive: { tr: 'Dijital Arşiv ve Doküman Yönetimi', en: 'Digital Archive & Document Management' },
  network: { tr: 'Ağ, Siber Güvenlik ve İletişim', en: 'Networking, Cybersecurity & Communications' },
  video: { tr: 'Video Yönetimi ve Güvenlik Altyapısı', en: 'Video Management & Security Infrastructure' },
  biometrics: { tr: 'Biyometri ve Kimlik Doğrulama', en: 'Biometrics & Identity Verification' },
} as const
export type ProjectCategory = keyof typeof projectCategories
export type ProjectReference = { id: number; category: ProjectCategory; customer: string; tr: string; en: string }
export const projectReferences: ProjectReference[] = [
  {
    "id": 1,
    "category": "industrial",
    "customer": "Darphane",
    "tr": "Yüksek Hassasiyetli Hadde Sistemi",
    "en": "High-precision rolling system"
  },
  {
    "id": 2,
    "category": "industrial",
    "customer": "Darphane",
    "tr": "Tavlama Sistemi",
    "en": "Annealing system"
  },
  {
    "id": 3,
    "category": "software",
    "customer": "TEDAŞ",
    "tr": "Adobe Lisans Alımı",
    "en": "Adobe license procurement"
  },
  {
    "id": 4,
    "category": "software",
    "customer": "MKEK",
    "tr": "Veeam Lisans Alımı",
    "en": "Veeam license procurement"
  },
  {
    "id": 5,
    "category": "software",
    "customer": "İLLER BANKASI",
    "tr": "Oracle Alımı",
    "en": "Oracle procurement"
  },
  {
    "id": 6,
    "category": "software",
    "customer": "EKONOMİ BAKANLIĞI",
    "tr": "Oracle Alımı",
    "en": "Oracle procurement"
  },
  {
    "id": 7,
    "category": "software",
    "customer": "İLLER BANKASI",
    "tr": "Oracle Lisans ve Destek Hizmet Alımı",
    "en": "Oracle licensing and support services"
  },
  {
    "id": 8,
    "category": "software",
    "customer": "SGK",
    "tr": "Robotik Süreç Otomasyonu - UiPath Uyarlama Hizmeti",
    "en": "Robotic process automation – UiPath adaptation services"
  },
  {
    "id": 9,
    "category": "software",
    "customer": "PTT TEKNOLOJİ",
    "tr": "Dijital Ödeme Sistemleri",
    "en": "Digital payment systems"
  },
  {
    "id": 10,
    "category": "software",
    "customer": "KÜLTÜR VE TURİZM BAKANLIĞI",
    "tr": "Lisans Alımı",
    "en": "License procurement"
  },
  {
    "id": 11,
    "category": "software",
    "customer": "TRT",
    "tr": "Oracle Bakım",
    "en": "Oracle maintenance"
  },
  {
    "id": 12,
    "category": "software",
    "customer": "DMO- İLLER BANKASI",
    "tr": "Oracle Bakım",
    "en": "Oracle maintenance"
  },
  {
    "id": 13,
    "category": "software",
    "customer": "ADALET BAKANLIĞI",
    "tr": "Sunucu ve Lisans Alımı",
    "en": "Server and license procurement"
  },
  {
    "id": 14,
    "category": "software",
    "customer": "KÜLTÜR BAKANLIĞI",
    "tr": "Kurumsal Lisans",
    "en": "Enterprise licensing"
  },
  {
    "id": 15,
    "category": "software",
    "customer": "DHMI",
    "tr": "Kurumsal Lisans",
    "en": "Enterprise licensing"
  },
  {
    "id": 16,
    "category": "software",
    "customer": "DIŞİŞLERİ",
    "tr": "Kurumsal Lisans",
    "en": "Enterprise licensing"
  },
  {
    "id": 17,
    "category": "software",
    "customer": "PTT",
    "tr": "Sunucu Lisansı",
    "en": "Server licensing"
  },
  {
    "id": 18,
    "category": "software",
    "customer": "İLLER BANKASI",
    "tr": "Sunucu Lisansı",
    "en": "Server licensing"
  },
  {
    "id": 19,
    "category": "software",
    "customer": "PTT",
    "tr": "CSL BASE",
    "en": "CSL BASE"
  },
  {
    "id": 20,
    "category": "software",
    "customer": "DMO-MALİYE BAKANLIĞI",
    "tr": "Desktop Lisans Alımı",
    "en": "Desktop license procurement"
  },
  {
    "id": 21,
    "category": "software",
    "customer": "DHMI",
    "tr": "Microsoft Premier Lisans Alımı",
    "en": "Microsoft Premier license procurement"
  },
  {
    "id": 22,
    "category": "software",
    "customer": "TSE",
    "tr": "Technical Assistance for the Improvement of Standardization System and Raising Awareness — Yazılım Geliştirme Uzmanı (10 kişi)",
    "en": "Technical Assistance for the Improvement of Standardization System and Raising Awareness — software development specialists (10 people)"
  },
  {
    "id": 23,
    "category": "datacenter",
    "customer": "Leonardo Türkiye",
    "tr": "HPE TAPE BACK Sistemi",
    "en": "HPE tape backup system"
  },
  {
    "id": 24,
    "category": "datacenter",
    "customer": "TNB",
    "tr": "Sunucu Alımı",
    "en": "Server procurement"
  },
  {
    "id": 25,
    "category": "datacenter",
    "customer": "DMO-DHMİ",
    "tr": "Sunucu Alımı",
    "en": "Server procurement"
  },
  {
    "id": 26,
    "category": "datacenter",
    "customer": "SGK",
    "tr": "Sunucu Alımı",
    "en": "Server procurement"
  },
  {
    "id": 27,
    "category": "datacenter",
    "customer": "TPAO",
    "tr": "Sunucu Alımı",
    "en": "Server procurement"
  },
  {
    "id": 28,
    "category": "datacenter",
    "customer": "DENİZ KUVVETLERİ KOMUTANLIĞI",
    "tr": "Sunucu Alımı",
    "en": "Server procurement"
  },
  {
    "id": 29,
    "category": "datacenter",
    "customer": "DMO-GENEL KURMAY",
    "tr": "Sunucu Alımı",
    "en": "Server procurement"
  },
  {
    "id": 30,
    "category": "datacenter",
    "customer": "EKONOMİ BAKANLIĞI",
    "tr": "Sunucu Alımı",
    "en": "Server procurement"
  },
  {
    "id": 31,
    "category": "datacenter",
    "customer": "Leonardo Türkiye - HvKK",
    "tr": "HPE Apollo 4200 Gen10 336TB Archive Node for Qumul",
    "en": "HPE Apollo 4200 Gen10 336TB Archive Node for Qumul"
  },
  {
    "id": 32,
    "category": "datacenter",
    "customer": "SDT",
    "tr": "Sunucu, Veri Depolama, Lisans",
    "en": "Servers, storage and licensing"
  },
  {
    "id": 33,
    "category": "datacenter",
    "customer": "DMO- AVRUPA BİRLİĞİ BAKANLIĞI",
    "tr": "Sunucu, Veri Depolama, Lisans",
    "en": "Servers, storage and licensing"
  },
  {
    "id": 34,
    "category": "datacenter",
    "customer": "Leonardo Türkiye - DHMİ",
    "tr": "Sunucu, İş İstasyonu, Storage Alımı",
    "en": "Servers, workstations and storage procurement"
  },
  {
    "id": 35,
    "category": "datacenter",
    "customer": "Leonardo Türkiye - DHMİ",
    "tr": "Sunucu, İş İstasyonu, Storage Alımı",
    "en": "Servers, workstations and storage procurement"
  },
  {
    "id": 36,
    "category": "datacenter",
    "customer": "MKEK",
    "tr": "Sunucu Bakım",
    "en": "Server maintenance"
  },
  {
    "id": 37,
    "category": "datacenter",
    "customer": "HTR- DHMİ",
    "tr": "Sunucu İş İstasyonu Alımı",
    "en": "Server and workstation procurement"
  },
  {
    "id": 38,
    "category": "datacenter",
    "customer": "MKEK",
    "tr": "Sunucu Veri Depolama Bakım",
    "en": "Server and storage maintenance"
  },
  {
    "id": 39,
    "category": "datacenter",
    "customer": "ŞİŞECAM",
    "tr": "FKM",
    "en": "FKM"
  },
  {
    "id": 40,
    "category": "datacenter",
    "customer": "EKONOMİ BAKANLIĞI",
    "tr": "FKM",
    "en": "FKM"
  },
  {
    "id": 41,
    "category": "datacenter",
    "customer": "İLLER BANKASI",
    "tr": "Sunucu ve Veri Depolama Alımı",
    "en": "Server and storage procurement"
  },
  {
    "id": 42,
    "category": "datacenter",
    "customer": "SGK",
    "tr": "20 Adet Sunucu",
    "en": "20 servers"
  },
  {
    "id": 43,
    "category": "datacenter",
    "customer": "İLLER BANKASI",
    "tr": "2 Yıl Süreli Bakım",
    "en": "Two-year maintenance"
  },
  {
    "id": 44,
    "category": "datacenter",
    "customer": "DHMİ",
    "tr": "Blade Sunucu ve Harici Depolama",
    "en": "Blade servers and external storage"
  },
  {
    "id": 45,
    "category": "datacenter",
    "customer": "TPAO",
    "tr": "Sunucu ve Yedekleme Alımı",
    "en": "Server and backup procurement"
  },
  {
    "id": 46,
    "category": "datacenter",
    "customer": "DMO-TPAO",
    "tr": "Veri Merkezi Kapasite Artırımı",
    "en": "Data center capacity expansion"
  },
  {
    "id": 47,
    "category": "datacenter",
    "customer": "DMO-ÇEVRE VE ŞEHİRCİLİK",
    "tr": "Veri Merkezi Kapasite Artırımı",
    "en": "Data center capacity expansion"
  },
  {
    "id": 48,
    "category": "datacenter",
    "customer": "TAPU VE KADASTARO",
    "tr": "Disk Artırımı",
    "en": "Disk capacity expansion"
  },
  {
    "id": 49,
    "category": "datacenter",
    "customer": "İLLER BANKASI",
    "tr": "3 Yıl Süreli Bakım",
    "en": "Three-year maintenance"
  },
  {
    "id": 50,
    "category": "datacenter",
    "customer": "EGO",
    "tr": "Veri Depolama Yedekleme",
    "en": "Storage and backup"
  },
  {
    "id": 51,
    "category": "datacenter",
    "customer": "DMO- ANKARA ÖZEL İL İDARESİ",
    "tr": "Veri Depolama Yedekleme",
    "en": "Storage and backup"
  },
  {
    "id": 52,
    "category": "datacenter",
    "customer": "TPAO",
    "tr": "Premier Destek",
    "en": "Premier support"
  },
  {
    "id": 53,
    "category": "datacenter",
    "customer": "EKONOMİ BAKANLIĞI",
    "tr": "Premier Destek",
    "en": "Premier support"
  },
  {
    "id": 54,
    "category": "datacenter",
    "customer": "PTT",
    "tr": "Premier Destek",
    "en": "Premier support"
  },
  {
    "id": 55,
    "category": "datacenter",
    "customer": "PTT",
    "tr": "Rack Tipi Sunucu",
    "en": "Rack server"
  },
  {
    "id": 56,
    "category": "datacenter",
    "customer": "DMO-EKNOMİ BAKANLIĞI",
    "tr": "Harici Depolama - Sunucu",
    "en": "External storage and servers"
  },
  {
    "id": 57,
    "category": "datacenter",
    "customer": "PTT",
    "tr": "TANDEM - Non-Stop Sunucu",
    "en": "TANDEM Non-Stop server"
  },
  {
    "id": 58,
    "category": "datacenter",
    "customer": "DMO-MALİYE BAKANLIĞI",
    "tr": "Sunucu, Veri Depolama, Klima",
    "en": "Servers, storage and cooling"
  },
  {
    "id": 59,
    "category": "datacenter",
    "customer": "EXIMBANK",
    "tr": "Acil Durum Merkezi",
    "en": "Emergency center"
  },
  {
    "id": 60,
    "category": "datacenter",
    "customer": "TPAO",
    "tr": "Garanti Destek",
    "en": "Warranty support"
  },
  {
    "id": 61,
    "category": "datacenter",
    "customer": "DHMI",
    "tr": "Premier Destek Hizmet Alımı",
    "en": "Premier support services"
  },
  {
    "id": 62,
    "category": "datacenter",
    "customer": "TEDAŞ",
    "tr": "Sunucu",
    "en": "Server"
  },
  {
    "id": 63,
    "category": "datacenter",
    "customer": "DMO- BAŞBAKANLIK HAZİNE MÜSTEŞARLIĞI",
    "tr": "Sunucu",
    "en": "Server"
  },
  {
    "id": 64,
    "category": "datacenter",
    "customer": "TEDAŞ",
    "tr": "Veri Depolama",
    "en": "Data storage"
  },
  {
    "id": 65,
    "category": "datacenter",
    "customer": "TAPU ve KADASTRO Genel Müdürlüğü",
    "tr": "Veri Depolama",
    "en": "Data storage"
  },
  {
    "id": 66,
    "category": "datacenter",
    "customer": "DMO-KÜLTÜR VE TURİZM BAKANLIĞI",
    "tr": "Blade Şasi",
    "en": "Blade chassis"
  },
  {
    "id": 67,
    "category": "datacenter",
    "customer": "DMO-DIŞİŞLERİ BAKANLIĞI",
    "tr": "Sunucu, Kabinet, Harici Depolama",
    "en": "Servers, cabinets and external storage"
  },
  {
    "id": 68,
    "category": "datacenter",
    "customer": "ATATÜRK DİL VE TARİH YÜKSEK KURUMU",
    "tr": "Bilişim Alt Yapısı ve Bütünleşik Bilgi Sistemi",
    "en": "IT infrastructure and integrated information system"
  },
  {
    "id": 69,
    "category": "datacenter",
    "customer": "EKONOMİ BAKANLIĞI",
    "tr": "Sanallaştırma",
    "en": "Virtualization"
  },
  {
    "id": 70,
    "category": "datacenter",
    "customer": "DMO- ÇEVRE VE ORMAN BAKANLIĞI",
    "tr": "Sunucu, Kenar Anahtar, Yangın Söndürme",
    "en": "Servers, edge switches and fire suppression"
  },
  {
    "id": 71,
    "category": "hardware",
    "customer": "HALKBANKASI",
    "tr": "Tarayıcı Alımı",
    "en": "Scanner procurement"
  },
  {
    "id": 72,
    "category": "hardware",
    "customer": "JANDARMA",
    "tr": "Tarayıcı Alımı",
    "en": "Scanner procurement"
  },
  {
    "id": 73,
    "category": "hardware",
    "customer": "SGK",
    "tr": "Tarayıcı Alımı",
    "en": "Scanner procurement"
  },
  {
    "id": 74,
    "category": "hardware",
    "customer": "SAHİL GÜVENLİK",
    "tr": "Tarayıcı Alımı",
    "en": "Scanner procurement"
  },
  {
    "id": 75,
    "category": "hardware",
    "customer": "DMO-TCDD",
    "tr": "Tarayıcı Alımı",
    "en": "Scanner procurement"
  },
  {
    "id": 76,
    "category": "hardware",
    "customer": "ZİRAAT BANKASI",
    "tr": "Tarayıcı Alımı",
    "en": "Scanner procurement"
  },
  {
    "id": 77,
    "category": "hardware",
    "customer": "DMO-OGM",
    "tr": "Tarayıcı Alımı",
    "en": "Scanner procurement"
  },
  {
    "id": 78,
    "category": "hardware",
    "customer": "PTT TEKONOLOJİ",
    "tr": "AiO Bilgisayar",
    "en": "All-in-one computers"
  },
  {
    "id": 79,
    "category": "hardware",
    "customer": "DMO TİCARET BAKANLIĞI",
    "tr": "AiO Bilgisayar",
    "en": "All-in-one computers"
  },
  {
    "id": 80,
    "category": "hardware",
    "customer": "VEDAŞ",
    "tr": "PC Alımı",
    "en": "PC procurement"
  },
  {
    "id": 81,
    "category": "hardware",
    "customer": "JANDARMA SAHİL GÜVENLİK",
    "tr": "Notebook Alımı",
    "en": "Notebook procurement"
  },
  {
    "id": 82,
    "category": "hardware",
    "customer": "ZİRAAT BANKASI",
    "tr": "Tarayıcı Bakım Onarım",
    "en": "Scanner maintenance and repair"
  },
  {
    "id": 83,
    "category": "hardware",
    "customer": "HTR",
    "tr": "İş İstasyonu Alımı",
    "en": "Workstation procurement"
  },
  {
    "id": 84,
    "category": "hardware",
    "customer": "PTT",
    "tr": "HP Bakım Onarım",
    "en": "HP maintenance and repair"
  },
  {
    "id": 85,
    "category": "hardware",
    "customer": "ETİ MADEN",
    "tr": "Ultrabook, Notebook",
    "en": "Ultrabooks and notebooks"
  },
  {
    "id": 86,
    "category": "hardware",
    "customer": "KARA KUVVETLERİ",
    "tr": "Bilgisayar Alımı",
    "en": "Computer procurement"
  },
  {
    "id": 87,
    "category": "hardware",
    "customer": "DMO-TEİAŞ",
    "tr": "Bilgisayar Alımı",
    "en": "Computer procurement"
  },
  {
    "id": 88,
    "category": "hardware",
    "customer": "DMO-TBMM",
    "tr": "Bilgisayar Alımı",
    "en": "Computer procurement"
  },
  {
    "id": 89,
    "category": "hardware",
    "customer": "ADALET BAKANLIĞI",
    "tr": "5.500 Notebook",
    "en": "5,500 notebooks"
  },
  {
    "id": 90,
    "category": "hardware",
    "customer": "JANDARMA",
    "tr": "8.200 PC ve Monitör",
    "en": "8,200 PCs and monitors"
  },
  {
    "id": 91,
    "category": "hardware",
    "customer": "PTT",
    "tr": "10.000 Monitör",
    "en": "10,000 monitors"
  },
  {
    "id": 92,
    "category": "hardware",
    "customer": "ADALET BAKANLIĞI",
    "tr": "4.200 Notebook Alımı",
    "en": "4,200 notebooks procurement"
  },
  {
    "id": 93,
    "category": "hardware",
    "customer": "ADALET BAKANLIĞI",
    "tr": "20.000 PC Alımı",
    "en": "20,000 PCs procurement"
  },
  {
    "id": 94,
    "category": "hardware",
    "customer": "DMO-YARGITAY",
    "tr": "Bilgisayar",
    "en": "Computers"
  },
  {
    "id": 95,
    "category": "hardware",
    "customer": "DMO-YÖK",
    "tr": "Bilgisayar",
    "en": "Computers"
  },
  {
    "id": 96,
    "category": "hardware",
    "customer": "DMO-TPAO",
    "tr": "Bilgisayar",
    "en": "Computers"
  },
  {
    "id": 97,
    "category": "hardware",
    "customer": "PTT",
    "tr": "8.000 Adet Bilgisayar",
    "en": "8,000 computers"
  },
  {
    "id": 98,
    "category": "hardware",
    "customer": "DMO- BİLİM VE SANAYİ BAKANLIĞI",
    "tr": "Masaüstü Bilgisayar",
    "en": "Desktop computers"
  },
  {
    "id": 99,
    "category": "hardware",
    "customer": "DHMI",
    "tr": "Bilgisayar Sistemleri ve Çevre Donanımları",
    "en": "Computer systems and peripherals"
  },
  {
    "id": 100,
    "category": "hardware",
    "customer": "DHMI",
    "tr": "Bilgisayar Sistemleri ve Çevre Donanımları",
    "en": "Computer systems and peripherals"
  },
  {
    "id": 101,
    "category": "hardware",
    "customer": "DMO-MALİYE BAKANLIĞI",
    "tr": "Bilgi Sistem Malzemesi",
    "en": "Information system equipment"
  },
  {
    "id": 102,
    "category": "hardware",
    "customer": "DMO- BAYINDIRLIK VE İSKAN",
    "tr": "Bilgi Sistem Malzemesi",
    "en": "Information system equipment"
  },
  {
    "id": 103,
    "category": "hardware",
    "customer": "DMO-GENEL KURMAY",
    "tr": "Bilgi Sistem Malzemesi",
    "en": "Information system equipment"
  },
  {
    "id": 104,
    "category": "hardware",
    "customer": "PTT",
    "tr": "10.000 Adet Bilgisayar",
    "en": "10,000 computers"
  },
  {
    "id": 105,
    "category": "hardware",
    "customer": "DMO-TUBİTAK",
    "tr": "Yazıcı Alımı",
    "en": "Printer procurement"
  },
  {
    "id": 106,
    "category": "hardware",
    "customer": "DMO-TPAO",
    "tr": "Bilgisayar, Yazıcı, Tarayıcı",
    "en": "Computers, printers and scanners"
  },
  {
    "id": 107,
    "category": "hardware",
    "customer": "DMO-ÇALIŞMA VE SOSYAL GÜVENLİK BAKANLIĞI",
    "tr": "Bilişim Ürünleri",
    "en": "IT products"
  },
  {
    "id": 108,
    "category": "hardware",
    "customer": "DMO-İÇİŞLERİ BAKANLIĞI",
    "tr": "Tarayıcı",
    "en": "Scanners"
  },
  {
    "id": 109,
    "category": "archive",
    "customer": "MEHMETCİK VAKFI",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 110,
    "category": "archive",
    "customer": "TRT",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 111,
    "category": "archive",
    "customer": "TÜRKSAT - TUSAS",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 112,
    "category": "archive",
    "customer": "TEİAŞ",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 113,
    "category": "archive",
    "customer": "ÇEVRE VE ŞEHİRCLİK",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 114,
    "category": "archive",
    "customer": "TÜRKSAT - MEB",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 115,
    "category": "archive",
    "customer": "KARAYOLLARI",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 116,
    "category": "archive",
    "customer": "İEGM",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 117,
    "category": "archive",
    "customer": "MADEN İŞLERİ",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 118,
    "category": "archive",
    "customer": "MİLLİ KÜTÜPHANE",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 119,
    "category": "archive",
    "customer": "DSİ",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 120,
    "category": "archive",
    "customer": "ULUDAĞ ÜNİVERSİTESİ",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 121,
    "category": "archive",
    "customer": "ANKARA ÖZEL İL",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 122,
    "category": "archive",
    "customer": "DEVLET SU İŞLERİ",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 123,
    "category": "archive",
    "customer": "DHMİ-TURKSAT",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 124,
    "category": "archive",
    "customer": "DIŞBANK/FORTİS BANK (Form İşleme)",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 125,
    "category": "archive",
    "customer": "DENİZBANK (Form İşleme)",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 126,
    "category": "archive",
    "customer": "İŞBANKASI (IK ve Kredi Form İşleme)",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 127,
    "category": "archive",
    "customer": "ZİRAAT BANKASI (Zorunlu tasarruf Form İşleme)",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 128,
    "category": "archive",
    "customer": "DHMI",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 129,
    "category": "archive",
    "customer": "DSİ",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 130,
    "category": "archive",
    "customer": "İÇİŞLERİ DERNEKLER",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 131,
    "category": "archive",
    "customer": "ULUDAĞ TIP FAKULTESİ",
    "tr": "Sayısal Arşiv Hizmet Alımı",
    "en": "Digital archiving services"
  },
  {
    "id": 132,
    "category": "archive",
    "customer": "KARAYOLLARI",
    "tr": "Arşiv Tarama Hizmeti",
    "en": "Archive scanning services"
  },
  {
    "id": 133,
    "category": "archive",
    "customer": "YAPI İŞLERİ GENEL MÜDÜRLÜĞÜ",
    "tr": "Arşiv Tarama Hizmeti",
    "en": "Archive scanning services"
  },
  {
    "id": 134,
    "category": "archive",
    "customer": "PTT TEKNOLOJİ",
    "tr": "Arşiv Projesi İçin Donanım Alımı",
    "en": "Hardware procurement for archive project"
  },
  {
    "id": 135,
    "category": "archive",
    "customer": "CLK ENERJİ (UEDAŞ, BEDAŞ, ÇEDAŞ)",
    "tr": "Sayısal Arşiv Hizmet Alımı (10 milyon Abone 110 Milyon Sayfa tarama)",
    "en": "Digital archiving services (10 million subscribers, 110 million pages scanned)"
  },
  {
    "id": 136,
    "category": "archive",
    "customer": "TÜRK PATENT ENSTİTÜSÜ",
    "tr": "Sayısal Arşiv Hizmet Alımı (60 Milyon sayfa)",
    "en": "Digital archiving services (60 million pages)"
  },
  {
    "id": 137,
    "category": "archive",
    "customer": "ING BANK",
    "tr": "Sayısal Arşiv Hizmet Alımı (50 Milyon sayfa)",
    "en": "Digital archiving services (50 million pages)"
  },
  {
    "id": 138,
    "category": "archive",
    "customer": "Çalışma ve Sosyal G. B.lığı - Yapı işleri ve İstanbul İl Md.",
    "tr": "Sayısal Arşiv Hizmet Alımı (Toplam 15 Milyon sayfa)",
    "en": "Digital archiving services (15 million pages in total)"
  },
  {
    "id": 139,
    "category": "archive",
    "customer": "TÜRK PATENT VE MARKA KURUMU",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 140,
    "category": "archive",
    "customer": "ULUDAĞ ÜNİVERSİTESİ TIP FAKÜLTESİ",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 141,
    "category": "archive",
    "customer": "DEVLET HAVA MEYDANLARI İŞLETMELERİ",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 142,
    "category": "archive",
    "customer": "Çalışma ve Sosyal G. B.lığı",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 143,
    "category": "archive",
    "customer": "HALKBANK (Özel Kalem)",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 144,
    "category": "archive",
    "customer": "TPAO",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 145,
    "category": "archive",
    "customer": "TOKİ",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 146,
    "category": "archive",
    "customer": "İLKSAN",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 147,
    "category": "archive",
    "customer": "KGM (Personel)",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 148,
    "category": "archive",
    "customer": "KGM (Basın)",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 149,
    "category": "archive",
    "customer": "İŞBANK Sandığı",
    "tr": "DAS Base Archive Yazılım Temini",
    "en": "DAS Base Archive software supply"
  },
  {
    "id": 150,
    "category": "archive",
    "customer": "YAPI KREDİ BANKASI",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 151,
    "category": "archive",
    "customer": "DENİZBANK",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 152,
    "category": "archive",
    "customer": "INGBANK",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 153,
    "category": "archive",
    "customer": "FİNANSBANK",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 154,
    "category": "archive",
    "customer": "ŞEKERBANK",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 155,
    "category": "archive",
    "customer": "ABANK",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 156,
    "category": "archive",
    "customer": "ZİRAAT BANKASI",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 157,
    "category": "archive",
    "customer": "BEPSAŞ",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 158,
    "category": "archive",
    "customer": "UEDAŞ",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 159,
    "category": "archive",
    "customer": "BIM",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 160,
    "category": "archive",
    "customer": "İÇİŞLERİ BAKANLIĞI (Valilikler)",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 161,
    "category": "archive",
    "customer": "NVİ (Kimlik Projesi)",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 162,
    "category": "archive",
    "customer": "ADALET BAKANLIĞI",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 163,
    "category": "archive",
    "customer": "ORMAN GENEL MD...",
    "tr": "DAS Diffusion Dağıtık Tarama Çözümü ve Fujitsu Tarayıcı",
    "en": "DAS Diffusion distributed scanning solution and Fujitsu scanners"
  },
  {
    "id": 164,
    "category": "network",
    "customer": "Leonardo Türkiye - DHMİ",
    "tr": "Cisco Yerel Ağ Aktif Cihaz Alımı",
    "en": "Cisco LAN active equipment procurement"
  },
  {
    "id": 165,
    "category": "network",
    "customer": "SAĞLIK BAKANLIĞI",
    "tr": "SAN Anahtar",
    "en": "SAN switch"
  },
  {
    "id": 166,
    "category": "network",
    "customer": "TEİAŞ",
    "tr": "Video Konferans",
    "en": "Video conferencing"
  },
  {
    "id": 167,
    "category": "network",
    "customer": "TEİAŞ",
    "tr": "Video Konferans",
    "en": "Video conferencing"
  },
  {
    "id": 168,
    "category": "network",
    "customer": "DMO-NÜFUS VE VATANDAŞLIK",
    "tr": "EMC SAN Direktör",
    "en": "EMC SAN director"
  },
  {
    "id": 169,
    "category": "network",
    "customer": "DMO-KÜLTÜR VE TURİZM BAKANLIĞI",
    "tr": "Sunucu-Switch",
    "en": "Server and switch"
  },
  {
    "id": 170,
    "category": "network",
    "customer": "DMO-TAPU KADASTRO",
    "tr": "Kenar Anahtar",
    "en": "Edge switch"
  },
  {
    "id": 171,
    "category": "network",
    "customer": "DMO-EKNOMİ BAKANLIĞI",
    "tr": "Kablosuz Ağ",
    "en": "Wireless network"
  },
  {
    "id": 172,
    "category": "network",
    "customer": "DMO- DİYANET İŞLERİ",
    "tr": "Network Sistemi",
    "en": "Network system"
  },
  {
    "id": 173,
    "category": "network",
    "customer": "TEİAŞ",
    "tr": "Network Sunucu Temini",
    "en": "Network server supply"
  },
  {
    "id": 174,
    "category": "network",
    "customer": "DMO- ORMAN VE SU İŞLERİ",
    "tr": "Ağ Anahtarı Cihazı",
    "en": "Network switch equipment"
  },
  {
    "id": 175,
    "category": "network",
    "customer": "DMO-GENEL KURMAY",
    "tr": "Cisco",
    "en": "Cisco"
  },
  {
    "id": 176,
    "category": "network",
    "customer": "DMO-TPAO",
    "tr": "Network",
    "en": "Network"
  },
  {
    "id": 177,
    "category": "network",
    "customer": "DMO- DİYANET İŞLERİ",
    "tr": "Kenar Anahtar-Sunucu",
    "en": "Edge switch and server"
  },
  {
    "id": 178,
    "category": "network",
    "customer": "EKONOMİ BAKANLIĞI",
    "tr": "2 Adet Yük Dengeleme",
    "en": "Two load balancers"
  },
  {
    "id": 179,
    "category": "network",
    "customer": "EKONOMİ BAKANLIĞI",
    "tr": "Disk Sistemi-Güvenlik Duvarı",
    "en": "Disk system and firewall"
  },
  {
    "id": 180,
    "category": "network",
    "customer": "DMO-GENEL KURMAY",
    "tr": "Websense",
    "en": "Websense"
  },
  {
    "id": 181,
    "category": "network",
    "customer": "DMO-ÇEVRE VE ORMAN BAKANLIĞI",
    "tr": "Kablosuz Erişim Noktası",
    "en": "Wireless access point"
  },
  {
    "id": 182,
    "category": "video",
    "customer": "Havelsan",
    "tr": "KGYS Projesi (583 adet sunucu alımı)",
    "en": "KGYS project (583 servers procured)"
  },
  {
    "id": 183,
    "category": "video",
    "customer": "HAVELSAN",
    "tr": "KGYS Server",
    "en": "KGYS server"
  },
  {
    "id": 184,
    "category": "biometrics",
    "customer": "Nüfus Vatandaşlık G. M.lüğü",
    "tr": "Parmak İzi Tarayıcı Temini",
    "en": "Fingerprint scanner supply"
  },
  {
    "id": 185,
    "category": "biometrics",
    "customer": "Garanti Bankası",
    "tr": "Avuç Damar İzi Sensör Alımı (20.000 adet)",
    "en": "Palm vein sensor procurement (20,000 units)"
  }
]
