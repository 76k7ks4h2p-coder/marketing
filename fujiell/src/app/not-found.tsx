import type { Metadata } from 'next'
import Image from 'next/image'

import mascotBack from '@/assets/mascot/back.png'
import { ButtonLink } from '@/components/ui/button'
import { Phrase } from '@/components/ui/phrase'

export const metadata: Metadata = {
  title: 'ページが見つかりません',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <section className="relative overflow-clip bg-marble pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="container-x grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <p
            aria-hidden="true"
            className="font-display text-[clamp(5rem,16vw,12rem)] leading-[0.8] tracking-[-0.04em] text-pink-deep italic"
          >
            404
          </p>
          <h1 className="mt-6 text-[clamp(1.6rem,3.2vw,2.4rem)]">
            <Phrase>お探しのページが見つかりませんでした。</Phrase>
          </h1>
          <p className="mt-4 max-w-lg text-ink-2">
            ページが移動したか、URL
            が変わった可能性があります。トップページから、もう一度お探しください。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">トップページへ</ButtonLink>
            <ButtonLink href="/contact/" variant="outline">
              お問い合わせ
            </ButtonLink>
          </div>
        </div>
        <figure className="mx-auto w-48 md:w-64">
          <Image src={mascotBack} alt="" sizes="256px" className="h-auto w-full" />
          <figcaption className="mt-3 text-center text-sm text-ink-2">
            ……どこにいったのかな？
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
