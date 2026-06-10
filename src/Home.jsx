import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, ChevronRight, Star, Truck, Shield, Headphones, Heart, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

const C = {
  green:     '#1A3A28',
  greenDeep: '#0F2418',
  gold:      '#C9A84C',
  goldLight: '#E2C97E',
  bg:        '#F7F4EE',
  surface:   '#EEE9DE',
  dark:      '#1C1A17',
  muted:     '#6B6457',
  divider:   '#DDD5C5',
  white:     '#FDFCF9',
};

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  window.addEventListener('resize', handleResize);

  return () => window.removeEventListener('resize', handleResize);
}, []);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setCurrentSlide(p => (p + 1) % 3), 5500);
    return () => clearInterval(t);
  }, []);

  const slides = [
    { sub:"Premium Abaya & Hijab Collection", title:"Elegance in Every Thread",   desc:"Handcrafted abayas for the modern modest woman — delivered across India.", cta:"Shop Collection" },
    { sub:"New Summer Arrivals",               title:"Modesty Meets Luxury",       desc:"Lightweight, breathable fabrics with intricate embroidery for the season.", cta:"Explore Arrivals" },
    { sub:"Perfumes, Purses & Accessories",    title:"Complete Your Look",         desc:"Curated accessories to complement your grace and style.",                    cta:"View Accessories" },
  ];

  const categories = [
    { name:"Premium Abayas",  count:"120+ Designs",   image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO8e86S7MXTZrR0Ae2gAlESQtJeUV6fSY_ag&s" },
    { name:"Designer Hijabs", count:"80+ Styles",     image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgqbOJV5Drxee56VEji4yxRmnHCAlPUgquIA&s" },
    { name:"Luxury Perfumes", count:"25+ Fragrances", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy7BF3r6PdeVqQM-Cr_immQG1qjOX6ACXLyg&s" },
    { name:"Elegant Purses",  count:"50+ Designs",    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK7Fre9jf9XwE2UskUoQtTS3sh4tmV45xOWQ&sp" },
  ];

  const products = [
    { id:1, name:"Midnight Black Embroidered Abaya", price:"₹4,500", orig:"₹5,200", badge:"Bestseller", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMc1ZqjsZQILECQiPgTsUXiTVsyiKeMqNnqA&s" },
    { id:2, name:"Royal Blue Nida Abaya",            price:"₹3,800", orig:"₹4,200", badge:"New",        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-DrIwau29IUdiV-MqF2EhHYBoI0e0eLU8aQ&s" },
    { id:3, name:"Gold Embellished Party Wear",      price:"₹6,200", orig:"₹7,000", badge:"Premium",    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh6h8xsePX99aTTfC-GmkgKF4PKWV9AQZIgg&s" },
    { id:4, name:"Soft Peach Daily Wear Abaya",      price:"₹2,900", orig:"₹3,400", badge:"Sale",       image:"https://ynfonline.com/images/product/2026/06/keevaa-exporter-kesh131-1102-fancy-abaya-2026-06-03_13_39_10.jpeg" },
    { id:5, name:"Premium Niqab Set — 3 Pieces",     price:"₹1,800", orig:"₹2,200", badge:"Popular",    image:"https://ynfonline.com/images/product/2026/06/keevaa-exporter-kesh133-e-461-fancy-abaya-2026-06-03_12_46_45.jpeg" },
    { id:6, name:"Black Lace Detail Abaya",          price:"₹5,100", orig:"₹5,800", badge:"Trending",   image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYmxHiUAKnlGJHPskLeKyc3uatBqQdU6Zc3Q&s" },
    { id:7, name:"Luxury Oud Perfume",               price:"₹2,400", orig:"₹2,800", badge:"New",        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd5VHPPP7w6cYMU7t5K364PpQWlDBu1j1zcw&s" },
    { id:8, name:"Designer Clutch Purse",            price:"₹1,500", orig:"₹1,900", badge:"Sale",       image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCuGCeiTWlgwNzRPRJW6fi5pxumj2xO4cPHw&s" },
  ];

  const testimonials = [
    { name:"Ayesha K.",  loc:"Mumbai",    text:"The quality of abayas from Quba Collection is unmatched. I've been ordering for 2 years now!", stars:5 },
    { name:"Fatima S.",  loc:"Bangalore", text:"Best customer service and the embroidery work is absolutely beautiful. Highly recommended!",   stars:5 },
    { name:"Zara H.",    loc:"Delhi",     text:"Love their perfume collection! The oud fragrance lasts all day. Fast shipping too.",             stars:5 },
  ];

  const features = [
    { icon:Truck,      title:"All India Delivery", desc:"Free shipping on orders above ₹999" },
    { icon:Shield,     title:"Premium Quality",    desc:"Handcrafted with finest fabrics"    },
    { icon:Headphones, title:"24/7 Support",       desc:"WhatsApp support available"         },
    { icon:Heart,      title:"Made with Love",     desc:"Every piece is quality checked"     },
  ];

  const savePct = (orig, price) =>
    Math.round(((parseInt(orig.replace(/\D/g,'')) - parseInt(price.replace(/\D/g,''))) /
      parseInt(orig.replace(/\D/g,''))) * 100);

  return (
    <div style={{ backgroundColor:C.bg, color:C.dark, fontFamily:"'Segoe UI',system-ui,sans-serif" }}>

      {/* Announcement Bar */}
      <div style={{ backgroundColor:C.green, color:C.goldLight, fontSize:'11px', padding:'8px 16px', textAlign:'center', letterSpacing:'0.1em', fontWeight:600 }}>
        ✦ Free Shipping on Orders Above ₹999 &nbsp;|&nbsp; WhatsApp: +91 93275 05165 &nbsp;|&nbsp; All India Delivery ✦
      </div>

      {/* Navbar */}
      <nav style={{ position:'fixed', top:32, width:'100%', zIndex:50, backgroundColor:scrolled?'rgba(247,244,238,0.97)':'transparent', backdropFilter:scrolled?'blur(14px)':'none', borderBottom:scrolled?`1px solid ${C.divider}`:'none', transition:'all 0.3s ease' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 40px', display:'flex', alignItems:'center', justifyContent:'space-between', height:72 }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:40, height:40, borderRadius:'50%', backgroundColor:C.green, display:'flex', alignItems:'center', justifyContent:'center', border:`2px solid ${C.gold}` }}>
              <span style={{ color:C.gold, fontWeight:800, fontSize:16 }}>Q</span>
            </div>
            <div>
              <div style={{ fontSize:18, fontWeight:800, letterSpacing:'0.2em', color:scrolled?C.dark:C.white, lineHeight:1.1 }}>QUBA</div>
              <div style={{ fontSize:9, letterSpacing:'0.35em', color:C.gold, marginTop:1 }}>COLLECTION</div>
            </div>
          </div>

          <div className="hidden md:flex" style={{ gap:28, alignItems:'center' }}>
            {['Home','Abayas','Hijabs','Perfumes','Purses','New Arrivals','Sale'].map(item => (
              <a key={item} href="#" style={{ fontSize:11, letterSpacing:'0.15em', fontWeight:600, textTransform:'uppercase', color:scrolled?C.muted:'rgba(247,244,238,0.75)', textDecoration:'none', transition:'color 0.2s' }}
                onMouseEnter={e=>e.target.style.color=C.gold}
                onMouseLeave={e=>e.target.style.color=scrolled?C.muted:'rgba(247,244,238,0.75)'}
              >{item}</a>
            ))}
          </div>

          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <button style={{ padding:8, color:scrolled?C.muted:'rgba(247,244,238,0.8)', background:'none', border:'none', cursor:'pointer' }}><Search size={18}/></button>
            <button style={{ padding:8, color:scrolled?C.muted:'rgba(247,244,238,0.8)', background:'none', border:'none', cursor:'pointer', position:'relative' }}>
              <ShoppingBag size={18}/>
              <span style={{ position:'absolute', top:2, right:2, width:16, height:16, borderRadius:'50%', backgroundColor:C.gold, color:C.dark, fontSize:9, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800 }}>3</span>
            </button>
            <button className="md:hidden" onClick={()=>setIsMenuOpen(!isMenuOpen)} style={{ padding:8, background:'none', border:'none', cursor:'pointer', color:scrolled?C.dark:C.white }}>
              {isMenuOpen?<X size={20}/>:<Menu size={20}/>}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div style={{ backgroundColor:C.white, borderTop:`1px solid ${C.divider}` }}>
            <div style={{ padding:'16px 24px' }}>
              {['Home','Abayas','Hijabs','Perfumes','Purses','New Arrivals','Sale'].map(item=>(
                <a key={item} href="#" style={{ display:'block', padding:'12px 0', fontSize:14, color:C.muted, borderBottom:`1px solid ${C.divider}`, textDecoration:'none' }}>{item}</a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section style={{ position:'relative', height:'100vh', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', backgroundColor:C.greenDeep }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:`radial-gradient(circle at 20% 80%, rgba(201,168,76,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(26,58,40,0.5) 0%, transparent 50%)` }}/>
        <div style={{ position:'absolute', left:'7%', top:'18%', width:1, height:'64%', backgroundColor:C.gold, opacity:0.25 }}/>
        <div style={{ position:'absolute', right:'7%', top:'18%', width:1, height:'64%', backgroundColor:C.gold, opacity:0.25 }}/>
        <div style={{ position:'relative', zIndex:10, textAlign:'center', maxWidth:800, padding:'0 24px' }}>
          <p style={{ fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase', color:C.gold, marginBottom:20, fontWeight:600 }}>{slides[currentSlide].sub}</p>
          <h1 style={{ fontSize:'clamp(40px,7vw,80px)', fontWeight:800, lineHeight:1.1, marginBottom:24, color:C.white }}>
            {slides[currentSlide].title.split(' ').map((w,i)=>(
              <span key={i} style={{ color:i%2===0?C.white:C.gold }}>{w} </span>
            ))}
          </h1>
          <p style={{ fontSize:15, color:'rgba(253,252,249,0.6)', maxWidth:500, margin:'0 auto 36px', lineHeight:1.7 }}>{slides[currentSlide].desc}</p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <button style={{ backgroundColor:C.gold, color:C.greenDeep, padding:'14px 32px', borderRadius:40, fontWeight:700, fontSize:13, letterSpacing:'0.1em', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:8 }}
              onMouseEnter={e=>{e.currentTarget.style.backgroundColor=C.goldLight;e.currentTarget.style.transform='scale(1.04)';}}
              onMouseLeave={e=>{e.currentTarget.style.backgroundColor=C.gold;e.currentTarget.style.transform='scale(1)';}}
            >{slides[currentSlide].cta} <ArrowRight size={15}/></button>
            <button style={{ backgroundColor:'transparent', color:C.white, padding:'14px 32px', borderRadius:40, fontWeight:600, fontSize:13, letterSpacing:'0.1em', border:'1px solid rgba(253,252,249,0.25)', cursor:'pointer' }}
              onMouseEnter={e=>e.currentTarget.style.borderColor=C.gold}
              onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(253,252,249,0.25)'}
            >View Catalog</button>
          </div>
        </div>
        <div style={{ position:'absolute', bottom:36, left:'50%', transform:'translateX(-50%)', display:'flex', gap:8 }}>
          {slides.map((_,i)=>(
            <button key={i} onClick={()=>setCurrentSlide(i)} style={{ height:3, borderRadius:2, border:'none', cursor:'pointer', backgroundColor:i===currentSlide?C.gold:'rgba(253,252,249,0.25)', width:i===currentSlide?28:10, transition:'all 0.3s' }}/>
          ))}
        </div>
      </section>

      {/* Features Strip */}
      <section style={{ backgroundColor:C.green, padding:'36px 24px', borderBottom:'1px solid rgba(201,168,76,0.2)' }}>
      <div
  style={{
    maxWidth: 1280,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: isMobile
      ? 'repeat(1,1fr)'
      : 'repeat(auto-fit,minmax(200px,1fr))',
    gridTemplateRows: isMobile ? 'auto auto' : undefined,
    gap: isMobile ? 12 : 24,
  }}
>
          {features.map((f,i)=>(
            <div key={i} style={{ display:'flex', alignItems:'center', gap:14 }}>
              <div style={{ width:44, height:44, borderRadius:'50%', backgroundColor:'rgba(201,168,76,0.12)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <f.icon size={18} style={{ color:C.gold }}/>
              </div>
              <div>
                <div style={{ fontWeight:700, fontSize:13, color:C.white }}>{f.title}</div>
                <div style={{ fontSize:11, color:'rgba(253,252,249,0.5)', marginTop:2 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories — Hekayeeh asymmetric grid */}
      <section style={{ padding:'80px 24px', backgroundColor:C.bg }}>
        <div style={{ maxWidth:1280, margin:'0 auto' }}>
          <div style={{ marginBottom:52 }}>
            <p style={{ fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase', color:C.gold, fontWeight:600, marginBottom:10 }}>Browse Collection</p>
            <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
              <h2 style={{ fontSize:'clamp(28px,4vw,44px)', fontWeight:800, color:C.dark, lineHeight:1.1 }}>Shop by Category</h2>
              <a href="#" style={{ fontSize:12, color:C.gold, letterSpacing:'0.1em', textDecoration:'none', display:'flex', alignItems:'center', gap:4, fontWeight:600 }}>View All <ChevronRight size={14}/></a>
            </div>
            <div style={{ width:48, height:2, backgroundColor:C.gold, marginTop:14 }}/>
          </div>
<div
  style={{
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(2,1fr)',
    gap: 12,
  }}
>
            {/* Tall left card */}
           <div
  style={{
    gridRow: isMobile ? 'auto' : '1/3',
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
    cursor: 'pointer',
    height: isMobile ? 320 : 580,
  }}
>
              <img src={categories[0].image} alt={categories[0].name} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.7s ease' }}
                onMouseEnter={e=>e.target.style.transform='scale(1.06)'}
                onMouseLeave={e=>e.target.style.transform='scale(1)'}
              />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(15,36,24,0.9) 0%, rgba(15,36,24,0.2) 50%, transparent 100%)' }}/>
              <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:32 }}>
                <p style={{ fontSize:10, letterSpacing:'0.3em', color:C.gold, marginBottom:6, textTransform:'uppercase' }}>{categories[0].count}</p>
                <h3 style={{ fontSize:26, fontWeight:800, color:C.white, marginBottom:10 }}>{categories[0].name}</h3>
                <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'rgba(253,252,249,0.6)' }}>Explore <ChevronRight size={13}/></div>
              </div>
            </div>
            {/* Right top */}
            <div style={{ position:'relative', borderRadius:16, overflow:'hidden', cursor:'pointer', height:280 }}>
              <img src={categories[1].image} alt={categories[1].name} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.7s ease' }}
                onMouseEnter={e=>e.target.style.transform='scale(1.06)'}
                onMouseLeave={e=>e.target.style.transform='scale(1)'}
              />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(15,36,24,0.85) 0%, transparent 60%)' }}/>
              <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:20 }}>
                <p style={{ fontSize:9, letterSpacing:'0.3em', color:C.gold, marginBottom:4, textTransform:'uppercase' }}>{categories[1].count}</p>
                <h3 style={{ fontSize:18, fontWeight:800, color:C.white }}>{categories[1].name}</h3>
              </div>
            </div>
            {/* Right bottom 2-col */}
<div
  style={{
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
    gap: 12,
    height: isMobile ? 'auto' : 288,
  }}
>
              {[categories[2],categories[3]].map((cat,i)=>(
                <div key={i} style={{ position:'relative', borderRadius:14, overflow:'hidden', cursor:'pointer' }}>
                  <img src={cat.image} alt={cat.name} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.7s ease' }}
                    onMouseEnter={e=>e.target.style.transform='scale(1.06)'}
                    onMouseLeave={e=>e.target.style.transform='scale(1)'}
                  />
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(15,36,24,0.9) 0%, transparent 60%)' }}/>
                  <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:16 }}>
                    <p style={{ fontSize:8, letterSpacing:'0.25em', color:C.gold, marginBottom:3, textTransform:'uppercase' }}>{cat.count}</p>
                    <h3 style={{ fontSize:13, fontWeight:800, color:C.white }}>{cat.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding:'80px 24px', backgroundColor:C.surface }}>
        <div style={{ maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:52, flexWrap:'wrap', gap:12 }}>
            <div>
              <p style={{ fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase', color:C.gold, fontWeight:600, marginBottom:10 }}>Curated For You</p>
              <h2 style={{ fontSize:'clamp(28px,4vw,44px)', fontWeight:800, color:C.dark }}>Featured Products</h2>
              <div style={{ width:48, height:2, backgroundColor:C.gold, marginTop:14 }}/>
            </div>
            <button style={{ background:'none', border:'none', cursor:'pointer', color:C.gold, fontSize:12, fontWeight:600, display:'flex', alignItems:'center', gap:6, letterSpacing:'0.05em' }}>
              View All <ArrowRight size={14}/>
            </button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:16 }}>
            {products.map(p=>(
              <div key={p.id} style={{ borderRadius:14, overflow:'hidden', backgroundColor:C.white, border:`1px solid ${C.divider}`, transition:'all 0.3s', cursor:'pointer' }}
                onMouseEnter={e=>{e.currentTarget.style.boxShadow=`0 12px 40px rgba(26,58,40,0.12)`;e.currentTarget.style.borderColor=C.gold;}}
                onMouseLeave={e=>{e.currentTarget.style.boxShadow='none';e.currentTarget.style.borderColor=C.divider;}}
              >
                <div style={{ position:'relative', height:280, overflow:'hidden' }}>
                  <img src={p.image} alt={p.name} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s' }}
                    onMouseEnter={e=>e.target.style.transform='scale(1.06)'}
                    onMouseLeave={e=>e.target.style.transform='scale(1)'}
                  />
                  <div style={{ position:'absolute', top:10, left:10 }}>
                    <span style={{ backgroundColor:C.greenDeep, color:C.goldLight, fontSize:9, fontWeight:700, padding:'4px 10px', borderRadius:20, letterSpacing:'0.1em', textTransform:'uppercase' }}>{p.badge}</span>
                  </div>
                  <button style={{ position:'absolute', top:10, right:10, width:32, height:32, borderRadius:'50%', backgroundColor:'rgba(247,244,238,0.92)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <Heart size={14} style={{ color:C.dark }}/>
                  </button>
                </div>
                <div style={{ padding:'14px 16px' }}>
                  <h3 style={{ fontWeight:700, fontSize:13, marginBottom:8, color:C.dark, lineHeight:1.4 }}>{p.name}</h3>
                  <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                    <span style={{ fontWeight:800, fontSize:15, color:C.green }}>{p.price}</span>
                    <span style={{ textDecoration:'line-through', fontSize:11, color:C.muted }}>{p.orig}</span>
                    <span style={{ fontSize:9, fontWeight:700, backgroundColor:'rgba(26,58,40,0.08)', color:C.green, padding:'2px 7px', borderRadius:4 }}>-{savePct(p.orig,p.price)}%</span>
                  </div>
                  <button style={{ marginTop:12, width:'100%', backgroundColor:C.green, color:C.goldLight, padding:'10px', borderRadius:10, fontWeight:700, fontSize:12, border:'none', cursor:'pointer', letterSpacing:'0.05em', transition:'background 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.greenDeep}
                    onMouseLeave={e=>e.currentTarget.style.backgroundColor=C.green}
                  >Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section style={{ backgroundColor:C.green, padding:'80px 24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'10%', left:'5%', width:200, height:200, border:'1px solid rgba(201,168,76,0.1)', borderRadius:'50%' }}/>
        <div style={{ position:'absolute', bottom:'10%', right:'8%', width:300, height:300, border:'1px solid rgba(201,168,76,0.07)', borderRadius:'50%' }}/>
        <div style={{ maxWidth:1280, margin:'0 auto', display:'flex', flexWrap:'wrap', alignItems:'center', gap:48 }}>
          <div style={{ flex:'1 1 320px' }}>
            <p style={{ fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase', color:C.gold, fontWeight:600, marginBottom:16 }}>Limited Time Offer</p>
            <h2 style={{ fontSize:'clamp(32px,5vw,56px)', fontWeight:800, lineHeight:1.15, marginBottom:20, color:C.white }}>
              Summer Collection<br/><span style={{ color:C.gold }}>20% OFF</span>
            </h2>
            <p style={{ fontSize:15, color:'rgba(253,252,249,0.55)', marginBottom:32, maxWidth:420, lineHeight:1.7 }}>
              Discover our breezy, lightweight abayas perfect for the summer. Elegant designs that keep you cool and stylish.
            </p>
            <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
              <button style={{ backgroundColor:C.gold, color:C.greenDeep, padding:'14px 32px', borderRadius:40, fontWeight:700, fontSize:13, letterSpacing:'0.08em', border:'none', cursor:'pointer' }}
                onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.goldLight}
                onMouseLeave={e=>e.currentTarget.style.backgroundColor=C.gold}
              >Shop Now</button>
              <button style={{ backgroundColor:'transparent', color:C.white, padding:'14px 32px', borderRadius:40, fontWeight:600, fontSize:13, border:'1px solid rgba(253,252,249,0.2)', cursor:'pointer' }}>
                View Lookbook
              </button>
            </div>
          </div>
          <div style={{ flex:'1 1 280px', position:'relative', maxWidth:440 }}>
            <div style={{ position:'absolute', inset:-20, backgroundColor:'rgba(201,168,76,0.08)', borderRadius:'50%', filter:'blur(40px)' }}/>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5-7iWtbPvQUBsmk3Izcz4Xy_UZSDFrfm8nw&s" alt="Summer Collection"
              style={{ position:'relative', zIndex:1, width:'100%', borderRadius:20, boxShadow:'0 24px 60px rgba(0,0,0,0.4)', transform:'rotate(2deg)', transition:'transform 0.5s' }}
              onMouseEnter={e=>e.target.style.transform='rotate(0deg)'}
              onMouseLeave={e=>e.target.style.transform='rotate(2deg)'}
            />
            <div style={{ position:'absolute', top:'14%', right:'-6%', zIndex:2, backgroundColor:C.gold, borderRadius:'50%', width:76, height:76, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', boxShadow:'0 8px 24px rgba(0,0,0,0.25)', transform:'rotate(12deg)' }}>
              <span style={{ fontSize:20, fontWeight:900, color:C.greenDeep, lineHeight:1 }}>20%</span>
              <span style={{ fontSize:9, fontWeight:700, color:C.greenDeep }}>OFF</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding:'80px 24px', backgroundColor:C.bg }}>
        <div style={{ maxWidth:1280, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:52 }}>
            <p style={{ fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase', color:C.gold, fontWeight:600, marginBottom:10 }}>Customer Love</p>
            <h2 style={{ fontSize:'clamp(28px,4vw,40px)', fontWeight:800, color:C.dark }}>What Our Customers Say</h2>
            <div style={{ width:48, height:2, backgroundColor:C.gold, margin:'14px auto 0' }}/>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:20 }}>
            {testimonials.map((t,i)=>(
              <div key={i} style={{ backgroundColor:C.white, padding:28, borderRadius:16, border:`1px solid ${C.divider}`, transition:'all 0.3s' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=C.gold;e.currentTarget.style.boxShadow=`0 8px 32px rgba(26,58,40,0.08)`;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=C.divider;e.currentTarget.style.boxShadow='none';}}
              >
                <div style={{ display:'flex', gap:3, marginBottom:16 }}>
                  {[...Array(t.stars)].map((_,si)=><Star key={si} size={14} style={{ color:C.gold, fill:C.gold }}/>)}
                </div>
                <p style={{ fontSize:14, lineHeight:1.7, color:C.muted, marginBottom:20, fontStyle:'italic' }}>"{t.text}"</p>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:40, height:40, borderRadius:'50%', backgroundColor:C.surface, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${C.divider}` }}>
                    <span style={{ fontWeight:800, fontSize:14, color:C.green }}>{t.name[0]}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13, color:C.dark }}>{t.name}</div>
                    <div style={{ fontSize:11, color:C.muted }}>{t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
        <section style={{ padding:'80px 24px', backgroundColor:C.surface }}>
        <div style={{ maxWidth:1280, margin:'0 auto', textAlign:'center' }}>
          <p style={{ fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase', color:C.gold, fontWeight:600, marginBottom:10 }}>Follow Us</p>
          <h2 style={{ fontSize:'clamp(24px,4vw,38px)', fontWeight:800, color:C.dark, marginBottom:8 }}>@quba_collection_01</h2>
          <p style={{ fontSize:13, color:C.muted, marginBottom:40 }}>Follow for latest arrivals and exclusive offers</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:6 }}>
            {[
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ85Uit1zsfzAp_B_cpUfI2ZSnVBoKxBErdSQ&s',
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz_dRhAFUuu-XBYn8UpfBCjg80Q5unjnD6Lw&s',
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS60RzG1vc5nwItV1_8aS9sUVc01MvokS-CA&s',
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-xBlFQs7rgB2ol4BuKiWMtfDQIpyQpwSa-Q&s',
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl3w61PFZ4v2OeMoPYnZP_qsOgPlINZWrwQA&s',
              'https://dopamineshop.in/cdn/shop/files/PGP3740_copy_11zon.webp?v=1731650398'
            ].map((url,i)=>(
              <div key={i} style={{ aspectRatio:'1', borderRadius:10, overflow:'hidden', position:'relative', cursor:'pointer' }}
                onMouseEnter={e=>{e.currentTarget.querySelector('.ov').style.opacity=1;}}
                onMouseLeave={e=>{e.currentTarget.querySelector('.ov').style.opacity=0;}}
              >
                <img src={url} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
                <div className="ov" style={{ position:'absolute', inset:0, backgroundColor:'rgba(15,36,24,0.6)', display:'flex', alignItems:'center', justifyContent:'center', opacity:0, transition:'opacity 0.3s' }}>
                  <FaInstagram style={{ fontSize:24, color:C.white }}/>
                </div>
              </div>
            ))}
          </div>
          <button style={{ marginTop:32, display:'inline-flex', alignItems:'center', gap:8, backgroundColor:C.green, color:C.goldLight, padding:'13px 28px', borderRadius:40, fontWeight:700, fontSize:13, letterSpacing:'0.08em', border:'none', cursor:'pointer' }}
            onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.greenDeep}
            onMouseLeave={e=>e.currentTarget.style.backgroundColor=C.green}
          >
            <FaInstagram style={{ fontSize:16 }}/> Follow on Instagram
          </button>
        </div>
      </section>
      {/* WhatsApp CTA */}
      <section style={{ padding:'60px 24px', backgroundColor:C.green, textAlign:'center' }}>
        <p style={{ fontSize:10, letterSpacing:'0.4em', textTransform:'uppercase', color:C.gold, fontWeight:600, marginBottom:12 }}>Order Directly</p>
        <h2 style={{ fontSize:'clamp(22px,3.5vw,36px)', fontWeight:800, color:C.white, marginBottom:10 }}>Order on WhatsApp</h2>
        <p style={{ fontSize:13, color:'rgba(253,252,249,0.55)', marginBottom:28 }}>Get personalized assistance and place your order directly via WhatsApp</p>
        <a href="https://wa.me/919327505165" style={{ display:'inline-flex', alignItems:'center', gap:10, backgroundColor:'#25D366', color:'#fff', padding:'14px 32px', borderRadius:40, fontWeight:700, fontSize:14, textDecoration:'none', letterSpacing:'0.05em' }}>
          <FaWhatsapp style={{ fontSize:20 }}/> Chat on WhatsApp
        </a>
      </section>

      {/* Newsletter */}
      <section style={{ padding:'70px 24px', backgroundColor:C.greenDeep }}>
        <div style={{ maxWidth:520, margin:'0 auto', textAlign:'center' }}>
          <h2 style={{ fontSize:'clamp(22px,3.5vw,34px)', fontWeight:800, color:C.white, marginBottom:8 }}>Join the Quba Family</h2>
          <p style={{ fontSize:13, color:'rgba(253,252,249,0.45)', marginBottom:28 }}>Subscribe for exclusive offers, new arrivals, and styling tips</p>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            <input type="email" placeholder="Enter your email address"
              style={{ flex:1, minWidth:200, backgroundColor:'rgba(253,252,249,0.07)', border:`1px solid rgba(201,168,76,0.25)`, borderRadius:40, padding:'13px 20px', color:C.white, fontSize:13, outline:'none' }}
            />
            <button style={{ backgroundColor:C.gold, color:C.greenDeep, padding:'13px 24px', borderRadius:40, fontWeight:700, fontSize:13, border:'none', cursor:'pointer', whiteSpace:'nowrap' }}
              onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.goldLight}
              onMouseLeave={e=>e.currentTarget.style.backgroundColor=C.gold}
            >Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor:C.bg, borderTop:`1px solid ${C.divider}`, padding:'60px 24px 28px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:40, marginBottom:48 }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
                <div style={{ width:36, height:36, borderRadius:'50%', backgroundColor:C.green, display:'flex', alignItems:'center', justifyContent:'center', border:`2px solid ${C.gold}` }}>
                  <span style={{ color:C.gold, fontWeight:800, fontSize:14 }}>Q</span>
                </div>
                <div>
                  <div style={{ fontSize:15, fontWeight:800, letterSpacing:'0.2em', color:C.dark }}>QUBA</div>
                  <div style={{ fontSize:8, letterSpacing:'0.3em', color:C.gold, marginTop:1 }}>COLLECTION</div>
                </div>
              </div>
              <p style={{ fontSize:13, lineHeight:1.7, color:C.muted, marginBottom:20 }}>
                Premium abaya, hijab, perfume and purse brand based in Surat, Gujarat. Delivering elegance across India since 2020.
              </p>
              <div style={{ display:'flex', gap:10 }}>
                {[FaInstagram,FaWhatsapp].map((Icon,i)=>(
                  <a key={i} href="#" style={{ width:36, height:36, borderRadius:'50%', backgroundColor:C.surface, border:`1px solid ${C.divider}`, display:'flex', alignItems:'center', justifyContent:'center', color:C.green, textDecoration:'none', transition:'all 0.2s' }}
                    onMouseEnter={e=>{e.currentTarget.style.backgroundColor=C.green;e.currentTarget.style.color=C.goldLight;}}
                    onMouseLeave={e=>{e.currentTarget.style.backgroundColor=C.surface;e.currentTarget.style.color=C.green;}}
                  >
                    <Icon style={{ fontSize:15 }}/>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontSize:11, fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', color:C.dark, marginBottom:20 }}>Quick Links</h4>
              <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:10 }}>
                {['About Us','Shop Abayas','New Arrivals','Sale','Track Order','Return Policy'].map(l=>(
                  <li key={l}><a href="#" style={{ fontSize:13, color:C.muted, textDecoration:'none' }}
                    onMouseEnter={e=>e.target.style.color=C.gold}
                    onMouseLeave={e=>e.target.style.color=C.muted}
                  >{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize:11, fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', color:C.dark, marginBottom:20 }}>Categories</h4>
              <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:10 }}>
                {['Premium Abayas','Designer Hijabs','Luxury Perfumes','Elegant Purses','Gift Hampers','Accessories'].map(l=>(
                  <li key={l}><a href="#" style={{ fontSize:13, color:C.muted, textDecoration:'none' }}
                    onMouseEnter={e=>e.target.style.color=C.gold}
                    onMouseLeave={e=>e.target.style.color=C.muted}
                  >{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize:11, fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', color:C.dark, marginBottom:20 }}>Contact Us</h4>
              <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:14 }}>
                <li style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                  <MapPin size={14} style={{ color:C.gold, flexShrink:0, marginTop:2 }}/>
                  <span style={{ fontSize:12, color:C.muted, lineHeight:1.6 }}>Shop No 103, Opposite Syndicate Samosa, Moti Begumwadi, Salabatpura, Surat, Gujarat 395003</span>
                </li>
                <li style={{ display:'flex', gap:10, alignItems:'center' }}>
                  <Phone size={14} style={{ color:C.gold, flexShrink:0 }}/>
                  <span style={{ fontSize:12, color:C.muted }}>+91 93275 05165</span>
                </li>
                <li style={{ display:'flex', gap:10, alignItems:'center' }}>
                  <Mail size={14} style={{ color:C.gold, flexShrink:0 }}/>
                  <span style={{ fontSize:12, color:C.muted }}>qubacollection01@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div style={{ borderTop:`1px solid ${C.divider}`, paddingTop:20, display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:12 }}>
            <p style={{ fontSize:11, color:C.muted }}>© 2024 Quba Collection. All rights reserved.</p>
            <div style={{ display:'flex', gap:20 }}>
              {['Privacy Policy','Terms of Service','Shipping Info'].map(l=>(
                <a key={l} href="#" style={{ fontSize:11, color:C.muted, textDecoration:'none' }}
                  onMouseEnter={e=>e.target.style.color=C.gold}
                  onMouseLeave={e=>e.target.style.color=C.muted}
                >{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};


export default Home;