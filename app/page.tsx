"use client";

import React, { useMemo, useState } from "react";

type Modifier = { name: string; price: number };
type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  popular?: boolean;
  modifiers: Modifier[];
};
type MenuGroup = {
  category: string;
  items: MenuItem[];
};
type CartItem = {
  cartId: string;
  id: string;
  name: string;
  basePrice: number;
  qty: number;
  modifiers: Modifier[];
  notes: string;
};

const menu: MenuGroup[] = [
  {
    category: "Breakfast",
    items: [
      {
        id: "bec",
        name: "Bacon Egg & Cheese",
        price: 7.99,
        description: "Classic bacon, egg, and American cheese on a roll.",
        popular: true,
        modifiers: [
          { name: "Add Egg", price: 1.25 },
          { name: "Add Fries", price: 3.99 },
          { name: "Add Sauce (ketchup / mayo / hot sauce)", price: 1.50 },
          { name: "Extra Bacon", price: 1.5 },
          { name: "Hash Brown", price: 1.99 },
          { name: "Bagel Instead of Roll", price: 0.75 }
        ]
      },
      {
        id: "sec",
        name: "Sausage Egg & Cheese",
        price: 7.99,
        description: "Savory sausage, egg, and cheese on a roll.",
        modifiers: [
          { name: "Add Egg", price: 1.25 },
          { name: "Add Fries", price: 3.99 },
          { name: "Add Sauce (ketchup / mayo / hot sauce)", price: 1.50 },
          { name: "Extra Sausage", price: 1.5 },
          { name: "Hash Brown", price: 1.99 },
          { name: "Bagel Instead of Roll", price: 0.75 }
        ]
      },
      {
        id: "fresh-fruit",
        name: "Fresh Fruit Bowl",
        price: 7.49,
        description: "Seasonal fruit served chilled.",
        modifiers: [
          { name: "Add Granola", price: 1.0 },
          { name: "Add Yogurt", price: 1.5 }
        ]
      }
    ]
  },
  {
    category: "Gyros",
    items: [
      {
        id: "lamb-gyro",
        name: "Lamb Gyro",
        price: 11.99,
        description: "Sliced lamb gyro with lettuce, tomato, onion, and tzatziki.",
        popular: true,
        modifiers: [
          { name: "Add Fries", price: 3.99 },
          { name: "Add Sauce (tzatziki / garlic / hot)", price: 0 },
          { name: "Extra Meat", price: 3.0 },
          { name: "Extra Tzatziki", price: 0.75 },
          { name: "Add Feta", price: 1.25 },
          { name: "No Onion", price: 0 }
        ]
      },
      {
        id: "chicken-gyro",
        name: "Chicken Gyro",
        price: 10.99,
        description: "Seasoned chicken gyro with lettuce, tomato, onion, and tzatziki.",
        popular: true,
        modifiers: [
          { name: "Add Fries", price: 3.99 },
          { name: "Add Sauce (tzatziki / garlic / hot)", price: 0 },
          { name: "Extra Chicken", price: 3.0 },
          { name: "Extra Tzatziki", price: 0.75 },
          { name: "Add Feta", price: 1.25 },
          { name: "No Onion", price: 0 }
        ]
      }
    ]
  },
  {
    category: "Sides",
    items: [
      {
        id: "fries",
        name: "Fries",
        price: 4.49,
        description: "Crispy golden fries.",
        modifiers: [
          { name: "Cheese Fries", price: 1.5 },
          { name: "Old Bay Seasoning", price: 0.5 },
          { name: "Add Sauce", price: 0 }
        ]
      },
      {
        id: "chicken-fingers",
        name: "Chicken Fingers",
        price: 8.99,
        description: "Breaded chicken tenders served hot.",
        modifiers: [
          { name: "Honey Mustard", price: 0 },
          { name: "BBQ Sauce", price: 0 },
          { name: "Buffalo Sauce", price: 0.5 },
          { name: "Add Fries", price: 3.99 }
        ]
      },
      {
        id: "ice-cup",
        name: "Ice Cup",
        price: 2.0,
        description: "Cup of ice for the beach or boardwalk stroll.",
        modifiers: []
      }
    ]
  },
  {
    category: "Coffee & Drinks",
    items: [
      {
        id: "hot-coffee",
        name: "Hot Coffee",
        price: 2.5,
        description: "Fresh brewed coffee.",
        modifiers: [
          { name: "Small", price: 0 },
          { name: "Medium", price: 0.5 },
          { name: "Large", price: 1.0 },
          { name: "Cream", price: 0 },
          { name: "Sugar", price: 0 }
        ]
      },
      {
        id: "iced-coffee",
        name: "Iced Coffee",
        price: 3.25,
        description: "Cold brewed and served over ice.",
        modifiers: [
          { name: "Medium", price: 0 },
          { name: "Large", price: 0.75 },
          { name: "Vanilla", price: 0.5 },
          { name: "Caramel", price: 0.5 }
        ]
      },
      {
        id: "soda",
        name: "Soft Drink",
        price: 5.0,
        description: "Assorted bottled or fountain drinks.",
        modifiers: [
          { name: "Coke", price: 5 },
          { name: "Diet Coke", price: 5 },
          { name: "Sprite", price: 5 },
          { name: "Water", price: 4 }
        ]
      }
    ]
  }
];

