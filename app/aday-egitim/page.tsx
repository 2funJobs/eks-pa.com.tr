import type { Metadata } from 'next'
import { Download, FileText, MonitorDown, type LucideIcon } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Section } from '@/components/section'
import { ctaClasses } from '@/components/ui/cta'
import { route } from '@/lib/i18n'

// Shared with candidates by e-mail: deliberately not in the menu or sitemap, and not indexed.
export const metadata: Metadata = {
  title: 'Aday Eğitim Materyalleri',
  description: 'Evrak türlerini tanımaya yönelik kılavuz sunumu ve çalışma uygulaması.',
  alternates: { canonical: '/aday-egitim' },
  robots: { index: false, follow: false },
}

const APPOINTMENT_EMAIL = 'denizli.projesi@eb.com.tr'

interface Material {
  title: string
  description: string
  href: string
  fileInfo: string
  icon: LucideIcon
  /** Shown above the download button. */
  steps?: string[]
}

const materials: Material[] = [
  {
    title: 'Kılavuz Sunumu',
    description: 'İş sırasında karşılaşacağınız evrak türlerini tanıtan sunum. Çalışmaya buradan başlayın.',
    href: '/indir/kilavuz-sunumu.pdf',
    fileInfo: 'PDF · 21 MB',
    icon: FileText,
  },
  {
    title: 'Evrak Tanıma Uygulaması',
    description: 'Evrak tanıma başarı seviyenizi kendi bilgisayarınızda ölçebileceğiniz çalışma uygulaması.',
    // Over GitHub's 100 MB limit for repository files, so it is served from a GitHub release.
    href: 'https://github.com/2funJobs/eks-pa.com.tr/releases/download/aday-egitim-v1/evrak-tanima-uygulamasi.zip',
    fileInfo: 'ZIP · 113 MB',
    icon: MonitorDown,
    steps: [
      'ZIP dosyasını indirin, sağ tıklayıp “Tümünü ayıkla” ile C sürücüsüne çıkarın.',
      'Açılan klasördeki DokumanTanimaTesti.exe dosyasına çift tıklayarak uygulamayı başlatın. Dosyayı klasörden ayırmayın.',
      'İsterseniz exe dosyasına sağ tıklayıp “Gönder > Masaüstü (kısayol oluştur)” ile kısayol ekleyin.',
      'Windows 10 veya 11 (64 bit) gerekir; telefonda çalışmaz.',
    ],
  },
]

export default function CandidateTrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Aday eğitimi"
        title="Aday Eğitim Materyalleri"
        intro="Yapılacak iş sırasında karşılaşacağınız evrak türlerini tanımanız için hazırlanan kılavuz sunumunu ve uygulamayı indirerek kendi kendinize çalışabilirsiniz."
        crumbs={[
          { name: 'Ana Sayfa', href: route('tr', 'home') },
          { name: 'Aday Eğitim Materyalleri', href: '/aday-egitim' },
        ]}
      />

      <Section className="mt-16 border-t border-border">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2">
            {materials.map((m) => (
              <div key={m.href} className="flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-8">
                <span className="flex size-12 items-center justify-center rounded-xl border border-border text-primary">
                  <m.icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold tracking-tight">{m.title}</h2>
                <p className="mt-3 mb-8 leading-relaxed text-muted-foreground">{m.description}</p>
                {m.steps && (
                  <ol className="mb-8 grid list-decimal gap-2.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                    {m.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-4">
                  <a
                    href={m.href}
                    download
                    aria-label={`${m.title} dosyasını indir`}
                    className={ctaClasses('primary', 'lg')}
                  >
                    <Download className="size-4" aria-hidden />
                    İndir
                  </a>
                  <span className="text-sm text-muted-foreground">{m.fileInfo}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-border p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold tracking-tight">Bilgisayarınız yok mu?</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              Bölge Müdürlüğü sınav salonundaki sistemleri randevu alarak kullanabilirsiniz. Randevu için{' '}
              <a
                href={`mailto:${APPOINTMENT_EMAIL}`}
                className="text-primary underline underline-offset-2 hover:text-primary/80"
              >
                {APPOINTMENT_EMAIL}
              </a>{' '}
              adresine yazın.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
