const share = document.querySelector('.share')
if (share) {
  const { title, url } = share.dataset

  const copyButton = share.querySelector('.share-copy')
  let copiedTimer
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n${url}`)
    } catch (err) {
      console.error('Failed to copy: ', err)
      return
    }
    copyButton.classList.add('copied')
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => copyButton.classList.remove('copied'), 2000)
  })

  if (navigator.share) {
    const native = share.querySelector('.share-native')
    native.hidden = false
    native.querySelector('button').addEventListener('click', () => {
      navigator.share({ title, url }).catch(() => {})
    })
  }
}

const loadScript = (src, attrs = {}) => {
  const script = document.createElement('script')
  script.src = src
  script.async = true
  Object.assign(script, attrs)
  document.head.append(script)
}

const ads = document.querySelectorAll('ins.adsbygoogle')
for (const _ of ads) (window.adsbygoogle = window.adsbygoogle || []).push({})

let loaded = false
const loadExternalScripts = () => {
  if (loaded) return
  loaded = true
  const tweets = document.querySelectorAll('.twitter-tweet')
  if (tweets.length) {
    const dark = matchMedia('(prefers-color-scheme: dark)')
    const originals = [...tweets].map((tweet) => tweet.cloneNode(true))
    const setTheme = (tweets) => {
      for (const tweet of tweets) tweet.dataset.theme = dark.matches ? 'dark' : 'light'
    }
    // 埋め込みは描画した後にテーマを変えられないので、OS の設定が変わったら描画前の要素に戻して描画し直す
    dark.addEventListener('change', () => {
      const fresh = [...document.querySelectorAll('.twitter-tweet')].map((tweet, i) => {
        const original = originals[i].cloneNode(true)
        tweet.replaceWith(original)
        return original
      })
      setTheme(fresh)
      window.twttr?.widgets?.load()
    })
    setTheme(tweets)
    loadScript('https://platform.twitter.com/widgets.js')
  }
  if (ads.length) {
    loadScript('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3703878768228760', { crossOrigin: 'anonymous' })
  }
}
addEventListener('scroll', loadExternalScripts, { once: true, passive: true })
// スクロールできないページでは scroll が起きないので、広告やツイートが最初から画面の近くにあればそれで読み込む
const observer = new IntersectionObserver((entries) => {
  if (!entries.some((entry) => entry.isIntersecting)) return
  observer.disconnect()
  loadExternalScripts()
}, { rootMargin: '200px' })
for (const element of document.querySelectorAll('ins.adsbygoogle, .twitter-tweet')) observer.observe(element)
