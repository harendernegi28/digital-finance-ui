module.exports = {
  theme: { extend: {
    colors: {
      brand: { DEFAULT:'#150671', hover:'#221180', active:'#0E0449', subtle:'#F2F0FC', 'subtle-fg':'#2E1E94' },
      indigo: { 50:'#F2F0FC',100:'#E3DFF9',200:'#C2BAF1',300:'#968AE6',400:'#6E5EDB',500:'#4F3CCB',600:'#3D2BB0',700:'#2E1E94',800:'#221180',900:'#150671',950:'#0E0449' },
      neutral:{ 0:'#FFFFFF',25:'#FCFCFD',50:'#F7F8FA',100:'#EFF1F5',200:'#E2E6EC',300:'#CDD3DD',400:'#9AA3B2',500:'#6B7480',600:'#4D5562',700:'#363D49',800:'#232834',900:'#141821',950:'#0B0E14' },
      success:{ DEFAULT:'#1A9D5E', fg:'#157A4A', bg:'#E7F6EE' }, warning:{ DEFAULT:'#D9920A', fg:'#AE7307', bg:'#FCF3E2' },
      danger: { DEFAULT:'#DC2B2B', fg:'#B91F1F', bg:'#FCEBEB' }, info:{ DEFAULT:'#2563EB', fg:'#1D4FCA', bg:'#E9F0FE' },
    },
    fontFamily: { sans:['Geist','system-ui','sans-serif'], mono:['Geist Mono','ui-monospace','monospace'] },
    fontSize: { 'display-lg':['56px',{lineHeight:'1.1',letterSpacing:'-0.02em'}], display:['44px',{lineHeight:'1.1',letterSpacing:'-0.02em'}], h1:['36px',{lineHeight:'1.25',letterSpacing:'-0.01em'}], h2:['28px',{lineHeight:'1.25',letterSpacing:'-0.01em'}], h3:['22px',{lineHeight:'1.25'}], h4:['18px',{lineHeight:'1.25'}], 'body-lg':['17px',{lineHeight:'1.5'}], body:['15px',{lineHeight:'1.5'}], 'body-sm':['13px',{lineHeight:'1.5'}], caption:['12px',{lineHeight:'1.5'}] },
    spacing: { 1:'4px',2:'8px',3:'12px',4:'16px',5:'20px',6:'24px',8:'32px',10:'40px',12:'48px',16:'64px',20:'80px',24:'96px' },
    borderRadius: { sm:'6px', md:'8px', lg:'12px', xl:'16px', '2xl':'20px', '3xl':'28px', full:'9999px' },
    boxShadow: { xs:'0 1px 2px rgba(11,14,20,.04)', sm:'0 1px 2px rgba(11,14,20,.06),0 1px 3px rgba(11,14,20,.04)', md:'0 2px 4px rgba(11,14,20,.05),0 4px 12px rgba(11,14,20,.07)', lg:'0 8px 24px rgba(11,14,20,.08),0 2px 6px rgba(11,14,20,.05)', xl:'0 16px 48px rgba(11,14,20,.12),0 4px 12px rgba(11,14,20,.06)', brand:'0 6px 20px rgba(21,6,113,.22)' },
    screens: { sm:'640px', md:'768px', lg:'1024px', xl:'1280px' },
  } },
};
