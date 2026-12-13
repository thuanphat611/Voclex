chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'voclex-look-up-word',
    title: 'Look up in Voclex Dictionary',
    contexts: ['selection'],
  })
})

chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId !== 'voclex-look-up-word') return

  const word = info.selectionText?.trim()
  if (!word) return

  await chrome.storage.local.set({
    voclexView: 'dictionary',
    voclexLookupWord: word,
  })

  if (chrome.action.openPopup) {
    await chrome.action.openPopup()
  }
})
