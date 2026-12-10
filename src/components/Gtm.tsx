// Todo el tracking entra por Google Tag Manager, no con scripts sueltos
// (ítem "Google Tag Manager Optimization" del checklist).
// Si NEXT_PUBLIC_GTM_ID está vacío no se inyecta nada.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID
// ponytail: GA4 directo (gtag.js) mientras no haya contenedor GTM. Si algún día
// se crea uno, se pone NEXT_PUBLIC_GTM_ID, la etiqueta GA4 va dentro y esto sobra.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function Gtm() {
  if (!GTM_ID && GA_ID) {
    return (
      <>
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script
          id="ga4"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
          }}
        />
      </>
    )
  }
  if (!GTM_ID) return null
  return (
    <script
      id="gtm"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
      }}
    />
  )
}

export function GtmNoScript() {
  if (!GTM_ID) return null
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  )
}
