import os, json, hmac, hashlib, time, sqlite3
from urllib.parse import parse_qsl
from pathlib import Path
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from dotenv import load_dotenv
import httpx
load_dotenv()

BASE=Path(__file__).parent
BOT_TOKEN=os.getenv('BOT_TOKEN','')
ADMIN_CHAT_ID=os.getenv('ADMIN_CHAT_ID','')
BOT_USERNAME=os.getenv('BOT_USERNAME','')
WEBAPP_URL=os.getenv('WEBAPP_URL','')
WEBHOOK_SECRET=os.getenv('WEBHOOK_SECRET','')
DB=BASE/'orders.sqlite3'
app=FastAPI(title='Sora Flowers Mini App')
# Telegram Mini App may be opened from the production Netlify domain,
# a Netlify deploy-preview domain, or an updated custom frontend domain.
# The API does not use cookie credentials; protected endpoints validate
# Telegram initData (or the admin API key) independently of CORS.
app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=False,
    allow_methods=['*'],
    allow_headers=['*'],
    max_age=600,
)

class Customer(BaseModel):
    name:str=Field(min_length=2,max_length=100)
    phone:str=Field(min_length=9,max_length=25)
    address:str=Field(min_length=5,max_length=500)
    delivery_time:str=Field(default='',max_length=100)
    note:str=Field(default='',max_length=1000)
    latitude:float|None=Field(default=None,ge=-90,le=90)
    longitude:float|None=Field(default=None,ge=-180,le=180)
class Item(BaseModel):
    name:str=Field(min_length=1,max_length=160)
    qty:int=Field(ge=1,le=30)
    price:int=Field(ge=0,le=100000000)
class Order(BaseModel):
    customer:Customer
    delivery_method:str=Field(default='standard',max_length=20)
    payment_method:str=Field(default='cash',max_length=30)
    items:list[Item]=Field(min_length=1,max_length=30)
    total:int=Field(ge=0,le=1000000000)

DELIVERY_FEES={'standard':20000,'express':30000,'bts':43750}
DELIVERY_LABELS={'standard':'Standard','express':'Tezkor','bts':'BTS pochta'}

def init_db():
    with sqlite3.connect(DB) as c:
        c.execute("""CREATE TABLE IF NOT EXISTS orders(
            id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            telegram_user_id TEXT, customer_name TEXT, phone TEXT, address TEXT,
            delivery_time TEXT, payment_method TEXT, items_json TEXT, total INTEGER,
            status TEXT DEFAULT 'new', delivery_method TEXT DEFAULT 'standard',
            delivery_fee INTEGER DEFAULT 0, note TEXT DEFAULT '',
            latitude REAL, longitude REAL)""")
        existing={row[1] for row in c.execute("PRAGMA table_info(orders)").fetchall()}
        migrations={
            'delivery_method':"ALTER TABLE orders ADD COLUMN delivery_method TEXT DEFAULT 'standard'",
            'delivery_fee':"ALTER TABLE orders ADD COLUMN delivery_fee INTEGER DEFAULT 0",
            'note':"ALTER TABLE orders ADD COLUMN note TEXT DEFAULT ''",
            'latitude':"ALTER TABLE orders ADD COLUMN latitude REAL",
            'longitude':"ALTER TABLE orders ADD COLUMN longitude REAL",
        }
        for col,sql in migrations.items():
            if col not in existing:c.execute(sql)

def load_catalog():
    # ZIP catalog is embedded in index.html; also support a standalone catalog.json.
    catalog_file=BASE/'catalog.json'
    if catalog_file.exists():
        return json.loads(catalog_file.read_text('utf-8'))
    html_file=BASE/'index.html'
    if not html_file.exists():
        html_file=BASE/'static'/'index.html'
    if not html_file.exists():
        raise RuntimeError('Katalog topilmadi: index.html mavjud emas')
    html=html_file.read_text('utf-8')
    import re
    match=re.search(r'<script id="data" type="application/json">([\s\S]*?)</script>',html)
    if not match:
        raise RuntimeError('index.html ichida katalog ma’lumoti topilmadi')
    return json.loads(match.group(1))
init_db()

