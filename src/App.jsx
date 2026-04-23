// ============================================================
// SHOPPEE - Complete E-Commerce Frontend Clone
// React Functional Components + Inline Styles
// Icons: lucide-react only (NO Facebook icon)
// ============================================================

import { useState, useEffect } from "react";
import {
  Search, ShoppingCart, User, ChevronDown, X, Star, Shield,
  CheckCircle, Eye, EyeOff, Plus, Minus, MapPin,
  Lock, AlertTriangle, Package, Bell, Tag, Edit2,
  ArrowLeft, Check, ChevronRight, Heart, Coins
} from "lucide-react";

// ─── MOCK DATA ────────────────────────────────────────────────
const MOCK_PRODUCTS = [
  { id:1,  name:"Vintage Camera",         shop:"Retro Gadgets", price:45.99,  rating:4.8, reviews:125, sold:340,  stock:50,  verified:true,  colors:["Black","Brown"],              category:"Electronics", img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80", desc:"Capture memories with this stunning vintage-style camera. Perfect for photography enthusiasts who appreciate classic craftsmanship." },
  { id:2,  name:"Wireless Earbuds",       shop:"TechZone PH",   price:29.99,  rating:4.6, reviews:89,  sold:512,  stock:120, verified:true,  colors:["White","Black"],              category:"Electronics", img:"https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&q=80", desc:"Premium sound quality with active noise cancellation. 24-hour battery life with charging case included." },
  { id:3,  name:"Gaming Mouse",           shop:"GamerHub",      price:35.00,  rating:4.7, reviews:203, sold:678,  stock:30,  verified:false, colors:["Black"],                      category:"Electronics", img:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80", desc:"High-precision optical sensor with 7 programmable buttons and customizable RGB lighting." },
  { id:4,  name:"Smart Watch",            shop:"WearTech",      price:89.99,  rating:4.9, reviews:312, sold:1024, stock:75,  verified:true,  colors:["Silver","Black","Gold"],       category:"Accessories", img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", desc:"Track fitness, receive notifications, and monitor your health. Water-resistant up to 50m." },
  { id:5,  name:"Minimalist Desk Decor",  shop:"HomePH",        price:15.50,  rating:4.5, reviews:67,  sold:245,  stock:200, verified:false, colors:["White","Beige"],              category:"Home",        img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80", desc:"Clean, modern desk accessories. Made from sustainable materials." },
  { id:6,  name:"Premium Leather Boots",  shop:"Sample Shop",   price:99.99,  rating:4.9, reviews:125, sold:430,  stock:40,  verified:true,  colors:["Refined Black","Brown"],       category:"Fashion",     img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", desc:"Handcrafted premium leather boots. Durable, stylish and perfect for any occasion." },
  { id:7,  name:"Acoustix Earbuds",       shop:"Retro Gadgets", price:29.99,  rating:4.5, reviews:88,  sold:320,  stock:90,  verified:true,  colors:["White","Black"],              category:"Electronics", img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80", desc:"Crystal clear audio with deep bass. Ergonomic design for a secure fit." },
  { id:8,  name:"Classic Cotton T-Shirt", shop:"Basic Wear",    price:19.99,  rating:4.5, reviews:156, sold:890,  stock:500, verified:false, colors:["White","Black","Gray","Navy"], category:"Fashion",     img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", desc:"100% pure cotton. Breathable and comfortable for everyday wear." },
  { id:9,  name:"Portable Speaker",       shop:"TechZone PH",   price:49.99,  rating:4.7, reviews:201, sold:567,  stock:60,  verified:true,  colors:["Black","Blue","Red"],         category:"Electronics", img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", desc:"360 surround sound with 12-hour battery. IPX7 waterproof for outdoor adventures." },
  { id:10, name:"Running Shoes",          shop:"SportsPH",      price:65.00,  rating:4.6, reviews:178, sold:723,  stock:85,  verified:true,  colors:["White","Black","Gray"],       category:"Fashion",     img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", desc:"Lightweight and breathable running shoes with responsive cushioning." },
];

const TRENDING = ["Wireless Earbuds","Gaming Mouse","Smart Watch","Minimalist Desk Decor","Wireless Desk Jerrier"];
const RECENT   = ["Vintage Camera","Inter Font Spec","Shoppee Verified Shield Icon","Product Dashboard Layout","Nike Shoes 2024"];

// ─── MOCK API ─────────────────────────────────────────────────
// Replace each function body with a real fetch() to your backend
const api = {
  login:         async (email)  => ({ success:true, user:{ id:1, username:"user123", name:"Juan Dela Cruz", email, phone:"**********51", gender:"Male", dob:{date:"",month:"",year:""}, avatar:null } }),
  register:      async (data)   => ({ success:true, user:{ id:2, username:data.fullName.toLowerCase().split(" ")[0], name:data.fullName, email:data.email, phone:"", gender:"Other", dob:{date:"",month:"",year:""}, avatar:null } }),
  getProducts:   async ()       => MOCK_PRODUCTS,
  getAddresses:  async ()       => ([{ id:1, name:"Juan Dela Cruz", phone:"(+63) 9XX-XXX-1111", street:"123 Rizal Street, Brgy. Poblacion", city:"Imus City, Cavite, 4103", isDefault:true }]),
  addAddress:    async (d)      => ({ ...d, id:Date.now() }),
  updateAddress: async (d)      => d,
  deleteAddress: async ()       => ({ success:true }),
  updateProfile: async (d)      => d,
  checkout:      async ()       => ({ success:true, orderId:`ORD-${Date.now()}` }),
};

// ─── DESIGN TOKENS ────────────────────────────────────────────
const T = {
  orange:"#EE4D2D", orangeHov:"#D44000", bg:"#F5F5F5", white:"#FFFFFF",
  border:"#E8E8E8", grayLight:"#F0F0F0", grayMid:"#BDBDBD", grayText:"#757575",
  text:"#212121", green:"#26AA99", blue:"#2563EB", red:"#E53935",
  shadow:"0 2px 8px rgba(0,0,0,0.08)", shadowMd:"0 4px 20px rgba(0,0,0,0.12)", shadowLg:"0 8px 40px rgba(0,0,0,0.16)",
  radius:"3px", radiusMd:"6px",
};

// ─── ATOMS ────────────────────────────────────────────────────
const Btn = ({ children, onClick, variant="primary", size="md", full=false, disabled=false, style:sx={} }) => {
  const [hov, setHov] = useState(false);
  const pad = {sm:"6px 14px",md:"10px 22px",lg:"13px 32px"}[size];
  const fs  = {sm:12,md:14,lg:15}[size];
  const base = { display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,border:"none",borderRadius:T.radius,cursor:disabled?"not-allowed":"pointer",fontFamily:"inherit",fontWeight:600,fontSize:fs,padding:pad,width:full?"100%":"auto",transition:"all .15s",opacity:disabled?.6:1 };
  const styles = {
    primary: { background:hov&&!disabled?T.orangeHov:T.orange, color:T.white },
    outline: { background:T.white, color:T.orange, border:`1.5px solid ${T.orange}` },
    ghost:   { background:hov?T.grayLight:T.white, color:T.text, border:`1px solid ${T.border}` },
    danger:  { background:hov?"#c62828":T.red, color:T.white },
  };
  return <button disabled={disabled} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={onClick} style={{...base,...styles[variant],...sx}}>{children}</button>;
};

const Field = ({ label, type="text", value, onChange, placeholder, error, suffix }) => (
  <div style={{ marginBottom:16 }}>
    {label && <label style={{ display:"block",fontSize:13,color:T.grayText,marginBottom:5,fontWeight:500 }}>{label}</label>}
    <div style={{ position:"relative" }}>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{ width:"100%",border:`1.5px solid ${error?T.red:T.border}`,borderRadius:T.radius,padding:"9px 12px",paddingRight:suffix?38:12,fontSize:14,outline:"none",fontFamily:"inherit",color:T.text,background:T.white,boxSizing:"border-box" }}
        onFocus={e=>e.target.style.borderColor=T.orange}
        onBlur={e=>e.target.style.borderColor=error?T.red:T.border}/>
      {suffix && <span style={{ position:"absolute",right:11,top:"50%",transform:"translateY(-50%)",cursor:"pointer",color:T.grayText }}>{suffix}</span>}
    </div>
    {error && <p style={{ fontSize:11,color:T.red,marginTop:4 }}>{error}</p>}
  </div>
);

const Stars = ({ rating, count }) => (
  <span style={{ display:"inline-flex",alignItems:"center",gap:3 }}>
    {[1,2,3,4,5].map(i=><Star key={i} size={12} fill={i<=Math.round(rating)?"#FFAA00":"none"} color={i<=Math.round(rating)?"#FFAA00":"#DDD"} strokeWidth={1.5}/>)}
    {count!==undefined && <span style={{ fontSize:12,color:T.grayText,marginLeft:4 }}>{count}</span>}
  </span>
);

const Badge = ({ label="VERIFIED SELLER" }) => (
  <span style={{ display:"inline-flex",alignItems:"center",gap:4,background:"#E8F5E9",color:T.green,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:T.radius,letterSpacing:.3 }}>
    <CheckCircle size={10}/> {label}
  </span>
);

const Toast = ({ msg, type="success", onClose }) => (
  <div style={{ position:"fixed",bottom:28,right:28,zIndex:9999,display:"flex",alignItems:"center",gap:10,background:type==="success"?T.green:T.red,color:T.white,padding:"13px 18px",borderRadius:T.radiusMd,boxShadow:T.shadowLg,maxWidth:340,animation:"fadeUp .3s ease" }}>
    <CheckCircle size={17}/>
    <span style={{ flex:1,fontSize:13,fontWeight:500 }}>{msg}</span>
    <button onClick={onClose} style={{ background:"none",border:"none",color:T.white,cursor:"pointer",padding:0 }}><X size={15}/></button>
  </div>
);

// ─── HEADER ───────────────────────────────────────────────────
const Header = ({ user, cartCount, navigate }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [profOpen,   setProfOpen]   = useState(false);
  return (
    <header style={{ background:T.orange,position:"sticky",top:0,zIndex:200,boxShadow:"0 2px 8px rgba(238,77,45,.3)" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",padding:"0 20px",height:56,display:"flex",alignItems:"center",gap:16 }}>
        <button onClick={()=>navigate("dashboard")} style={{ background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:8,flexShrink:0 }}>
          <div style={{ width:30,height:30,background:T.white,borderRadius:5,display:"flex",alignItems:"center",justifyContent:"center" }}>
            <span style={{ color:T.orange,fontWeight:900,fontSize:17 }}>S</span>
          </div>
          <span style={{ color:T.white,fontWeight:800,fontSize:22,letterSpacing:"-0.5px" }}>Shoppee</span>
        </button>

        <div style={{ flex:1,position:"relative" }}>
          <div style={{ display:"flex",background:T.white,borderRadius:T.radius,overflow:"hidden" }}>
            <input placeholder="Search Product..." onFocus={()=>setSearchOpen(true)} onBlur={()=>setTimeout(()=>setSearchOpen(false),200)}
              style={{ flex:1,border:"none",outline:"none",padding:"9px 14px",fontSize:14,color:T.text,fontFamily:"inherit" }}/>
            <button style={{ background:T.orange,border:"none",padding:"0 18px",cursor:"pointer",color:T.white,display:"flex",alignItems:"center" }}><Search size={17}/></button>
          </div>
          {searchOpen && (
            <div style={{ position:"absolute",top:"calc(100% + 4px)",left:0,right:0,background:T.white,borderRadius:T.radiusMd,boxShadow:T.shadowMd,padding:"16px 20px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,zIndex:300 }}>
              <div>
                <p style={{ fontSize:11,fontWeight:700,color:T.grayText,letterSpacing:.8,marginBottom:10 }}>RECENT SEARCHES</p>
                {RECENT.map(s=>(
                  <div key={s} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",fontSize:13,color:T.text,cursor:"pointer",borderBottom:`1px solid ${T.grayLight}` }}>
                    <span>{s}</span><X size={12} color={T.grayMid}/>
                  </div>
                ))}
              </div>
              <div>
                <p style={{ fontSize:11,fontWeight:700,color:T.grayText,letterSpacing:.8,marginBottom:10 }}>TRENDING SEARCHES</p>
                {TRENDING.map(s=>(
                  <div key={s} style={{ padding:"6px 0",fontSize:13,color:T.text,cursor:"pointer",borderBottom:`1px solid ${T.grayLight}` }}>{s}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button onClick={()=>navigate("cart")} style={{ background:"none",border:"none",cursor:"pointer",color:T.white,position:"relative",padding:"4px 6px" }}>
          <ShoppingCart size={23}/>
          {cartCount>0 && <span style={{ position:"absolute",top:-4,right:-4,background:T.white,color:T.orange,borderRadius:10,fontSize:10,fontWeight:800,minWidth:17,height:17,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 4px" }}>{cartCount>99?"99+":cartCount}</span>}
        </button>

        <div style={{ position:"relative" }}>
          <button onClick={()=>setProfOpen(v=>!v)} style={{ background:"none",border:"none",cursor:"pointer",color:T.white,display:"flex",alignItems:"center",gap:6,fontSize:13,fontWeight:500 }}>
            <div style={{ width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,.25)",display:"flex",alignItems:"center",justifyContent:"center" }}><User size={16}/></div>
            <span style={{ maxWidth:90,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{user?.username||"Profile"}</span>
            <ChevronDown size={14}/>
          </button>
          {profOpen && (
            <div style={{ position:"absolute",right:0,top:"calc(100% + 6px)",background:T.white,borderRadius:T.radiusMd,boxShadow:T.shadowMd,minWidth:150,zIndex:300,overflow:"hidden",border:`1px solid ${T.border}` }}>
              {[{label:"Profiles",action:()=>{navigate("account");setProfOpen(false);}},{label:"Links",action:()=>setProfOpen(false)},{label:"Coach Kinks",action:()=>setProfOpen(false)}].map(item=>(
                <button key={item.label} onClick={item.action} style={{ display:"block",width:"100%",textAlign:"left",padding:"10px 16px",background:"none",border:"none",cursor:"pointer",fontSize:13,color:T.text,borderBottom:`1px solid ${T.grayLight}`,fontFamily:"inherit" }}
                  onMouseEnter={e=>e.currentTarget.style.background=T.grayLight} onMouseLeave={e=>e.currentTarget.style.background="none"}>
                  {item.label}
                </button>
              ))}
              <button onClick={()=>{navigate("cart");setProfOpen(false);}} style={{ display:"flex",alignItems:"center",gap:8,width:"100%",padding:"10px 16px",background:"none",border:"none",cursor:"pointer",fontSize:13,color:T.grayText,fontFamily:"inherit" }}
                onMouseEnter={e=>e.currentTarget.style.background=T.grayLight} onMouseLeave={e=>e.currentTarget.style.background="none"}>
                <ShoppingCart size={14}/> Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// ─── AUTH PAGE ────────────────────────────────────────────────
const AuthPage = ({ onLogin, onGoToSeller }) => {
  const [mode,    setMode]    = useState("login");
  const [form,    setForm]    = useState({ fullName:"",email:"",password:"",confirm:"" });
  const [errors,  setErrors]  = useState({});
  const [showPw,  setShowPw]  = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => { setForm(f=>({...f,[k]:v})); setErrors(e=>({...e,[k]:""})); };

  const validate = () => {
    const e={};
    if (mode==="signup" && !form.fullName.trim()) e.fullName="Full name is required";
    if (!form.email.trim())                       e.email="Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))   e.email="Invalid email";
    if (!form.password)                           e.password="Password is required";
    else if (form.password.length<6)              e.password="Minimum 6 characters";
    if (mode==="signup"&&form.password!==form.confirm) e.confirm="Passwords do not match";
    return e;
  };

  const submit = async () => {
    const e=validate(); if(Object.keys(e).length){setErrors(e);return;}
    setLoading(true);
    try {
      const res = mode==="login" ? await api.login(form.email,form.password) : await api.register(form);
      if (res.success) onLogin(res.user);
    } catch { setErrors({email:"Something went wrong."}); }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:"100vh",width:"100%",background:`linear-gradient(145deg,${T.orange} 0%,#FF7043 50%,#FFF3F0 100%)`,display:"flex",flexDirection:"column" }}>
      <div style={{ background:T.orange,padding:"0 24px",height:50,display:"flex",alignItems:"center",gap:16 }}>
        <div style={{ display:"flex",alignItems:"center",gap:8 }}>
          <div style={{ width:28,height:28,background:T.white,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center" }}><span style={{ color:T.orange,fontWeight:900,fontSize:15 }}>S</span></div>
          <span style={{ color:T.white,fontWeight:800,fontSize:20 }}>Shoppee</span>
        </div>
        <div style={{ flex:1,maxWidth:480 }}>
          <div style={{ display:"flex",background:T.white,borderRadius:T.radius,overflow:"hidden" }}>
            <input placeholder="Search Search..." style={{ flex:1,border:"none",outline:"none",padding:"7px 12px",fontSize:13,fontFamily:"inherit" }}/>
            <button style={{ background:"none",border:"none",padding:"0 12px",cursor:"pointer",color:T.orange }}><Search size={15}/></button>
          </div>
        </div>
      </div>

      <div style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"40px 20px" }}>
        <div style={{ background:T.white,borderRadius:T.radiusMd,boxShadow:T.shadowLg,width:"100%",maxWidth:440,overflow:"hidden" }}>
          <div style={{ display:"flex",borderBottom:`1px solid ${T.border}` }}>
            {["login","signup"].map(m=>(
              <button key={m} onClick={()=>{setMode(m);setErrors({});}} style={{ flex:1,padding:"16px 0",background:"none",border:"none",borderBottom:`2.5px solid ${mode===m?T.orange:"transparent"}`,cursor:"pointer",fontWeight:700,fontSize:15,color:mode===m?T.orange:T.grayText,fontFamily:"inherit",transition:"all .2s" }}>
                {m==="login"?"Welcome Back":"Join Shoppee Today"}
              </button>
            ))}
          </div>

          <div style={{ padding:"28px 32px" }}>
            {mode==="login" ? (
              <>
                <p style={{ textAlign:"center",fontSize:13,color:T.grayText,marginBottom:22 }}>Welcome to bon't enam</p>
                <Field label="Email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="Email Address" error={errors.email}/>
                <Field label="Password" type={showPw?"text":"password"} value={form.password} onChange={e=>set("password",e.target.value)} placeholder="Password" error={errors.password}
                  suffix={<span onClick={()=>setShowPw(v=>!v)}>{showPw?<EyeOff size={16}/>:<Eye size={16}/>}</span>}/>
                <div style={{ textAlign:"right",marginTop:-8,marginBottom:20 }}>
                  <button style={{ background:"none",border:"none",color:T.orange,fontSize:12,cursor:"pointer",fontFamily:"inherit" }}>Forgot Password?</button>
                </div>
                <Btn onClick={submit} full size="lg" disabled={loading}>{loading?"Logging in...":"LOGIN"}</Btn>
                <p style={{ textAlign:"center",fontSize:13,color:T.grayText,marginTop:14 }}>
                  Don't have an account?{" "}
                  <button onClick={()=>setMode("signup")} style={{ background:"none",border:"none",color:T.orange,cursor:"pointer",fontSize:13,fontFamily:"inherit",fontWeight:600 }}>Sign Up</button>
                </p>
              </>
            ) : (
              <>
                <Field label="Full Name" value={form.fullName} onChange={e=>set("fullName",e.target.value)} placeholder="Full Name" error={errors.fullName}/>
                <Field label="Email Address" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="Email Address" error={errors.email}/>
                <Field label="Password" type={showPw?"text":"password"} value={form.password} onChange={e=>set("password",e.target.value)} placeholder="Password" error={errors.password}
                  suffix={<span onClick={()=>setShowPw(v=>!v)}>{showPw?<EyeOff size={16}/>:<Eye size={16}/>}</span>}/>
                <Field label="Confirm Password" type="password" value={form.confirm} onChange={e=>set("confirm",e.target.value)} placeholder="Confirm Password" error={errors.confirm}/>
                <label style={{ display:"flex",alignItems:"flex-start",gap:8,fontSize:12,color:T.grayText,marginBottom:18,cursor:"pointer" }}>
                  <input type="checkbox" style={{ marginTop:2,accentColor:T.orange }}/>
                  <span>I agree to the <span style={{ color:T.orange }}>Terms of Service</span> and <span style={{ color:T.orange }}>Privacy Policy</span></span>
                </label>
                <Btn onClick={submit} full size="lg" disabled={loading}>{loading?"Creating account...":"SIGN UP"}</Btn>
                <p style={{ textAlign:"center",fontSize:12,color:T.grayText,margin:"16px 0 12px" }}>Or sign up with</p>
                <div style={{ display:"flex",justifyContent:"center",gap:12 }}>
                  <button style={{ width:40,height:40,borderRadius:"50%",border:`1px solid ${T.border}`,background:T.white,cursor:"pointer",fontWeight:700,fontSize:15,color:"#4285F4" }}>G</button>
                  <button style={{ width:40,height:40,borderRadius:"50%",border:"none",background:"#1877F2",cursor:"pointer",fontWeight:700,fontSize:16,color:T.white }}>f</button>
                </div>
              </>
            )}
          </div>

          <div style={{ borderTop:`1px solid ${T.border}`,padding:"14px 32px",background:T.grayLight,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
            <span style={{ fontSize:11,color:T.grayText,display:"inline-flex",alignItems:"center",gap:3 }}><Shield size={11} color={T.orange}/> <span style={{color:T.orange}}>SELLER VERIFICATION BADGE</span></span>
            <button onClick={onGoToSeller} style={{ background:T.orange,border:"none",borderRadius:T.radius,padding:"7px 16px",color:T.white,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:5 }}>
              🏪 Seller Center Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── DASHBOARD ────────────────────────────────────────────────
const Dashboard = ({ onProductClick, products: propProducts }) => {
  const [products, setProducts] = useState([]);
  useEffect(()=>{ if(propProducts) { setProducts(propProducts); } else { api.getProducts().then(setProducts); } },[propProducts]);

  return (
    <div style={{ minHeight:"100vh",background:T.bg,width:"100%" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",padding:"24px 20px" }}>
        <div style={{ background:`linear-gradient(120deg,${T.orange},#FF7043)`,borderRadius:T.radiusMd,padding:"20px 32px",marginBottom:24,color:T.white,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <div>
            <p style={{ fontSize:11,opacity:.85,marginBottom:4,letterSpacing:1 }}>SHOPPEE FLASH SALE</p>
            <h2 style={{ fontSize:24,fontWeight:800,marginBottom:4 }}>Up to 70% Off</h2>
            <p style={{ fontSize:13,opacity:.9 }}>Limited time deals on top products</p>
          </div>
          <div style={{ fontSize:40 }}>🛍️</div>
        </div>
        <h3 style={{ fontSize:16,fontWeight:700,color:T.text,marginBottom:16 }}>All Products</h3>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:12 }}>
          {products.map(p=>(
            <div key={p.id} onClick={()=>onProductClick(p)} style={{ background:T.white,borderRadius:T.radiusMd,overflow:"hidden",cursor:"pointer",boxShadow:T.shadow,transition:"transform .2s,box-shadow .2s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=T.shadowMd;}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow=T.shadow;}}>
              <div style={{ position:"relative",overflow:"hidden" }}>
                <img src={p.img} alt={p.name} style={{ width:"100%",height:185,objectFit:"cover",display:"block",transition:"transform .3s" }}
                  onMouseEnter={e=>e.target.style.transform="scale(1.05)"} onMouseLeave={e=>e.target.style.transform="scale(1)"}/>
                {p.verified && <span style={{ position:"absolute",top:8,left:8,background:T.orange,color:T.white,fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:2 }}>VERIFIED</span>}
              </div>
              <div style={{ padding:"10px 12px 14px" }}>
                <p style={{ fontSize:13,color:T.text,marginBottom:5,overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",lineHeight:1.4,minHeight:36 }}>{p.name}</p>
                <p style={{ fontSize:16,fontWeight:700,color:T.orange,marginBottom:5 }}>${p.price.toFixed(2)}</p>
                <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                  <Stars rating={p.rating}/><span style={{ fontSize:11,color:T.grayText }}>{p.sold.toLocaleString()} sold</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── PRODUCT DETAIL ───────────────────────────────────────────
const ProductDetail = ({ product, onAddToCart, onBuyNow, navigate }) => {
  const [color,   setColor]   = useState(product?.colors?.[0]||"");
  const [qty,     setQty]     = useState(1);
  const [tab,     setTab]     = useState("Description");
  const [mainImg, setMainImg] = useState(product?.img);
  if (!product) return null;
  const orderTotal = (product.price*qty).toFixed(2);

  return (
    <div style={{ minHeight:"100vh",background:T.bg,width:"100%" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",padding:"16px 20px" }}>
        <div style={{ display:"flex",alignItems:"center",gap:6,fontSize:12,color:T.grayText,marginBottom:14 }}>
          <button onClick={()=>navigate("dashboard")} style={{ background:"none",border:"none",cursor:"pointer",color:T.orange,fontSize:12,fontFamily:"inherit",display:"flex",alignItems:"center",gap:3 }}>
            <ArrowLeft size={13}/> Home
          </button>
          <ChevronRight size={12}/><span>Product</span><ChevronRight size={12}/><span style={{ color:T.text }}>{product.name}</span>
        </div>

        <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"24px 28px",boxShadow:T.shadow,display:"grid",gridTemplateColumns:"320px 1fr 260px",gap:28 }}>
          {/* media */}
          <div>
            <div style={{ borderRadius:T.radiusMd,overflow:"hidden",marginBottom:10,border:`1px solid ${T.border}` }}>
              <img src={mainImg} alt={product.name} style={{ width:"100%",aspectRatio:"1/1",objectFit:"cover",display:"block" }}/>
            </div>
            <div style={{ display:"flex",gap:8 }}>
              {[product.img,product.img,product.img,product.img].map((img,i)=>(
                <img key={i} src={img} onClick={()=>setMainImg(img)} style={{ width:64,height:64,objectFit:"cover",borderRadius:T.radius,cursor:"pointer",border:`2px solid ${mainImg===img?T.orange:T.border}` }}/>
              ))}
            </div>
          </div>

          {/* info */}
          <div>
            <div style={{ display:"flex",alignItems:"flex-start",gap:10,marginBottom:8 }}>
              <h1 style={{ fontSize:20,fontWeight:700,color:T.text,flex:1,lineHeight:1.3 }}>{product.name}</h1>
              {product.verified && <Badge/>}
            </div>
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:14 }}>
              <Stars rating={product.rating} count={String(product.rating)}/>
              <span style={{ color:T.border }}>|</span>
              <span style={{ fontSize:13,color:T.grayText }}>{product.reviews} Reviews</span>
              <span style={{ color:T.border }}>|</span>
              <span style={{ fontSize:13,color:T.grayText }}>{product.sold.toLocaleString()} Sold</span>
            </div>
            <div style={{ background:T.grayLight,borderRadius:T.radius,padding:"12px 16px",marginBottom:18 }}>
              <span style={{ fontSize:28,fontWeight:800,color:T.orange }}>${product.price.toFixed(2)}</span>
            </div>
            <p style={{ fontSize:13,color:T.grayText,marginBottom:16,lineHeight:1.7 }}>{product.desc}</p>

            <div style={{ marginBottom:16 }}>
              <p style={{ fontSize:13,color:T.grayText,marginBottom:8,fontWeight:500 }}>Color: <strong style={{ color:T.text }}>{color}</strong></p>
              <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                {product.colors.map(c=>(
                  <button key={c} onClick={()=>setColor(c)} style={{ padding:"5px 14px",border:`2px solid ${color===c?T.orange:T.border}`,borderRadius:T.radius,background:T.white,cursor:"pointer",fontSize:13,color:color===c?T.orange:T.text,fontWeight:color===c?600:400,fontFamily:"inherit" }}>{c}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom:18 }}>
              <p style={{ fontSize:13,color:T.grayText,marginBottom:8,fontWeight:500 }}>Size</p>
              <select style={{ padding:"7px 14px",border:`1.5px solid ${T.border}`,borderRadius:T.radius,fontSize:13,cursor:"pointer",outline:"none",fontFamily:"inherit" }}>
                <option>Select</option>
                {["XS","S","M","L","XL","XXL"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ display:"flex",alignItems:"center",gap:14,marginBottom:22 }}>
              <p style={{ fontSize:13,color:T.grayText,fontWeight:500 }}>Quantity</p>
              <div style={{ display:"flex",alignItems:"center",border:`1.5px solid ${T.border}`,borderRadius:T.radius,overflow:"hidden" }}>
                <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{ width:34,height:34,background:T.grayLight,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}><Minus size={14}/></button>
                <span style={{ width:44,textAlign:"center",fontSize:14,fontWeight:600 }}>{qty}</span>
                <button onClick={()=>setQty(q=>Math.min(product.stock,q+1))} style={{ width:34,height:34,background:T.grayLight,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}><Plus size={14}/></button>
              </div>
              <span style={{ fontSize:12,color:T.grayText }}>{product.stock} available</span>
            </div>

            <div style={{ display:"flex",gap:12 }}>
              <Btn variant="outline" size="lg" onClick={()=>onAddToCart(product,qty,color)}>ADD TO CART</Btn>
              <Btn size="lg" onClick={()=>onBuyNow(product,qty,color)}>BUY NOW</Btn>
              <button style={{ width:42,height:42,border:`1.5px solid ${T.border}`,borderRadius:T.radius,background:T.white,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}><Heart size={18} color={T.grayText}/></button>
            </div>

            <div style={{ marginTop:22,padding:"14px 16px",border:`1px solid ${T.border}`,borderRadius:T.radiusMd }}>
              <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:12 }}>
                <div style={{ width:44,height:44,borderRadius:"50%",background:T.grayLight,display:"flex",alignItems:"center",justifyContent:"center" }}><User size={20} color={T.grayText}/></div>
                <div>
                  <p style={{ fontSize:14,fontWeight:600,color:T.text }}>{product.shop}</p>
                  {product.verified && <Badge label="VERIFIED SHOP"/>}
                </div>
              </div>
              <div style={{ display:"flex",gap:24,fontSize:12,color:T.grayText }}>
                <span><strong style={{ color:T.text }}>41</strong> Followers</span>
                <span><strong style={{ color:T.text }}>125</strong> Rating</span>
                <span><strong style={{ color:T.text }}>100%</strong> Positive</span>
              </div>
            </div>
          </div>

          {/* order summary */}
          <div>
            <div style={{ border:`1px solid ${T.border}`,borderRadius:T.radiusMd,padding:18,boxShadow:T.shadow }}>
              <h3 style={{ fontSize:14,fontWeight:700,marginBottom:16,paddingBottom:12,borderBottom:`1px solid ${T.border}` }}>Order Summary</h3>
              {[["Ordered",`$${(product.price*qty).toFixed(2)}`],["Vouchers","-$0"],["Vouchers NEW","$0"]].map(([k,v])=>(
                <div key={k} style={{ display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:10,color:T.grayText }}><span>{k}</span><span style={{ color:T.text }}>{v}</span></div>
              ))}
              <div style={{ borderTop:`1px solid ${T.border}`,paddingTop:12 }}>
                <div style={{ display:"flex",justifyContent:"space-between",fontWeight:700,fontSize:15,marginBottom:4 }}><span>Total</span><span style={{ color:T.orange }}>${orderTotal}</span></div>
                <p style={{ fontSize:11,color:T.grayText }}>Shipping: Total + $30.00</p>
              </div>
              <Btn full style={{ marginTop:14 }} onClick={()=>onAddToCart(product,qty,color)}>ADD TO CART</Btn>
              <Btn full variant="outline" style={{ marginTop:8 }} onClick={()=>onBuyNow(product,qty,color)}>BUY NOW</Btn>
            </div>
          </div>
        </div>

        <div style={{ background:T.white,borderRadius:T.radiusMd,marginTop:12,padding:"0 28px",boxShadow:T.shadow }}>
          <div style={{ display:"flex",borderBottom:`1px solid ${T.border}` }}>
            {["Description","Specifications","Shipping & Returns"].map(t=>(
              <button key={t} onClick={()=>setTab(t)} style={{ background:"none",border:"none",cursor:"pointer",fontSize:14,color:tab===t?T.orange:T.grayText,borderBottom:`2.5px solid ${tab===t?T.orange:"transparent"}`,padding:"14px 20px 12px",fontFamily:"inherit",fontWeight:tab===t?600:400 }}>{t}</button>
            ))}
          </div>
          <div style={{ padding:"20px 0" }}>
            <p style={{ fontSize:13,color:T.grayText,lineHeight:1.9 }}>
              {tab==="Description" && product.desc + " Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
              {tab==="Specifications" && "Detailed specifications coming soon."}
              {tab==="Shipping & Returns" && "Free returns within 15 days. Standard shipping 3-5 business days."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CART PAGE ────────────────────────────────────────────────
const CartPage = ({ cart, onUpdateQty, onRemove, onClearCart, onCheckout, navigate }) => {
  const [voucher, setVoucher] = useState("");
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);

  return (
    <div style={{ minHeight:"100vh",background:T.bg,width:"100%" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",padding:"20px" }}>
        <h2 style={{ fontSize:18,fontWeight:700,color:T.text,marginBottom:18 }}>Your Shopping Cart</h2>
        {cart.length===0 ? (
          <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"60px 20px",textAlign:"center",boxShadow:T.shadow }}>
            <ShoppingCart size={56} color={T.border} style={{ margin:"0 auto 16px" }}/>
            <p style={{ color:T.grayText,marginBottom:20,fontSize:15 }}>Your cart is empty</p>
            <Btn onClick={()=>navigate("dashboard")}>Continue Shopping</Btn>
          </div>
        ):(
          <div style={{ display:"grid",gridTemplateColumns:"1fr 300px",gap:16,alignItems:"start" }}>
            <div style={{ background:T.white,borderRadius:T.radiusMd,boxShadow:T.shadow,overflow:"hidden" }}>
              <div style={{ padding:"12px 20px",background:T.grayLight,display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${T.border}` }}>
                <span style={{ fontSize:14,fontWeight:600 }}>Cart Items</span>
                <span style={{ fontSize:12,color:T.grayText }}>All {cart.length} items</span>
              </div>
              {cart.map(item=>(
                <div key={`${item.id}-${item.color}`} style={{ padding:"16px 20px",borderBottom:`1px solid ${T.border}`,display:"flex",gap:14,alignItems:"flex-start" }}>
                  <input type="checkbox" defaultChecked style={{ marginTop:6,accentColor:T.orange,width:16,height:16 }}/>
                  <img src={item.img} style={{ width:80,height:80,objectFit:"cover",borderRadius:T.radius,border:`1px solid ${T.border}`,flexShrink:0 }}/>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
                      <p style={{ fontSize:14,fontWeight:500,color:T.text,flex:1,marginRight:10,lineHeight:1.4 }}>{item.name}</p>
                      <button onClick={()=>onRemove(item.id,item.color)} style={{ background:"none",border:"none",cursor:"pointer",padding:0,color:T.grayText }}><X size={16}/></button>
                    </div>
                    <p style={{ fontSize:12,color:T.orange,marginBottom:3 }}>{item.shop}</p>
                    {item.color && <p style={{ fontSize:11,color:T.grayText,marginBottom:4 }}>Variation: {item.color}</p>}
                    <p style={{ fontSize:15,fontWeight:700,color:T.orange,marginBottom:6 }}>${item.price.toFixed(2)}</p>
                    <div style={{ display:"flex",alignItems:"center",gap:6,marginBottom:8 }}>
                      <Stars rating={4.5}/><span style={{ fontSize:11,color:T.grayText }}>4.5 stars (12 reviews)</span>
                      <Badge label="Verified Purchase"/>
                    </div>
                    <div style={{ display:"flex",alignItems:"center",border:`1.5px solid ${T.border}`,borderRadius:T.radius,overflow:"hidden",width:"fit-content" }}>
                      <button onClick={()=>onUpdateQty(item.id,item.color,item.qty-1)} style={{ width:30,height:30,background:T.grayLight,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}><Minus size={13}/></button>
                      <span style={{ width:36,textAlign:"center",fontSize:13,fontWeight:600 }}>{item.qty}</span>
                      <button onClick={()=>onUpdateQty(item.id,item.color,item.qty+1)} style={{ width:30,height:30,background:T.grayLight,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}><Plus size={13}/></button>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ padding:"12px 20px",display:"flex",gap:10 }}>
                <Btn variant="ghost" size="sm" onClick={onClearCart}>Clear Cart</Btn>
                <Btn variant="ghost" size="sm">Apply Voucher</Btn>
              </div>
            </div>

            <div style={{ background:T.white,borderRadius:T.radiusMd,padding:20,boxShadow:T.shadow }}>
              <h3 style={{ fontSize:15,fontWeight:700,marginBottom:16,paddingBottom:12,borderBottom:`1px solid ${T.border}` }}>Order Summary</h3>
              <div style={{ display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:10 }}><span style={{ color:T.grayText }}>Subtotal</span><span style={{ fontWeight:600 }}>${subtotal.toFixed(2)}</span></div>
              <div style={{ display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:14 }}><span style={{ color:T.grayText }}>Shipping Cost</span><span style={{ fontSize:12,color:T.grayText }}>Calculated at checkout</span></div>
              <div style={{ marginBottom:16 }}>
                <p style={{ fontSize:12,color:T.grayText,marginBottom:6,fontWeight:500 }}>Vouchers</p>
                <input value={voucher} onChange={e=>setVoucher(e.target.value)} placeholder="Enter voucher code" style={{ width:"100%",border:`1.5px solid ${T.border}`,borderRadius:T.radius,padding:"7px 10px",fontSize:12,outline:"none",fontFamily:"inherit",boxSizing:"border-box" }}/>
              </div>
              <div style={{ borderTop:`1px solid ${T.border}`,paddingTop:14,marginBottom:16 }}>
                <div style={{ display:"flex",justifyContent:"space-between",fontWeight:700,fontSize:16 }}><span>Total</span><span style={{ color:T.orange }}>${subtotal.toFixed(2)}</span></div>
              </div>
              <Btn full size="lg" onClick={onCheckout}>PROCEED TO CHECKOUT</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── ACCOUNT SIDEBAR ──────────────────────────────────────────
const AccountSidebar = ({ user, active, setActive }) => {
  const sections = [
    {key:"profile",label:"Profile"},{key:"addresses",label:"Addresses"},
    {key:"change-password",label:"Change Password"},{key:"privacy",label:"Privacy Settings"},
  ];
  const extras = [
    {key:"purchases",label:"My Purchase",icon:<Package size={15}/>},
    {key:"notifs",label:"Notifications",icon:<Bell size={15}/>},
    {key:"vouchers",label:"My Vouchers",icon:<Tag size={15}/>},
    {key:"coins",label:"My Shoppee Coins",icon:<Coins size={15}/>},
  ];
  return (
    <aside style={{ width:215,flexShrink:0 }}>
      <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"16px 14px 14px",boxShadow:T.shadow,marginBottom:8 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:14,paddingBottom:14,borderBottom:`1px solid ${T.border}` }}>
          <div style={{ width:46,height:46,borderRadius:"50%",background:T.grayLight,display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${T.border}`,flexShrink:0 }}>
            <User size={22} color={T.grayText}/>
          </div>
          <div style={{ overflow:"hidden" }}>
            <p style={{ fontWeight:600,fontSize:14,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{user?.username||"user"}</p>
            <button onClick={()=>setActive("profile")} style={{ background:"none",border:"none",cursor:"pointer",fontSize:12,color:T.grayText,padding:0,display:"flex",alignItems:"center",gap:3,fontFamily:"inherit" }}>
              <Edit2 size={11}/> Edit Profile
            </button>
          </div>
        </div>
        <button style={{ background:"none",border:"none",cursor:"pointer",fontSize:13,fontWeight:700,color:T.text,padding:"4px 0",display:"flex",alignItems:"center",gap:6,width:"100%",fontFamily:"inherit" }}>
          <User size={15}/> My Account
        </button>
        {sections.map(s=>(
          <button key={s.key} onClick={()=>setActive(s.key)} style={{ background:"none",border:"none",cursor:"pointer",fontSize:13,color:active===s.key?T.orange:T.grayText,padding:"5px 0 5px 22px",display:"block",width:"100%",textAlign:"left",borderLeft:`2.5px solid ${active===s.key?T.orange:"transparent"}`,fontFamily:"inherit",fontWeight:active===s.key?600:400 }}>
            {s.label}
          </button>
        ))}
      </div>
      <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"10px 14px",boxShadow:T.shadow }}>
        {extras.map(item=>(
          <button key={item.key} style={{ background:"none",border:"none",cursor:"pointer",fontSize:13,color:T.grayText,padding:"8px 0",display:"flex",alignItems:"center",gap:8,width:"100%",fontFamily:"inherit",borderBottom:`1px solid ${T.grayLight}` }}>
            {item.icon}{item.label}
          </button>
        ))}
      </div>
    </aside>
  );
};

// ─── PROFILE SECTION ──────────────────────────────────────────
const ProfileSection = ({ user, onUpdate }) => {
  const [form,  setForm]  = useState({ name:user?.name||"",gender:user?.gender||"Male",dobDate:"",dobMonth:"",dobYear:"" });
  const [saved, setSaved] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const save = async () => {
    await api.updateProfile(form); // PUT /api/user/profile
    onUpdate({...user,name:form.name});
    setSaved(true); setTimeout(()=>setSaved(false),2500);
  };
  return (
    <div>
      <h2 style={{ fontSize:17,fontWeight:700,color:T.text,marginBottom:4 }}>My Profile</h2>
      <p style={{ fontSize:13,color:T.grayText,marginBottom:22,paddingBottom:16,borderBottom:`1px solid ${T.border}` }}>Manage and protect your account</p>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 190px",gap:32 }}>
        <div>
          {[["Username",user?.username,false],["Name",null,true]].map(([label,val,editable])=>(
            <div key={label} style={{ display:"grid",gridTemplateColumns:"130px 1fr",alignItems:"center",gap:16,marginBottom:16 }}>
              <label style={{ fontSize:13,color:T.grayText,textAlign:"right" }}>{label}</label>
              {editable ? <input value={form.name} onChange={e=>set("name",e.target.value)} style={{ border:`1.5px solid ${T.border}`,borderRadius:T.radius,padding:"8px 12px",fontSize:13,outline:"none",fontFamily:"inherit",color:T.text }}/> : <span style={{ fontSize:13,color:T.text }}>{val}</span>}
            </div>
          ))}
          <div style={{ display:"grid",gridTemplateColumns:"130px 1fr",alignItems:"center",gap:16,marginBottom:16 }}>
            <label style={{ fontSize:13,color:T.grayText,textAlign:"right" }}>Email</label>
            <span style={{ fontSize:13 }}>{user?.email?.replace(/(.{2}).+(@.+)/,"$1*****$2")} <button style={{ background:"none",border:"none",color:T.orange,fontSize:12,cursor:"pointer",fontFamily:"inherit" }}>Change</button></span>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"130px 1fr",alignItems:"center",gap:16,marginBottom:16 }}>
            <label style={{ fontSize:13,color:T.grayText,textAlign:"right" }}>Phone Number</label>
            <span style={{ fontSize:13 }}>**********51 <button style={{ background:"none",border:"none",color:T.orange,fontSize:12,cursor:"pointer",fontFamily:"inherit" }}>Change</button></span>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"130px 1fr",alignItems:"center",gap:16,marginBottom:16 }}>
            <label style={{ fontSize:13,color:T.grayText,textAlign:"right" }}>Gender</label>
            <div style={{ display:"flex",gap:20 }}>
              {["Male","Female","Other"].map(g=>(
                <label key={g} style={{ display:"flex",alignItems:"center",gap:5,fontSize:13,cursor:"pointer" }}>
                  <input type="radio" name="gender" checked={form.gender===g} onChange={()=>set("gender",g)} style={{ accentColor:T.orange }}/>{g}
                </label>
              ))}
            </div>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"130px 1fr",alignItems:"center",gap:16,marginBottom:22 }}>
            <label style={{ fontSize:13,color:T.grayText,textAlign:"right" }}>Date of birth</label>
            <div style={{ display:"flex",gap:8 }}>
              {[{k:"dobDate",ph:"Date",opts:Array.from({length:31},(_,i)=>String(i+1))},{k:"dobMonth",ph:"Month",opts:["January","February","March","April","May","June","July","August","September","October","November","December"]},{k:"dobYear",ph:"Year",opts:Array.from({length:60},(_,i)=>String(2005-i))}].map(s=>(
                <select key={s.k} value={form[s.k]} onChange={e=>set(s.k,e.target.value)} style={{ flex:1,padding:"7px 6px",border:`1.5px solid ${T.border}`,borderRadius:T.radius,fontSize:12,outline:"none",fontFamily:"inherit" }}>
                  <option value="">{s.ph}</option>
                  {s.opts.map(o=><option key={o}>{o}</option>)}
                </select>
              ))}
            </div>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"130px 1fr",gap:16 }}>
            <div/>
            <Btn onClick={save} style={{ minWidth:80 }}>{saved?<><Check size={14}/> Saved!</>:"Save"}</Btn>
          </div>
        </div>
        <div style={{ textAlign:"center" }}>
          <div style={{ width:96,height:96,borderRadius:"50%",background:T.grayLight,margin:"0 auto 14px",display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${T.border}` }}>
            <User size={40} color={T.grayMid}/>
          </div>
          <Btn variant="ghost" size="sm" style={{ marginBottom:12 }}>Select Image</Btn>
          <p style={{ fontSize:11,color:T.grayText,lineHeight:1.7 }}>File size: maximum 1 MB<br/>File extension: .JPEG, .PNG</p>
        </div>
      </div>
    </div>
  );
};

// ─── ADDRESSES SECTION ────────────────────────────────────────
const AddressesSection = () => {
  const [addresses, setAddresses] = useState([]);
  const [showForm,  setShowForm]  = useState(false);
  const [editId,    setEditId]    = useState(null);
  const [form, setForm] = useState({name:"",phone:"",street:"",city:""});
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  useEffect(()=>{ api.getAddresses().then(setAddresses); },[]);

  const openAdd  = ()  => { setForm({name:"",phone:"",street:"",city:""}); setEditId(null); setShowForm(true); };
  const openEdit = (a) => { setForm({name:a.name,phone:a.phone,street:a.street,city:a.city}); setEditId(a.id); setShowForm(true); };

  const save = async () => {
    if (editId) {
      const updated = await api.updateAddress({...form,id:editId,isDefault:addresses.find(a=>a.id===editId)?.isDefault}); // PUT /api/addresses/:id
      setAddresses(list=>list.map(a=>a.id===editId?updated:a));
    } else {
      const newA = await api.addAddress({...form,isDefault:addresses.length===0}); // POST /api/addresses
      setAddresses(list=>[...list,newA]);
    }
    setShowForm(false);
  };

  const del = async id => {
    await api.deleteAddress(id); // DELETE /api/addresses/:id
    setAddresses(list=>list.filter(a=>a.id!==id));
  };

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,paddingBottom:16,borderBottom:`1px solid ${T.border}` }}>
        <h2 style={{ fontSize:17,fontWeight:700 }}>My Addresses</h2>
        <Btn size="sm" onClick={openAdd}><Plus size={13}/> Add Address</Btn>
      </div>

      {showForm && (
        <div style={{ background:"#FFF8F7",border:`1.5px solid ${T.orange}40`,borderRadius:T.radiusMd,padding:20,marginBottom:20 }}>
          <h3 style={{ fontSize:14,fontWeight:700,color:T.orange,marginBottom:14 }}>{editId?"Edit Address":"New Address"}</h3>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
            <Field label="Full Name" value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Full Name"/>
            <Field label="Phone Number" value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+63 9XX XXX XXXX"/>
          </div>
          <Field label="Street / Barangay" value={form.street} onChange={e=>set("street",e.target.value)} placeholder="House No., Street, Barangay"/>
          <Field label="City / Province / ZIP" value={form.city} onChange={e=>set("city",e.target.value)} placeholder="City, Province, ZIP Code"/>
          <div style={{ display:"flex",gap:10 }}>
            <Btn onClick={save}>Save Address</Btn>
            <Btn variant="ghost" onClick={()=>setShowForm(false)}>Cancel</Btn>
          </div>
        </div>
      )}

      <p style={{ fontSize:13,color:T.grayText,marginBottom:12 }}>Address</p>
      {addresses.length===0 && <p style={{ textAlign:"center",color:T.grayText,padding:"40px 0",fontSize:13 }}>No addresses yet. Click "+ Add Address" to get started.</p>}
      {addresses.map(a=>(
        <div key={a.id} style={{ padding:16,border:`1px solid ${T.border}`,borderRadius:T.radiusMd,marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"flex-start",background:T.white }}>
          <div>
            <p style={{ fontSize:14,fontWeight:600,marginBottom:4 }}>{a.name} <span style={{ color:T.grayText,fontWeight:400,fontSize:13 }}>| {a.phone}</span></p>
            <p style={{ fontSize:13,color:T.grayText,marginBottom:2 }}>{a.street}</p>
            <p style={{ fontSize:13,color:T.grayText,marginBottom:8 }}>{a.city}</p>
            {a.isDefault && <span style={{ fontSize:11,border:`1px solid ${T.border}`,color:T.grayText,padding:"2px 8px",borderRadius:2 }}>Default</span>}
          </div>
          <div style={{ textAlign:"right",flexShrink:0,marginLeft:16 }}>
            <div style={{ display:"flex",gap:10,marginBottom:6 }}>
              <button onClick={()=>openEdit(a)} style={{ background:"none",border:"none",color:T.orange,cursor:"pointer",fontSize:13,fontFamily:"inherit" }}>Edit</button>
              {!a.isDefault && <button onClick={()=>del(a.id)} style={{ background:"none",border:"none",color:T.red,cursor:"pointer",fontSize:13,fontFamily:"inherit" }}>Delete</button>}
            </div>
            {!a.isDefault && <button onClick={()=>setAddresses(list=>list.map(x=>({...x,isDefault:x.id===a.id})))} style={{ background:"none",border:"none",color:T.grayText,cursor:"pointer",fontSize:12,fontFamily:"inherit" }}>Set as default</button>}
          </div>
        </div>
      ))}
    </div>
  );
};

// ─── CHANGE PASSWORD SECTION ──────────────────────────────────
const ChangePasswordSection = () => (
  <div>
    <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:24,paddingBottom:16,borderBottom:`1px solid ${T.border}` }}>
      <div style={{ width:24,height:24,background:T.orange,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center" }}>
        <span style={{ color:T.white,fontWeight:900,fontSize:13 }}>S</span>
      </div>
      <h2 style={{ fontSize:17,fontWeight:700 }}>Shoppee Security Check</h2>
    </div>
    <div style={{ border:`1px solid ${T.border}`,borderRadius:T.radiusMd,padding:"40px 24px",textAlign:"center",maxWidth:400,margin:"0 auto" }}>
      <div style={{ width:64,height:64,border:`2px solid ${T.border}`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px" }}>
        <Lock size={26} color={T.grayText}/>
      </div>
      <p style={{ fontSize:14,color:T.grayText,lineHeight:1.7,marginBottom:20 }}>To protect your account security, please verify your identity with one of the methods below.</p>
      <button style={{ width:"100%",padding:"11px 16px",border:`1.5px solid ${T.border}`,borderRadius:T.radius,background:T.white,cursor:"pointer",fontSize:13,fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:8,color:T.text }}>
        ✉️ Verify by Email Link
      </button>
    </div>
    <div style={{ maxWidth:500,margin:"24px auto 0",padding:"0 24px" }}>
      {[
        {q:"Q: Why am I asked to verify my account?",a:"A: Your account security is important to us. Shoppee asks for additional verification to let no one but you into your account."},
        {q:"Q: What can I do if I am unable to verify my account?",a:"A: Please contact Shoppee Customer Service for assistance to log in to your account."},
      ].map(item=>(
        <div key={item.q} style={{ marginBottom:14 }}>
          <p style={{ fontSize:12,color:T.grayText,lineHeight:1.7 }}>{item.q}</p>
          <p style={{ fontSize:12,color:T.grayText,lineHeight:1.7 }}>{item.a}</p>
        </div>
      ))}
    </div>
  </div>
);

// ─── PRIVACY SECTION ──────────────────────────────────────────
const PrivacySection = ({ onDeleteAccount }) => {
  const [confirm, setConfirm] = useState(false);
  return (
    <div>
      <h2 style={{ fontSize:17,fontWeight:700,marginBottom:24,paddingBottom:16,borderBottom:`1px solid ${T.border}` }}>Privacy Settings</h2>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:`1px solid ${T.border}` }}>
        <div>
          <p style={{ fontSize:14,fontWeight:500,color:T.text }}>Request Account Deletion</p>
          <p style={{ fontSize:12,color:T.grayText,marginTop:3 }}>Permanently delete your Shoppee account and all data.</p>
        </div>
        <Btn variant="danger" size="sm" onClick={()=>setConfirm(true)}>Delete</Btn>
      </div>
      {confirm && (
        <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999 }}>
          <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"32px 28px",maxWidth:380,width:"90%",textAlign:"center",boxShadow:T.shadowLg }}>
            <div style={{ width:56,height:56,background:"#FFF3E0",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px" }}>
              <AlertTriangle size={28} color="#FF9800"/>
            </div>
            <h3 style={{ fontSize:17,fontWeight:700,marginBottom:8 }}>Delete Account?</h3>
            <p style={{ fontSize:13,color:T.grayText,lineHeight:1.7,marginBottom:22 }}>This action is <strong>permanent</strong> and cannot be undone. All your orders, addresses, and account information will be permanently erased.</p>
            <div style={{ display:"flex",gap:10,justifyContent:"center" }}>
              <Btn variant="ghost" onClick={()=>setConfirm(false)}>Cancel</Btn>
              <Btn variant="danger" onClick={onDeleteAccount}>Yes, Delete My Account</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── ACCOUNT PAGE ─────────────────────────────────────────────
const AccountPage = ({ user, onUpdate, onDeleteAccount }) => {
  const [section, setSection] = useState("profile");
  const content = {
    "profile":         <ProfileSection user={user} onUpdate={onUpdate}/>,
    "addresses":       <AddressesSection/>,
    "change-password": <ChangePasswordSection/>,
    "privacy":         <PrivacySection onDeleteAccount={onDeleteAccount}/>,
  };
  return (
    <div style={{ minHeight:"100vh",background:T.bg,width:"100%" }}>
      <div style={{ maxWidth:1000,margin:"0 auto",padding:"24px 20px",display:"flex",gap:18,alignItems:"flex-start" }}>
        <AccountSidebar user={user} active={section} setActive={setSection}/>
        <div style={{ flex:1,background:T.white,borderRadius:T.radiusMd,padding:"28px 32px",boxShadow:T.shadow,minHeight:400 }}>
          {content[section]}
        </div>
      </div>
    </div>
  );
};

// ─── ORDER SUCCESS MODAL ──────────────────────────────────────
const OrderModal = ({ orderId, onClose }) => (
  <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.65)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999 }}>
    <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"44px 36px",maxWidth:420,width:"90%",textAlign:"center",boxShadow:T.shadowLg,animation:"scaleIn .3s ease" }}>
      <div style={{ width:80,height:80,background:"#E8F5E9",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px" }}>
        <CheckCircle size={44} color={T.green}/>
      </div>
      <h2 style={{ fontSize:24,fontWeight:800,color:T.text,marginBottom:8 }}>Order Placed! 🎉</h2>
      <p style={{ fontSize:14,color:T.grayText,marginBottom:6 }}>Your order has been successfully placed.</p>
      <p style={{ fontSize:13,fontWeight:700,color:T.orange,marginBottom:8 }}>Order ID: {orderId}</p>
      <p style={{ fontSize:13,color:T.grayText,lineHeight:1.7,marginBottom:28 }}>A confirmation will be sent to your email shortly.<br/>Track your order under <strong>My Purchase</strong>.</p>
      <Btn size="lg" onClick={onClose} style={{ minWidth:180 }}>Continue Shopping</Btn>
    </div>
  </div>
);

// ─── ROOT APP ─────────────────────────────────────────────────

// ═══════════════════════════════════════════════════════════════
// SELLER PORTAL — addition to existing Shoppee app
// ═══════════════════════════════════════════════════════════════

// ─── SELLER MOCK API ──────────────────────────────────────────
// Replace each with real fetch() calls when backend is ready
const sellerApi = {
  // POST /api/seller/auth/login
  login: async (email) => ({
    success: true,
    seller: { id: 1, shopName: "Sample Shop", email, username: "sampleshop", verified: true, level: "Platinum", followers: 12, coins: 99, rating: 4.8, totalRevenue: 1850.00 }
  }),
  // GET /api/seller/products
  getProducts: async (sellerId) => [],
  // POST /api/seller/products
  createProduct: async (data) => ({ ...data, id: Date.now(), rating: 0, reviews: 0, sold: 0, verified: true }),
  // PUT /api/seller/products/:id
  updateProduct: async (data) => data,
  // DELETE /api/seller/products/:id
  deleteProduct: async (id) => ({ success: true }),
  // GET /api/seller/orders
  getOrders: async (sellerId) => [],
};

// ─── SELLER AUTH PAGE ─────────────────────────────────────────
// ─── SELLER PAGE WRAPPER (defined outside to prevent remount) ───
const SellerPageWrapper = ({ children, wide=false, mode, setMode, onBackToBuyer }) => (
  <div style={{ minHeight:"100vh", width:"100%", background:`linear-gradient(145deg,${T.orange} 0%,#FF7043 50%,#FFF3F0 100%)`, display:"flex", flexDirection:"column" }}>
    <div style={{ background:T.orange, padding:"0 24px", height:50, display:"flex", alignItems:"center", gap:8, boxShadow:"0 2px 8px rgba(0,0,0,.15)" }}>
      <div style={{ width:28,height:28,background:T.white,borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center" }}>
        <span style={{ color:T.orange,fontWeight:900,fontSize:15 }}>S</span>
      </div>
      <span style={{ color:T.white,fontWeight:800,fontSize:18 }}>Shoppee</span>
      <span style={{ color:"rgba(255,255,255,.7)", fontSize:14, marginLeft:4 }}>Seller Center</span>
    </div>
    <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 20px" }}>
      <div style={{ background:T.white, borderRadius:T.radiusMd, boxShadow:T.shadowLg, width:"100%", maxWidth:wide?680:580, overflow:"hidden" }}>
        <div style={{ background:T.orange, padding:"14px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:24,height:24,background:T.white,borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <span style={{ color:T.orange,fontWeight:900,fontSize:13 }}>S</span>
            </div>
            <span style={{ color:T.white, fontWeight:700, fontSize:16 }}>Shoppee Seller Center</span>
          </div>
          {mode!=="applied" && (
            <div style={{ display:"flex", gap:4 }}>
              {["login","apply"].map(m=>(
                <button key={m} onClick={()=>setMode(m)} style={{ background:mode===m?"rgba(255,255,255,.25)":"none", border:"1px solid rgba(255,255,255,.4)", borderRadius:T.radius, padding:"5px 14px", color:T.white, fontSize:12, cursor:"pointer", fontFamily:"inherit", fontWeight:mode===m?700:400 }}>
                  {m==="login"?"Login":"Apply to Sell"}
                </button>
              ))}
            </div>
          )}
        </div>
        {children}
        <div style={{ borderTop:`1px solid ${T.border}`, padding:"12px 24px", background:T.grayLight, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:11, color:T.grayText, display:"inline-flex", alignItems:"center", gap:3 }}>
            <Shield size={11} color={T.orange}/> <span style={{color:T.orange}}>SELLER VERIFICATION BADGE</span>
          </span>
          <button onClick={onBackToBuyer} style={{ background:"none",border:"none",color:T.grayText,fontSize:12,cursor:"pointer",fontFamily:"inherit" }}>← Back to Buyer Login</button>
        </div>
      </div>
    </div>
  </div>
);

const SellerAuthPage = ({ onSellerLogin, onBackToBuyer }) => {
  // mode: "login" | "apply" | "applied"
  const [mode,    setMode]    = useState("login");
  const [form,    setForm]    = useState({ email:"", password:"" });
  const [apply,   setApply]   = useState({ fullName:"", shopName:"", email:"", phone:"", category:"Electronics", desc:"", agree:false });
  const [errors,  setErrors]  = useState({});
  const [showPw,  setShowPw]  = useState(false);
  const [loading, setLoading] = useState(false);
  const set  = (k,v) => { setForm(f=>({...f,[k]:v}));  setErrors(e=>({...e,[k]:""})); };
  const setA = (k,v) => { setApply(a=>({...a,[k]:v})); setErrors(e=>({...e,[k]:""})); };

  const validateLogin = () => {
    const e={};
    if (!form.email.trim())                     e.email="Email is required";
    else if(!/\S+@\S+\.\S+/.test(form.email))  e.email="Invalid email";
    if (!form.password)                         e.password="Password is required";
    return e;
  };

  const validateApply = () => {
    const e={};
    if (!apply.fullName.trim())                      e.fullName="Full name is required";
    if (!apply.shopName.trim())                      e.shopName="Shop name is required";
    if (!apply.email.trim())                         e.email="Email is required";
    else if(!/\S+@\S+\.\S+/.test(apply.email))    e.email="Invalid email";
    if (!apply.phone.trim())                         e.phone="Phone number is required";
    if (!apply.desc.trim())                          e.desc="Please describe what you plan to sell";
    if (!apply.agree)                                e.agree="You must agree to the terms";
    return e;
  };

  const submit = async () => {
    const e=validateLogin(); if(Object.keys(e).length){setErrors(e);return;}
    setLoading(true);
    try {
      const res = await sellerApi.login(form.email);
      if (res.success) onSellerLogin(res.seller);
    } catch { setErrors({email:"Something went wrong."}); }
    setLoading(false);
  };

  const submitApply = async () => {
    const e=validateApply(); if(Object.keys(e).length){setErrors(e);return;}
    setLoading(true);
    // POST /api/seller/apply  — send apply data to backend
    await new Promise(r=>setTimeout(r,1200)); // mock delay
    setLoading(false);
    setMode("applied");
  };

  const CATEGORIES = ["Electronics","Fashion","Home","Accessories","Sports","Beauty","Food"];

  // ── LOGIN mode ────────────────────────────────────────────────
  if (mode==="login") return (
    <SellerPageWrapper mode={mode} setMode={(m)=>{setMode(m);setErrors({});}} onBackToBuyer={onBackToBuyer}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr" }}>
        <div style={{ padding:"28px 24px", borderRight:`1px solid ${T.border}` }}>
          <h2 style={{ fontSize:18, fontWeight:700, color:T.text, marginBottom:4 }}>Seller Center Login</h2>
          <p style={{ fontSize:12, color:T.grayText, marginBottom:20 }}>Welcome to bon't enam</p>
          <Field label="Email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="Email Address" error={errors.email}/>
          <Field label="Password" type={showPw?"text":"password"} value={form.password} onChange={e=>set("password",e.target.value)} placeholder="Password" error={errors.password}
            suffix={<span onClick={()=>setShowPw(v=>!v)}>{showPw?<EyeOff size={16}/>:<Eye size={16}/>}</span>}/>
          <div style={{ textAlign:"right", marginTop:-8, marginBottom:18 }}>
            <button style={{ background:"none",border:"none",color:T.orange,fontSize:12,cursor:"pointer",fontFamily:"inherit" }}>Forgot Password?</button>
          </div>
          <Btn onClick={submit} full size="lg" disabled={loading}>{loading?"Logging in...":"LOGIN to SELLER CENTER"}</Btn>
          <p style={{ textAlign:"center", fontSize:12, color:T.grayText, marginTop:14 }}>
            Not a Seller yet?{" "}
            <button onClick={()=>setMode("apply")} style={{ background:"none",border:"none",color:T.orange,cursor:"pointer",fontSize:12,fontFamily:"inherit",fontWeight:600 }}>Apply to become one</button>
          </p>
        </div>
        <div style={{ padding:"28px 24px", background:"#FAFAFA" }}>
          <h3 style={{ fontSize:16, fontWeight:700, color:T.text, marginBottom:18 }}>Verified Seller Benefits</h3>
          {["High-visibility 'Verified Seller' Badge","Access to advanced seller analytics","Priority support","Dedicated shop management tools"].map(b=>(
            <div key={b} style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:12, fontSize:13, color:T.text }}>
              <span style={{ color:T.orange, marginTop:1 }}>•</span>{b}
            </div>
          ))}
          <div style={{ marginTop:24, padding:"14px 16px", background:T.white, borderRadius:T.radiusMd, border:`1px solid ${T.border}`, display:"flex", alignItems:"center", gap:10 }}>
            <Shield size={28} color={T.blue}/>
            <div>
              <p style={{ fontSize:11, color:T.grayText }}>Seller Center via:</p>
              <p style={{ fontSize:12, fontWeight:700, color:T.blue }}>SELLER VERIFICATION BADGE</p>
            </div>
          </div>
        </div>
      </div>
    </SellerPageWrapper>
  );

  // ── APPLY mode ────────────────────────────────────────────────
  if (mode==="apply") return (
    <SellerPageWrapper wide mode={mode} setMode={(m)=>{setMode(m);setErrors({});}} onBackToBuyer={onBackToBuyer}>
      <div style={{ padding:"28px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6 }}>
          <span style={{ fontSize:22 }}>🏪</span>
          <h2 style={{ fontSize:20, fontWeight:800, color:T.text }}>Become a Shoppee Seller</h2>
        </div>
        <p style={{ fontSize:13, color:T.grayText, marginBottom:24, paddingBottom:18, borderBottom:`1px solid ${T.border}` }}>
          Fill out the form below to apply for a seller account. Our team will review your application within 1–3 business days.
        </p>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <Field label="Full Name *" value={apply.fullName} onChange={e=>setA("fullName",e.target.value)} placeholder="Your full legal name" error={errors.fullName}/>
          <Field label="Shop Name *" value={apply.shopName} onChange={e=>setA("shopName",e.target.value)} placeholder="Your store name" error={errors.shopName}/>
          <Field label="Email Address *" value={apply.email} onChange={e=>setA("email",e.target.value)} placeholder="you@email.com" error={errors.email}/>
          <Field label="Phone Number *" value={apply.phone} onChange={e=>setA("phone",e.target.value)} placeholder="+63 9XX XXX XXXX" error={errors.phone}/>
          <div style={{ marginBottom:0 }}>
            <label style={{ display:"block",fontSize:13,color:T.grayText,marginBottom:5,fontWeight:500 }}>Main Product Category *</label>
            <select value={apply.category} onChange={e=>setA("category",e.target.value)} style={{ width:"100%",border:`1.5px solid ${T.border}`,borderRadius:T.radius,padding:"9px 12px",fontSize:14,outline:"none",fontFamily:"inherit",background:T.white }}>
              {CATEGORIES.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginTop:14, marginBottom:18 }}>
          <label style={{ display:"block",fontSize:13,color:T.grayText,marginBottom:5,fontWeight:500 }}>What do you plan to sell? *</label>
          <textarea value={apply.desc} onChange={e=>setA("desc",e.target.value)} placeholder="Briefly describe the products you plan to sell on Shoppee..."
            style={{ width:"100%",border:`1.5px solid ${errors.desc?T.red:T.border}`,borderRadius:T.radius,padding:"9px 12px",fontSize:14,outline:"none",fontFamily:"inherit",resize:"vertical",minHeight:90,boxSizing:"border-box" }}/>
          {errors.desc && <p style={{ fontSize:11,color:T.red,marginTop:4 }}>{errors.desc}</p>}
        </div>

        <label style={{ display:"flex", alignItems:"flex-start", gap:9, fontSize:13, color:T.grayText, marginBottom:errors.agree?4:20, cursor:"pointer" }}>
          <input type="checkbox" checked={apply.agree} onChange={e=>setA("agree",e.target.checked)} style={{ marginTop:2, accentColor:T.orange, width:15, height:15 }}/>
          <span>I agree to the <span style={{ color:T.orange }}>Seller Terms of Service</span>, <span style={{ color:T.orange }}>Anti-Scam Policy</span>, and <span style={{ color:T.orange }}>Privacy Policy</span>. I confirm all information provided is accurate.</span>
        </label>
        {errors.agree && <p style={{ fontSize:11,color:T.red,marginBottom:16 }}>{errors.agree}</p>}

        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <Btn onClick={submitApply} size="lg" disabled={loading}>{loading?"Submitting Application...":"Submit Application"}</Btn>
          <Btn variant="ghost" onClick={()=>{setMode("login");setErrors({});}}>← Back to Login</Btn>
        </div>
      </div>
    </SellerPageWrapper>
  );

  // ── APPLIED / SUCCESS mode ────────────────────────────────────
  return (
    <SellerPageWrapper mode={mode} setMode={(m)=>{setMode(m);setErrors({});}} onBackToBuyer={onBackToBuyer}>
      <div style={{ padding:"50px 32px", textAlign:"center" }}>
        <div style={{ width:80,height:80,background:"#E8F5E9",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px" }}>
          <CheckCircle size={44} color={T.green}/>
        </div>
        <h2 style={{ fontSize:22, fontWeight:800, color:T.text, marginBottom:10 }}>Application Submitted! 🎉</h2>
        <p style={{ fontSize:14, color:T.grayText, lineHeight:1.8, marginBottom:8, maxWidth:360, margin:"0 auto 16px" }}>
          Thank you, <strong>{apply.fullName||"Applicant"}</strong>! Your application for <strong>{apply.shopName||"your shop"}</strong> has been received.
        </p>
        <div style={{ background:T.grayLight, borderRadius:T.radiusMd, padding:"16px 20px", maxWidth:340, margin:"0 auto 24px", textAlign:"left" }}>
          {[["Email",apply.email],["Shop",apply.shopName],["Category",apply.category]].map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:8 }}>
              <span style={{ color:T.grayText }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
            <span style={{ color:T.grayText }}>Status</span>
            <span style={{ fontWeight:700, color:T.orange }}>Under Review</span>
          </div>
        </div>
        <p style={{ fontSize:12, color:T.grayText, marginBottom:24 }}>Our team will review your application within <strong>1–3 business days</strong> and send a confirmation to <strong>{apply.email}</strong>.</p>
        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          <Btn onClick={()=>setMode("login")}>Go to Seller Login</Btn>
          <Btn variant="ghost" onClick={onBackToBuyer}>Back to Buyer Side</Btn>
        </div>
      </div>
    </SellerPageWrapper>
  );
};

// ─── SELLER HEADER ────────────────────────────────────────────
const SellerHeader = ({ seller, onLogout }) => (
  <header style={{ background:T.orange, height:52, display:"flex", alignItems:"center", padding:"0 20px", boxShadow:"0 2px 8px rgba(238,77,45,.3)", position:"sticky", top:0, zIndex:200 }}>
    <div style={{ display:"flex", alignItems:"center", gap:8, marginRight:24 }}>
      <div style={{ width:28,height:28,background:T.white,borderRadius:5,display:"flex",alignItems:"center",justifyContent:"center" }}>
        <span style={{ color:T.orange,fontWeight:900,fontSize:15 }}>S</span>
      </div>
      <span style={{ color:T.white, fontWeight:800, fontSize:18 }}>Shoppee</span>
    </div>
    <div style={{ flex:1 }}>
      <div style={{ display:"flex", background:T.white, borderRadius:T.radius, overflow:"hidden", maxWidth:360 }}>
        <input placeholder="Search Profile..." style={{ flex:1,border:"none",outline:"none",padding:"7px 12px",fontSize:13,fontFamily:"inherit" }}/>
        <button style={{ background:"none",border:"none",padding:"0 12px",cursor:"pointer",color:T.orange }}><Search size={15}/></button>
      </div>
    </div>
    <div style={{ display:"flex", alignItems:"center", gap:10, marginLeft:"auto" }}>
      <span style={{ color:T.white, fontSize:13, fontWeight:500 }}>{seller?.shopName}</span>
      <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,.15)", padding:"4px 10px", borderRadius:T.radius }}>
        <ShoppingCart size={16} color={T.white}/>
      </div>
      <Btn variant="ghost" size="sm" onClick={onLogout} style={{ fontSize:12 }}>Logout</Btn>
    </div>
    {/* verification badge top right */}
    <div style={{ marginLeft:16, background:"rgba(255,255,255,.15)", borderRadius:T.radiusMd, padding:"4px 10px", display:"flex", alignItems:"center", gap:6 }}>
      <Shield size={14} color={T.white}/>
      <div>
        <p style={{ fontSize:9, color:"rgba(255,255,255,.8)", lineHeight:1 }}>Seller Center via:</p>
        <p style={{ fontSize:10, color:T.white, fontWeight:700, lineHeight:1.3 }}>SELLER VERIFICATION BADGE</p>
      </div>
    </div>
  </header>
);

// ─── SELLER SIDEBAR ───────────────────────────────────────────
const SellerSidebar = ({ active, setActive }) => {
  const items = [
    { key:"dashboard",    label:"Dashboard",          icon:"🏠" },
    { key:"sales",        label:"My Sales",           icon:"💰" },
    { key:"products",     label:"Product Management", icon:"📦" },
    { key:"orders",       label:"My Orders",          icon:"📋" },
    { key:"marketing",    label:"Marketing Tools",    icon:"📢" },
    { key:"analytics",    label:"Analytics",          icon:"📊" },
    { key:"payments",     label:"Payments",           icon:"💳" },
    { key:"settings",     label:"Settings",           icon:"⚙️" },
    { key:"shop-profile", label:"Shop Profile",       icon:"🏪" },
  ];
  return (
    <aside style={{ width:200, flexShrink:0, background:T.white, minHeight:"calc(100vh - 52px)", borderRight:`1px solid ${T.border}`, paddingTop:8 }}>
      {items.map(item=>(
        <button key={item.key} onClick={()=>setActive(item.key)}
          style={{ display:"flex",alignItems:"center",gap:10,width:"100%",padding:"11px 18px",background:active===item.key?`${T.orange}12`:"none",border:"none",borderLeft:`3px solid ${active===item.key?T.orange:"transparent"}`,cursor:"pointer",fontSize:13,color:active===item.key?T.orange:T.grayText,fontFamily:"inherit",fontWeight:active===item.key?600:400,transition:"all .15s" }}
          onMouseEnter={e=>{ if(active!==item.key) e.currentTarget.style.background=T.grayLight; }}
          onMouseLeave={e=>{ if(active!==item.key) e.currentTarget.style.background="none"; }}>
          <span style={{ fontSize:15 }}>{item.icon}</span>{item.label}
        </button>
      ))}
    </aside>
  );
};

// ─── SELLER DASHBOARD OVERVIEW ────────────────────────────────
const SellerDashboard = ({ seller, orders, sellerProducts }) => {
  const totalRevenue   = orders.filter(o=>o.status==="Shipped"||o.status==="Delivered").reduce((s,o)=>s+o.amount,0);
  const pendingOrders  = orders.filter(o=>o.status==="Pending").length;
  const shippedOrders  = orders.filter(o=>o.status==="Shipped").length;

  return (
    <div style={{ padding:24 }}>
      {/* top stats */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, marginBottom:20 }}>
        {/* performance */}
        <div style={{ background:T.white, borderRadius:T.radiusMd, padding:20, boxShadow:T.shadow }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
            <span style={{ fontSize:18 }}>📈</span>
            <h3 style={{ fontSize:14, fontWeight:700 }}>Performance Overview</h3>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
            <div>
              <p style={{ fontSize:11, color:T.grayText, marginBottom:2 }}>Yesterday's Sales</p>
              <p style={{ fontSize:22, fontWeight:800, color:T.text }}>${totalRevenue.toFixed(2)||"1,850.00"}</p>
              <div style={{ display:"flex", gap:16, marginTop:6 }}>
                <div><p style={{ fontSize:11, color:T.grayText }}>New Orders</p><p style={{ fontWeight:700 }}>{orders.length||25}</p></div>
                <div><p style={{ fontSize:11, color:T.grayText }}>Total Revenue</p><p style={{ fontWeight:700, color:T.orange }}>YTD ↗</p></div>
              </div>
            </div>
            <div style={{ textAlign:"center" }}>
              <p style={{ fontSize:11, color:T.grayText, marginBottom:4 }}>Shop Performance</p>
              <div style={{ width:60, height:60, borderRadius:"50%", border:`4px solid ${T.orange}`, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column" }}>
                <span style={{ fontSize:16, fontWeight:800, color:T.orange }}>4.8</span>
                <span style={{ fontSize:9, color:T.grayText }}>/5</span>
              </div>
              <p style={{ fontSize:10, color:T.grayText, marginTop:3 }}>Score</p>
            </div>
          </div>
        </div>

        {/* order fulfillment */}
        <div style={{ background:T.white, borderRadius:T.radiusMd, padding:20, boxShadow:T.shadow }}>
          <h3 style={{ fontSize:14, fontWeight:700, marginBottom:14 }}>Order Fulfillment</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            {[["My Coins","99%",T.orange],["Vouchers","0.5%",T.blue],["Cancellation Rate","0.5%",T.red]].map(([label,val,color])=>(
              <div key={label}>
                <p style={{ fontSize:11, color:T.grayText, marginBottom:3 }}>{label}</p>
                <p style={{ fontSize:16, fontWeight:700, color }}>{val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* shop status */}
        <div style={{ background:T.white, borderRadius:T.radiusMd, padding:20, boxShadow:T.shadow }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
            <h3 style={{ fontSize:14, fontWeight:700 }}>MY SHOP STATUS</h3>
            <div style={{ display:"flex", alignItems:"center", gap:4, background:`${T.blue}15`, padding:"3px 8px", borderRadius:T.radius }}>
              <CheckCircle size={12} color={T.blue}/>
              <span style={{ fontSize:10, fontWeight:700, color:T.blue }}>VERIFIED USER</span>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
            <Shield size={16} color={T.green}/>
            <div>
              <p style={{ fontSize:13, fontWeight:600 }}>{seller?.shopName}</p>
              <p style={{ fontSize:11, color:T.grayText }}>Followers: {seller?.followers}k · Level: <strong style={{ color:T.orange }}>{seller?.level}</strong></p>
            </div>
          </div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {["Trusted Seller","Verify Status"].map(s=>(
              <span key={s} style={{ fontSize:10, background:`${T.green}15`, color:T.green, padding:"2px 8px", borderRadius:T.radius, fontWeight:600 }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* recent orders table */}
      <div style={{ background:T.white, borderRadius:T.radiusMd, padding:20, boxShadow:T.shadow, marginBottom:16 }}>
        <h3 style={{ fontSize:14, fontWeight:700, marginBottom:16, display:"flex", alignItems:"center", gap:8 }}>
          <span>📋</span> Recent Order History
        </h3>
        {orders.length === 0 ? (
          <div style={{ textAlign:"center", padding:"30px 0", color:T.grayText, fontSize:13 }}>
            <Package size={36} color={T.border} style={{ margin:"0 auto 10px", display:"block" }}/>
            No orders yet. Orders from buyers will appear here.
          </div>
        ) : (
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ borderBottom:`2px solid ${T.border}` }}>
                {["Order ID","Product","Customer","Status","Amount"].map(h=>(
                  <th key={h} style={{ textAlign:"left", padding:"8px 12px", fontSize:12, color:T.grayText, fontWeight:600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map(o=>(
                <tr key={o.id} style={{ borderBottom:`1px solid ${T.grayLight}` }}
                  onMouseEnter={e=>e.currentTarget.style.background=T.grayLight}
                  onMouseLeave={e=>e.currentTarget.style.background="none"}>
                  <td style={{ padding:"10px 12px", color:T.grayText }}>{o.id}</td>
                  <td style={{ padding:"10px 12px", fontWeight:500 }}>{o.product}</td>
                  <td style={{ padding:"10px 12px" }}>{o.customer}</td>
                  <td style={{ padding:"10px 12px" }}>
                    <span style={{ fontSize:11, fontWeight:700, padding:"3px 8px", borderRadius:10, background:o.status==="Shipped"?`${T.green}20`:o.status==="Pending"?`${T.orange}20`:`${T.blue}20`, color:o.status==="Shipped"?T.green:o.status==="Pending"?T.orange:T.blue }}>
                      {o.status}
                    </span>
                  </td>
                  <td style={{ padding:"10px 12px", fontWeight:600, color:T.orange }}>${o.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* products preview */}
      <div style={{ background:T.white, borderRadius:T.radiusMd, padding:20, boxShadow:T.shadow }}>
        <h3 style={{ fontSize:14, fontWeight:700, marginBottom:14 }}>📦 My Listed Products ({sellerProducts.length})</h3>
        {sellerProducts.length===0 ? (
          <p style={{ textAlign:"center", color:T.grayText, fontSize:13, padding:"20px 0" }}>No products listed. Go to Product Management to add your first product.</p>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:10 }}>
            {sellerProducts.slice(0,6).map(p=>(
              <div key={p.id} style={{ border:`1px solid ${T.border}`, borderRadius:T.radius, overflow:"hidden" }}>
                <img src={p.img} style={{ width:"100%", height:100, objectFit:"cover" }}/>
                <div style={{ padding:"8px 10px" }}>
                  <p style={{ fontSize:12, fontWeight:600, marginBottom:3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.name}</p>
                  <p style={{ fontSize:13, fontWeight:700, color:T.orange }}>${p.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── PRODUCT MANAGEMENT (CRUD) ────────────────────────────────
const ProductManagement = ({ sellerProducts, setSellerProducts, seller, onGlobalProductsChange, showToast }) => {
  const [showForm,  setShowForm]  = useState(false);
  const [editId,    setEditId]    = useState(null);
  const [delConfirm,setDelConfirm]= useState(null);
  const [form, setForm] = useState({ name:"", price:"", stock:"", category:"Electronics", colors:"", desc:"", img:"" });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const CATEGORIES = ["Electronics","Fashion","Home","Accessories","Sports","Beauty","Food"];
  const IMG_PLACEHOLDERS = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&q=80",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
  ];

  const openAdd = () => {
    setForm({ name:"", price:"", stock:"", category:"Electronics", colors:"", desc:"", img:IMG_PLACEHOLDERS[Math.floor(Math.random()*IMG_PLACEHOLDERS.length)] });
    setEditId(null); setShowForm(true);
  };

  const openEdit = (p) => {
    setForm({ name:p.name, price:String(p.price), stock:String(p.stock), category:p.category, colors:p.colors.join(", "), desc:p.desc, img:p.img });
    setEditId(p.id); setShowForm(true);
  };

  const validate = () => {
    if (!form.name.trim()) return "Product name is required";
    if (!form.price || isNaN(parseFloat(form.price))) return "Valid price is required";
    if (!form.stock || isNaN(parseInt(form.stock)))   return "Valid stock count is required";
    return null;
  };

  const save = async () => {
    const err = validate(); if (err) { showToast(err,"error"); return; }
    const payload = {
      name:     form.name.trim(),
      price:    parseFloat(form.price),
      stock:    parseInt(form.stock),
      category: form.category,
      colors:   form.colors.split(",").map(c=>c.trim()).filter(Boolean),
      desc:     form.desc.trim() || "No description provided.",
      img:      form.img || IMG_PLACEHOLDERS[0],
      shop:     seller.shopName,
      verified: seller.verified,
      rating:   0, reviews:0, sold:0,
    };

    if (editId) {
      // PUT /api/seller/products/:id
      const updated = await sellerApi.updateProduct({ ...payload, id:editId });
      setSellerProducts(list => list.map(p => p.id===editId ? updated : p));
      onGlobalProductsChange("update", updated);
      showToast("Product updated successfully!");
    } else {
      // POST /api/seller/products
      const created = await sellerApi.createProduct(payload);
      setSellerProducts(list => [...list, created]);
      onGlobalProductsChange("add", created);
      showToast("Product listed! It's now visible to buyers.");
    }
    setShowForm(false);
  };

  const confirmDelete = async (id) => {
    // DELETE /api/seller/products/:id
    await sellerApi.deleteProduct(id);
    setSellerProducts(list => list.filter(p=>p.id!==id));
    onGlobalProductsChange("delete", { id });
    setDelConfirm(null);
    showToast("Product removed.");
  };

  return (
    <div style={{ padding:24 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h2 style={{ fontSize:18, fontWeight:700 }}>Product Management</h2>
          <p style={{ fontSize:13, color:T.grayText }}>Create, edit or remove your listed products. Changes are reflected on the buyer side instantly.</p>
        </div>
        <Btn onClick={openAdd}><Plus size={14}/> Add New Product</Btn>
      </div>

      {/* add / edit form */}
      {showForm && (
        <div style={{ background:"#FFF8F7", border:`1.5px solid ${T.orange}40`, borderRadius:T.radiusMd, padding:22, marginBottom:22 }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:T.orange, marginBottom:18 }}>{editId?"Edit Product":"New Product Listing"}</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <Field label="Product Name *" value={form.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Wireless Earbuds Pro"/>
            <Field label="Price (USD) *" value={form.price} onChange={e=>set("price",e.target.value)} placeholder="e.g. 29.99"/>
            <Field label="Stock Quantity *" value={form.stock} onChange={e=>set("stock",e.target.value)} placeholder="e.g. 100"/>
            <div style={{ marginBottom:16 }}>
              <label style={{ display:"block",fontSize:13,color:T.grayText,marginBottom:5,fontWeight:500 }}>Category</label>
              <select value={form.category} onChange={e=>set("category",e.target.value)} style={{ width:"100%",border:`1.5px solid ${T.border}`,borderRadius:T.radius,padding:"9px 12px",fontSize:14,outline:"none",fontFamily:"inherit",background:T.white }}>
                {CATEGORIES.map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <Field label="Colors (comma separated)" value={form.colors} onChange={e=>set("colors",e.target.value)} placeholder="e.g. Black, White, Red"/>
            <Field label="Image URL (optional)" value={form.img} onChange={e=>set("img",e.target.value)} placeholder="https://..."/>
          </div>
          <div style={{ marginBottom:16 }}>
            <label style={{ display:"block",fontSize:13,color:T.grayText,marginBottom:5,fontWeight:500 }}>Description</label>
            <textarea value={form.desc} onChange={e=>set("desc",e.target.value)} placeholder="Describe your product..."
              style={{ width:"100%",border:`1.5px solid ${T.border}`,borderRadius:T.radius,padding:"9px 12px",fontSize:14,outline:"none",fontFamily:"inherit",resize:"vertical",minHeight:80,boxSizing:"border-box" }}/>
          </div>
          {form.img && <img src={form.img} style={{ width:80,height:80,objectFit:"cover",borderRadius:T.radius,marginBottom:14,border:`1px solid ${T.border}` }} onError={e=>e.target.style.display="none"}/>}
          <div style={{ display:"flex",gap:10 }}>
            <Btn onClick={save}><Check size={14}/> {editId?"Update Product":"Publish Product"}</Btn>
            <Btn variant="ghost" onClick={()=>setShowForm(false)}>Cancel</Btn>
          </div>
        </div>
      )}

      {/* product table */}
      {sellerProducts.length===0 ? (
        <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"60px 20px",textAlign:"center",boxShadow:T.shadow }}>
          <span style={{ fontSize:48, display:"block", marginBottom:12 }}>📦</span>
          <p style={{ fontSize:15,color:T.grayText,marginBottom:16 }}>No products yet. Start by adding your first listing!</p>
          <Btn onClick={openAdd}><Plus size={14}/> Add Your First Product</Btn>
        </div>
      ) : (
        <div style={{ background:T.white,borderRadius:T.radiusMd,boxShadow:T.shadow,overflow:"hidden" }}>
          <table style={{ width:"100%",borderCollapse:"collapse",fontSize:13 }}>
            <thead>
              <tr style={{ background:T.grayLight,borderBottom:`2px solid ${T.border}` }}>
                {["Product","Category","Price","Stock","Sold","Status","Actions"].map(h=>(
                  <th key={h} style={{ textAlign:"left",padding:"12px 16px",fontSize:12,color:T.grayText,fontWeight:600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sellerProducts.map(p=>(
                <tr key={p.id} style={{ borderBottom:`1px solid ${T.grayLight}` }}
                  onMouseEnter={e=>e.currentTarget.style.background=T.grayLight}
                  onMouseLeave={e=>e.currentTarget.style.background="none"}>
                  <td style={{ padding:"12px 16px" }}>
                    <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                      <img src={p.img} style={{ width:44,height:44,objectFit:"cover",borderRadius:T.radius,border:`1px solid ${T.border}`,flexShrink:0 }}/>
                      <div>
                        <p style={{ fontWeight:600,marginBottom:2,maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{p.name}</p>
                        <p style={{ fontSize:11,color:T.grayText }}>{p.colors.slice(0,2).join(", ")}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"12px 16px",color:T.grayText }}>{p.category}</td>
                  <td style={{ padding:"12px 16px",fontWeight:700,color:T.orange }}>${p.price.toFixed(2)}</td>
                  <td style={{ padding:"12px 16px" }}>
                    <span style={{ color:p.stock<10?T.red:T.text,fontWeight:p.stock<10?700:400 }}>{p.stock}</span>
                  </td>
                  <td style={{ padding:"12px 16px",color:T.grayText }}>{p.sold}</td>
                  <td style={{ padding:"12px 16px" }}>
                    <span style={{ fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:10,background:`${T.green}20`,color:T.green }}>Active</span>
                  </td>
                  <td style={{ padding:"12px 16px" }}>
                    <div style={{ display:"flex",gap:8 }}>
                      <button onClick={()=>openEdit(p)} style={{ background:"none",border:`1px solid ${T.border}`,borderRadius:T.radius,padding:"4px 10px",cursor:"pointer",fontSize:12,color:T.text,fontFamily:"inherit",display:"flex",alignItems:"center",gap:4 }}>
                        <Edit2 size={12}/> Edit
                      </button>
                      <button onClick={()=>setDelConfirm(p.id)} style={{ background:"none",border:`1px solid ${T.red}40`,borderRadius:T.radius,padding:"4px 10px",cursor:"pointer",fontSize:12,color:T.red,fontFamily:"inherit" }}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* delete confirm modal */}
      {delConfirm && (
        <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999 }}>
          <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"28px 24px",maxWidth:360,width:"90%",textAlign:"center",boxShadow:T.shadowLg }}>
            <div style={{ width:52,height:52,background:"#FFF3E0",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px" }}>
              <AlertTriangle size={26} color="#FF9800"/>
            </div>
            <h3 style={{ fontSize:16,fontWeight:700,marginBottom:8 }}>Delete Product?</h3>
            <p style={{ fontSize:13,color:T.grayText,marginBottom:20 }}>This product will be removed from the marketplace. This action cannot be undone.</p>
            <div style={{ display:"flex",gap:10,justifyContent:"center" }}>
              <Btn variant="ghost" onClick={()=>setDelConfirm(null)}>Cancel</Btn>
              <Btn variant="danger" onClick={()=>confirmDelete(delConfirm)}>Yes, Delete</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── SELLER ORDERS PAGE ───────────────────────────────────────
const SellerOrdersPage = ({ orders, setOrders }) => {
  const updateStatus = (id, status) => {
    // PUT /api/seller/orders/:id
    setOrders(list => list.map(o => o.id===id ? {...o, status} : o));
  };
  const statuses = ["Pending","Processing","Shipped","Delivered","Cancelled"];

  return (
    <div style={{ padding:24 }}>
      <div style={{ marginBottom:20 }}>
        <h2 style={{ fontSize:18, fontWeight:700 }}>My Orders</h2>
        <p style={{ fontSize:13, color:T.grayText }}>Manage and update order statuses for your customers.</p>
      </div>
      {orders.length===0 ? (
        <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"60px 20px",textAlign:"center",boxShadow:T.shadow }}>
          <Package size={48} color={T.border} style={{ margin:"0 auto 14px", display:"block" }}/>
          <p style={{ color:T.grayText, fontSize:14 }}>No orders yet. When buyers purchase your products, orders will appear here.</p>
        </div>
      ) : (
        <div style={{ background:T.white,borderRadius:T.radiusMd,boxShadow:T.shadow,overflow:"hidden" }}>
          <table style={{ width:"100%",borderCollapse:"collapse",fontSize:13 }}>
            <thead>
              <tr style={{ background:T.grayLight,borderBottom:`2px solid ${T.border}` }}>
                {["Order ID","Product","Customer","Amount","Status","Action"].map(h=>(
                  <th key={h} style={{ textAlign:"left",padding:"12px 16px",fontSize:12,color:T.grayText,fontWeight:600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map(o=>(
                <tr key={o.id} style={{ borderBottom:`1px solid ${T.grayLight}` }}
                  onMouseEnter={e=>e.currentTarget.style.background=T.grayLight}
                  onMouseLeave={e=>e.currentTarget.style.background="none"}>
                  <td style={{ padding:"12px 16px",color:T.grayText,fontFamily:"monospace",fontSize:12 }}>{o.id}</td>
                  <td style={{ padding:"12px 16px",fontWeight:500 }}>{o.product}</td>
                  <td style={{ padding:"12px 16px" }}>{o.customer}</td>
                  <td style={{ padding:"12px 16px",fontWeight:700,color:T.orange }}>${o.amount.toFixed(2)}</td>
                  <td style={{ padding:"12px 16px" }}>
                    <span style={{ fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:10,background:o.status==="Shipped"?`${T.green}20`:o.status==="Pending"?`${T.orange}20`:o.status==="Delivered"?`${T.blue}20`:`${T.red}20`, color:o.status==="Shipped"?T.green:o.status==="Pending"?T.orange:o.status==="Delivered"?T.blue:T.red }}>
                      {o.status}
                    </span>
                  </td>
                  <td style={{ padding:"12px 16px" }}>
                    <select value={o.status} onChange={e=>updateStatus(o.id,e.target.value)}
                      style={{ border:`1.5px solid ${T.border}`,borderRadius:T.radius,padding:"5px 10px",fontSize:12,cursor:"pointer",outline:"none",fontFamily:"inherit" }}>
                      {statuses.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ─── SELLER PLACEHOLDER SECTIONS ─────────────────────────────
const SellerPlaceholder = ({ title, icon }) => (
  <div style={{ padding:24 }}>
    <h2 style={{ fontSize:18, fontWeight:700, marginBottom:6 }}>{icon} {title}</h2>
    <p style={{ fontSize:13, color:T.grayText, marginBottom:24 }}>This section is ready for backend implementation.</p>
    <div style={{ background:T.white,borderRadius:T.radiusMd,padding:"60px 20px",textAlign:"center",boxShadow:T.shadow }}>
      <span style={{ fontSize:48, display:"block", marginBottom:14 }}>{icon}</span>
      <p style={{ fontSize:15, color:T.grayText }}>Connect your backend API to populate {title}.</p>
    </div>
  </div>
);

// ─── SELLER DASHBOARD WRAPPER ─────────────────────────────────
const SellerPortal = ({ seller, onLogout, sellerProducts, setSellerProducts, onGlobalProductsChange, orders, setOrders, showToast }) => {
  const [section, setSection] = useState("dashboard");

  const content = {
    "dashboard":   <SellerDashboard seller={seller} orders={orders} sellerProducts={sellerProducts}/>,
    "products":    <ProductManagement sellerProducts={sellerProducts} setSellerProducts={setSellerProducts} seller={seller} onGlobalProductsChange={onGlobalProductsChange} showToast={showToast}/>,
    "orders":      <SellerOrdersPage orders={orders} setOrders={setOrders}/>,
    "sales":       <SellerPlaceholder title="My Sales" icon="💰"/>,
    "marketing":   <SellerPlaceholder title="Marketing Tools" icon="📢"/>,
    "analytics":   <SellerPlaceholder title="Analytics" icon="📊"/>,
    "payments":    <SellerPlaceholder title="Payments" icon="💳"/>,
    "settings":    <SellerPlaceholder title="Settings" icon="⚙️"/>,
    "shop-profile":<SellerPlaceholder title="Shop Profile" icon="🏪"/>,
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh", width:"100%", background:T.bg }}>
      <SellerHeader seller={seller} onLogout={onLogout}/>
      <div style={{ display:"flex", flex:1 }}>
        <SellerSidebar active={section} setActive={setSection}/>
        <main style={{ flex:1, overflowY:"auto" }}>
          {content[section] || <SellerPlaceholder title="Coming Soon" icon="🔧"/>}
        </main>
      </div>
    </div>
  );
};


// ═══════════════════════════════════════════════════════════════
// ROOT APP — buyer + seller unified
// ═══════════════════════════════════════════════════════════════
export default function App() {
  // ── shared / global state ───────────────────────────────────
  const [page,    setPage]    = useState("auth");   // auth | dashboard | product | cart | account | seller-auth | seller
  const [user,    setUser]    = useState(null);
  const [seller,  setSeller]  = useState(null);
  const [product, setProduct] = useState(null);
  const [cart,    setCart]    = useState([]);
  const [toast,   setToast]   = useState(null);
  const [order,   setOrder]   = useState(null);

  // ── global product pool (buyer + seller share this) ─────────
  const [allProducts, setAllProducts] = useState(MOCK_PRODUCTS);

  // ── seller-specific state ───────────────────────────────────
  const [sellerProducts, setSellerProducts] = useState([]);
  const [sellerOrders,   setSellerOrders]   = useState([]);

  const showToast = (msg, type="success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigate = dest => setPage(dest);

  // ── buyer auth ───────────────────────────────────────────────
  const handleLogin  = u  => { setUser(u); setPage("dashboard"); };
  const handleLogout = () => { setUser(null); setCart([]); setPage("auth"); };

  // ── seller auth ──────────────────────────────────────────────
  const handleSellerLogin  = s  => { setSeller(s); setPage("seller"); };
  const handleSellerLogout = () => { setSeller(null); setPage("auth"); };

  // ── SELLER CRUD → syncs into global product pool ─────────────
  // When seller adds/updates/deletes a product, allProducts updates
  // so buyers instantly see the change on the dashboard.
  const handleGlobalProductsChange = (action, payload) => {
    if (action === "add") {
      setAllProducts(prev => [...prev, payload]);
    } else if (action === "update") {
      setAllProducts(prev => prev.map(p => p.id === payload.id ? payload : p));
    } else if (action === "delete") {
      setAllProducts(prev => prev.filter(p => p.id !== payload.id));
    }
  };

  // ── buyer places order → appears in seller's orders ──────────
  const checkout = async () => {
    const res = await api.checkout(cart); // POST /api/orders
    if (res.success) {
      // push each cart item as a seller order
      const newOrders = cart.map(item => ({
        id:       `ORD-${Date.now()}-${item.id}`,
        product:  item.name,
        customer: user?.name || "Guest",
        amount:   item.price * item.qty,
        status:   "Pending",
        sellerId: null, // backend will resolve seller by product
      }));
      setSellerOrders(prev => [...prev, ...newOrders]);
      clearCart();
      setOrder(res.orderId);
    }
  };

  // ── cart helpers ─────────────────────────────────────────────
  const addToCart = (prod, qty=1, color="") => {
    setCart(prev => {
      const key = `${prod.id}-${color}`;
      const ex  = prev.find(i => `${i.id}-${i.color}` === key);
      if (ex) return prev.map(i => `${i.id}-${i.color}` === key ? {...i, qty: i.qty+qty} : i);
      return [...prev, { ...prod, qty, color }];
    });
    showToast(`"${prod.name}" added to cart!`);
  };

  const buyNow     = (prod, qty, color) => { addToCart(prod, qty, color); setPage("cart"); };
  const updateQty  = (id, color, qty)   => { if (qty<=0) { removeItem(id,color); return; } setCart(prev => prev.map(i => i.id===id&&i.color===color ? {...i,qty} : i)); };
  const removeItem = (id, color)        => setCart(prev => prev.filter(i => !(i.id===id && i.color===color)));
  const clearCart  = ()                 => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html, body, #root { width:100%; min-height:100vh; }
        body { font-family:'Plus Jakarta Sans',sans-serif; background:#F5F5F5; color:#212121; -webkit-font-smoothing:antialiased; }
        @keyframes fadeUp  { from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes scaleIn { from{transform:scale(.92);opacity:0}        to{transform:scale(1);opacity:1} }
      `}</style>

      {/* buyer header — hidden on auth pages and seller pages */}
      {page!=="auth" && page!=="seller-auth" && page!=="seller" && (
        <Header user={user} cartCount={cartCount} navigate={navigate}/>
      )}

      {/* ── BUYER PAGES ── */}
      {page==="auth" && (
        <AuthPage
          onLogin={handleLogin}
          onGoToSeller={() => setPage("seller-auth")}
        />
      )}
      {page==="dashboard" && (
        <Dashboard
          products={allProducts}
          onProductClick={p=>{ setProduct(p); setPage("product"); }}
        />
      )}
      {page==="product" && (
        <ProductDetail product={product} onAddToCart={addToCart} onBuyNow={buyNow} navigate={navigate}/>
      )}
      {page==="cart" && (
        <CartPage cart={cart} onUpdateQty={updateQty} onRemove={removeItem} onClearCart={clearCart} onCheckout={checkout} navigate={navigate}/>
      )}
      {page==="account" && (
        <AccountPage user={user} onUpdate={u=>setUser(u)} onDeleteAccount={handleLogout}/>
      )}

      {/* ── SELLER PAGES ── */}
      {page==="seller-auth" && (
        <SellerAuthPage
          onSellerLogin={handleSellerLogin}
          onBackToBuyer={() => setPage("auth")}
        />
      )}
      {page==="seller" && seller && (
        <SellerPortal
          seller={seller}
          onLogout={handleSellerLogout}
          sellerProducts={sellerProducts}
          setSellerProducts={setSellerProducts}
          onGlobalProductsChange={handleGlobalProductsChange}
          orders={sellerOrders}
          setOrders={setSellerOrders}
          showToast={showToast}
        />
      )}

      {/* ── GLOBAL OVERLAYS ── */}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
      {order && <OrderModal orderId={order} onClose={()=>{ setOrder(null); setPage("dashboard"); }}/>}
    </>
  );
}