export default function SurfsideOrderingPrototype() {
  const allItems = useMemo(() => menu.flatMap((group) => group.items), []);
  const featured = useMemo(() => allItems.filter((item) => item.popular).slice(0, 3), [allItems]);

  const [selectedCategory, setSelectedCategory] = useState(menu[0].category);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [selectedMods, setSelectedMods] = useState<Modifier[]>([]);
  const [notes, setNotes] = useState("");
  const [qty, setQty] = useState(1);
  const [search, setSearch] = useState("");
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [tipPct, setTipPct] = useState(0.15);

  const currency = (value: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

  const openItem = (item: MenuItem) => {
    setActiveItem(item);
    setSelectedMods([]);
    setNotes("");
    setQty(1);
  };

  const toggleMod = (mod: Modifier) => {
    const exists = selectedMods.some((m) => m.name === mod.name);
    if (exists) {
      setSelectedMods(selectedMods.filter((m) => m.name !== mod.name));
    } else {
      setSelectedMods([...selectedMods, mod]);
    }
  };

  const addToCart = () => {
    if (!activeItem) return;
    setCart([
      ...cart,
      {
        cartId: `${activeItem.id}-${Date.now()}`,
        id: activeItem.id,
        name: activeItem.name,
        basePrice: activeItem.price,
        qty,
        modifiers: selectedMods,
        notes
      }
    ]);
    setActiveItem(null);
    setSelectedMods([]);
    setNotes("");
    setQty(1);
  };

  const removeFromCart = (cartId: string) => {
    setCart(cart.filter((item) => item.cartId !== cartId));
  };

  const itemTotal = (item: CartItem) => {
    const modTotal = item.modifiers.reduce((sum, m) => sum + m.price, 0);
    return (item.basePrice + modTotal) * item.qty;
  };

  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + itemTotal(item), 0);
  const tax = subtotal * 0.06625;
  const tip = subtotal * tipPct;
  const total = subtotal + tax + tip;

  const placeOrder = () => {
    if (!customer.name || !customer.phone || cart.length === 0) return;
    const randomNumber = Math.floor(1000 + Math.random() * 9000);
    setOrderNumber(`SG-${randomNumber}`);
    setOrderPlaced(true);
  };

  const filteredMenu =
    menu
      .find((group) => group.category === selectedCategory)
      ?.items.filter((item) => {
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.modifiers.some((m) => m.name.toLowerCase().includes(q))
        );
      }) || [];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.25),transparent_35%),linear-gradient(180deg,#082f49_0%,#020617_60%)]">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
                NJ Shore Ordering
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 tracking-normal text-emerald-300">Pickup in 10 min</span>
              </div>
              <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">
                Surfside Breakfast &amp; Gyro
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
                Fast pickup ordering for the boardwalk crowd. Build your order, add fries or sauce, tip your crew, pay online, and get your order number by text.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-200">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">Breakfast • Gyros • Drinks</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">Pickup Only</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2">Boardwalk Delivery Coming Soon</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:w-[320px]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Current wait</div>
                <div className="mt-1 text-3xl font-black">10 min</div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Cart items</div>
                <div className="mt-1 text-3xl font-black">{itemCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        {orderPlaced ? (
          <div className="mx-auto max-w-2xl rounded-[2rem] border border-emerald-500/20 bg-white p-8 text-center text-slate-900 shadow-2xl">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl">✅</div>
            <h2 className="text-4xl font-black">Order confirmed</h2>
            <p className="mt-3 text-lg text-slate-600">Your order number is</p>
            <div className="mt-2 text-5xl font-black text-sky-700">{orderNumber}</div>
            <p className="mt-4 text-slate-600">
              In the live version, Stripe payment and a confirmation text would be sent to <span className="font-semibold">{customer.phone}</span>.
            </p>
            <div className="mt-4 rounded-2xl bg-slate-100 p-4 text-left text-sm text-slate-600">
              <div className="font-bold text-slate-900">Pickup details</div>
              <div className="mt-1">Estimated pickup: 10 minutes</div>
              <div>Bring your phone and show order number at pickup.</div>
            </div>
            <button
              onClick={() => {
                setCart([]);
                setCustomer({ name: "", phone: "" });
                setOrderPlaced(false);
                setOrderNumber("");
              }}
              className="mt-6 rounded-2xl bg-sky-600 px-5 py-3 font-semibold text-white shadow hover:bg-sky-700"
            >
              Start New Order
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr]">
              {featured.map((item) => (
                <button
                  key={item.id}
                  onClick={() => openItem(item)}
                  className="group rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/20 via-cyan-400/10 to-transparent p-5 text-left shadow-lg transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-sky-500/15"
                >
                  <div className="mb-3 inline-flex rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Popular</div>
                  <div className="text-2xl font-black">{item.name}</div>
                  <div className="mt-2 text-sm text-slate-300">{item.description}</div>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-lg font-bold text-white">{currency(item.price)}</span>
                    <span className="rounded-full bg-white/10 px-3 py-2 text-sm font-semibold text-cyan-200 group-hover:bg-cyan-400/20">Customize</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_390px]">
              <div>
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap gap-3">
                    {menu.map((group) => (
                      <button
                        key={group.category}
                        onClick={() => setSelectedCategory(group.category)}
                        className={`rounded-2xl px-4 py-2 text-sm font-semibold shadow-sm transition ${
                          selectedCategory === group.category
                            ? "bg-sky-500 text-white"
                            : "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                        }`}
                      >
                        {group.category}
                      </button>
                    ))}
                  </div>
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search menu..."
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-cyan-300 md:max-w-xs"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredMenu.map((item) => (
                    <div key={item.id} className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur">
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-xl font-bold text-white">{item.name}</h3>
                            {item.popular ? <span className="rounded-full bg-amber-400/20 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300">Hot</span> : null}
                          </div>
                          <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                        </div>
                        <div className="rounded-xl bg-sky-400/10 px-3 py-2 text-sm font-bold text-cyan-200">
                          {currency(item.price)}
                        </div>
                      </div>
                      <div className="mb-4 text-xs uppercase tracking-[0.18em] text-slate-500">
                        {item.modifiers.length ? `${item.modifiers.length} add-ons available` : "No add-ons"}
                      </div>
                      <button
                        onClick={() => openItem(item)}
                        className="mt-2 w-full rounded-2xl bg-white px-4 py-3 font-semibold text-slate-900 hover:bg-cyan-50"
                      >
                        Customize &amp; Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="h-fit rounded-[2rem] border border-white/10 bg-white p-5 text-slate-900 shadow-2xl lg:sticky lg:top-6">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black">Your Cart</h2>
                    <p className="text-sm text-slate-500">Pickup in about 10 minutes</p>
                  </div>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
                    {itemCount} item{itemCount === 1 ? "" : "s"}
                  </span>
                </div>

                <div className="max-h-[320px] space-y-3 overflow-auto pr-1">
                  {cart.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
                      Add some breakfast or gyros to get started.
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.cartId} className="rounded-2xl bg-slate-50 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="font-bold">{item.qty} × {item.name}</div>
                            {item.modifiers.length > 0 && (
                              <div className="mt-1 text-xs text-slate-500">
                                {item.modifiers.map((m) => m.name).join(", ")}
                              </div>
                            )}
                            {item.notes && <div className="mt-1 text-xs italic text-slate-500">{item.notes}</div>}
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{currency(itemTotal(item))}</div>
                            <button
                              onClick={() => removeFromCart(item.cartId)}
                              className="mt-1 text-xs font-semibold text-rose-600 hover:text-rose-700"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Tip your crew</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[0, 0.1, 0.15, 0.2].map((pct) => (
                      <button
                        key={pct}
                        onClick={() => setTipPct(pct)}
                        className={`rounded-2xl px-3 py-2 text-sm font-semibold transition ${
                          tipPct === pct ? "bg-emerald-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {pct === 0 ? "No tip" : `${Math.round(pct * 100)}%`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm">
                  <div className="flex justify-between"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
                  <div className="flex justify-between"><span>NJ Tax</span><span>{currency(tax)}</span></div>
                  <div className="flex justify-between"><span>Tip</span><span>{currency(tip)}</span></div>
                  <div className="flex justify-between text-lg font-black"><span>Total</span><span>{currency(total)}</span></div>
                </div>

                <div className="mt-5 space-y-3">
                  <input
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="Customer name"
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-sky-500"
                  />
                  <input
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="Cell phone for order text"
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-sky-500"
                  />
                  <button
                    onClick={placeOrder}
                    className="w-full rounded-2xl bg-slate-900 px-4 py-3 font-bold text-white shadow hover:bg-slate-800"
                  >
                    Continue to Payment
                  </button>
                  <p className="text-xs text-slate-500">
                    Live version: secure Stripe payment, SMS confirmation, and kitchen order display.
                  </p>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>

      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-white p-6 text-slate-900 shadow-2xl">
            <div className="mb-2 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Customize Item</div>
                <h3 className="text-2xl font-black">{activeItem.name}</h3>
                <p className="mt-1 text-slate-500">{activeItem.description}</p>
              </div>
              <button onClick={() => setActiveItem(null)} className="text-2xl text-slate-400 hover:text-slate-700">×</button>
            </div>

            <div className="mt-5">
              <div className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-500">Add-ons</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {activeItem.modifiers.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500">No add-ons for this item.</div>
                ) : (
                  activeItem.modifiers.map((mod) => {
                    const checked = selectedMods.some((m) => m.name === mod.name);
                    return (
                      <button
                        key={mod.name}
                        onClick={() => toggleMod(mod)}
                        className={`rounded-2xl border px-4 py-3 text-left transition ${
                          checked ? "border-sky-600 bg-sky-50 text-sky-900" : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <div className="font-semibold">{mod.name}</div>
                        <div className="text-sm text-slate-500">{mod.price > 0 ? `+${currency(mod.price)}` : "No charge"}</div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-500">Special notes</div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="No onions, extra crispy, light sauce..."
                className="min-h-[96px] w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 rounded-2xl bg-slate-100 p-2">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-10 w-10 rounded-xl bg-white text-xl font-bold shadow">-</button>
                <div className="w-10 text-center text-lg font-bold">{qty}</div>
                <button onClick={() => setQty(qty + 1)} className="h-10 w-10 rounded-xl bg-white text-xl font-bold shadow">+</button>
              </div>
              <button
                onClick={addToCart}
                className="rounded-2xl bg-slate-900 px-5 py-3 font-bold text-white hover:bg-slate-800"
              >
                Add to Cart • {currency((activeItem.price + selectedMods.reduce((s, m) => s + m.price, 0)) * qty)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
