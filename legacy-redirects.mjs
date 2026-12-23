/**
 * Addresses of the previous (Wix) site that are still in Google results and bookmarks,
 * mapped to the matching page of this site.
 *
 * Wix lowercased "İ" to "i" + U+0307 (combining dot), so its contact page was
 * /i%CC%87leti%C5%9Fim. The plain "i" and "İ" spellings are covered as well.
 */
const legacyPaths = {
  // İletişim, kariyer
  '/i̇letişim': '/iletisim',
  '/iletişim': '/iletisim',
  '/İletişim': '/iletisim',
  '/contact-9': '/iletisim',
  '/kariyer': '/iletisim',

  // Kurumsal
  '/hakkımızda': '/hakkimizda',
  '/misyon-vizyon': '/hakkimizda',
  '/yetkinliklerimiz': '/hakkimizda',
  '/general-8': '/hakkimizda',
  '/i̇ş-ortaklarımız': '/',
  '/iş-ortaklarımız': '/',
  '/İş-ortaklarımız': '/',

  // Politikalar ("kopyası-misyon-vizyon" was the older address of the policies page)
  '/politikalarımız': '/politikalarimiz',
  '/kopyası-misyon-vizyon': '/politikalarimiz',
  '/gizlilik-politikası': '/gizlilik',
  '/çerez-politikası': '/cerez-politikasi',

  // Hizmetler ve çözümler
  '/hizmetlerimiz': '/cozumler',
  '/services-8': '/cozumler',
  '/kurumsal-çözümler': '/cozumler',
  '/kurumsal-çözümler-1': '/cozumler',
  '/e-kimlik-dönüşümü': '/cozumler/dijital-kimlik-biyometri-ve-erisim',
  '/e-belge-dönüşümü': '/cozumler/dijital-arsiv-ve-kurumsal-bilgi',
  '/e-altyapı-dönüşümü': '/cozumler/bt-altyapisi-ve-siber-guvenlik',
  '/sıkça-sorulan-sorular': '/cozumler/dijital-arsiv-ve-kurumsal-bilgi', // was about document scanning
  '/dmo-kataloğu': '/urunler',
  '/blog': '/icgoruler',

  // English
  '/en/contact-9': '/en/contact',
  '/en/kariyer': '/en/contact',
  '/en/hakkımızda': '/en/about',
  '/en/misyon-vizyon': '/en/about',
  '/en/general-8': '/en/about',
  '/en/kopyası-misyon-vizyon': '/en/data-protection',
  '/en/services-8': '/en/solutions',
  '/en/kurumsal-çözümler': '/en/solutions',
  '/en/e-kimlik-dönüşümü': '/en/solutions/dijital-kimlik-biyometri-ve-erisim',
  '/en/e-belge-dönüşümü': '/en/solutions/dijital-arsiv-ve-kurumsal-bilgi',
  '/en/e-altyapı-dönüşümü': '/en/solutions/bt-altyapisi-ve-siber-guvenlik',
  '/en/sıkça-sorulan-sorular': '/en/solutions/dijital-arsiv-ve-kurumsal-bilgi',
  '/en/dmo-kataloğu': '/en/products',
  '/en/blog': '/en/insights',
}

// Next.js matches the percent-encoded path, so the Turkish characters are encoded here.
export const legacyRedirects = Object.entries(legacyPaths).map(([from, to]) => ({
  source: encodeURI(from),
  destination: to,
  statusCode: 301,
}))
