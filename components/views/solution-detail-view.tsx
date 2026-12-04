import { notFound } from 'next/navigation'
import { PageHero } from '@/components/page-hero'
import { DetailSections } from '@/components/detail-sections'
import { CtaBand } from '@/components/cta-band'
import { Icon } from '@/components/icon'
import { VideoBlock } from '@/components/video-block'
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/seo/json-ld'
import { getSolutions } from '@/lib/content-store'
import { getDictionary } from '@/lib/dictionary'
import { route, detailHref, type Locale } from '@/lib/i18n'

export function SolutionDetailView({ locale, slug }: { locale: Locale; slug: string }) {
  const d = getDictionary(locale)
  const solution = getSolutions(locale).find((s) => s.slug === slug)
  if (!solution) notFound()

  const crumbs = [
    { name: d.common.breadcrumbHome, href: route(locale, 'home') },
    { name: d.nav.solutions, href: route(locale, 'solutions') },
    { name: solution.name, href: detailHref(locale, 'solutions', solution.slug) },
  ]

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <FaqJsonLd items={solution.detail.faq} />

      <PageHero
        eyebrow={d.detailMeta.solutionEyebrow}
        title={solution.name}
        intro={solution.detail.problem}
        crumbs={crumbs}
      >
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl border border-border text-primary">
            <Icon name={solution.icon} className="size-6" />
          </span>
          {solution.proofTags.map((tag) => (
            <span
              key={tag}
              className="mono-label rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </PageHero>

      <DetailSections detail={solution.detail} locale={locale} />

      {solution.slug === 'dijital-arsiv-ve-kurumsal-bilgi' && (
        <VideoBlock
          locale={locale}
          eyebrow={d.video.solutionEyebrow}
          title={d.video.solutionTitle}
          description={d.video.solutionDescription}
          poster="/images/dijital-arsiv-video-poster.png"
          src="https://www.youtube-nocookie.com/embed/kwpfiUib--0?si=bdr8GoW_L2pqzEMv&cc_load_policy=0&vq=hd1080&playsinline=1"
          embed
        />
      )}

      {solution.slug === 'video-yonetimi-ve-guvenlik-operasyonlari' && (
        <VideoBlock
          locale={locale}
          eyebrow={d.video.solutionEyebrow}
          title={d.video.vmsTitle}
          description={d.video.vmsDescription}
          poster=""
          src="https://www.youtube-nocookie.com/embed/J5WOdj_ylyE?si=E1TVyEt3bQRuOmPD&cc_load_policy=0&vq=hd1080&playsinline=1"
          embed
        />
      )}

      {solution.slug === 'yapay-zeka-ve-goruntu-isleme' && (
        <VideoBlock
          locale={locale}
          eyebrow={d.video.solutionEyebrow}
          title={d.video.visionTitle}
          description={d.video.visionDescription}
          poster=""
          src="https://www.youtube-nocookie.com/embed/XGs8FxOB3UA?si=f2gJpMKeA4K9kk52&cc_load_policy=0&vq=hd1080&playsinline=1"
          embed
        />
      )}

      {solution.slug === 'kurumsal-uygulamalar-ve-entegrasyon' && (
        <VideoBlock
          locale={locale}
          eyebrow={d.video.solutionEyebrow}
          title={d.video.enterpriseTitle}
          description={d.video.enterpriseDescription}
          poster=""
          src="https://www.youtube-nocookie.com/embed/J3c8giY0PW4?cc_load_policy=0&vq=hd1080&playsinline=1"
          embed
        />
      )}

      {solution.slug === 'akilli-surec-otomasyonu' && (
        <VideoBlock
          locale={locale}
          eyebrow={d.video.solutionEyebrow}
          title={d.video.automationTitle}
          description={d.video.automationDescription}
          poster=""
          src="https://www.youtube-nocookie.com/embed/qnNKF5aOLvY?cc_load_policy=0&vq=hd1080&playsinline=1"
          embed
        />
      )}

      {solution.slug === 'dijital-kimlik-biyometri-ve-erisim' && (
        <VideoBlock
          locale={locale}
          eyebrow={d.video.solutionEyebrow}
          title={d.video.identityTitle}
          description={d.video.identityDescription}
          poster=""
          src="https://www.youtube-nocookie.com/embed/CYVlslfMgJ0?cc_load_policy=0&vq=hd1080&playsinline=1"
          embed
        />
      )}

      <CtaBand
        locale={locale}
        title={
          locale === 'en'
            ? `Let’s start a defined PoC for ${solution.name}`
            : `${solution.name} için tanımlı bir PoC başlatalım`
        }
        secondaryLabel={locale === 'en' ? 'All Solutions' : 'Tüm Çözümler'}
        secondaryHref={route(locale, 'solutions')}
      />
    </>
  )
}
