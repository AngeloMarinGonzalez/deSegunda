import { useState, useMemo, useEffect } from "react";

const C = {
  bg: "#F7F2EA", dark: "#1A1514", terra: "#C4622D", sage: "#4A6B42",
  muted: "#9B8E82", white: "#FFFFFF", border: "#E5D9CC", light: "#EDE5D8",
};

const CATS = ["Todo", "Tops", "Pantalones", "Vestidos", "Abrigos", "Zapatos", "Accesorios"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "38", "39", "40", "41"];
const CONDS = ["Nuevo con etiqueta", "Como nuevo", "Buen estado", "Usado"];

const SEED = [
  { id:1,  title:"Blazer Verde Oliva",        price:15000, cat:"Abrigos",    size:"M",  cond:"Como nuevo",         gen:"Mujer",  desc:"Blazer structured de color verde oliva. Tela premium, solo usado 2 veces. Ideal para look business casual.", seller:"María G.",    loc:"Providencia",     img:"https://picsum.photos/seed/c1/400/520",  likes:23 },
  { id:2,  title:"Jeans Mom Tiro Alto",        price:8500,  cat:"Pantalones", size:"S",  cond:"Buen estado",        gen:"Mujer",  desc:"Jeans estilo mom con tiro alto. Color azul medio, algodón 100%. Tiene algunos detalles mínimos de uso.",    seller:"Camila V.",   loc:"Las Condes",      img:"https://picsum.photos/seed/c2/400/520",  likes:18 },
  { id:3,  title:"Camiseta Oversized Negra",   price:4500,  cat:"Tops",       size:"L",  cond:"Nuevo con etiqueta", gen:"Unisex", desc:"Camiseta oversize negra con etiqueta. Talla L pero cae grande. Nunca usada.",                              seller:"Tomás R.",    loc:"Ñuñoa",           img:"https://picsum.photos/seed/c3/400/520",  likes:31 },
  { id:4,  title:"Vestido Floral Verano",      price:11000, cat:"Vestidos",   size:"S",  cond:"Como nuevo",         gen:"Mujer",  desc:"Vestido midi floral muy lindo. Perfecto para verano. Solo usado 1 vez en un matrimonio.",                  seller:"Ana M.",      loc:"Vitacura",        img:"https://picsum.photos/seed/c4/400/520",  likes:42 },
  { id:5,  title:"Nike Air Force Blancas",     price:35000, cat:"Zapatos",    size:"38", cond:"Buen estado",        gen:"Mujer",  desc:"Nike Air Force 1 blancas talla 38. Buen estado general, algunas marcas mínimas en suela.",                 seller:"Sofía K.",    loc:"Santiago Centro", img:"https://picsum.photos/seed/c5/400/520",  likes:67 },
  { id:6,  title:"Chaqueta Cuero Marrón",      price:28000, cat:"Abrigos",    size:"M",  cond:"Buen estado",        gen:"Hombre", desc:"Chaqueta de cuero genuino color marrón. Estilo vintage, muy bien cuidada. Algunos años pero perfecto estado.", seller:"Diego F.",    loc:"Recoleta",        img:"https://picsum.photos/seed/c6/400/520",  likes:19 },
  { id:7,  title:"Falda Plisada Beige",        price:7000,  cat:"Pantalones", size:"M",  cond:"Como nuevo",         gen:"Mujer",  desc:"Falda midi plisada color beige. Tela liviana ideal para primavera/verano.",                                seller:"Valentina P.", loc:"Maipú",           img:"https://picsum.photos/seed/c7/400/520",  likes:25 },
  { id:8,  title:"Camisa Oxford Azul",         price:6000,  cat:"Tops",       size:"L",  cond:"Buen estado",        gen:"Hombre", desc:"Camisa oxford azul clásica. Marca nacional. Algunos usos pero en muy buen estado.",                         seller:"Martín C.",   loc:"La Florida",      img:"https://picsum.photos/seed/c8/400/520",  likes:11 },
  { id:9,  title:"Bolso Tote Canvas",          price:9500,  cat:"Accesorios", size:"U",  cond:"Nuevo con etiqueta", gen:"Unisex", desc:"Bolso tote de canvas beige con impresión. Con etiqueta, nunca usado. Múltiples bolsillos internos.",        seller:"Isidora L.",  loc:"Independencia",   img:"https://picsum.photos/seed/c9/400/520",  likes:38 },
  { id:10, title:"Suéter Tejido Crema",        price:12000, cat:"Tops",       size:"M",  cond:"Como nuevo",         gen:"Mujer",  desc:"Suéter tejido color crema, diseño trenzado. Muy suave, tela premium. Con muy poco uso.",                    seller:"Renata B.",   loc:"Providencia",     img:"https://picsum.photos/seed/c10/400/520", likes:29 },
  { id:11, title:"Bermuda Lino Beige",         price:8000,  cat:"Pantalones", size:"L",  cond:"Buen estado",        gen:"Hombre", desc:"Bermuda de lino color beige. Perfecta para verano, muy fresquita y cómoda. Buen estado.",                   seller:"Pablo M.",    loc:"Las Condes",      img:"https://picsum.photos/seed/c11/400/520", likes:14 },
  { id:12, title:"Gorro Lana Gris",            price:3500,  cat:"Accesorios", size:"U",  cond:"Como nuevo",         gen:"Unisex", desc:"Gorro de lana gris. Muy calentito para invierno. Casi sin uso, en perfecto estado.",                        seller:"Luna S.",     loc:"Ñuñoa",           img:"https://picsum.photos/seed/c12/400/520", likes:9 },
];

