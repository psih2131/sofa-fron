const COUNTER_ID = 115706675
const CONSENT_KEY = 'cookie-consent'
const CONSENT_EVENT = 'cookie-consent-accepted'

type YmFn = (id: number, method: string, ...args: unknown[]) => void

function hasAnalyticsConsent() {
  return sessionStorage.getItem(CONSENT_KEY) === 'accepted'
}

function loadYandexMetrika() {
  if (!hasAnalyticsConsent() || document.querySelector('script[data-yandex-metrika]'))
    return

  const script = document.createElement('script')
  script.type = 'text/javascript'
  script.dataset.yandexMetrika = '1'
  script.text = `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=115706675','ym');ym(115706675,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});`
  document.head.appendChild(script)
}

export default defineNuxtPlugin(() => {
  const router = useRouter()
  let isFirstHit = true

  loadYandexMetrika()
  window.addEventListener(CONSENT_EVENT, loadYandexMetrika)

  router.afterEach((to) => {
    if (isFirstHit) {
      isFirstHit = false
      return
    }

    if (!hasAnalyticsConsent())
      return

    const ym = (window as Window & { ym?: YmFn }).ym
    ym?.(COUNTER_ID, 'hit', to.fullPath)
  })
})
