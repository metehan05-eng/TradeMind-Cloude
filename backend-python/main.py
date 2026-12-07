from datetime import datetime, timezone
import time
from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf

app = FastAPI(title="TradeMind Yahoo Finance Barometer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SYMBOLS = [
    "USDTRY=X",
    "EURTRY=X",
    "GBPTRY=X",
    "USDEUR=X",
    "GC=F",   # Gold (Altin)
    "BZ=F",   # Brent Crude
    "HG=F",   # Copper (Bakir)
    "^BDI",   # Baltic Dry Index (skip if unsupported)
]

_CACHE: dict[str, Any] = {"ts": 0.0, "payload": None}
CACHE_TTL_SECONDS = 25.0


def fetch_symbol_quote(symbol: str) -> dict[str, Any] | None:
    """Fetch latest price and daily percent change for a Yahoo Finance symbol."""
    try:
        ticker = yf.Ticker(symbol)
        hist = ticker.history(period="5d", interval="1d")
        if hist is None or hist.empty:
            return None

        closes = hist["Close"].dropna()
        if closes.empty:
            return None

        latest_price = float(closes.iloc[-1])
        if len(closes) >= 2:
            prev_close = float(closes.iloc[-2])
            change_pct = ((latest_price - prev_close) / prev_close) * 100.0 if prev_close else 0.0
        else:
            change_pct = 0.0

        decimals = 3 if symbol == "USDEUR=X" else 2
        return {
            "symbol": symbol,
            "price": round(latest_price, decimals),
            "change_percent": round(change_pct, 2),
        }
    except Exception:
        # Gracefully skip unsupported or temporarily failing symbols (e.g. ^BDI)
        return None


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "yfinance-barometer"}


@app.get("/api/market-barometer")
def get_market_barometer() -> dict[str, Any]:
    now = time.time()
    if _CACHE["payload"] is not None and (now - _CACHE["ts"]) < CACHE_TTL_SECONDS:
        return _CACHE["payload"]

    items: list[dict[str, Any]] = []
    for sym in SYMBOLS:
        quote = fetch_symbol_quote(sym)
        if quote is not None:
            items.append(quote)

    payload = {
        "source": "yahoo_finance",
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "items": items,
    }
    if items:
        _CACHE["ts"] = now
        _CACHE["payload"] = payload
    return payload
