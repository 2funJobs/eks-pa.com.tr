import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { route } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Entegre Yönetim Sistemi Politikası',
  description:
    'Eks-pa Entegre Yönetim Sistemi Politikası: TS EN ISO 9001:2015 kalite ve ISO/IEC 27001:2022 bilgi güvenliği ilkelerimiz.',
  alternates: { canonical: '/politikalarimiz' },
}

// Approved text of document EKSP-PL-01, revision 00. Keep it word for word.
const documentInfo = [
  { label: 'Doküman No', value: 'EKSP-PL-01' },
  { label: 'Yayım Tarihi', value: '28.12.2023' },
  { label: 'Revizyon No', value: '00' },
]

const scope =
  'EKS-PA BİLGİSAYAR PAZARLAMA VE TİCARET ANONİM ŞİRKETİ (Eks-pa) olarak Ankara merkezli kuruluşumuzda yürüttüğümüz Bilgisayar, yazılım, donanım, ağ sistemleri, dijital arşiv sistemlerinin satışı, kurulumu, satış sonrası hizmetleri, bilişim danışmanlığı, eğitim, doküman tarama, arşivleme, biyometrik sistemlerin üretimi ve veri girişi hizmetleri (sistem, veri tabanı, ağ/network, web sayfası vb. yazılımları ile müşteriye özel yazılımların kodlanması, masaüstü ya da mobil cihazlar için uygulama geliştirme vb.) faaliyetlerimizde, müşterilerimize taahhüt ettiğimiz nitelikte ürün ve hizmet sunmayı ve emanet edilen tüm bilgilerin gizliliğini, bütünlüğünü ve erişilebilirliğini korumayı birlikte gözetiriz. TS EN ISO 9001:2015 ve ISO/IEC 27001:2022 standartlarına uygun Entegre Yönetim Sistemimiz (EYS) kapsamında aşağıdaki ilkeleri taahhüt ederiz:'

const principles = [
  'Müşteri şartlarına, uygulanabilir yasal ve sözleşmesel yükümlülüklere (6698 sayılı KVKK ve ilgili mevzuat dahil) ve TS EN ISO 9001:2015 ve ISO/IEC 27001:2022 standartlarına tam uyum sağlamak.',
  'Tekliften teslimata kadar işin kapsamını, süresini ve kabul koşullarını netleştirmek; kontrolden geçmemiş ürün veya hizmeti teslim etmemek.',
  'Teslim ettiğimiz her yazılım sürümünü müşteri kabul ölçütlerine göre sınamak, destek taleplerini süresinde çözmek ve müşteri verisini korumak.',
  'Bilgi varlıklarına yönelik riskleri düzenli değerlendirmek, en az yetki ilkesiyle erişimi kontrol etmek, kritik verileri yedekleyip sınamak ve iş sürekliliğini korumak.',
  'Her yıl kalite ve bilgi güvenliği için ölçülebilir hedefler belirlemek, gereken kaynak ve teknik olanakları sağlamak ve çalışanlarımızı düzenli eğitimlerle geliştirmek.',
  'Müşteri şikayetlerinin, uygunsuzlukların ve bilgi güvenliği olaylarının çekinmeden bildirildiği bir ortam kurmak; kök nedenleri gidererek tekrarını önlemek.',
  'Dışarıdan sağlanan ürün ve hizmetleri kalite ve bilgi güvenliği etkisine göre seçip izlemek ve Entegre Yönetim Sistemimizi sürekli iyileştirmek.',
]

const review =
  'Bu politika Şirket Müdürü tarafından onaylanmıştır; tüm çalışanlara eğitimlerle duyurulur, çalışma alanlarında asılı tutulur ve internet sitesi üzerinden ilgili tarafların erişimine sunulur. Yılda en az bir kez Yönetimin Gözden Geçirmesi toplantısında gözden geçirilir; uygulanmasını Sistem Yöneticisi ve EYS Temsilcisi izler.'

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        eyebrow="Politikalarımız"
        title="Entegre Yönetim Sistemi Politikamız"
        crumbs={[
          { name: 'Ana Sayfa', href: route('tr', 'home') },
          { name: 'Politikalarımız', href: '/politikalarimiz' },
        ]}
      />
      <section className="mt-16 border-t border-border">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
          <dl className="mb-10 flex flex-wrap gap-x-10 gap-y-4">
            {documentInfo.map((item) => (
              <div key={item.label}>
                <dt className="mono-label text-muted-foreground">{item.label}</dt>
                <dd className="mt-1.5 text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>

          <p className="leading-relaxed text-muted-foreground">{scope}</p>
          <ul className="mt-6 grid gap-4">
            {principles.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-foreground">
            Duyuru ve Gözden Geçirme
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{review}</p>
        </div>
      </section>
    </>
  )
}
