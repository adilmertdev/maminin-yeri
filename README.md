# Maminin Yeri

Arsin / Trabzon'daki **Maminin Yeri** için tek sayfalık, statik web sitesi.

- Menü (imza lezzet: hamburger + patates), içecekler, çalışma saatleri, konum
- WhatsApp ile sipariş formu (sunucu yok; sipariş müşterinin kendi WhatsApp'ında hazır mesaj olarak açılır)
- Kaydırınca hamburger katmanlarının hafifçe ayrıldığı animasyon (sade CSS/JS; `prefers-reduced-motion` ile sabit)
- Saf HTML / CSS / JS, derleme adımı yok

## Yerelde çalıştırma

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Yayın

Site [https://adilmertdev.github.io/maminin-yeri/](https://adilmertdev.github.io/maminin-yeri/) adresinde GitHub Pages ile yayınlanır. Kaynak `main` dalının köküdür; bu dala gelen değişiklikler aynı adreste yayına girer.

Canonical, Open Graph ve schema.org adresleri bu URL'yi kullanır. `robots.txt` ve `sitemap.xml` sitenin kökündedir.

Görseller yapay zekâ ile üretilmiş temsilî görsellerdir.

Web sitesi: [Rammein Software](https://rammein.com.tr)