def verify_init_data(raw:str):
    if not BOT_TOKEN or not raw or len(raw)>8192: return None
    parsed=parse_qsl(raw,keep_blank_values=True)
    # Reject duplicate keys rather than accepting ambiguous signed payloads.
    if len({k for k,_ in parsed}) != len(parsed): return None
    pairs=dict(parsed)
    their_hash=pairs.pop('hash',None)
    if not their_hash or len(their_hash)!=64: return None
    try:
        auth_date=int(pairs.get('auth_date','0') or 0)
    except (TypeError,ValueError):
        return None
    now=time.time()
    if auth_date<=0 or now-auth_date>86400 or auth_date-now>300: return None
    data_check='\n'.join(f'{k}={v}' for k,v in sorted(pairs.items()))
    secret=hmac.new(b'WebAppData',BOT_TOKEN.encode(),hashlib.sha256).digest()
    ours=hmac.new(secret,data_check.encode(),hashlib.sha256).hexdigest()
    if not hmac.compare_digest(ours,their_hash): return None
    try:
        user=json.loads(pairs.get('user','{}'))
        return user if isinstance(user,dict) and user.get('id') is not None else None
    except Exception:
        return None

async def notify_admin(text):
    if not BOT_TOKEN or not ADMIN_CHAT_ID:
        raise RuntimeError('BOT_TOKEN yoki ADMIN_CHAT_ID sozlanmagan')
    async with httpx.AsyncClient(timeout=12) as client:
        r = await client.post(
            f'https://api.telegram.org/bot{BOT_TOKEN}/sendMessage',
            json={'chat_id': ADMIN_CHAT_ID, 'text': text}
        )
        r.raise_for_status()
        data = r.json()
        if not data.get('ok'):
            raise RuntimeError(data.get('description', 'Telegram xabar yuborilmadi'))
        return data.get('result')

@app.get('/api/health')
def health(): return {'ok':True,'service':'Sora Flowers'}

START_TEXT = ("🌿 SORA FLOWERS ga xush kelibsiz!\n\n"
    "Assalomu alaykum! 💚\n\n"
    "Biz sizga uyingiz va ofisingiz uchun turli xil chiroyli xona gullarini taklif qilamiz.\n\n"
    "🌱 Sifatli va saralangan gullar\n"
    "🎁 Sovg‘a uchun ajoyib tanlov\n"
    "🚚 Yetkazib berish xizmati mavjud\n\n"
    "📍 Manzil: Toshkent shahri, Chorsu bozori\n"
    "📞 Aloqa: +998 94 628 20 04\n\n"
    "🛍 Katalogimizni ko‘ring, o‘zingizga yoqqan gulni tanlang va buyurtma bering!\n\n"
    "SORA FLOWERS — Tabiat go‘zalligi sizning uyingizda!")

async def telegram_call(method, payload):
    if not BOT_TOKEN:
        raise HTTPException(503, 'BOT_TOKEN serverda sozlanmagan')
    async with httpx.AsyncClient(timeout=15) as client:
        r = await client.post(f'https://api.telegram.org/bot{BOT_TOKEN}/{method}', json=payload)
        r.raise_for_status()
        data = r.json()
        if not data.get('ok'):
            raise RuntimeError(data.get('description','Telegram API xatosi'))
        return data.get('result')

@app.post('/telegram/webhook')
async def telegram_webhook(update: dict, x_telegram_bot_api_secret_token: str = Header(default='')):
    if not WEBHOOK_SECRET:
        raise HTTPException(503, 'WEBHOOK_SECRET serverda sozlanmagan')
    if not hmac.compare_digest(WEBHOOK_SECRET, x_telegram_bot_api_secret_token):
        raise HTTPException(403, 'Webhook secret noto‘g‘ri')
    message = update.get('message') or update.get('edited_message')
    if not message or not message.get('text','').split():
        return {'ok': True}
    text_in = message.get('text','').strip()
    if text_in.startswith('/start'):
        chat_id = message['chat']['id']
        keyboard = {'inline_keyboard': [[{'text':'🛍 Katalogni ko‘rish','web_app':{'url':WEBAPP_URL}}],
            [{'text':'📞 Biz bilan bog‘lanish','url':'https://t.me/Msardor01'}]]}
        await telegram_call('sendMessage', {'chat_id':chat_id,'text':START_TEXT,'reply_markup':keyboard})
    return {'ok': True}

