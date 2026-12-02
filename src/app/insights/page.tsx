import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { formatDate } from '@/lib/formatDate'
import { loadArticles } from '@/lib/mdx'

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Notes from the field on shipping production AI: agent design, evals, voice, infra, and the messy details between a demo and a live system.',
  alternates: { canonical: '/insights' },
  openGraph: {
    type: 'website',
    url: '/insights',
    title: 'Insights | ESARC',
    description:
      'Notes from the field on shipping production AI. Agent design, evals, voice, infra.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights | ESARC',
    description:
      'Notes from the field on shipping production AI. Agent design, evals, voice, infra.',
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://esarc.dev',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Insights',
      item: 'https://esarc.dev/insights',
    },
  ],
}

export default async function Insights() {
  let articles = await loadArticles()

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <PageIntro eyebrow="Insights" title="Notes from the field">
        <p>
          What we learn building production AI for startups and small teams.
          Agent design, evals, voice, infra, and the messy details between a
          demo and a live system.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="space-y-8 sm:space-y-10">
          {articles.map((article) => (
            <FadeIn key={article.href}>
              <article>
                <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-950/5 sm:p-10">
                  <div className="relative lg:-mx-4 lg:flex lg:justify-end">
                    <div className="pt-10 lg:w-2/3 lg:flex-none lg:px-4 lg:pt-0">
                      <h2 className="font-display text-2xl font-semibold text-neutral-950">
                        <Link href={article.href}>{article.title}</Link>
                      </h2>
                      <dl className="lg:absolute lg:left-0 lg:top-0 lg:w-1/3 lg:px-4">
                        <dt className="sr-only">Published</dt>
                        <dd className="absolute left-0 top-0 text-sm text-neutral-950 lg:static">
                          <time dateTime={article.date}>
                            {formatDate(article.date)}
                          </time>
                        </dd>
                        <dt className="sr-only">Author</dt>
                        <dd className="mt-6 flex gap-x-4">
                          <div className="flex-none overflow-hidden rounded-xl bg-neutral-100">
                            <Image
                              alt=""
                              {...article.author.image}
                              className="h-12 w-12 object-cover grayscale"
                            />
                          </div>
                          <div className="text-sm text-neutral-950">
                            <div className="font-semibold">
                              {article.author.name}
                            </div>
                            <div>{article.author.role}</div>
                          </div>
                        </dd>
                      </dl>
                      <p className="mt-6 max-w-2xl text-base text-neutral-600">
                        {article.description}
                      </p>
                      <Button href={article.href} className="mt-8">
                        Read <span className="sr-only">{article.title}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>

      <ContactSection />
    </>
  )
}