const clp = n => `$${Number(n).toLocaleString("es-CL")}`;
const condColor = c => ({ "Nuevo con etiqueta":"#4A6B42","Como nuevo":"#5B8A53","Buen estado":"#C4622D","Usado":"#9B8E82" }[c]||"#9B8E82");
const initials = s => s.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();

function Pill({ label, color, bg }) {
  return <span style={{ display:"inline-block", background:bg||C.light, color:color||C.dark, padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:600, letterSpacing:"0.4px" }}>{label}</span>;
}

function Avatar({ name, size=36 }) {
  return <div style={{ width:size, height:size, borderRadius:"50%", background:C.terra, color:C.white, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*.36, fontWeight:700, flexShrink:0 }}>{initials(name)}</div>;
}

function ProductCard({ item, openDetail, addToCart, liked, toggleLike }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:C.white, borderRadius:14, overflow:"hidden", cursor:"pointer", transition:"transform .2s,box-shadow .2s", transform:hov?"translateY(-5px)":"none", boxShadow:hov?"0 14px 36px rgba(26,21,20,.13)":"0 2px 8px rgba(26,21,20,.06)" }}>
      <div style={{ position:"relative", paddingTop:"130%", overflow:"hidden" }} onClick={()=>openDetail(item)}>
        <img src={item.img} alt={item.title}
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", transition:"transform .35s", transform:hov?"scale(1.05)":"scale(1)" }} />
        <div style={{ position:"absolute", top:9, left:9 }}>
          <span style={{ background:condColor(item.cond), color:"#fff", padding:"3px 8px", borderRadius:20, fontSize:10, fontWeight:700 }}>{item.cond}</span>
        </div>
        <button onClick={e=>{e.stopPropagation();toggleLike(item.id);}}
          style={{ position:"absolute", top:9, right:9, width:32, height:32, borderRadius:"50%", background:liked?C.terra:"rgba(255,255,255,.88)", border:"none", cursor:"pointer", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center" }}>
          {liked?"♥":"♡"}
        </button>
      </div>
      <div style={{ padding:"11px 13px 13px" }} onClick={()=>openDetail(item)}>
        <div style={{ fontSize:11, color:C.muted, marginBottom:3 }}>{item.cat} · Talla {item.size}</div>
        <div style={{ fontWeight:600, fontSize:13.5, color:C.dark, marginBottom:7, lineHeight:1.3 }}>{item.title}</div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"Georgia,serif", fontWeight:700, fontSize:17, color:C.terra }}>{clp(item.price)}</span>
          <button onClick={e=>{e.stopPropagation();addToCart(item);}}
            style={{ background:C.dark, color:C.white, border:"none", borderRadius:6, padding:"5px 11px", fontSize:11, fontWeight:600, cursor:"pointer", letterSpacing:".4px" }}>
            + Carrito
          </button>
        </div>
      </div>
    </div>
  );
}

