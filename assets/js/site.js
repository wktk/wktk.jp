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

const loadExternalScripts = () => {
  if (ads.length) {
    loadScript('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3703878768228760', { crossOrigin: 'anonymous' })
  }
}
addEventListener('scroll', loadExternalScripts, { once: true, passive: true })
