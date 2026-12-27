"use client"

const SKILLS = [
  { name:"JavaScript / TypeScript",  category:"Language" },
  { name:"React / Next.js",          category:"Framework" },
  { name:"WordPress & CMS",          category:"Platform"  },
  { name:"Tailwind CSS / CSS3",      category:"Styling"   },
  { name:"SEO & Technical SEO",      category:"Marketing"  },
  { name:"Google Ads / PPC",         category:"Marketing"  },
  { name:"Figma / UI Design",        category:"Design"     },
  { name:"Node.js / APIs",           category:"Backend"    },
  { name:"Shopify / WooCommerce",    category:"E-Commerce" },
]

export function TaskManager() {
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", fontSize:13 }}>
        <div style={{ flex:1, overflowY:"auto", padding:"16px 20px" }}>
          <div style={{ marginBottom:16, fontSize:11, color:"var(--win-text-muted)", letterSpacing:"0.06em", textTransform:"uppercase" }}>Skills</div>
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {SKILLS.map(s => (
              <div key={s.name}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ color:"var(--win-text)" }}>{s.name}</span>
                </div>
                <div style={{ fontSize:10, color:"var(--win-text-muted)", marginTop:2 }}>{s.category}</div>
              </div>
            ))}
          </div>
        </div>

      <div style={{ padding:"6px 20px", borderTop:"1px solid rgba(255,255,255,0.06)", fontSize:11, color:"var(--win-text-muted)" }}>
        {SKILLS.length} skills running
      </div>
    </div>
  )
}