function NavBar({ page, setPage, cartN, q, setQ }) {
  return (
    <header style={{ background:C.white, borderBottom:`1px solid ${C.border}`, position:"sticky", top:0, zIndex:100 }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 20px", display:"flex", alignItems:"center", gap:16, height:58 }}>
        <div onClick={()=>setPage("browse")} style={{ fontFamily:"Georgia,serif", fontWeight:900, fontSize:21, cursor:"pointer", letterSpacing:"-.5px", flexShrink:0 }}>
          <span style={{ color:C.terra }}>de</span>Segunda
        </div>
        <div style={{ flex:1, maxWidth:380, position:"relative" }}>
          <input value={q} onChange={e=>{setQ(e.target.value);setPage("browse");}}
            placeholder="Buscar prendas, zapatos…"
            style={{ width:"100%", padding:"7px 14px 7px 34px", border:`1px solid ${C.border}`, borderRadius:24, background:C.bg, fontSize:13, outline:"none", fontFamily:"inherit", color:C.dark }} />
          <span style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", fontSize:13 }}>🔍</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:4, marginLeft:"auto" }}>
          {[{id:"browse",label:"Explorar"},{id:"sell",label:"Vender"}].map(n=>(
            <button key={n.id} onClick={()=>setPage(n.id)}
              style={{ background:page===n.id?C.dark:"transparent", color:page===n.id?C.white:C.dark, border:"none", padding:"6px 15px", borderRadius:20, cursor:"pointer", fontWeight:500, fontSize:13, fontFamily:"inherit", transition:"all .15s" }}>
              {n.label}
            </button>
          ))}
          <button onClick={()=>setPage("cart")}
            style={{ background:cartN>0?C.terra:"transparent", color:cartN>0?C.white:C.dark, border:`1px solid ${cartN>0?C.terra:C.border}`, padding:"6px 15px", borderRadius:20, cursor:"pointer", fontWeight:500, fontSize:13, fontFamily:"inherit", transition:"all .15s" }}>
            🛒{cartN>0?` ${cartN}`:""}
          </button>
        </div>
      </div>
    </header>
  );
}

function BrowsePage({ items, activeCat, setActiveCat, fSize, setFSize, fCond, setFCond, fMax, setFMax, openDetail, addToCart, liked, toggleLike }) {
  return (
    <div style={{ maxWidth:1200, margin:"0 auto", padding:"24px 20px" }}>
      {/* Hero */}
      <div style={{ background:`linear-gradient(135deg,${C.dark} 0%,#2E1F1A 100%)`, borderRadius:16, padding:"28px 34px", marginBottom:24, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ color:C.terra, fontWeight:700, fontSize:11, letterSpacing:2.5, marginBottom:8 }}>MODA SUSTENTABLE · SANTIAGO</div>
          <h1 style={{ fontFamily:"Georgia,serif", color:C.white, fontSize:30, fontWeight:900, lineHeight:1.15, marginBottom:12 }}>
            Dale segunda vida<br/>a tu ropa ✦
          </h1>
          <p style={{ color:"#C8BEB4", fontSize:13.5, maxWidth:330, lineHeight:1.65 }}>
            Compra y vende ropa usada de calidad.<br/>Ahorra dinero, cuida el planeta.
          </p>
        </div>
        <div style={{ position:"absolute", right:24, top:"50%", transform:"translateY(-50%)", fontSize:88, opacity:.1 }}>👗</div>
      </div>

      {/* Category tabs */}
      <div style={{ display:"flex", gap:7, overflowX:"auto", paddingBottom:2, marginBottom:20 }}>
        {CATS.map(c=>(
          <button key={c} onClick={()=>setActiveCat(c)}
            style={{ background:activeCat===c?C.dark:C.white, color:activeCat===c?C.white:C.dark, border:`1px solid ${activeCat===c?C.dark:C.border}`, padding:"6px 17px", borderRadius:20, cursor:"pointer", fontWeight:500, fontSize:12.5, whiteSpace:"nowrap", transition:"all .15s", fontFamily:"inherit" }}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ display:"flex", gap:22, alignItems:"flex-start" }}>
        {/* Sidebar filters */}
        <div style={{ width:195, flexShrink:0, background:C.white, borderRadius:12, padding:"18px 16px", border:`1px solid ${C.border}`, position:"sticky", top:72 }}>
          <div style={{ fontFamily:"Georgia,serif", fontWeight:700, fontSize:15.5, marginBottom:14 }}>Filtros</div>

          <div style={{ marginBottom:15 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.2, marginBottom:8 }}>TALLA</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
              {SIZES.map(s=>(
                <button key={s} onClick={()=>setFSize(fSize===s?"":s)}
                  style={{ padding:"3px 9px", borderRadius:6, fontSize:11.5, cursor:"pointer", background:fSize===s?C.terra:C.light, color:fSize===s?C.white:C.dark, border:"none", fontWeight:500, fontFamily:"inherit" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom:15 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.2, marginBottom:8 }}>ESTADO</div>
            {CONDS.map(c=>(
              <label key={c} style={{ display:"flex", alignItems:"center", gap:7, marginBottom:6, cursor:"pointer" }}>
                <input type="radio" name="cond" checked={fCond===c} onChange={()=>setFCond(fCond===c?"":c)} style={{ accentColor:C.terra }} />
                <span style={{ fontSize:12, color:C.dark }}>{c}</span>
              </label>
            ))}
          </div>

          <div>
            <div style={{ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.2, marginBottom:6 }}>PRECIO MÁX</div>
            <div style={{ fontSize:13.5, fontFamily:"Georgia,serif", fontWeight:700, color:C.terra, marginBottom:6 }}>{clp(fMax)}</div>
            <input type="range" min="3000" max="100000" step="500" value={fMax} onChange={e=>setFMax(Number(e.target.value))} style={{ width:"100%", accentColor:C.terra }} />
          </div>

          {(fSize||fCond||fMax<100000) && (
            <button onClick={()=>{setFSize("");setFCond("");setFMax(100000);}}
              style={{ marginTop:13, width:"100%", padding:"7px", background:C.light, border:"none", borderRadius:8, fontSize:12, cursor:"pointer", color:C.muted, fontFamily:"inherit" }}>
              ✕ Limpiar filtros
            </button>
          )}
        </div>

        {/* Grid */}
        <div style={{ flex:1 }}>
          <div style={{ marginBottom:12, color:C.muted, fontSize:12.5 }}>{items.length} prendas encontradas</div>
          {items.length===0
            ? <div style={{ textAlign:"center", padding:"60px 20px", color:C.muted }}><div style={{ fontSize:48, marginBottom:12 }}>👗</div><p>Sin resultados con estos filtros</p></div>
            : <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))", gap:15 }}>
                {items.map(item=>(
                  <ProductCard key={item.id} item={item} openDetail={openDetail} addToCart={addToCart} liked={liked.has(item.id)} toggleLike={toggleLike} />
                ))}
              </div>
          }
        </div>
      </div>
    </div>
  );
}

function DetailPage({ item, addToCart, liked, toggleLike, goBack }) {
  const isLiked = liked.has(item.id);
  return (
    <div style={{ maxWidth:900, margin:"0 auto", padding:"24px 20px" }}>
      <button onClick={goBack} style={{ background:"none", border:"none", cursor:"pointer", color:C.muted, fontSize:13.5, marginBottom:20, display:"flex", alignItems:"center", gap:6, fontFamily:"inherit" }}>
        ← Volver a explorar
      </button>
      <div style={{ display:"flex", gap:36, flexWrap:"wrap" }}>
        <div style={{ flex:"0 0 340px", maxWidth:"100%" }}>
          <img src={item.img} alt={item.title} style={{ width:"100%", borderRadius:16, objectFit:"cover", aspectRatio:"3/4" }} />
        </div>
        <div style={{ flex:1, minWidth:240 }}>
          <span style={{ background:condColor(item.cond), color:"#fff", padding:"4px 10px", borderRadius:20, fontSize:10.5, fontWeight:700, display:"inline-block", marginBottom:13 }}>{item.cond}</span>
          <h2 style={{ fontFamily:"Georgia,serif", fontSize:27, fontWeight:900, marginBottom:8, lineHeight:1.2 }}>{item.title}</h2>
          <div style={{ fontFamily:"Georgia,serif", fontSize:31, color:C.terra, fontWeight:700, marginBottom:16 }}>{clp(item.price)}</div>
          <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
            {[{l:"Categoría",v:item.cat},{l:"Talla",v:item.size},{l:"Género",v:item.gen}].map(t=>(
              <div key={t.l} style={{ background:C.light, borderRadius:9, padding:"7px 14px", textAlign:"center" }}>
                <div style={{ fontSize:10, color:C.muted, fontWeight:700, letterSpacing:1 }}>{t.l.toUpperCase()}</div>
                <div style={{ fontSize:13, fontWeight:600, marginTop:2 }}>{t.v}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize:14, lineHeight:1.75, color:"#3A3330", marginBottom:20 }}>{item.desc}</p>
          <div style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 15px", background:C.light, borderRadius:10, marginBottom:22 }}>
            <Avatar name={item.seller} />
            <div>
              <div style={{ fontSize:13.5, fontWeight:600 }}>{item.seller}</div>
              <div style={{ fontSize:12, color:C.muted }}>📍 {item.loc}</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={()=>addToCart(item)}
              style={{ flex:1, background:C.dark, color:C.white, border:"none", borderRadius:11, padding:"13px", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
              Agregar al carrito
            </button>
            <button onClick={()=>toggleLike(item.id)}
              style={{ width:50, background:isLiked?C.terra:C.white, color:isLiked?C.white:C.dark, border:`1px solid ${isLiked?C.terra:C.border}`, borderRadius:11, fontSize:20, cursor:"pointer" }}>
              {isLiked?"♥":"♡"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SellPage({ form, setForm, onSubmit }) {
  const f = (k,v) => setForm(p=>({...p,[k]:v}));
  const lbl = t => <div style={{ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.2, marginBottom:6 }}>{t}</div>;
  const iStyle = { width:"100%", padding:"9px 13px", border:`1px solid ${C.border}`, borderRadius:8, fontSize:13.5, fontFamily:"inherit", outline:"none", background:C.bg, color:C.dark };
  return (
    <div style={{ maxWidth:580, margin:"0 auto", padding:"24px 20px" }}>
      <h2 style={{ fontFamily:"Georgia,serif", fontSize:27, fontWeight:900, marginBottom:4 }}>Vende tu ropa</h2>
      <p style={{ color:C.muted, fontSize:13.5, marginBottom:26 }}>Dale una segunda vida y gana dinero</p>
      <div style={{ background:C.white, borderRadius:16, padding:"26px 24px", border:`1px solid ${C.border}` }}>
        <div style={{ marginBottom:16 }}>{lbl("TÍTULO DE LA PRENDA *")}<input value={form.title} onChange={e=>f("title",e.target.value)} placeholder="Ej: Chaqueta azul marino talla M" style={iStyle} /></div>
        <div style={{ marginBottom:16 }}>{lbl("PRECIO (CLP) *")}<input type="number" value={form.price} onChange={e=>f("price",e.target.value)} placeholder="Ej: 15000" style={iStyle} /></div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:16 }}>
          {[
            {l:"CATEGORÍA",k:"cat",opts:CATS.filter(c=>c!=="Todo")},
            {l:"TALLA",k:"size",opts:SIZES},
            {l:"ESTADO",k:"cond",opts:CONDS},
          ].map(s=>(
            <div key={s.k}>{lbl(s.l)}
              <select value={form[s.k]} onChange={e=>f(s.k,e.target.value)}
                style={{ ...iStyle, padding:"9px 8px" }}>
                {s.opts.map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div style={{ marginBottom:20 }}>
          {lbl("DESCRIPCIÓN *")}
          <textarea value={form.desc} onChange={e=>f("desc",e.target.value)}
            placeholder="Describe la prenda: materiales, estado real, medidas, marca…" rows={4}
            style={{ ...iStyle, resize:"vertical" }} />
        </div>
        <button onClick={onSubmit}
          style={{ width:"100%", background:C.terra, color:C.white, border:"none", borderRadius:11, padding:"13px", fontSize:14.5, fontWeight:700, cursor:"pointer", fontFamily:"inherit", letterSpacing:".3px" }}>
          Publicar prenda →
        </button>
      </div>
    </div>
  );
}

function CartPage({ cart, removeFromCart, showToast, setPage }) {
  const total = cart.reduce((s,i)=>s+i.price,0);
  const [done, setDone] = useState(false);
  const checkout = () => { setDone(true); showToast("¡Compra realizada! 🎉"); };
  return (
    <div style={{ maxWidth:680, margin:"0 auto", padding:"24px 20px" }}>
      <h2 style={{ fontFamily:"Georgia,serif", fontSize:27, fontWeight:900, marginBottom:22 }}>Tu carrito</h2>
      {done ? (
        <div style={{ textAlign:"center", padding:"50px 20px", background:C.white, borderRadius:16, border:`1px solid ${C.border}` }}>
          <div style={{ fontSize:54, marginBottom:12 }}>🎉</div>
          <h3 style={{ fontFamily:"Georgia,serif", fontSize:22, marginBottom:8 }}>¡Compra completada!</h3>
          <p style={{ color:C.muted, marginBottom:20 }}>Gracias por comprar en deSegunda</p>
          <button onClick={()=>{setDone(false);setPage("browse");}}
            style={{ background:C.dark, color:C.white, border:"none", borderRadius:10, padding:"11px 28px", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
            Seguir explorando
          </button>
        </div>
      ) : cart.length===0 ? (
        <div style={{ textAlign:"center", padding:"60px 20px", color:C.muted }}>
          <div style={{ fontSize:52, marginBottom:12 }}>🛒</div>
          <p style={{ marginBottom:16 }}>Tu carrito está vacío</p>
          <button onClick={()=>setPage("browse")} style={{ background:C.terra, color:C.white, border:"none", borderRadius:10, padding:"10px 24px", fontSize:13.5, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>Ir a explorar</button>
        </div>
      ) : (
        <>
          {cart.map(item=>(
            <div key={item.id} style={{ display:"flex", gap:14, background:C.white, borderRadius:12, padding:13, marginBottom:10, border:`1px solid ${C.border}` }}>
              <img src={item.img} style={{ width:78, height:94, objectFit:"cover", borderRadius:8, flexShrink:0 }} alt={item.title} />
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontWeight:600, fontSize:14.5, marginBottom:4 }}>{item.title}</div>
                <div style={{ color:C.muted, fontSize:12.5 }}>{item.cat} · Talla {item.size} · {item.cond}</div>
                <div style={{ color:C.muted, fontSize:12.5 }}>Vendedor: {item.seller} · 📍 {item.loc}</div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8, flexShrink:0 }}>
                <span style={{ fontFamily:"Georgia,serif", fontWeight:700, fontSize:18, color:C.terra }}>{clp(item.price)}</span>
                <button onClick={()=>removeFromCart(item.id)} style={{ background:"none", border:`1px solid ${C.border}`, borderRadius:6, padding:"3px 10px", fontSize:11, color:C.muted, cursor:"pointer", fontFamily:"inherit" }}>Eliminar</button>
              </div>
            </div>
          ))}
          <div style={{ background:C.white, borderRadius:12, padding:"18px 20px", border:`1px solid ${C.border}`, marginTop:6 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:14 }}>
              <span style={{ fontSize:15.5, fontWeight:600 }}>Total ({cart.length} prenda{cart.length>1?"s":""})</span>
              <span style={{ fontFamily:"Georgia,serif", fontSize:24, fontWeight:700, color:C.terra }}>{clp(total)}</span>
            </div>
            <button onClick={checkout}
              style={{ width:"100%", background:C.sage, color:C.white, border:"none", borderRadius:11, padding:"13px", fontSize:14.5, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
              Proceder al pago →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("browse");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);
  const [items, setItems] = useState(SEED);
  const [liked, setLiked] = useState(new Set());
  const [q, setQ] = useState("");
  const [activeCat, setActiveCat] = useState("Todo");
  const [fSize, setFSize] = useState("");
  const [fCond, setFCond] = useState("");
  const [fMax, setFMax] = useState(100000);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ title:"", price:"", cat:"Tops", size:"M", cond:"Buen estado", gen:"Mujer", desc:"" });

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(null), 2700); };

  const addToCart = item => {
    if (cart.find(i=>i.id===item.id)) { showToast("Ya está en tu carrito"); return; }
    setCart(p=>[...p,item]);
    showToast(`"${item.title}" agregado al carrito ✓`);
  };

  const removeFromCart = id => setCart(p=>p.filter(i=>i.id!==id));
  const toggleLike = id => setLiked(p=>{ const n=new Set(p); n.has(id)?n.delete(id):n.add(id); return n; });

  const openDetail = item => { setSelected(item); setPage("detail"); };

  const submitListing = () => {
    if (!form.title||!form.price||!form.desc) { showToast("Completa título, precio y descripción"); return; }
    const newItem = { ...form, id:Date.now(), price:parseInt(form.price)||0, seller:"Tú", loc:"Tu ciudad", img:`https://picsum.photos/seed/new${Date.now()}/400/520`, likes:0 };
    setItems(p=>[newItem,...p]);
    setForm({ title:"", price:"", cat:"Tops", size:"M", cond:"Buen estado", gen:"Mujer", desc:"" });
    showToast("¡Prenda publicada exitosamente! 🎉");
    setPage("browse");
  };

  const filtered = useMemo(()=>items.filter(it=>{
    if (activeCat!=="Todo"&&it.cat!==activeCat) return false;
    if (fSize&&it.size!==fSize) return false;
    if (fCond&&it.cond!==fCond) return false;
    if (it.price>fMax) return false;
    if (q&&!it.title.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [items,activeCat,fSize,fCond,fMax,q]);

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.dark, fontFamily:"system-ui,sans-serif" }}>
      <NavBar page={page} setPage={setPage} cartN={cart.length} q={q} setQ={setQ} />

      {page==="browse" && <BrowsePage items={filtered} activeCat={activeCat} setActiveCat={setActiveCat} fSize={fSize} setFSize={setFSize} fCond={fCond} setFCond={setFCond} fMax={fMax} setFMax={setFMax} openDetail={openDetail} addToCart={addToCart} liked={liked} toggleLike={toggleLike} />}
      {page==="detail" && selected && <DetailPage item={selected} addToCart={addToCart} liked={liked} toggleLike={toggleLike} goBack={()=>setPage("browse")} />}
      {page==="sell" && <SellPage form={form} setForm={setForm} onSubmit={submitListing} />}
      {page==="cart" && <CartPage cart={cart} removeFromCart={removeFromCart} showToast={showToast} setPage={setPage} />}

      {toast && (
        <div style={{ position:"fixed", bottom:22, left:"50%", transform:"translateX(-50%)", background:C.dark, color:C.bg, padding:"11px 22px", borderRadius:9, fontSize:13.5, fontWeight:500, zIndex:9999, boxShadow:"0 8px 28px rgba(0,0,0,.22)", whiteSpace:"nowrap", pointerEvents:"none" }}>
          {toast}
        </div>
      )}
    </div>
  );
}
