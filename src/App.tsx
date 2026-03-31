import { useState, useMemo, useEffect } from "react";
import {
  ShoppingCart,
  Package,
  BarChart2,
  BookOpen,
  Plus,
  Minus,
  Trash2,
  Edit2,
  Check,
  X,
  Wallet,
  Banknote,
  Share2,
  AlertTriangle,
  Star,
  LogOut,
  ArrowLeftRight,
  Settings,
  FileText,
  ArrowDown,
  RefreshCw,
} from "lucide-react";

// ─────────────────────────────────────────────
//  1. CONFIGURACIÓN DE LA BASE DE DATOS (NUBE)
// ─────────────────────────────────────────────

// 👇 PEGÁ TU LINK DE GOOGLE APPS SCRIPT ACÁ ADENTRO (ENTRE LAS COMILLAS) 👇
const API_URL = "PEGAR_TU_LINK_ACA";

// ─────────────────────────────────────────────
//  INITIAL STATE & CONSTANTS
// ─────────────────────────────────────────────

const DEFAULT_INVENTORY = [
  // EMPAQUE Y ADEREZOS BASE
  {
    id: "cajas",
    name: "Caja Cartón",
    price: 485,
    stock: 60,
    unit: "u",
    usageBase: 1,
    group: "empaque",
  },
  {
    id: "servilletas",
    name: "Servilletas",
    price: 15,
    stock: 200,
    unit: "u",
    usageBase: 1,
    group: "empaque",
  },
  {
    id: "sobresKetchup",
    name: "Ketchup en sobre",
    price: 20,
    stock: 100,
    unit: "u",
    usageBase: 1,
    group: "empaque",
  },
  {
    id: "sobresMayo",
    name: "Mayonesa en sobre",
    price: 20,
    stock: 100,
    unit: "u",
    usageBase: 1,
    group: "empaque",
  },
  {
    id: "sobresMostaza",
    name: "Mostaza en sobre",
    price: 20,
    stock: 100,
    unit: "u",
    usageBase: 1,
    group: "empaque",
  },
  {
    id: "luz",
    name: "Luz (Aprox por Hattogu)",
    price: 50,
    stock: 0,
    unit: "u",
    usageBase: 1,
    group: "empaque",
  },

  // EMPAQUE ESPECIAL
  {
    id: "vasitos",
    name: "Vasitos con tapa",
    price: 50,
    stock: 60,
    unit: "u",
    usageBase: 0,
    group: "empaque",
  },
  {
    id: "cajaAluminio",
    name: "Caja Aluminio",
    price: 300,
    stock: 50,
    unit: "u",
    usageBase: 0,
    group: "empaque",
  },
  {
    id: "tapaAluminio",
    name: "Tapa Aluminio",
    price: 100,
    stock: 25,
    unit: "u",
    usageBase: 0,
    group: "empaque",
  },

  // CENTRO
  {
    id: "salchicha",
    name: "Salchichas",
    price: 300,
    stock: 80,
    unit: "u",
    usageBase: 1,
    group: "centro",
  },
  {
    id: "palitos",
    name: "Palitos de madera",
    price: 50,
    stock: 100,
    unit: "u",
    usageBase: 1,
    group: "centro",
  },

  // MASA
  {
    id: "harina",
    name: "Harina 000",
    price: 1000,
    stock: 5,
    unit: "kg",
    usageBase: 0.0346,
    group: "masa",
  },
  {
    id: "aceite",
    name: "Aceite",
    price: 1500,
    stock: 5,
    unit: "L",
    usageBase: 0.0223,
    group: "masa",
  },
  {
    id: "huevo",
    name: "Huevos",
    price: 200,
    stock: 30,
    unit: "u",
    usageBase: 0.076,
    group: "masa",
  },
  {
    id: "levadura",
    name: "Levadura seca",
    price: 500,
    stock: 20,
    unit: "u",
    usageBase: 0.076,
    group: "masa",
  },
  {
    id: "sal",
    name: "Sal fina",
    price: 1000,
    stock: 2,
    unit: "kg",
    usageBase: 0.00115,
    group: "masa",
  },

  // REBOZADO
  {
    id: "panko",
    name: "Panko / Rebozador",
    price: 4000,
    stock: 3,
    unit: "kg",
    usageBase: 0.025,
    group: "rebozado",
  },

  // EXTRAS POR VARIEDAD
  {
    id: "muzarella",
    name: "Queso Mozzarella",
    price: 11000,
    stock: 2,
    unit: "kg",
    usageBase: 0,
    group: "extra",
  },
  {
    id: "papas",
    name: "Papas en cubo",
    price: 1500,
    stock: 3,
    unit: "kg",
    usageBase: 0,
    group: "extra",
  },
  {
    id: "toppingHatupizza",
    name: "Toppings Hatupizza",
    price: 700,
    stock: 0,
    unit: "u",
    usageBase: 0,
    group: "extra",
  },
  {
    id: "packDobleCc",
    name: "Pack Doble-C",
    price: 1150,
    stock: 0,
    unit: "u",
    usageBase: 0,
    group: "extra",
  },

  // PRECIOS DE VENTA (Salsas)
  {
    id: "salsasEspeciales",
    name: "Salsas Especiales",
    price: 800,
    stock: 20,
    unit: "u",
    usageBase: 0,
    isSale: true,
    group: "venta",
  },
];

const PRODUCTS = [
  {
    id: "mixto",
    name: "Mixto",
    emoji: "🌭",
    desc: "Base + 40g Muzarella",
    extras: [{ key: "muzarella", qty: 0.04 }],
  },
  {
    id: "cheese",
    name: "Cheese",
    emoji: "🧀",
    desc: "Base + 80g Muzarella",
    extras: [{ key: "muzarella", qty: 0.08 }],
  },
  {
    id: "cubitto",
    name: "Cubitto-Dog",
    emoji: "🥔",
    desc: "Base + 100g Papas",
    extras: [{ key: "papas", qty: 0.1 }],
  },
  {
    id: "hatupizza",
    name: "Hatupizza",
    emoji: "🍕",
    desc: "Base + Toppings + Alum",
    extras: [
      { key: "toppingHatupizza", qty: 1 },
      { key: "cajaAluminio", qty: 1 },
      { key: "tapaAluminio", qty: 0.5 },
      { key: "cajas", qty: -1 },
    ],
  },
  {
    id: "doblecc",
    name: "Doble C",
    emoji: "🫧",
    desc: "Base + DobleC + Alum",
    extras: [
      { key: "packDobleCc", qty: 1 },
      { key: "cajaAluminio", qty: 1 },
      { key: "tapaAluminio", qty: 0.5 },
      { key: "cajas", qty: -1 },
    ],
  },
];

// LISTA DE SALSAS ACTUALIZADA
const SALSAS = [
  "Ketchup",
  "Mayo",
  "Mostaza",
  "BBQ",
  "Criolla",
  "Cheddar",
  "Sin salsa",
];

// ── Helpers ──
function calcCosto(inv, productId) {
  let baseCost = 0;
  inv.forEach((item) => {
    if (!item.isSale && item.usageBase > 0)
      baseCost += item.price * item.usageBase;
  });

  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return baseCost;

  let extra = 0;
  for (const e of p.extras) {
    const invItem = inv.find((i) => i.id === e.key);
    if (invItem) extra += invItem.price * e.qty;
  }
  return baseCost + extra;
}

