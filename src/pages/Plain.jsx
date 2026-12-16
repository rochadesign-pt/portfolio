import { Button, Eyebrow, Tbc, raw, shown } from '../components/ui'
import DotDissolve from '../components/DotDissolve'
import { useLang } from '../lib/i18n'
import { useRouter } from '../lib/router'
import { studio } from '../data/site'
import { archive } from '../data/archive'

/* Privacy policy and 404. Plain text pages on the same shell as the rest of the site. */

// DRAFT: written as a starting point for a small studio site. Have it reviewed before launch.
const PRIVACY = {
  eyebrow: { en: 'Privacy', pt: 'Privacidade' },
  title: { en: 'Your details, and what we do with them.', pt: 'Os seus dados, e o que fazemos com eles.' },
  updated: { en: 'Draft, last updated November 2026', pt: 'Rascunho, atualizado em novembro de 2026' },
  blocks: [
    {
      h: { en: 'Who we are', pt: 'Quem somos' },
      p: { en: 'Rocha Design Studio, Ílhavo, Portugal. We are responsible for the personal data you send through this site.', pt: 'Rocha Design Studio, Ílhavo, Portugal. Somos responsáveis pelos dados pessoais que envia através deste site.' },
    },
    {
      h: { en: 'What we collect', pt: 'O que recolhemos' },
      p: { en: 'Only what you write in the contact form: name, email, company, your message, budget, dates and any file you attach. We do not use advertising cookies or trackers.', pt: 'Apenas o que escreve no formulário de contacto: nome, email, empresa, mensagem, orçamento, datas e algum ficheiro que anexe. Não usamos cookies de publicidade nem rastreadores.' },
    },
    {
      h: { en: 'Why, and for how long', pt: 'Porquê, e por quanto tempo' },
      p: { en: 'To reply to you and, if we work together, to prepare a proposal. We keep messages for up to 24 months, then delete them. Newsletter notes only if you ticked the box, and you can stop them at any time.', pt: 'Para lhe responder e, se trabalharmos juntos, preparar uma proposta. Guardamos as mensagens até 24 meses e depois apagamos. Notas do estúdio só se marcou a opção, e pode cancelá-las quando quiser.' },
    },
    {
      h: { en: 'Who else sees it', pt: 'Quem mais tem acesso' },
      p: { en: 'Nobody, except the services that run the site and deliver the form to our inbox: Vercel (hosting), Resend (email delivery) and Cloudflare Turnstile (the anti-spam check on the form). We never sell or share your details.', pt: 'Ninguém, além dos serviços que alojam o site e entregam o formulário na nossa caixa de correio: Vercel (alojamento), Resend (envio de email) e Cloudflare Turnstile (a verificação anti-spam do formulário). Nunca vendemos nem partilhamos os seus dados.' },
    },
    {
      h: { en: 'Your rights', pt: 'Os seus direitos' },
      p: { en: 'Under the GDPR you can ask to see, correct or delete your data, or object to its use. Write to us and we will do it. You can also complain to the CNPD (cnpd.pt).', pt: 'Pelo RGPD pode pedir para ver, corrigir ou apagar os seus dados, ou opor-se ao seu uso. Escreva-nos e tratamos disso. Também pode apresentar queixa à CNPD (cnpd.pt).' },
    },
  ],
}

export function Privacy() {
  const { t } = useLang()
  return (
    <section className="plain">
      <div className="container">
        <Eyebrow>{t(PRIVACY.eyebrow)}</Eyebrow>
        <h1 className="display">{t(PRIVACY.title)}</h1>
        <p className="label" style={{ marginTop: 24 }}>
          {t(PRIVACY.updated)}
        </p>
        <div className="plain-body">
          {PRIVACY.blocks.map((b, i) => (
            <div key={i}>
              <h2>{t(b.h)}</h2>
              <p>{t(b.p)}</p>
            </div>
          ))}
          {shown(studio.email) && <div>
            <h2>{t({ en: 'Contact', pt: 'Contacto' })}</h2>
            <p>
              <a className="link" href={`mailto:${raw(studio.email)}`}>
                <Tbc v={studio.email} />
              </a>
            </p>
          </div>}
        </div>
      </div>
    </section>
  )
}

/** Text from the previous site, word for word. noindex, not in the sitemap, linked only from the footer. */
export function Archive() {
  const { t } = useLang()
  const paras = (p) => (Array.isArray(p) ? p : p ? [p] : [])
  return (
    <section className="plain archive">
      <div className="container">
        <Eyebrow>{t(archive.eyebrow)}</Eyebrow>
        <h1 className="display">{t(archive.title)}</h1>
        <p className="label" style={{ marginTop: 24 }}>{t(archive.note)}</p>
        <div className="plain-body" lang="en">
          {archive.sections.map((s) => (
            <article key={s.h} className="archive-section">
              <h2 className="h3">{s.h}</h2>
              {s.blocks.map((b, i) => (
                <div key={i} className="archive-block">
                  {b.h && <p className="label">{b.h}</p>}
                  {b.lead && <p className="archive-lead">{b.lead}</p>}
                  {paras(b.p).map((p, k) => <p key={k}>{p}</p>)}
                  {b.list && <ul>{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NotFound() {
  const { t } = useLang()
  const { navigate } = useRouter()
  return (
    <section className="plain plain-404">
      <div className="container">
        <DotDissolve text="404" className="nf-dots" />
        <Eyebrow>404</Eyebrow>
        <h1 className="display">
          <span className="muted">{t({ en: 'Nothing here.', pt: 'Nada por aqui.' })}</span>{' '}
          {t({ en: 'The page moved or never existed.', pt: 'A página mudou ou nunca existiu.' })}
        </h1>
        <Button size="lg" href="/" onClick={(e) => (e.preventDefault(), navigate('/'))}>
          {t({ en: 'Back to the home page', pt: 'Voltar ao início' })}
        </Button>
      </div>
    </section>
  )
}
