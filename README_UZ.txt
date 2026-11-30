SORA FLOWERS TELEGRAM MINI APP — VERSION 6.8\n================================================\n\nSORA FLOWERS MINI APP — V6 DUSTY ROSE

Deploy notes:
- FastAPI backend: uvicorn server:app --host 0.0.0.0 --port $PORT
- Build: pip install -r requirements.txt
- Frontend is served from /static/index.html; root index.html is kept in sync.
- Telegram WebApp header, background and bottom bar use #FFF9F6.
- Address map uses Leaflet + OpenStreetMap and Nominatim reverse/forward geocoding.
- Nominatim requests are serialized with at least 1.1 seconds between requests.
- Orders include latitude/longitude and the backend sends a Google Maps link to the shop admin.
- Existing localStorage cart, favorites and profile/address storage are retained.

Keep Render environment variables already configured (BOT_TOKEN, ADMIN_CHAT_ID, WEBAPP_URL, WEBHOOK_SECRET, ADMIN_API_KEY).


XAVFSIZLIK SOZLAMALARI (v6.4):
- Render muhitida BOT_TOKEN, ADMIN_CHAT_ID, WEBAPP_URL, WEBHOOK_SECRET va ADMIN_API_KEY maxfiy environment variable sifatida sozlanishi kerak.
- WEBHOOK_SECRET majburiy: Telegram webhook secret_token qiymati bilan aynan bir xil bo‘lishi kerak.
- CORS_ORIGINS kerak bo‘lsa vergul bilan ajratilgan ishonchli Netlify domenlari ro‘yxati bilan belgilanadi.
- BOT_TOKEN yoki ADMIN_API_KEY ni frontend HTML ichiga yozmang.


SORA FLOWERS v6.7 — UI VA SINXRONIZATSIYA YANGILANISHLARI
- Bottom navigation savatcha SVG ikonasi tiklandi; 6 ta bo‘lim icon-only ko‘rinishda.
- Mobil katalog va featured mahsulotlar 2 ustunli GRID; planshet 3, desktop 4 ustun.
- Profil saqlangandan so‘ng ma’lumot kartasi ko‘rsatiladi; Tahrirlash orqali forma qayta ochiladi.
- Telegram initData bilan himoyalangan /api/state va /api/profile endpointlari qo‘shildi.
- customers va customer_state jadvallari avtomatik yaratiladi; mavjud orders jadvali saqlanadi.
- Savatcha va sevimlilar Telegram user ID bo‘yicha serverda saqlanadi; mavjud localStorage ma’lumotlari server holati bilan birlashtiriladi.
- Savatcha buyurtma yaratilganda yoki qabul qilinganda avtomatik tozalanmaydi; buyurtma "Yetkazildi" holatiga o‘tganda faqat buyurtmadagi miqdorlar server savatchasidan ayriladi.
- Ombor qoldig‘i faqat admin aniq qoldiq kiritgan mahsulotlar uchun nazorat qilinadi; buyurtma qabul qilinganda qoldiqdan ayriladi, buyurtma bekor qilinsa qaytariladi.

MUHIM DEPLOY ESLATMASI:
Render’da orders.sqlite3 fayli saqlanib qolishi uchun Persistent Disk ulang va disk mount path’ini loyiha DB joylashgan katalogga moslang. Agar disk /var/data bo‘lsa, Render Environment’da DATABASE_PATH=/var/data/orders.sqlite3 qiymatini kiriting. Aks holda Render qayta deploy/restart paytida SQLite ma’lumotlari yo‘qolishi mumkin.

Telegram chat-list Open va pastki Open tugmalarining URL sozlamalari BotFather/Telegram bot konfiguratsiyasida boshqariladi; ZIP ichidagi frontend ularni mustaqil o‘zgartira olmaydi. Inline keyboard web_app URL esa WEBAPP_URL environment variable orqali olinadi.


SORA FLOWERS v6.8 — ADMIN PANEL SOZLAMALARI
================================================

Yangi Web Admin:
- Frontend Netlify rootida bo‘lsa: https://sora-flowers.netlify.app/admin/
- Backend FastAPI static hosting orqali ishlasa: https://YOUR-BACKEND-DOMAIN/admin/

Render Environment Variables:
- BOT_TOKEN: Telegram bot tokeni (mavjud sozlama)
- ADMIN_CHAT_ID: yangi buyurtmalar xabari boradigan admin guruh/chat ID (mavjud sozlama)
- WEBAPP_URL: mijoz Mini App URL (mavjud sozlama)\n- ADMIN_WEB_URL: Web Admin URL (default: WEBAPP_URL + /admin/)
- WEBHOOK_SECRET: Telegram webhook maxfiy tokeni (mavjud sozlama)
- DATABASE_PATH: persistent diskdagi SQLite fayl yo‘li, masalan /var/data/orders.sqlite3
- ADMIN_API_KEY: admin API uchun kuchli maxfiy kalit
- ADMIN_USERNAME: Web Admin egasi login (default: owner)
- ADMIN_PASSWORD: Web Admin egasi paroli (agar berilmasa ADMIN_API_KEY parol sifatida ishlatiladi)
- ADMIN_USER_IDS: Telegram admin foydalanuvchilari ID raqamlari, vergul bilan ajratiladi

Telegram Admin:
- Botga /admin yuboring.
- Bot webhook ADMIN_USER_IDS ichidagi Telegram IDlarni tekshiradi.
- /addproduct Nomi | Narxi | Kategoriya | Qoldiq
- /setprice PRODUCT_ID PRICE
- /stock PRODUCT_ID QUANTITY
- /addcategory Kategoriya nomi
- /setname PRODUCT_ID | Yangi nom
- /setcategory PRODUCT_ID | Kategoriya
- /setdesc PRODUCT_ID | Tavsif
- Mahsulot rasmini yangilash uchun /setimage PRODUCT_ID caption bilan rasm yuboring.
- Mahsulot IDlarini /admin -> Mahsulotlar ro‘yxatidan ko‘rish mumkin.

