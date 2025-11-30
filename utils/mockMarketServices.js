// utils/mockMarketService.js

const normalizePair = (pair) => pair.replace("/", "").toUpperCase();

// Gaussian noise
const randn = () => {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
};

class MockMarketService {
  constructor() {
    this.symbols = {
      BTCUSDT: { price: 50000, ath: 100000, atl: 10000, vol: 0.002, drift: 0.00001 },
      ETHUSDT: { price: 2600,  ath: 10000,  atl: 500,   vol: 0.003, drift: 0.00002 },
      BNBUSDT: { price: 350,   ath: 1000,   atl: 50,    vol: 0.004, drift: 0.00002 },
      SOLUSDT: { price: 90,    ath: 500,    atl: 10,    vol: 0.006, drift: 0.00003 },
    };

    this.state = {};
    Object.keys(this.symbols).forEach(sym => {
      this.state[sym] = {
        currentMinute: null,
        tickOpen: null,
        tickHigh: null,
        tickLow: null,
        lastPrice: this.symbols[sym].price,
        ticksThisMinute: 0,
        candles1m: [],
      };
    });

    this.timer = null;
    this.trendBias = 0; // correlation factor
  }

  start(tickMs = 1000) {
    if (this.timer) return;
    this.timer = setInterval(() => this.tickAll(), tickMs);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  tickAll() {
    const now = Date.now();
    const minute = Math.floor(now / 60000) * 60000;

    // Occasionally sync a market-wide bias
    if (Math.random() < 0.02) {
      this.trendBias = (Math.random() - 0.5) * 0.002; // shared drift
    }

    Object.entries(this.symbols).forEach(([sym, cfg]) => {
      const st = this.state[sym];

      // Noise + drift + occasional shock
      let deltaPct = cfg.drift + randn() * cfg.vol + this.trendBias;
      if (Math.random() < 0.005) {
        deltaPct += (Math.random() - 0.5) * cfg.vol * 20; // shock event
      }

      let newPrice = st.lastPrice * (1 + deltaPct);

      // Mean-reversion toward mid-range
      const mid = (cfg.ath + cfg.atl) / 2;
      newPrice += (mid - newPrice) * 0.00001;

      // Clamp to ATH/ATL
      newPrice = Math.min(cfg.ath, Math.max(cfg.atl, newPrice));

      // Handle minute aggregation
      if (st.currentMinute === null || st.currentMinute !== minute) {
        if (st.currentMinute !== null && st.ticksThisMinute > 0) {
          this.finalizeMinute(sym, st.currentMinute);
        }
        st.currentMinute = minute;
        st.tickOpen = st.lastPrice;
        st.tickHigh = st.lastPrice;
        st.tickLow = st.lastPrice;
        st.ticksThisMinute = 0;
      }

      st.tickHigh = Math.max(st.tickHigh, newPrice);
      st.tickLow  = Math.min(st.tickLow, newPrice);
      st.lastPrice = newPrice;
      st.ticksThisMinute += 1;
    });
  }

  finalizeMinute(sym, minuteTs) {
    const st = this.state[sym];
    const open = st.tickOpen ?? st.lastPrice;
    const close = st.lastPrice;
    const high = Math.max(st.tickHigh ?? open, open, close);
    const low  = Math.min(st.tickLow ?? open, open, close);

    const volume = Math.round(
      1000 * (1 + Math.random() * 2) * (1 + Math.abs(close - open) / open)
    );

    st.candles1m.push({
      openTime: minuteTs,
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low:  +low.toFixed(2),
      close:+close.toFixed(2),
      volume,
      closeTime: minuteTs + 60000 - 1,
    });

    if (st.candles1m.length > 1000) st.candles1m.shift();
  }

  getPrice(pair) {
    const sym = normalizePair(pair);
    return { pair: sym, price: +this.state[sym].lastPrice.toFixed(2) };
  }

  getCandles(pair, interval = "1m", limit = 50) {
    const sym = normalizePair(pair);
    const st = this.state[sym];
    const forming = [];

    if (st.currentMinute !== null && st.ticksThisMinute > 0) {
      forming.push({
        openTime: st.currentMinute,
        open: +st.tickOpen.toFixed(2),
        high: +st.tickHigh.toFixed(2),
        low:  +st.tickLow.toFixed(2),
        close:+st.lastPrice.toFixed(2),
        volume: st.ticksThisMinute * 50,
        closeTime: st.currentMinute + 60000 - 1,
      });
    }

    const all = [...st.candles1m, ...forming];
    return all.slice(Math.max(0, all.length - Number(limit)));
  }
}

export const mockMarket = new MockMarketService();
