# Channel Manager

API për menaxhim të disponueshmërisë/çmimeve të hotelit nëpër kanale (Booking, Expedia, Airbnb),
me parandalim overbooking-u dhe sinkronizim me radhë + riprovime.

```
pip install -r requirements.txt
python -m app.seed            # hotel demo
uvicorn app.main:app --reload # http://localhost:8000/docs
pytest
```

Mjedisi: `CM_DATABASE_URL` (SQLite si parazgjedhje, ose Postgres), `CM_API_KEY` (header `X-API-Key`),
`CM_SYNC_INTERVAL` (sekonda, 0 = pa sinkronizim në sfond).

## Hostim falas (Render + Neon)
1. Krijo bazë Postgres falas te neon.tech dhe kopjo connection string.
2. Push repo-n në GitHub. Te render.com: New → Blueprint → zgjidh repo-n (root: `channel-manager`).
3. Vendos `CM_DATABASE_URL` = connection string i Neon. `CM_API_KEY` gjenerohet automatikisht.
4. Hap `https://<emri>.onrender.com/docs`, shtyp Authorize dhe fut kyçin.

Kujdes: plani falas i Render fle pas ~15 min pa trafik (kërkesa e parë ~1 min), kështu sinkronizimi në sfond
ndalon kur fle. Për prodhim real duhet plan me pagesë.
