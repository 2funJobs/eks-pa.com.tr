// Corporate presentation, pages 13–14; Brainbase added at the user's request.
export const strategicPartners = [
  {
    "name": "HPE",
    "tr": "Kurumsal BT ve altyapı",
    "en": "Enterprise IT & infrastructure",
    "logo": "/images/brands/hpe.png"
  },
  {
    "name": "Juniper",
    "tr": "Ağ ve güvenlik",
    "en": "Networking & security",
    "logo": "/images/brands/junipernetworks.svg"
  },
  {
    "name": "Aruba",
    "tr": "Kampüs ve kablosuz ağ",
    "en": "Campus & wireless networking",
    "logo": "/images/brands/aruba.png"
  },
  {
    "name": "Cisco",
    "tr": "Ağ ve iş birliği",
    "en": "Networking & collaboration",
    "logo": "/images/brands/cisco.svg"
  },
  {
    "name": "Dell",
    "tr": "Sunucu ve veri merkezi",
    "en": "Compute & data center",
    "logo": "/images/brands/dell.svg"
  },
  {
    "name": "Fortinet",
    "tr": "Ağ güvenliği",
    "en": "Network security",
    "logo": "/images/brands/fortinet.svg"
  },
  {
    "name": "Oracle",
    "tr": "Veritabanı ve kurumsal yazılım",
    "en": "Database & enterprise software",
    "logo": "/images/brands/oracle.svg"
  },
  {
    "name": "Palo Alto Networks",
    "tr": "Siber güvenlik platformları",
    "en": "Cybersecurity platforms",
    "logo": "/images/brands/paloaltonetworks.svg"
  },
  {
    "name": "Brainbase",
    "tr": "Yapay zekâ ajanları ve süreç otomasyonu",
    "en": "AI agents & process automation",
    "logo": null
  }
]
export const referenceSectors = {public:{tr:'Kamu ve kamu kurumları',en:'Government & public sector'},finance:{tr:'Finans',en:'Finance'},health:{tr:'Sağlık',en:'Healthcare'},energy:{tr:'Enerji',en:'Energy'}} as const
export type ReferenceSector = keyof typeof referenceSectors
export const corporateReferences: {sector:ReferenceSector;tr:string;en:string}[] = [
  {
    "sector": "public",
    "tr": "Bursa Ticaret ve Sanayi Odası",
    "en": "Bursa Chamber of Commerce and Industry"
  },
  {
    "sector": "public",
    "tr": "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
    "en": "Ministry of Environment, Urbanization and Climate Change"
  },
  {
    "sector": "public",
    "tr": "Emniyet Genel Müdürlüğü",
    "en": "General Directorate of Security"
  },
  {
    "sector": "public",
    "tr": "Karayolları Genel Müdürlüğü",
    "en": "General Directorate of Highways"
  },
  {
    "sector": "public",
    "tr": "Maden ve Petrol İşleri Genel Müdürlüğü",
    "en": "General Directorate of Mining and Petroleum Affairs"
  },
  {
    "sector": "public",
    "tr": "Türk Tarih Kurumu",
    "en": "Turkish Historical Society"
  },
  {
    "sector": "public",
    "tr": "Millî Kütüphane",
    "en": "National Library"
  },
  {
    "sector": "public",
    "tr": "Fatih Belediyesi",
    "en": "Fatih Municipality"
  },
  {
    "sector": "public",
    "tr": "İLKSAN",
    "en": "İLKSAN"
  },
  {
    "sector": "public",
    "tr": "TUSAŞ",
    "en": "Turkish Aerospace Industries"
  },
  {
    "sector": "public",
    "tr": "TRT",
    "en": "Turkish Radio and Television Corporation"
  },
  {
    "sector": "public",
    "tr": "TÜBİTAK",
    "en": "TÜBİTAK"
  },
  {
    "sector": "public",
    "tr": "Mehmetçik Vakfı",
    "en": "Mehmetçik Foundation"
  },
  {
    "sector": "public",
    "tr": "TBMM",
    "en": "Grand National Assembly of Türkiye"
  },
  {
    "sector": "finance",
    "tr": "Alternatif Bank",
    "en": "Alternatif Bank"
  },
  {
    "sector": "finance",
    "tr": "DenizBank",
    "en": "DenizBank"
  },
  {
    "sector": "finance",
    "tr": "QNB Finansbank",
    "en": "QNB Finansbank"
  },
  {
    "sector": "finance",
    "tr": "Şekerbank",
    "en": "Şekerbank"
  },
  {
    "sector": "finance",
    "tr": "Ziraat Bankası",
    "en": "Ziraat Bank"
  },
  {
    "sector": "health",
    "tr": "Hacettepe Üniversitesi Tıbbi Patoloji Anabilim Dalı",
    "en": "Hacettepe University Department of Medical Pathology"
  },
  {
    "sector": "health",
    "tr": "Uludağ Üniversitesi Tıp Fakültesi Hastanesi",
    "en": "Uludağ University Faculty of Medicine Hospital"
  },
  {
    "sector": "health",
    "tr": "Türkiye İlaç ve Tıbbi Cihaz Kurumu",
    "en": "Turkish Medicines and Medical Devices Agency"
  },
  {
    "sector": "energy",
    "tr": "TEİAŞ",
    "en": "TEİAŞ"
  },
  {
    "sector": "energy",
    "tr": "Aksa Doğalgaz Dağıtım",
    "en": "Aksa Natural Gas Distribution"
  },
  {
    "sector": "energy",
    "tr": "CK Enerji",
    "en": "CK Energy"
  }
]