@app.post('/api/orders')
async def create_order(order:Order, x_telegram_init_data:str=Header(default='')):
    user=verify_init_data(x_telegram_init_data)
    if not user: raise HTTPException(401,'Telegram foydalanuvchisi tasdiqlanmadi. Mini App ichidan qayta kiring.')
    if order.delivery_method not in DELIVERY_FEES:
        raise HTTPException(400,'Yetkazib berish turini tanlang.')
    if order.payment_method not in ('cash','card_transfer'):
        raise HTTPException(400,'To‘lov usuli noto‘g‘ri.')
    fee=DELIVERY_FEES[order.delivery_method]
    catalog=load_catalog()
    by_name={p.get('name'):int(p.get('price') or 0) for p in catalog.get('items',[])}
    calc=0
    safe_items=[]
    for it in order.items:
        if it.name not in by_name: raise HTTPException(400,'Katalogda topilmagan mahsulot: '+it.name)
        price=by_name[it.name]
        if price<=0: raise HTTPException(400,'Mahsulot narxi hali belgilanmagan: '+it.name)
        calc+=price*it.qty
        safe_items.append({'name':it.name,'qty':it.qty,'price':price})
    expected_total=calc+fee
    if expected_total!=order.total: raise HTTPException(400,'Buyurtma summasi mos kelmadi. Sahifani yangilang.')
    with sqlite3.connect(DB) as c:
        cur=c.execute('''INSERT INTO orders(
            telegram_user_id,customer_name,phone,address,delivery_time,payment_method,
            items_json,total,delivery_method,delivery_fee,note,latitude,longitude)
            VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)''',
            (str(user.get('id','')),order.customer.name,order.customer.phone,
             order.customer.address,order.customer.delivery_time,order.payment_method,
             json.dumps(safe_items,ensure_ascii=False),expected_total,order.delivery_method,
             fee,order.customer.note,order.customer.latitude,order.customer.longitude))
        oid=cur.lastrowid
    payment_label='Karta o‘tkazmasi (operator tasdiqlaydi)' if order.payment_method=='card_transfer' else 'Yetkazilganda naqd'
    coords=(f"\nXarita koordinatasi: {order.customer.latitude}, {order.customer.longitude}"
            f"\nGoogle Maps: https://www.google.com/maps?q={order.customer.latitude},{order.customer.longitude}"
            if order.customer.latitude is not None and order.customer.longitude is not None else '')
    msg=(f'🌿 SORA FLOWERS — YANGI BUYURTMA №{oid}\n\n'+
         '\n'.join(f"• {x['name']} × {x['qty']} — {x['price']*x['qty']:,} soʻm" for x in safe_items)+
         f"\n\nMahsulotlar: {calc:,} soʻm\nYetkazib berish ({DELIVERY_LABELS[order.delivery_method]}): {fee:,} soʻm"+
         f"\nJami: {expected_total:,} soʻm\nToʻlov: {payment_label}"+
         f"\n\nIsm: {order.customer.name}\nTelefon: {order.customer.phone}"+
         f"\nManzil: {order.customer.address}{coords}"+
         f"\nYetkazish vaqti: {order.customer.delivery_time or 'Kelishiladi'}"+
         f"\nIzoh: {order.customer.note or '—'}\nTelegram ID: {user.get('id','')} ")
    try:
        await notify_admin(msg)
    except Exception as exc:
        raise HTTPException(502, 'Buyurtma bazaga saqlandi, lekin admin guruhiga xabar yuborilmadi. Operator bilan bog‘laning.') from exc
    return {'ok':True,'order_id':oid,'message':'Buyurtma qabul qilindi','delivery_fee':fee,'total':expected_total}

@app.get('/api/my-orders')
def my_orders(x_telegram_init_data:str=Header(default='')):
    user=verify_init_data(x_telegram_init_data)
    if not user: raise HTTPException(401,'Telegram foydalanuvchisi tasdiqlanmadi. Mini App ichidan qayta kiring.')
    uid=str(user.get('id',''))
    with sqlite3.connect(DB) as c:
        c.row_factory=sqlite3.Row
        rows=c.execute('SELECT id, created_at, items_json, total, status FROM orders WHERE telegram_user_id=? ORDER BY id DESC LIMIT 100',(uid,)).fetchall()
    return [{'id':r['id'],'created_at':r['created_at'],'items':json.loads(r['items_json'] or '[]'),'total':r['total'],'status':r['status']} for r in rows]

@app.get('/api/admin/orders')
def list_orders(x_admin_key:str=Header(default='')):
    key=os.getenv('ADMIN_API_KEY','')
    if not key or not hmac.compare_digest(key,x_admin_key): raise HTTPException(403,'Ruxsat yoʻq')
    with sqlite3.connect(DB) as c:
        c.row_factory=sqlite3.Row
        rows=c.execute('SELECT * FROM orders ORDER BY id DESC LIMIT 100').fetchall()
    return [dict(r) for r in rows]

app.mount('/',StaticFiles(directory=BASE/'static',html=True),name='static')
