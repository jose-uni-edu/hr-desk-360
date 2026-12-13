import { useEffect, useState } from 'react'

/**
 * useState gibi çalışır ama değeri tarayıcının LocalStorage'ında da saklar.
 * Böylece sayfa yenilense ya da tarayıcı kapansa bile veriler kaybolmaz.
 *
 * @param {string} anahtar  LocalStorage'da verinin saklanacağı isim
 * @param {any} baslangicDegeri  Kayıt yoksa kullanılacak değer (demo verisi)
 */
export function useLocalStorage(anahtar, baslangicDegeri) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar)
      return kayitli ? JSON.parse(kayitli) : baslangicDegeri
    } catch {
      return baslangicDegeri
    }
  })

  // Değer her değiştiğinde LocalStorage'a yaz
  useEffect(() => {
    localStorage.setItem(anahtar, JSON.stringify(deger))
  }, [anahtar, deger])

  return [deger, setDeger]
}