function genOrderId() {
  return "#" + String(Math.floor(Math.random() * 9000) + 1000);
}
function fmtMoney(n) {
  return (
    "$" +
    Number(n).toLocaleString("es-AR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
  );
}
function fmtDate(ts) {
  return new Date(ts).toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─────────────────────────────────────────────
//  MAIN APP
// ─────────────────────────────────────────────
export default function HattoguApp() {
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [tab, setTab] = useState("pos");
  const [inventory, setInventory] = useState(DEFAULT_INVENTORY);
  const [targetMargin, setTargetMargin] = useState(120);

  const [customPrices, setCustomPrices] = useState({
    mixto: 5400,
    cheese: 5800,
    cubitto: 4700,
    hatupizza: 6000,
    doblecc: 6900,
  });

  const [orders, setOrders] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [exchanges, setExchanges] = useState([]);
  const [cashBalance, setCashBalance] = useState(0);
  const [bankBalance, setBankBalance] = useState(0);
  const [toast, setToast] = useState(null);

  // POS state
  const [cart, setCart] = useState([]);
  const [clientName, setClientName] = useState("");
  const [discount, setDiscount] = useState(0);
  const [payMethod, setPayMethod] = useState(null);
  const [selectedSalsas, setSelectedSalsas] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);

  // Ticket
  const [lastTicket, setLastTicket] = useState(null);

  const showToast = (msg, type = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  // ── 2. LÓGICA DE SINCRONIZACIÓN CON GOOGLE SHEETS ──

  const loadData = async () => {
    if (API_URL === "PEGAR_TU_LINK_ACA") {
      setLoading(false);
      return; // Si no puso el link, arranca local
    }
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      if (data.inventory && data.inventory.length > 0) {
        // Combinar datos locales con nube para no perder items nuevos
        const cloudInv = data.inventory;
        setInventory((prev) =>
          prev.map((localItem) => {
            const cloudItem = cloudInv.find((c) => c.id === localItem.id);
            return cloudItem
              ? {
                  ...localItem,
                  stock: Number(cloudItem.stock) || 0,
                  price: Number(cloudItem.price) || 0,
                }
              : localItem;
          })
        );
      }
      if (data.orders) {
        // Ordenar por fecha, más nuevos primero
        setOrders(data.orders.sort((a, b) => b.ts - a.ts));
      }
      if (data.caja) {
        setCashBalance(Number(data.caja.cash) || 0);
        setBankBalance(Number(data.caja.bank) || 0);
      }
    } catch (err) {
      console.error("Error al cargar datos:", err);
      showToast("Error de conexión con la nube", "err");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveToCloud = async (newInv, newOrders, newCaja) => {
    if (API_URL === "PEGAR_TU_LINK_ACA") return;
    setSyncing(true);
    try {
      await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "saveAll",
          inventory: newInv,
          orders: newOrders,
          caja: newCaja,
        }),
      });
    } catch (err) {
      console.error("Error al guardar:", err);
      showToast("Error al sincronizar", "err");
    } finally {
      setSyncing(false);
    }
  };

  // ── Balances & profits ──
  const todayStr = new Date().toDateString();
  const todaySales = orders.filter(
    (o) => !o.deleted && new Date(o.ts).toDateString() === todayStr
  );
  const todayCash = todaySales
    .filter((o) => o.pay === "EFECTIVO")
    .reduce((s, o) => s + o.total, 0);
  const todayBank = todaySales
    .filter((o) => o.pay === "TRANSFERENCIA")
    .reduce((s, o) => s + o.total, 0);
  const totalSales = orders
    .filter((o) => !o.deleted)
    .reduce((s, o) => s + o.total, 0);
  const totalCost = orders
    .filter((o) => !o.deleted)
    .reduce((s, o) => s + o.cost, 0);
  const totalProfit = totalSales - totalCost;

  const ranking = (() => {
    const counts = {};
    orders
      .filter((o) => !o.deleted)
      .forEach((o) => {
        o.items.forEach((it) => {
          counts[it.productId] = (counts[it.productId] || 0) + it.qty;
        });
      });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id, qty]) => ({ ...PRODUCTS.find((p) => p.id === id), qty }));
  })();

  const addToCart = (product) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.productId === product.id);
      if (ex)
        return prev.map((i) =>
          i.productId === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          emoji: product.emoji,
          qty: 1,
          price: customPrices[product.id],
          costo: calcCosto(inventory, product.id),
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) =>
      prev.flatMap((i) => {
        if (i.productId !== productId) return [i];
        if (i.qty > 1) return [{ ...i, qty: i.qty - 1 }];
        return [];
      })
    );
  };

  const specialSalsasCount = selectedSalsas.filter(
    (s) => s !== "Sin salsa"
  ).length;
  const salsaInvItem = inventory.find((i) => i.id === "salsasEspeciales");
  const precioSalsa = salsaInvItem ? salsaInvItem.price : 800;
  const salsasTotal = specialSalsasCount * precioSalsa;

  const cartItemsSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartSubtotal = cartItemsSubtotal + salsasTotal;
  const cartDiscount = Math.round((cartSubtotal * discount) / 100);
  const cartTotal = cartSubtotal - cartDiscount;
  const cartCost =
    cart.reduce((s, i) => s + i.costo * i.qty, 0) +
    specialSalsasCount *
      (inventory.find((i) => i.id === "vasitos")?.price || 0);

  // ── Submit order ──
  const submitOrder = () => {
    if (!cart.length) return showToast("Agregá al menos un producto", "err");
    if (!payMethod) return showToast("Seleccioná método de pago", "err");
    if (!clientName.trim())
      return showToast("Ingresá el nombre del cliente", "err");

    const totalStandardBoxes = cart.reduce(
      (sum, item) =>
        sum +
        (item.productId !== "hatupizza" && item.productId !== "doblecc"
          ? item.qty
          : 0),
      0
    );
    const totalAluBoxes = cart.reduce(
      (sum, item) =>
        sum +
        (item.productId === "hatupizza" || item.productId === "doblecc"
          ? item.qty
          : 0),
      0
    );

    const order = {
      id: editingOrder || genOrderId(),
      ts: Date.now(),
      client: clientName.trim(),
      items: cart,
      salsas: selectedSalsas,
      salsasTotal,
      cajasCarton: totalStandardBoxes,
      cajasAluminio: totalAluBoxes,
      vasitos: specialSalsasCount,
      pay: payMethod,
      discount,
      subtotal: cartSubtotal,
      total: cartTotal,
      cost: cartCost,
      deleted: false,
    };

    let nextOrders = [...orders];
    let nextInventory = JSON.parse(JSON.stringify(inventory));
    let nextCash = cashBalance;
    let nextBank = bankBalance;

    if (editingOrder) {
      const old = orders.find((o) => o.id === editingOrder);
      if (old) {
        if (old.pay === "EFECTIVO") nextCash -= old.total;
        else nextBank -= old.total;

        const oldUnits = old.items.reduce((a, i) => a + i.qty, 0);
        const oldVasitos = old.vasitos || 0;

        nextInventory.forEach((inv) => {
          if (inv.id === "vasitos") inv.stock += oldVasitos;
          else if (inv.id === "salsasEspeciales") inv.stock += oldVasitos;
          else if (inv.usageBase > 0 && !inv.isSale)
            inv.stock += inv.usageBase * oldUnits;
        });
        old.items.forEach((it) => {
          const prod = PRODUCTS.find((p) => p.id === it.productId);
          prod?.extras.forEach((e) => {
            const inv = nextInventory.find((i) => i.id === e.key);
            if (inv) inv.stock += e.qty * it.qty;
          });
        });
      }
      nextOrders = nextOrders.map((o) => (o.id === editingOrder ? order : o));
      setEditingOrder(null);
    } else {
      nextOrders = [order, ...nextOrders];
    }

    if (payMethod === "EFECTIVO") nextCash += cartTotal;
    else nextBank += cartTotal;

    const totalUnits = cart.reduce((a, i) => a + i.qty, 0);

    nextInventory.forEach((inv) => {
      if (inv.id === "vasitos")
        inv.stock = Math.max(0, inv.stock - specialSalsasCount);
      else if (inv.id === "salsasEspeciales")
        inv.stock = Math.max(0, inv.stock - specialSalsasCount);
      else if (inv.usageBase > 0 && !inv.isSale)
        inv.stock = Math.max(0, inv.stock - inv.usageBase * totalUnits);
    });

    cart.forEach((it) => {
      const prod = PRODUCTS.find((p) => p.id === it.productId);
      prod?.extras.forEach((e) => {
        const inv = nextInventory.find((i) => i.id === e.key);
        if (inv) inv.stock = Math.max(0, inv.stock - e.qty * it.qty);
      });
    });

    // Guardar estados locales
    setOrders(nextOrders);
    setInventory(nextInventory);
    setCashBalance(nextCash);
    setBankBalance(nextBank);
    setLastTicket(order);
    resetPOS();

    // Guardar en la NUBE
    saveToCloud(nextInventory, nextOrders, { cash: nextCash, bank: nextBank });
    showToast(`✅ Pedido guardado en la nube!`);
  };

  const resetPOS = () => {
    setCart([]);
    setClientName("");
    setDiscount(0);
    setPayMethod(null);
    setSelectedSalsas([]);
    setEditingOrder(null);
  };

  const deleteOrder = (id) => {
    const order = orders.find((o) => o.id === id);
    if (!order || order.deleted) return;

    let nextOrders = orders.map((o) =>
      o.id === id ? { ...o, deleted: true } : o
    );
    let nextCash = cashBalance;
    let nextBank = bankBalance;

    if (order.pay === "EFECTIVO") nextCash -= order.total;
    else nextBank -= order.total;

    let nextInventory = JSON.parse(JSON.stringify(inventory));
    const oldUnits = order.items.reduce((a, i) => a + i.qty, 0);
    const oldVasitos = order.vasitos || 0;

    nextInventory.forEach((inv) => {
      if (inv.id === "vasitos") inv.stock += oldVasitos;
      else if (inv.id === "salsasEspeciales") inv.stock += oldVasitos;
      else if (inv.usageBase > 0 && !inv.isSale)
        inv.stock += inv.usageBase * oldUnits;
    });
    order.items.forEach((it) => {
      const prod = PRODUCTS.find((p) => p.id === it.productId);
      prod?.extras.forEach((e) => {
        const inv = nextInventory.find((i) => i.id === e.key);
        if (inv) inv.stock += e.qty * it.qty;
      });
    });

    setOrders(nextOrders);
    setCashBalance(nextCash);
    setBankBalance(nextBank);
    setInventory(nextInventory);

    saveToCloud(nextInventory, nextOrders, { cash: nextCash, bank: nextBank });
    showToast("Pedido eliminado de la nube");
  };

  const editOrder = (id) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;
    setCart(order.items);
    setClientName(order.client);
    setDiscount(order.discount);
    setPayMethod(order.pay);
    setSelectedSalsas(order.salsas || []);
    setEditingOrder(id);
    setTab("pos");
    showToast(`Editando ${id}`);
  };

  const handleCloudSaveInventory = (newInv) => {
    setInventory(newInv);
    saveToCloud(newInv, orders, { cash: cashBalance, bank: bankBalance });
  };

  const handleCloudSaveCaja = (newCash, newBank) => {
    setCashBalance(newCash);
    setBankBalance(newBank);
    saveToCloud(inventory, orders, { cash: newCash, bank: newBank });
  };

  const TABS = [
    { id: "pos", icon: ShoppingCart, label: "POS" },
    { id: "orders", icon: FileText, label: "Pedidos" },
    { id: "dash", icon: BarChart2, label: "Caja" },
    { id: "inventory", icon: Package, label: "Stock/Precios" },
    { id: "comp", icon: BookOpen, label: "Costos" },
  ];

  if (loading) {
    return (
      <div
        style={{
          background: "#0f0f13",
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#ff6b35",
        }}
      >
        <RefreshCw
          size={48}
          className="animate-spin"
          style={{ marginBottom: 16, animation: "spin 1s linear infinite" }}
        />
        <div
          style={{ fontFamily: "'Bebas Neue'", fontSize: 24, letterSpacing: 2 }}
        >
          CARGANDO NUBE...
        </div>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div
      style={{
        fontFamily: "'Nunito', sans-serif",
        background: "#0f0f13",
        minHeight: "100dvh",
        color: "#f0ede8",
        display: "flex",
        flexDirection: "column",
        maxWidth: 480,
        margin: "0 auto",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Bebas+Neue&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #1a1a22; }
        ::-webkit-scrollbar-thumb { background: #ff6b35; border-radius: 2px; }
        input, select, textarea { font-family: inherit; }
        .btn-tap { transition: transform 0.1s, opacity 0.1s; }
        .btn-tap:active { transform: scale(0.94); opacity: 0.85; }
        .animate-in { animation: slideUp 0.3s ease; }
        @keyframes slideUp { from { transform: translateY(20px); opacity:0; } to { transform: translateY(0); opacity:1; } }
      `}</style>

      {/* HEADER */}
      <div
        style={{
          background: "linear-gradient(135deg, #1a1a22 0%, #252530 100%)",
          borderBottom: "2px solid #ff6b35",
          padding: "12px 16px 10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Bebas Neue'",
              fontSize: 22,
              letterSpacing: 2,
              color: "#ff6b35",
              lineHeight: 1,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            🌭 HATTOGU
            {syncing && (
              <RefreshCw
                size={14}
                color="#60a5fa"
                style={{ animation: "spin 1s linear infinite" }}
              />
            )}
          </div>
          <div
            style={{
              fontSize: 9,
              color: "#888",
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            San Pedro
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <div
            style={{
              background: "#1e1e28",
              border: "1px solid #2a2a35",
              borderRadius: 8,
              padding: "4px 10px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 8, color: "#888", letterSpacing: 1 }}>
              EFECTIVO
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#4ade80" }}>
              {fmtMoney(cashBalance)}
            </div>
          </div>
          <div
            style={{
              background: "#1e1e28",
              border: "1px solid #2a2a35",
              borderRadius: 8,
              padding: "4px 10px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 8, color: "#888", letterSpacing: 1 }}>
              BANCO
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#60a5fa" }}>
              {fmtMoney(bankBalance)}
            </div>
          </div>
        </div>
      </div>

      {/* TOAST */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: 72,
            left: "50%",
            transform: "translateX(-50%)",
            background: toast.type === "err" ? "#7f1d1d" : "#14532d",
            border: `1px solid ${toast.type === "err" ? "#dc2626" : "#22c55e"}`,
            color: "#fff",
            padding: "10px 20px",
            borderRadius: 12,
            zIndex: 999,
            fontSize: 14,
            fontWeight: 700,
            whiteSpace: "nowrap",
            animation: "slideUp 0.3s ease",
            boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
          }}
        >
          {toast.msg}
        </div>
      )}

      {/* CONTENT */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 80 }}>
        {tab === "pos" && (
          <POSTab
            cart={cart}
            clientName={clientName}
            setClientName={setClientName}
            discount={discount}
            setDiscount={setDiscount}
            payMethod={payMethod}
            setPayMethod={setPayMethod}
            selectedSalsas={selectedSalsas}
            setSelectedSalsas={setSelectedSalsas}
            customPrices={customPrices}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            cartItemsSubtotal={cartItemsSubtotal}
            salsasTotal={salsasTotal}
            specialSalsasCount={specialSalsasCount}
            cartSubtotal={cartSubtotal}
            cartDiscount={cartDiscount}
            cartTotal={cartTotal}
            submitOrder={submitOrder}
            resetPOS={resetPOS}
            editingOrder={editingOrder}
            lastTicket={lastTicket}
            setLastTicket={setLastTicket}
            showToast={showToast}
            precioSalsa={precioSalsa}
          />
        )}
        {tab === "orders" && (
          <OrdersTab
            orders={orders}
            deleteOrder={deleteOrder}
            editOrder={editOrder}
          />
        )}
        {tab === "dash" && (
          <DashTab
            cashBalance={cashBalance}
            bankBalance={bankBalance}
            setCashBalance={handleCloudSaveCaja}
            setBankBalance={handleCloudSaveCaja}
            todayCash={todayCash}
            todayBank={todayBank}
            totalProfit={totalProfit}
            totalSales={totalSales}
            ranking={ranking}
            withdrawals={withdrawals}
            setWithdrawals={setWithdrawals}
            exchanges={exchanges}
            setExchanges={setExchanges}
            showToast={showToast}
          />
        )}
        {tab === "inventory" && (
          <InventoryTab
            inventory={inventory}
            setInventory={handleCloudSaveInventory}
            customPrices={customPrices}
            setCustomPrices={setCustomPrices}
            targetMargin={targetMargin}
            setTargetMargin={setTargetMargin}
            showToast={showToast}
          />
        )}
        {tab === "comp" && (
          <CompositionTab inventory={inventory} customPrices={customPrices} />
        )}
      </div>

      {/* BOTTOM NAV */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 480,
          background: "#13131b",
          borderTop: "1px solid #2a2a35",
          display: "flex",
          zIndex: 50,
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="btn-tap"
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: "10px 2px",
              background: "transparent",
              border: "none",
              color: tab === t.id ? "#ff6b35" : "#555",
              cursor: "pointer",
              transition: "color 0.2s",
            }}
          >
            <t.icon size={20} />
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.5 }}>
              {t.label}
            </span>
            {tab === t.id && (
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "#ff6b35",
                  marginTop: -2,
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
//  POS TAB
// ─────────────────────────────────────────────
function POSTab({
  cart,
  clientName,
  setClientName,
  discount,
  setDiscount,
  payMethod,
  setPayMethod,
  selectedSalsas,
  setSelectedSalsas,
  customPrices,
  addToCart,
  removeFromCart,
  cartItemsSubtotal,
  salsasTotal,
  specialSalsasCount,
  cartSubtotal,
  cartDiscount,
  cartTotal,
  submitOrder,
  resetPOS,
  editingOrder,
  lastTicket,
  setLastTicket,
  showToast,
  precioSalsa,
}) {
  const toggleSalsa = (s) =>
    setSelectedSalsas((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  if (lastTicket)
    return (
      <TicketView
        ticket={lastTicket}
        onClose={() => setLastTicket(null)}
        showToast={showToast}
      />
    );

  return (
    <div className="animate-in" style={{ padding: "12px 12px 0" }}>
      {editingOrder && (
        <div
          style={{
            background: "#7c3aed22",
            border: "1px solid #7c3aed",
            borderRadius: 10,
            padding: "8px 12px",
            marginBottom: 12,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 12, color: "#a78bfa", fontWeight: 700 }}>
            ✏️ Editando Orden {editingOrder}
          </span>
          <button
            onClick={resetPOS}
            style={{
              background: "none",
              border: "none",
              color: "#a78bfa",
              cursor: "pointer",
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Client name */}
      <div style={{ marginBottom: 12 }}>
        <label
          style={{
            fontSize: 10,
            color: "#888",
            letterSpacing: 1,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 4,
          }}
        >
          Cliente
        </label>
        <input
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Nombre del cliente..."
          style={{
            width: "100%",
            background: "#1e1e28",
            border: "1px solid #2a2a35",
            borderRadius: 10,
            color: "#f0ede8",
            fontSize: 15,
            fontWeight: 700,
            padding: "10px 14px",
            outline: "none",
          }}
        />
      </div>

      {/* Products grid */}
      <div style={{ marginBottom: 12 }}>
        <label
          style={{
            fontSize: 10,
            color: "#888",
            letterSpacing: 1,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 8,
          }}
        >
          Hattogus
        </label>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
        >
          {PRODUCTS.map((p) => {
            const inCart = cart.find((i) => i.productId === p.id);
            return (
              <button
                key={p.id}
                onClick={() => addToCart(p)}
                className="btn-tap"
                style={{
                  background: inCart ? "#1f2d1a" : "#1e1e28",
                  border: `2px solid ${inCart ? "#4ade80" : "#2a2a35"}`,
                  borderRadius: 12,
                  padding: "12px 10px",
                  cursor: "pointer",
                  color: "#f0ede8",
                  textAlign: "left",
                  position: "relative",
                }}
              >
                <div style={{ fontSize: 26, marginBottom: 4 }}>{p.emoji}</div>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{p.name}</div>
                <div style={{ fontSize: 10, color: "#888", marginBottom: 6 }}>
                  {p.desc}
                </div>
                <div
                  style={{ fontWeight: 900, fontSize: 16, color: "#ff6b35" }}
                >
                  {fmtMoney(customPrices[p.id])}
                </div>
                {inCart && (
                  <div
                    style={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      background: "#4ade80",
                      color: "#000",
                      borderRadius: 20,
                      width: 22,
                      height: 22,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      fontSize: 12,
                    }}
                  >
                    {inCart.qty}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cart items */}
      {cart.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <label
            style={{
              fontSize: 10,
              color: "#888",
              letterSpacing: 1,
              textTransform: "uppercase",
              display: "block",
              marginBottom: 8,
            }}
          >
            Pedido
          </label>
          {cart.map((item) => (
            <div
              key={item.productId}
              style={{
                background: "#1e1e28",
                borderRadius: 10,
                padding: "8px 12px",
                marginBottom: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 20 }}>{item.emoji}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 13 }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#888" }}>
                    {fmtMoney(item.price)} c/u
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="btn-tap"
                  style={{
                    background: "#2a2a35",
                    border: "none",
                    borderRadius: 8,
                    width: 28,
                    height: 28,
                    cursor: "pointer",
                    color: "#f0ede8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Minus size={14} />
                </button>
                <span
                  style={{ fontWeight: 900, minWidth: 20, textAlign: "center" }}
                >
                  {item.qty}
                </span>
                <button
                  onClick={() =>
                    addToCart(PRODUCTS.find((p) => p.id === item.productId))
                  }
                  className="btn-tap"
                  style={{
                    background: "#ff6b35",
                    border: "none",
                    borderRadius: 8,
                    width: 28,
                    height: 28,
                    cursor: "pointer",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Salsas */}
      <div style={{ marginBottom: 12 }}>
        <label
          style={{
            fontSize: 10,
            color: "#888",
            letterSpacing: 1,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 8,
          }}
        >
          Salsas Extras (Automático 1 vasito c/u)
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {SALSAS.map((s) => (
            <button
              key={s}
              onClick={() => toggleSalsa(s)}
              className="btn-tap"
              style={{
                background: selectedSalsas.includes(s)
                  ? "#ff6b3522"
                  : "#1e1e28",
                border: `1px solid ${
                  selectedSalsas.includes(s) ? "#ff6b35" : "#2a2a35"
                }`,
                borderRadius: 20,
                padding: "5px 12px",
                fontSize: 12,
                fontWeight: 700,
                color: selectedSalsas.includes(s) ? "#ff6b35" : "#888",
                cursor: "pointer",
              }}
            >
              {s} {s !== "Sin salsa" && `(+$${precioSalsa})`}
            </button>
          ))}
        </div>
      </div>

      {/* Payment method */}
      <div style={{ marginBottom: 12 }}>
        <label
          style={{
            fontSize: 10,
            color: "#888",
            letterSpacing: 1,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 8,
          }}
        >
          Método de Pago
        </label>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
        >
          {["EFECTIVO", "TRANSFERENCIA"].map((m) => (
            <button
              key={m}
              onClick={() => setPayMethod(m)}
              className="btn-tap"
              style={{
                background:
                  payMethod === m
                    ? m === "EFECTIVO"
                      ? "#14532d"
                      : "#1e3a5f"
                    : "#1e1e28",
                border: `2px solid ${
                  payMethod === m
                    ? m === "EFECTIVO"
                      ? "#4ade80"
                      : "#60a5fa"
                    : "#2a2a35"
                }`,
                borderRadius: 12,
                padding: "12px",
                cursor: "pointer",
                color: "#f0ede8",
                fontWeight: 800,
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {m === "EFECTIVO" ? (
                <Banknote size={18} color="#4ade80" />
              ) : (
                <Wallet size={18} color="#60a5fa" />
              )}{" "}
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Discounts */}
      <div style={{ marginBottom: 14 }}>
        <label
          style={{
            fontSize: 10,
            color: "#888",
            letterSpacing: 1,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 8,
          }}
        >
          Descuento
        </label>
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 5, 10, 15, 20].map((d) => (
            <button
              key={d}
              onClick={() => setDiscount(d)}
              className="btn-tap"
              style={{
                flex: 1,
                background: discount === d ? "#7c2d12" : "#1e1e28",
                border: `1px solid ${discount === d ? "#ff6b35" : "#2a2a35"}`,
                borderRadius: 10,
                padding: "8px 4px",
                fontSize: 13,
                fontWeight: 800,
                color: discount === d ? "#ff6b35" : "#666",
                cursor: "pointer",
              }}
            >
              {d === 0 ? "—" : `${d}%`}
            </button>
          ))}
        </div>
      </div>

      {/* Total + submit */}
      <div
        style={{
          background: "#1e1e28",
          borderRadius: 14,
          padding: "14px 16px",
          marginBottom: 16,
          border: "1px solid #2a2a35",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <span style={{ color: "#888", fontSize: 13 }}>Hattogus</span>
          <span style={{ fontWeight: 700 }}>{fmtMoney(cartItemsSubtotal)}</span>
        </div>
        {salsasTotal > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <span style={{ color: "#888", fontSize: 13 }}>
              Salsas ({specialSalsasCount})
            </span>
            <span style={{ fontWeight: 700 }}>{fmtMoney(salsasTotal)}</span>
          </div>
        )}
        {discount > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <span style={{ color: "#f87171", fontSize: 13 }}>
              Descuento ({discount}%)
            </span>
            <span style={{ color: "#f87171", fontWeight: 700 }}>
              - {fmtMoney(cartDiscount)}
            </span>
          </div>
        )}
        <div style={{ height: 1, background: "#2a2a35", margin: "8px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 900, fontSize: 16 }}>TOTAL</span>
          <span style={{ fontWeight: 900, fontSize: 22, color: "#ff6b35" }}>
            {fmtMoney(cartTotal)}
          </span>
        </div>
      </div>

      <button
        onClick={submitOrder}
        className="btn-tap"
        style={{
          width: "100%",
          background: "linear-gradient(135deg, #ff6b35, #f43f5e)",
          border: "none",
          borderRadius: 14,
          padding: "16px",
          fontSize: 18,
          fontWeight: 900,
          color: "#fff",
          cursor: "pointer",
          marginBottom: 8,
          boxShadow: "0 4px 20px rgba(255,107,53,0.4)",
          fontFamily: "'Bebas Neue'",
          letterSpacing: 2,
        }}
      >
        {editingOrder ? "💾 GUARDAR CAMBIOS" : "✅ CONFIRMAR PEDIDO"}
      </button>
      {cart.length > 0 && (
        <button
          onClick={resetPOS}
          className="btn-tap"
          style={{
            width: "100%",
            background: "transparent",
            border: "1px solid #2a2a35",
            borderRadius: 12,
            padding: "10px",
            fontSize: 13,
            fontWeight: 700,
            color: "#666",
            cursor: "pointer",
            marginBottom: 16,
          }}
        >
          Cancelar / Limpiar
        </button>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
//  TICKET VIEW
// ─────────────────────────────────────────────
function TicketView({ ticket, onClose, showToast }) {
  const handleShare = async () => {
    const text = `🌭 HATTOGU San Pedro\n━━━━━━━━━━━━━\nPedido: ${
      ticket.id
    }\nCliente: ${ticket.client}\nFecha: ${fmtDate(ticket.ts)}\n\n${ticket.items
      .map(
        (i) => `${i.emoji} ${i.name} x${i.qty} — ${fmtMoney(i.price * i.qty)}`
      )
      .join("\n")}\n\nSalsas: ${ticket.salsas?.join(", ") || "Sin salsa"} ${
      ticket.salsasTotal ? `(+${fmtMoney(ticket.salsasTotal)})` : ""
    }\n\nPago: ${ticket.pay}\nTotal: ${fmtMoney(
      ticket.total
    )}\n━━━━━━━━━━━━━\n¡Gracias! 🧡`;
    if (navigator.share)
      await navigator.share({ title: "Ticket Hattogu", text });
    else {
      await navigator.clipboard.writeText(text);
      showToast("Ticket copiado al portapapeles");
    }
  };
  return (
    <div className="animate-in" style={{ padding: 16 }}>
      <div
        style={{
          background: "#1e1e28",
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid #2a2a35",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #ff6b35, #f43f5e)",
            padding: "20px 16px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue'",
              fontSize: 32,
              letterSpacing: 3,
              color: "#fff",
            }}
          >
            🌭 HATTOGU
          </div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 4,
              color: "rgba(255,255,255,0.8)",
              textTransform: "uppercase",
            }}
          >
            San Pedro
          </div>
        </div>
        <div style={{ padding: "16px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: "#888" }}>ORDEN</div>
              <div style={{ fontWeight: 900, fontSize: 18, color: "#ff6b35" }}>
                {ticket.id}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "#888" }}>FECHA</div>
              <div style={{ fontWeight: 700, fontSize: 12 }}>
                {fmtDate(ticket.ts)}
              </div>
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: "#888" }}>CLIENTE</div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>{ticket.client}</div>
          </div>
          <div
            style={{
              height: 1,
              borderTop: "1px dashed #2a2a35",
              margin: "12px 0",
            }}
          />
          {ticket.items.map((item) => (
            <div
              key={item.productId}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 14 }}>
                {item.emoji} {item.name} x{item.qty}
              </span>
              <span style={{ fontWeight: 700 }}>
                {fmtMoney(item.price * item.qty)}
              </span>
            </div>
          ))}
          <div
            style={{
              height: 1,
              borderTop: "1px dashed #2a2a35",
              margin: "12px 0",
            }}
          />
          {ticket.salsas?.length > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                color: "#888",
                marginBottom: 6,
              }}
            >
              <span>🥫 Salsas: {ticket.salsas.join(", ")}</span>
              {ticket.salsasTotal > 0 && (
                <span>{fmtMoney(ticket.salsasTotal)}</span>
              )}
            </div>
          )}

          <div style={{ fontSize: 11, color: "#888", marginBottom: 12 }}>
            Empaque:{" "}
            {ticket.cajasCarton > 0 && `${ticket.cajasCarton} caja(s) cartón `}
            {ticket.cajasAluminio > 0 &&
              `${ticket.cajasAluminio} caja(s) alum. `}
            {ticket.vasitos > 0 && `${ticket.vasitos} vasito(s)`}
          </div>

          {ticket.discount > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "#f87171",
                fontSize: 13,
                marginBottom: 4,
              }}
            >
              <span>Descuento ({ticket.discount}%)</span>
              <span>
                -{" "}
                {fmtMoney(
                  Math.round((ticket.subtotal * ticket.discount) / 100)
                )}
              </span>
            </div>
          )}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: "#888" }}>PAGO</div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 13,
                  color: ticket.pay === "EFECTIVO" ? "#4ade80" : "#60a5fa",
                }}
              >
                {ticket.pay}
              </div>
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue'",
                fontSize: 32,
                color: "#ff6b35",
                letterSpacing: 1,
              }}
            >
              {fmtMoney(ticket.total)}
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          marginTop: 14,
        }}
      >
        <button
          onClick={handleShare}
          className="btn-tap"
          style={{
            background: "#1e3a5f",
            border: "1px solid #60a5fa",
            borderRadius: 12,
            padding: "12px",
            fontWeight: 800,
            fontSize: 14,
            color: "#60a5fa",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <Share2 size={16} /> Compartir
        </button>
        <button
          onClick={onClose}
          className="btn-tap"
          style={{
            background: "linear-gradient(135deg, #ff6b35, #f43f5e)",
            border: "none",
            borderRadius: 12,
            padding: "12px",
            fontWeight: 800,
            fontSize: 14,
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Nuevo Pedido
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
//  ORDERS TAB
// ─────────────────────────────────────────────
function OrdersTab({ orders, deleteOrder, editOrder }) {
  const [filter, setFilter] = useState("all");
  const [confirm, setConfirm] = useState(null);
  const visible = orders.filter(
    (o) =>
      !o.deleted &&
      (filter === "all" ||
        (filter === "cash" && o.pay === "EFECTIVO") ||
        (filter === "bank" && o.pay === "TRANSFERENCIA"))
  );

  return (
    <div className="animate-in" style={{ padding: 12 }}>
      <div
        style={{
          fontFamily: "'Bebas Neue'",
          fontSize: 22,
          letterSpacing: 2,
          marginBottom: 12,
          color: "#ff6b35",
        }}
      >
        PEDIDOS
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
        {[
          ["all", "Todos"],
          ["cash", "Efectivo"],
          ["bank", "Transf."],
        ].map(([v, l]) => (
          <button
            key={v}
            onClick={() => setFilter(v)}
            className="btn-tap"
            style={{
              flex: 1,
              background: filter === v ? "#ff6b3522" : "#1e1e28",
              border: `1px solid ${filter === v ? "#ff6b35" : "#2a2a35"}`,
              borderRadius: 10,
              padding: "7px",
              fontSize: 12,
              fontWeight: 700,
              color: filter === v ? "#ff6b35" : "#666",
              cursor: "pointer",
            }}
          >
            {l}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            color: "#555",
            padding: "40px 0",
            fontSize: 14,
          }}
        >
          Sin pedidos aún 🌭
        </div>
      ) : (
        visible.map((order) => (
          <div
            key={order.id}
            style={{
              background: "#1e1e28",
              borderRadius: 12,
              padding: 12,
              marginBottom: 8,
              border: "1px solid #2a2a35",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 6,
              }}
            >
              <div>
                <span
                  style={{ fontWeight: 900, color: "#ff6b35", fontSize: 15 }}
                >
                  {order.id}
                </span>
                <span style={{ marginLeft: 8, fontSize: 12, color: "#888" }}>
                  {order.client}
                </span>
              </div>
              <span style={{ fontWeight: 900, fontSize: 16 }}>
                {fmtMoney(order.total)}
              </span>
            </div>
            <div style={{ fontSize: 11, color: "#666", marginBottom: 6 }}>
              {fmtDate(order.ts)}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 4,
                marginBottom: 8,
              }}
            >
              {order.items.map((it) => (
                <span
                  key={it.productId}
                  style={{
                    background: "#2a2a35",
                    borderRadius: 6,
                    padding: "2px 8px",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {it.emoji} {it.name} x{it.qty}
                </span>
              ))}
              <span
                style={{
                  background:
                    order.pay === "EFECTIVO" ? "#14532d44" : "#1e3a5f44",
                  border: `1px solid ${
                    order.pay === "EFECTIVO" ? "#4ade80" : "#60a5fa"
                  }`,
                  borderRadius: 6,
                  padding: "2px 8px",
                  fontSize: 10,
                  fontWeight: 700,
                  color: order.pay === "EFECTIVO" ? "#4ade80" : "#60a5fa",
                }}
              >
                {order.pay}
              </span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                onClick={() => editOrder(order.id)}
                className="btn-tap"
                style={{
                  flex: 1,
                  background: "#1a2744",
                  border: "1px solid #3b82f6",
                  borderRadius: 8,
                  padding: "7px",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#60a5fa",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                }}
              >
                <Edit2 size={12} /> Editar
              </button>
              {confirm === order.id ? (
                <>
                  <button
                    onClick={() => {
                      deleteOrder(order.id);
                      setConfirm(null);
                    }}
                    className="btn-tap"
                    style={{
                      flex: 1,
                      background: "#7f1d1d",
                      border: "1px solid #dc2626",
                      borderRadius: 8,
                      padding: "7px",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#fca5a5",
                      cursor: "pointer",
                    }}
                  >
                    ¿Confirmar?
                  </button>
                  <button
                    onClick={() => setConfirm(null)}
                    className="btn-tap"
                    style={{
                      background: "#2a2a35",
                      border: "none",
                      borderRadius: 8,
                      padding: "7px 10px",
                      cursor: "pointer",
                      color: "#888",
                    }}
                  >
                    <X size={14} />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setConfirm(order.id)}
                  className="btn-tap"
                  style={{
                    background: "#2a2a35",
                    border: "1px solid #dc262633",
                    borderRadius: 8,
                    padding: "7px 10px",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#f87171",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Trash2 size={12} /> Borrar
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
//  DASHBOARD TAB
// ─────────────────────────────────────────────
function DashTab({
  cashBalance,
  bankBalance,
  setCashBalance,
  setBankBalance,
  todayCash,
  todayBank,
  totalProfit,
  totalSales,
  ranking,
  withdrawals,
  setWithdrawals,
  exchanges,
  setExchanges,
  showToast,
}) {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({
    amount: "",
    motive: "",
    from: "EFECTIVO",
    to: "BANCO",
  });
  const [balForm, setBalForm] = useState({
    cash: cashBalance,
    bank: bankBalance,
  });

  const handleRetiro = () => {
    const amt = Number(form.amount);
    if (!amt || amt <= 0) return showToast("Monto inválido", "err");
    if (form.from === "EFECTIVO")
      setCashBalance(cashBalance - amt, bankBalance);
    else setBankBalance(cashBalance, bankBalance - amt);
    setWithdrawals((prev) => [
      {
        id: Date.now(),
        ts: Date.now(),
        amount: amt,
        motive: form.motive,
        from: form.from,
      },
      ...prev,
    ]);
    setModal(null);
    setForm({ amount: "", motive: "", from: "EFECTIVO", to: "BANCO" });
    showToast(`Retiro registrado`);
  };

  const handleExchange = () => {
    const amt = Number(form.amount);
    if (!amt || amt <= 0) return showToast("Monto inválido", "err");
    if (form.from === "EFECTIVO") {
      setCashBalance(cashBalance - amt, bankBalance + amt);
    } else {
      setBankBalance(cashBalance + amt, bankBalance - amt);
    }
    setExchanges((prev) => [
      {
        id: Date.now(),
        ts: Date.now(),
        amount: amt,
        from: form.from,
        to: form.from === "EFECTIVO" ? "BANCO" : "EFECTIVO",
      },
      ...prev,
    ]);
    setModal(null);
    setForm({ amount: "", motive: "", from: "EFECTIVO", to: "BANCO" });
    showToast(`Exchange registrado`);
  };

  const handleSetBalance = () => {
    setCashBalance(Number(balForm.cash), Number(balForm.bank));
    setModal(null);
    showToast("Saldos iniciales guardados en la nube");
  };

  return (
    <div className="animate-in" style={{ padding: 12 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <div
          style={{
            fontFamily: "'Bebas Neue'",
            fontSize: 22,
            letterSpacing: 2,
            color: "#ff6b35",
          }}
        >
          CAJA & ANALÍTICA
        </div>
        <button
          onClick={() => {
            setBalForm({ cash: cashBalance, bank: bankBalance });
            setModal("balance");
          }}
          style={{
            background: "transparent",
            border: "1px solid #2a2a35",
            color: "#888",
            borderRadius: 8,
            padding: "6px 10px",
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            gap: 6,
            cursor: "pointer",
          }}
        >
          <Settings size={14} /> Ajustar Saldos
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            background: "#14532d22",
            border: "1px solid #4ade8044",
            borderRadius: 14,
            padding: "14px 12px",
            textAlign: "center",
          }}
        >
          <Banknote size={20} color="#4ade80" style={{ marginBottom: 4 }} />
          <div
            style={{
              fontSize: 10,
              color: "#888",
              letterSpacing: 1,
              marginBottom: 2,
            }}
          >
            EFECTIVO
          </div>
          <div style={{ fontWeight: 900, fontSize: 22, color: "#4ade80" }}>
            {fmtMoney(cashBalance)}
          </div>
          <div style={{ fontSize: 10, color: "#4ade8088", marginTop: 2 }}>
            Hoy: {fmtMoney(todayCash)}
          </div>
        </div>
        <div
          style={{
            background: "#1e3a5f22",
            border: "1px solid #60a5fa44",
            borderRadius: 14,
            padding: "14px 12px",
            textAlign: "center",
          }}
        >
          <Wallet size={20} color="#60a5fa" style={{ marginBottom: 4 }} />
          <div
            style={{
              fontSize: 10,
              color: "#888",
              letterSpacing: 1,
              marginBottom: 2,
            }}
          >
            BANCO
          </div>
          <div style={{ fontWeight: 900, fontSize: 22, color: "#60a5fa" }}>
            {fmtMoney(bankBalance)}
          </div>
          <div style={{ fontSize: 10, color: "#60a5fa88", marginTop: 2 }}>
            Hoy: {fmtMoney(todayBank)}
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#1e1e28",
          borderRadius: 14,
          padding: "14px 16px",
          marginBottom: 12,
          border: "1px solid #2a2a35",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <div>
            <div style={{ fontSize: 10, color: "#888" }}>VENTAS TOTAL</div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>
              {fmtMoney(totalSales)}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: "#888" }}>GANANCIA NETA</div>
            <div style={{ fontWeight: 900, fontSize: 18, color: "#a78bfa" }}>
              {fmtMoney(totalProfit)}
            </div>
          </div>
        </div>
        <div
          style={{
            background: "#2a2a35",
            borderRadius: 6,
            height: 6,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: totalSales
                ? `${Math.min(100, (totalProfit / totalSales) * 100)}%`
                : "0%",
              background: "linear-gradient(90deg, #a78bfa, #f43f5e)",
              height: "100%",
              borderRadius: 6,
              transition: "width 0.5s",
            }}
          />
        </div>
        <div style={{ fontSize: 10, color: "#888", marginTop: 4 }}>
          Margen:{" "}
          {totalSales ? Math.round((totalProfit / totalSales) * 100) : 0}%
        </div>
      </div>

      {ranking.length > 0 && (
        <div
          style={{
            background: "#1e1e28",
            borderRadius: 14,
            padding: "14px 16px",
            marginBottom: 12,
            border: "1px solid #2a2a35",
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 13,
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Star size={14} color="#fbbf24" /> TOP HATTOGU
          </div>
          {ranking.map((p, i) => (
            <div
              key={p.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 18 }}>{["🥇", "🥈", "🥉"][i]}</span>
                <span style={{ fontSize: 20 }}>{p.emoji}</span>
                <span style={{ fontWeight: 700 }}>{p.name}</span>
              </div>
              <span style={{ fontWeight: 900, color: "#ff6b35" }}>
                {p.qty} u.
              </span>
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <button
          onClick={() => setModal("retiro")}
          className="btn-tap"
          style={{
            background: "#7f1d1d22",
            border: "1px solid #dc262644",
            borderRadius: 12,
            padding: "12px",
            fontWeight: 800,
            fontSize: 13,
            color: "#f87171",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <LogOut size={16} /> Retiro
        </button>
        <button
          onClick={() => setModal("exchange")}
          className="btn-tap"
          style={{
            background: "#7c3aed22",
            border: "1px solid #7c3aed44",
            borderRadius: 12,
            padding: "12px",
            fontWeight: 800,
            fontSize: 13,
            color: "#a78bfa",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <ArrowLeftRight size={16} /> Exchange
        </button>
      </div>

      {modal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "flex-end",
            zIndex: 100,
            maxWidth: 480,
            margin: "0 auto",
          }}
        >
          <div
            className="animate-in"
            style={{
              background: "#1e1e28",
              width: "100%",
              borderRadius: "20px 20px 0 0",
              padding: 20,
              border: "1px solid #2a2a35",
            }}
          >
            {modal === "balance" ? (
              <>
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: 18,
                    marginBottom: 16,
                    color: "#ff6b35",
                  }}
                >
                  ⚙️ Ajustar Saldos Iniciales
                </div>
                <label style={{ fontSize: 11, color: "#888" }}>
                  Dinero Físico (Efectivo)
                </label>
                <input
                  type="number"
                  value={balForm.cash}
                  onChange={(e) =>
                    setBalForm((f) => ({ ...f, cash: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    background: "#13131b",
                    border: "1px solid #2a2a35",
                    borderRadius: 10,
                    color: "#f0ede8",
                    fontSize: 16,
                    fontWeight: 700,
                    padding: "10px 14px",
                    marginBottom: 10,
                    outline: "none",
                  }}
                />
                <label style={{ fontSize: 11, color: "#888" }}>
                  Dinero Virtual (Banco/MP)
                </label>
                <input
                  type="number"
                  value={balForm.bank}
                  onChange={(e) =>
                    setBalForm((f) => ({ ...f, bank: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    background: "#13131b",
                    border: "1px solid #2a2a35",
                    borderRadius: 10,
                    color: "#f0ede8",
                    fontSize: 16,
                    fontWeight: 700,
                    padding: "10px 14px",
                    marginBottom: 16,
                    outline: "none",
                  }}
                />
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  <button
                    onClick={handleSetBalance}
                    className="btn-tap"
                    style={{
                      background: "#14532d",
                      border: "none",
                      borderRadius: 12,
                      padding: "12px",
                      fontWeight: 800,
                      fontSize: 15,
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => setModal(null)}
                    className="btn-tap"
                    style={{
                      background: "#2a2a35",
                      border: "none",
                      borderRadius: 12,
                      padding: "12px",
                      fontWeight: 800,
                      fontSize: 15,
                      color: "#888",
                      cursor: "pointer",
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </>
            ) : (
              <>
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: 18,
                    marginBottom: 16,
                    color: modal === "retiro" ? "#f87171" : "#a78bfa",
                  }}
                >
                  {modal === "retiro"
                    ? "💸 Registrar Retiro"
                    : "🔄 Exchange de Cuentas"}
                </div>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, amount: e.target.value }))
                  }
                  placeholder="Monto..."
                  style={{
                    width: "100%",
                    background: "#13131b",
                    border: "1px solid #2a2a35",
                    borderRadius: 10,
                    color: "#f0ede8",
                    fontSize: 16,
                    fontWeight: 700,
                    padding: "10px 14px",
                    marginBottom: 10,
                    outline: "none",
                  }}
                />
                {modal === "retiro" && (
                  <input
                    value={form.motive}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, motive: e.target.value }))
                    }
                    placeholder="Motivo..."
                    style={{
                      width: "100%",
                      background: "#13131b",
                      border: "1px solid #2a2a35",
                      borderRadius: 10,
                      color: "#f0ede8",
                      fontSize: 14,
                      padding: "10px 14px",
                      marginBottom: 10,
                      outline: "none",
                    }}
                  />
                )}
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>
                    {modal === "retiro" ? "Retirar de:" : "De:"}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["EFECTIVO", "BANCO"].map((a) => (
                      <button
                        key={a}
                        onClick={() => setForm((f) => ({ ...f, from: a }))}
                        className="btn-tap"
                        style={{
                          flex: 1,
                          background: form.from === a ? "#ff6b3522" : "#13131b",
                          border: `1px solid ${
                            form.from === a ? "#ff6b35" : "#2a2a35"
                          }`,
                          borderRadius: 10,
                          padding: "8px",
                          fontSize: 13,
                          fontWeight: 700,
                          color: form.from === a ? "#ff6b35" : "#666",
                          cursor: "pointer",
                        }}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  <button
                    onClick={modal === "retiro" ? handleRetiro : handleExchange}
                    className="btn-tap"
                    style={{
                      background: modal === "retiro" ? "#7f1d1d" : "#4c1d95",
                      border: "none",
                      borderRadius: 12,
                      padding: "12px",
                      fontWeight: 800,
                      fontSize: 15,
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Confirmar
                  </button>
                  <button
                    onClick={() => setModal(null)}
                    className="btn-tap"
                    style={{
                      background: "#2a2a35",
                      border: "none",
                      borderRadius: 12,
                      padding: "12px",
                      fontWeight: 800,
                      fontSize: 15,
                      color: "#888",
                      cursor: "pointer",
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
//  INVENTORY / SETTINGS TAB
// ─────────────────────────────────────────────
function InventoryTab({
  inventory,
  setInventory,
  customPrices,
  setCustomPrices,
  targetMargin,
  setTargetMargin,
  showToast,
}) {
  const [draft, setDraft] = useState(JSON.parse(JSON.stringify(inventory)));
  const [draftPrices, setDraftPrices] = useState({ ...customPrices });

  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState({
    name: "",
    price: "",
    stock: "",
    unit: "u",
    usageBase: "",
    group: "extra",
  });

  const GROUPS = [
    { id: "empaque", label: "📦 Empaques y Aderezos" },
    { id: "centro", label: "🌭 Centro del Hattogu" },
    { id: "masa", label: "🌾 Ingredientes Masa" },
    { id: "rebozado", label: "🍞 Rebozado" },
    { id: "extra", label: "✨ Variedades / Extras" },
    { id: "venta", label: "💰 Precios de Venta Libres" },
  ];

  const handleUpdate = (id, field, val) => {
    const num = Number(val);
    if (isNaN(num)) return;
    setDraft((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: num } : item))
    );
  };

  const handlePriceUpdate = (id, val) => {
    setDraftPrices((prev) => ({ ...prev, [id]: Number(val) }));
  };

  const quickAdjust = (id, amount) => {
    setDraft((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, stock: Math.max(0, item.stock + amount) }
          : item
      )
    );
  };

  const saveAll = () => {
    setInventory(draft); // Esto dispara el guardado en la nube desde App
    setCustomPrices(draftPrices);
    showToast("✅ Precios y stock actualizados en la nube");
  };

  const handleAddNew = () => {
    if (!newItem.name || !newItem.price)
      return showToast("Nombre y precio requeridos", "err");
    const item = {
      id: "item_" + Date.now(),
      name: newItem.name,
      price: Number(newItem.price),
      stock: Number(newItem.stock) || 0,
      unit: newItem.unit,
      usageBase: Number(newItem.usageBase) || 0,
      group: newItem.group,
    };
    const updated = [...draft, item];
    setDraft(updated);
    setInventory(updated); // Dispara guardado
    setAdding(false);
    setNewItem({
      name: "",
      price: "",
      stock: "",
      unit: "u",
      usageBase: "",
      group: "extra",
    });
    showToast("Insumo agregado con éxito");
  };

  return (
    <div className="animate-in" style={{ padding: 12 }}>
      <div
        style={{
          fontFamily: "'Bebas Neue'",
          fontSize: 22,
          letterSpacing: 2,
          marginBottom: 12,
          color: "#ff6b35",
        }}
      >
        INVENTARIO & PRECIOS
      </div>

      {/* SECCIÓN PRECIOS DE VENTA MANUALES */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontWeight: 800,
            fontSize: 14,
            marginBottom: 8,
            color: "#a78bfa",
            borderBottom: "1px solid #2a2a35",
            paddingBottom: 6,
          }}
        >
          🍔 Precios de Venta
        </div>

        <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>
          Seleccioná qué margen objetivo sugerir:
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {[100, 120, 150, 200].map((m) => (
            <button
              key={m}
              onClick={() => setTargetMargin(m)}
              className="btn-tap"
              style={{
                flex: 1,
                background: targetMargin === m ? "#4c1d95" : "#1e1e28",
                border: `1px solid ${
                  targetMargin === m ? "#a78bfa" : "#2a2a35"
                }`,
                borderRadius: 8,
                padding: "6px",
                fontSize: 12,
                fontWeight: 800,
                color: targetMargin === m ? "#fff" : "#888",
                cursor: "pointer",
              }}
            >
              {m}%
            </button>
          ))}
        </div>

        {PRODUCTS.map((p) => {
          const costoActual = calcCosto(draft, p.id);
          const sugerido =
            Math.ceil((costoActual * (1 + targetMargin / 100)) / 100) * 100;
          const margenReal =
            costoActual > 0
              ? Math.round(
                  ((draftPrices[p.id] - costoActual) / costoActual) * 100
                )
              : 0;
          const margenAprobado = margenReal >= targetMargin;

          return (
            <div
              key={p.id}
              style={{
                background: "#1e1e28",
                borderRadius: 12,
                padding: "12px",
                marginBottom: 8,
                border: "1px solid #2a2a35",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 8,
                  alignItems: "center",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 14 }}>
                  {p.emoji} {p.name}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 11,
                    color: "#888",
                  }}
                >
                  <span>
                    Costo:{" "}
                    <span style={{ color: "#f87171" }}>
                      {fmtMoney(costoActual)}
                    </span>
                  </span>
                  <span style={{ color: "#2a2a35" }}>|</span>
                  <span>
                    Sugerido:{" "}
                    <span style={{ color: "#60a5fa" }}>
                      {fmtMoney(sugerido)}
                    </span>
                  </span>
                  <button
                    onClick={() => handlePriceUpdate(p.id, sugerido)}
                    className="btn-tap"
                    style={{
                      background: "#1e3a5f",
                      border: "none",
                      borderRadius: 6,
                      padding: "4px 6px",
                      color: "#60a5fa",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      cursor: "pointer",
                      fontSize: 10,
                      fontWeight: 800,
                    }}
                  >
                    <ArrowDown size={12} /> Usar
                  </button>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#13131b",
                  border: "1px solid #2a2a35",
                  borderRadius: 8,
                  padding: "6px 8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <span
                    style={{
                      color: "#a78bfa",
                      fontWeight: 800,
                      marginRight: 4,
                    }}
                  >
                    $
                  </span>
                  <input
                    type="number"
                    value={draftPrices[p.id]}
                    onChange={(e) => handlePriceUpdate(p.id, e.target.value)}
                    style={{
                      width: 100,
                      background: "transparent",
                      border: "none",
                      color: "#f0ede8",
                      fontSize: 16,
                      fontWeight: 900,
                      outline: "none",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: margenAprobado ? "#4ade80" : "#fbbf24",
                  }}
                >
                  Margen Real: {margenReal}%
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ fontSize: 11, color: "#888", marginBottom: 10 }}>
        Modificá el precio unitario y el stock disponible actual. Usá los
        botones -/+ para imprevistos.
      </div>

      {GROUPS.map((g) => {
        const items = draft.filter((i) => i.group === g.id);
        if (!items.length) return null;
        return (
          <div key={g.id} style={{ marginBottom: 20 }}>
            <div
              style={{
                fontWeight: 800,
                fontSize: 14,
                marginBottom: 8,
                color: "#fbbf24",
                borderBottom: "1px solid #2a2a35",
                paddingBottom: 6,
              }}
            >
              {g.label}
            </div>
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#1e1e28",
                  borderRadius: 12,
                  padding: "12px",
                  marginBottom: 8,
                  border: "1px solid #2a2a35",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                  {item.name}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{ fontSize: 10, color: "#888", marginBottom: 4 }}
                    >
                      PRECIO (X {item.unit.toUpperCase()})
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        background: "#13131b",
                        border: "1px solid #2a2a35",
                        borderRadius: 8,
                        padding: "6px 8px",
                      }}
                    >
                      <span
                        style={{
                          color: "#ff6b35",
                          fontWeight: 800,
                          marginRight: 4,
                        }}
                      >
                        $
                      </span>
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) =>
                          handleUpdate(item.id, "price", e.target.value)
                        }
                        style={{
                          width: "100%",
                          background: "transparent",
                          border: "none",
                          color: "#f0ede8",
                          fontSize: 14,
                          fontWeight: 700,
                          outline: "none",
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ flex: 1.2 }}>
                    <div
                      style={{ fontSize: 10, color: "#888", marginBottom: 4 }}
                    >
                      STOCK ACTUAL ({item.unit})
                    </div>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 4 }}
                    >
                      <button
                        onClick={() => quickAdjust(item.id, -1)}
                        className="btn-tap"
                        style={{
                          background: "#2a2a35",
                          border: "none",
                          borderRadius: 6,
                          color: "#f0ede8",
                          width: 28,
                          height: 28,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="number"
                        step="0.5"
                        value={item.stock}
                        onChange={(e) =>
                          handleUpdate(item.id, "stock", e.target.value)
                        }
                        style={{
                          width: "100%",
                          background: "#13131b",
                          border: "1px solid #2a2a35",
                          color: "#f0ede8",
                          fontSize: 14,
                          fontWeight: 700,
                          outline: "none",
                          textAlign: "center",
                          borderRadius: 6,
                          padding: "4px",
                        }}
                      />
                      <button
                        onClick={() => quickAdjust(item.id, 1)}
                        className="btn-tap"
                        style={{
                          background: "#2a2a35",
                          border: "none",
                          borderRadius: 6,
                          color: "#f0ede8",
                          width: 28,
                          height: 28,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      })}

      <button
        onClick={saveAll}
        className="btn-tap"
        style={{
          width: "100%",
          background: "linear-gradient(135deg, #ff6b35, #f43f5e)",
          border: "none",
          borderRadius: 14,
          padding: "16px",
          fontSize: 16,
          fontWeight: 900,
          color: "#fff",
          cursor: "pointer",
          marginBottom: 12,
          boxShadow: "0 4px 20px rgba(255,107,53,0.4)",
        }}
      >
        💾 GUARDAR CAMBIOS (NUBE)
      </button>

      <button
        onClick={() => setAdding(true)}
        className="btn-tap"
        style={{
          width: "100%",
          background: "transparent",
          border: "1px dashed #666",
          borderRadius: 14,
          padding: "14px",
          fontSize: 14,
          fontWeight: 700,
          color: "#888",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <Plus size={16} /> Agregar Insumo Nuevo
      </button>

      {/* Agregar modal */}
      {adding && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "flex-end",
            zIndex: 100,
            maxWidth: 480,
            margin: "0 auto",
          }}
        >
          <div
            className="animate-in"
            style={{
              background: "#1e1e28",
              width: "100%",
              borderRadius: "20px 20px 0 0",
              padding: 20,
              border: "1px solid #2a2a35",
              maxHeight: "80vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                fontWeight: 900,
                fontSize: 18,
                marginBottom: 16,
                color: "#ff6b35",
              }}
            >
              ➕ Nuevo Insumo
            </div>

            <label style={{ fontSize: 11, color: "#888" }}>Nombre</label>
            <input
              value={newItem.name}
              onChange={(e) =>
                setNewItem((f) => ({ ...f, name: e.target.value }))
              }
              placeholder="Ej: Panceta..."
              style={{
                width: "100%",
                background: "#13131b",
                border: "1px solid #2a2a35",
                borderRadius: 10,
                color: "#f0ede8",
                fontSize: 14,
                padding: "10px",
                marginBottom: 10,
                outline: "none",
              }}
            />

            <label style={{ fontSize: 11, color: "#888" }}>Grupo</label>
            <select
              value={newItem.group}
              onChange={(e) =>
                setNewItem((f) => ({ ...f, group: e.target.value }))
              }
              style={{
                width: "100%",
                background: "#13131b",
                border: "1px solid #2a2a35",
                borderRadius: 10,
                color: "#f0ede8",
                fontSize: 14,
                padding: "10px",
                marginBottom: 10,
                outline: "none",
              }}
            >
              {GROUPS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </select>

            <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, color: "#888" }}>
                  Precio Costo ($)
                </label>
                <input
                  type="number"
                  value={newItem.price}
                  onChange={(e) =>
                    setNewItem((f) => ({ ...f, price: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    background: "#13131b",
                    border: "1px solid #2a2a35",
                    borderRadius: 10,
                    color: "#f0ede8",
                    fontSize: 14,
                    padding: "10px",
                    outline: "none",
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, color: "#888" }}>Unidad</label>
                <select
                  value={newItem.unit}
                  onChange={(e) =>
                    setNewItem((f) => ({ ...f, unit: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    background: "#13131b",
                    border: "1px solid #2a2a35",
                    borderRadius: 10,
                    color: "#f0ede8",
                    fontSize: 14,
                    padding: "10px",
                    outline: "none",
                  }}
                >
                  <option value="u">Unidad (u)</option>
                  <option value="kg">Kilos (kg)</option>
                  <option value="L">Litros (L)</option>
                </select>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, color: "#888" }}>
                  Stock Inicial
                </label>
                <input
                  type="number"
                  value={newItem.stock}
                  onChange={(e) =>
                    setNewItem((f) => ({ ...f, stock: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    background: "#13131b",
                    border: "1px solid #2a2a35",
                    borderRadius: 10,
                    color: "#f0ede8",
                    fontSize: 14,
                    padding: "10px",
                    outline: "none",
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 11, color: "#888" }}>
                  Uso por Hattogu
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={newItem.usageBase}
                  onChange={(e) =>
                    setNewItem((f) => ({ ...f, usageBase: e.target.value }))
                  }
                  placeholder="Ej: 0.04"
                  style={{
                    width: "100%",
                    background: "#13131b",
                    border: "1px solid #2a2a35",
                    borderRadius: 10,
                    color: "#f0ede8",
                    fontSize: 14,
                    padding: "10px",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              <button
                onClick={handleAddNew}
                className="btn-tap"
                style={{
                  background: "#14532d",
                  border: "none",
                  borderRadius: 12,
                  padding: "12px",
                  fontWeight: 800,
                  fontSize: 15,
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Agregar
              </button>
              <button
                onClick={() => setAdding(false)}
                className="btn-tap"
                style={{
                  background: "#2a2a35",
                  border: "none",
                  borderRadius: 12,
                  padding: "12px",
                  fontWeight: 800,
                  fontSize: 15,
                  color: "#888",
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
//  COMPOSITION TAB
// ─────────────────────────────────────────────
function CompositionTab({ inventory, customPrices }) {
  const getGroupCost = (groupId) => {
    return inventory
      .filter((i) => i.group === groupId && !i.isSale && i.usageBase > 0)
      .reduce((sum, item) => sum + item.price * item.usageBase, 0);
  };

  const totalBase =
    getGroupCost("masa") +
    getGroupCost("centro") +
    getGroupCost("rebozado") +
    getGroupCost("empaque");

  const formatUsage = (val, unit) => {
    if (unit === "kg" && val < 1) return `${(val * 1000).toFixed(1)} g`;
    if (unit === "L" && val < 1) return `${(val * 1000).toFixed(1)} ml`;
    return `${val} ${unit}`;
  };

  const GROUPS = [
    {
      id: "centro",
      label: "🌭 Centro del Hattogu",
      cost: getGroupCost("centro"),
    },
    { id: "masa", label: "🌾 Masa Fraccionada", cost: getGroupCost("masa") },
    {
      id: "rebozado",
      label: "🍞 Rebozado exterior",
      cost: getGroupCost("rebozado"),
    },
    {
      id: "empaque",
      label: "📦 Empaques y Aderezos Base",
      cost: getGroupCost("empaque"),
    },
  ];

  return (
    <div className="animate-in" style={{ padding: 16 }}>
      <div style={{ textAlign: "center", marginBottom: 24, marginTop: 10 }}>
        <div
          style={{
            fontSize: 72,
            lineHeight: 1,
            filter: "drop-shadow(0 10px 15px rgba(255,107,53,0.3))",
          }}
        >
          🌭
        </div>
        <div
          style={{
            fontWeight: 900,
            fontSize: 32,
            color: "#ff6b35",
            marginTop: 8,
          }}
        >
          {fmtMoney(totalBase)}
        </div>
        <div style={{ fontSize: 11, color: "#888", letterSpacing: 2 }}>
          COSTO BASE TOTAL EXACTO
        </div>
      </div>

      <div
        style={{
          borderLeft: "2px dashed #ff6b35",
          marginLeft: 16,
          paddingLeft: 20,
          position: "relative",
        }}
      >
        {GROUPS.map((g, index) => {
          const items = inventory.filter(
            (i) => i.group === g.id && !i.isSale && i.usageBase > 0
          );
          if (!items.length) return null;
          return (
            <div key={g.id} style={{ marginBottom: 20, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: -20,
                  top: 16,
                  width: 20,
                  height: 2,
                  background: "#ff6b35",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: -24,
                  top: 12,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#ff6b35",
                }}
              />

              <div
                style={{
                  background: "#1e1e28",
                  borderRadius: 14,
                  padding: "14px 16px",
                  border: "1px solid #2a2a35",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                    borderBottom: "1px solid #2a2a35",
                    paddingBottom: 8,
                  }}
                >
                  <div
                    style={{ fontWeight: 800, fontSize: 14, color: "#f0ede8" }}
                  >
                    {g.label}
                  </div>
                  <div
                    style={{ fontWeight: 900, fontSize: 15, color: "#ff6b35" }}
                  >
                    {fmtMoney(g.cost)}
                  </div>
                </div>

                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 6,
                    }}
                  >
                    <div style={{ fontSize: 12, color: "#888" }}>
                      <span
                        style={{
                          color: "#ccc",
                          fontWeight: 700,
                          marginRight: 6,
                        }}
                      >
                        {item.name}
                      </span>
                      {formatUsage(item.usageBase, item.unit)}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#a78bfa",
                      }}
                    >
                      {fmtMoney(item.price * item.usageBase)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div style={{ position: "relative", marginTop: 10 }}>
          <div
            style={{
              position: "absolute",
              left: -20,
              top: 16,
              width: 20,
              height: 2,
              background: "#666",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: -24,
              top: 12,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#666",
            }}
          />
          <div style={{ fontSize: 11, color: "#666", padding: "10px 0" }}>
            * Hatupizza y Doble-C anulan automáticamente la caja de cartón y
            suman el costo del empaque de Aluminio.
          </div>
        </div>
      </div>
    </div>
  );
}
