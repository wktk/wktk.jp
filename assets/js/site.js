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