Web Admin:
- Login: ADMIN_USERNAME
- Parol: ADMIN_PASSWORD (yoki ADMIN_API_KEY)
- Admin sessiyasi brauzer sessionStorage ichida 12 soat saqlanadi.

MUHIM:
1. ADMIN_API_KEY va ADMIN_PASSWORD ni ommaviy joyda ulashmang.
2. ADMIN_USER_IDS ga faqat ishonchli admin Telegram IDlarni kiriting.
3. SQLite DB va yuklangan rasmlar saqlanishi uchun Render Persistent Disk sozlang.
4. Mavjud production DBni yangi deploydan oldin zaxiralang.
5. Telegram webhookni WEBHOOK_SECRET bilan qayta tekshiring.
6. Web Admin gift card yaratish/statusini boshqaradi; gift cardni checkoutda sarflash/to‘lovdan yechish hali integratsiya qilinmagan.
7. Mahsulotlar uchun ombor hisobi faqat admin aniq qoldiq kiritganidan keyin faollashadi. Eski mahsulotlarga noma’lum qoldiq qiymati to‘qib yozilmaydi.
8. Telegram Admin orqali rasm yuklash uchun bot webhook Telegram photo update qabul qilishi kerak.


V6.8 YANGI IMKONIYATLAR:
- Web Admin Panel: /admin/
- Telegram Admin Panel: /admin buyrug‘i va inline boshqaruv menyusi.
- Yagona products/categories/orders/inventory/customers/gift_cards/admin_users/settings ma’lumotlar bazasi.
- Mahsulot CRUD, narx, kategoriya, rasm va ombor boshqaruvi.
- Buyurtma statuslari va status o‘zgarishiga bog‘langan ombor hisob-kitobi.
- Administrator rollari: owner, administrator, manager, operator.
- Gift Card yaratish, status boshqarish va redemption history jadvali.
- Web Admin dashboard, mijozlar, hisobotlar va yetkazib berish tariflari sozlamalari.
- Mijoz katalogi serverdagi faol mahsulotlar va kategoriyalarni yuklaydi.
- Web Admin tomonidan o‘zgartirilgan yetkazib berish narxlari checkoutda server bilan sinxronlanadi.
- Mahsulot nomi o‘zgarganda serverdagi savat va sevimlilar nomlari ham migratsiya qilinadi.

V6.8 CHEKLOVLARI:
- Gift Card checkoutda to‘lov sifatida sarflash hali ulanmagan; admin faqat karta yaratish va holatini boshqaradi.
- Web Admin statistikasi mavjud orders bazasidagi real ma’lumotlar bilan cheklangan; xarajatlar va sof foyda hisoboti uchun alohida xarajatlar moduli kerak.
- Telegram Admin mahsulot boshqaruvi buyruqlar orqali ham ishlaydi; rasm uchun /setimage PRODUCT_ID caption bilan rasm yuboriladi.
- Telegram Android/iOS/Desktop real qurilmalarida vizual sinov bajarilmagan; backend API, Python va JavaScript sintaksis testlari bajarilgan.


SORA FLOWERS v6.8.1 — TELEGRAM WEBHOOK FIX
================================================

- Backend ishga tushganda Telegram setWebhook avtomatik chaqiriladi.
- Telegram'ga WEBHOOK_SECRET aynan Render Environment'dagi qiymat bilan yuboriladi.
- Webhook URL Render'ning RENDER_EXTERNAL_URL qiymatidan avtomatik olinadi.
- Agar maxsus domen ishlatilsa, WEBHOOK_URL environment variable orqali to'liq webhook URL berish mumkin.
- Telegram webhook ro'yxatdan o'tishi va xato yuz bersa, natija Render Application Logs'ga maxfiy tokenlarsiz yoziladi.
- WEBHOOK_SECRET 1–256 belgidan iborat bo'lishi va faqat A-Z, a-z, 0-9, _ va - belgilaridan foydalanishi kerak.

Render'da mavjud BOT_TOKEN va WEBHOOK_SECRET qiymatlarini saqlang. Yangi deploy tugagach, Logs'da
"Telegram webhook registered successfully" yozuvi chiqishini tekshiring. Shundan keyin botga /start yuboring.


V6.8.2 — GUL PARVARISHI MAYDONLARI
Web Admin > Mahsulotlar > Mahsulot qo‘shish/tahrirlash formasida Sug‘orish, Harorat, Yorug‘lik talabi, Parvarish qiyinligi va Zaharli/Xavfsiz maydonlarini to‘ldiring. Saqlangandan so‘ng ma’lumotlar mahsulot tafsilotlari sahifasida ko‘rinadi. Eski mahsulotlar uchun bu maydonlarni alohida to‘ldirib saqlash kerak.


SORA FLOWERS v6.8.3 — YANGI MAHSULOTLAR
- Katalogga 6 ta yangi o‘simlik kompozitsiyasi qo‘shilgan.
- Narxlar va ombor qoldiqlari ataylab 0 qilib qoldirilgan: Admin Panel’da haqiqiy narx va qoldiqni kiriting.
- Rasmlar WebP formatida optimallashtirilgan.
PK            �     

V6.8.5 KATALOG: №8–№25 mahsulotlari va optimallashtirilgan rasmlar server ishga tushganda avtomatik bazaga qo‘shiladi. Eski ma’lumotlar saqlanadi.
