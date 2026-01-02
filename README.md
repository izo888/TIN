# Mini sklep internetowy (projekt)
Front: HTML/CSS/JS (vanilla)  
Back: Node.js + Express + SQLite + logowanie (sessions)

## Wymagania
- Node.js 18+

## Uruchomienie
1) Zainstaluj paczki:
   ```bash
   npm install
   ```
2) Skopiuj `.env.example` -> `.env` i ustaw `SESSION_SECRET`:
   ```bash
   cp .env.example .env
   ```
3) Wstaw przykładowe produkty:
   ```bash
   npm run seed
   ```
4) Start:
   ```bash
   npm run dev
   ```
Otwórz: http://localhost:3000

## Strony
- /index.html (home)
- /shop.html (lista produktów)
- /product.html?id=1 (produkt)
- /cart.html (koszyk w localStorage)
- /checkout.html (złożenie zamówienia — wymaga logowania)
- /login.html, /register.html
- /account.html (lista zamówień)
- /about.html, /contact.html (kontakt zapisuje do bazy)

## Jak podmienić grafiki?
Wrzuć swoje pliki do `public/assets/` i w seedzie podmień `image_url`.
