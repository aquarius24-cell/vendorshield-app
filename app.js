const API_BASE = "https://vendorshieldapi.onrender.com";

const I18N = {
  en:{badge:"GLOBAL TRUST ENGINE",subtitle:"Check if any online store, social vendor, or seller worldwide is safe before you pay.",tabVerify:"Verify Vendor",tabReport:"Report Scam",lblPlatform:"Where is the vendor selling?",lblIdentifier:"Website URL, Social Handle, or Phone",lblPayment:"Requested Payment Method",lblChat:"Paste Bio or Chat Message (Optional)",btnVerify:"Check Legitimacy",scanning:"Scanning global signals...",lblRepPlatform:"Platform",lblRepIdentifier:"Scammer Website, Handle, or Number",lblRepReason:"What happened?",btnReport:"Submit Global Scam Report",protectTitle:"Protect Your Money Before Paying",protectSub:"Avoid direct transfers to unverified sellers. Use buyer-protected escrow or shop on a verified store:",footer:'Tip: Tap Share → "Add to Home Screen" to install VendorShield.'},
  pcm:{badge:"GLOBAL TRUST CHECKER",subtitle:"Confirm whether online vendor or store legit before you send money.",tabVerify:"Check Vendor",tabReport:"Report Scammer",lblPlatform:"Where dis vendor dey sell?",lblIdentifier:"Website Link, Social Handle, or Phone Number",lblPayment:"How dem want make you pay?",lblChat:"Paste Vendor Bio or Chat Message (Optional)",btnVerify:"Check If Dem Legit",scanning:"Dey scan vendor background...",lblRepPlatform:"Platform",lblRepIdentifier:"Scammer Website, Handle, or Number",lblRepReason:"Wetin happen?",btnReport:"Submit Scam Report",protectTitle:"Protect Your Money Before You Pay",protectSub:"No do direct transfer give vendor wey you no sure of. Use Escrow or verified store:",footer:'Tip: Tap Share → "Add to Home Screen" to save VendorShield.'},
  fr:{badge:"MOTEUR DE CONFIANCE MONDIAL",subtitle:"Vérifiez si une boutique en ligne ou un vendeur est fiable avant de payer.",tabVerify:"Vérifier Vendeur",tabReport:"Signaler Arnaque",lblPlatform:"Où le vendeur vend-il ?",lblIdentifier:"Site Web, Compte Social ou Téléphone",lblPayment:"Mode de paiement demandé",lblChat:"Coller la bio ou un message (Optionnel)",btnVerify:"Vérifier la Fiabilité",scanning:"Analyse des signaux...",lblRepPlatform:"Plateforme",lblRepIdentifier:"Site, Compte ou Numéro suspect",lblRepReason:"Que s'est-il passé ?",btnReport:"Envoyer le Signalement",protectTitle:"Protégez Votre Argent Avant de Payer",protectSub:"Évitez les virements directs. Utilisez un paiement sécurisé :",footer:'Astuce : Partager → "Sur l’écran d’accueil" pour installer.'},
  es:{badge:"MOTOR GLOBAL DE CONFIANZA",subtitle:"Comprueba si una tienda o vendedor es seguro antes de pagar.",tabVerify:"Verificar Vendedor",tabReport:"Reportar Estafa",lblPlatform:"¿Dónde vende el comerciante?",lblIdentifier:"Sitio web, usuario o teléfono",lblPayment:"Método de pago solicitado",lblChat:"Pega la biografía o chat (Opcional)",btnVerify:"Verificar Legitimidad",scanning:"Analizando señales...",lblRepPlatform:"Plataforma",lblRepIdentifier:"Web, usuario o número",lblRepReason:"¿Qué ocurrió?",btnReport:"Enviar Reporte",protectTitle:"Protege Tu Dinero Antes de Pagar",protectSub:"Evita transferencias directas. Usa pago protegido o tiendas verificadas:",footer:'Consejo: Compartir → "Añadir a pantalla de inicio".'},
  pt:{badge:"MOTOR GLOBAL DE CONFIANÇA",subtitle:"Verifique se qualquer loja online ou vendedor é seguro antes de pagar.",tabVerify:"Verificar Vendedor",tabReport:"Denunciar Golpe",lblPlatform:"Onde o vendedor está anunciando?",lblIdentifier:"Site, perfil ou telefone",lblPayment:"Método de pagamento solicitado",lblChat:"Cole a bio ou mensagem (Opcional)",btnVerify:"Verificar Legitimidade",scanning:"Analisando sinais...",lblRepPlatform:"Plataforma",lblRepIdentifier:"Site, perfil ou número",lblRepReason:"O que aconteceu?",btnReport:"Enviar Denúncia",protectTitle:"Proteja Seu Dinheiro Antes de Pagar",protectSub:"Evite transferências diretas. Use pagamento protegido:",footer:'Dica: Compartilhar → "Adicionar à Tela de Início".'},
  ar:{badge:"محرك الثقة العالمي",subtitle:"تحقق من موثوقية أي متجر إلكتروني أو بائع قبل الدفع.",tabVerify:"فحص البائع",tabReport:"الإبلاغ عن احتيال",lblPlatform:"أين يبيع هذا البائع؟",lblIdentifier:"رابط الموقع أو الحساب أو الهاتف",lblPayment:"طريقة الدفع المطلوبة",lblChat:"الصق الوصف أو المحادثة (اختياري)",btnVerify:"فحص الموثوقية",scanning:"جاري الفحص...",lblRepPlatform:"المنصة",lblRepIdentifier:"موقع أو حساب المحتال",lblRepReason:"ماذا حدث؟",btnReport:"إرسال بلاغ",protectTitle:"احمِ أموالك قبل الدفع",protectSub:"تجنب التحويل المباشر. استخدم الدفع الآمن أو المتاجر الموثوقة:",footer:'نصيحة: مشاركة ← "إضافة إلى الشاشة الرئيسية".'}
};

let currentLang = "en";
function setLanguage(lang){
  currentLang = I18N[lang] ? lang : "en";
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  const d = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.getAttribute("data-i18n"); if(d[k]) el.textContent = d[k]; });
}

const REGIONAL_PARTNERS = {
  NG:{label:"Nigeria",links:[{text:"Pay Safely with Escrow (Vesicash)",url:"https://vesicash.com",primary:true},{text:"Shop Verified on Jumia Nigeria",url:"https://jumia.com.ng",primary:false},{text:"Shop Verified on Konga",url:"https://konga.com",primary:false},{text:"Shop Global on AliExpress",url:"https://aliexpress.com",primary:false}]},
  UK_EU:{label:"UK & Europe",links:[{text:"Pay Safely with Escrow.com",url:"https://escrow.com",primary:true},{text:"Shop Verified on Amazon UK",url:"https://amazon.co.uk",primary:false},{text:"Shop Verified on eBay",url:"https://ebay.co.uk",primary:false},{text:"Shop Global on AliExpress",url:"https://aliexpress.com",primary:false}]},
  GLOBAL:{label:"Global",links:[{text:"Pay Safely with Escrow.com",url:"https://escrow.com",primary:true},{text:"Shop Verified on Amazon",url:"https://amazon.com",primary:false},{text:"Shop Verified on eBay",url:"https://ebay.com",primary:false},{text:"Shop Global on AliExpress",url:"https://aliexpress.com",primary:false}]}
};

function detectUserRegion(target){
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const lang = (navigator.language || "").toLowerCase();
  const t = (target || "").toLowerCase();
  if(tz.includes("Lagos") || lang.includes("-ng") || t.endsWith(".ng") || t.startsWith("+234")) return REGIONAL_PARTNERS.NG;
  if(tz.startsWith("Europe/") || lang.includes("-gb") || t.endsWith(".co.uk") || t.endsWith(".de") || t.endsWith(".fr")) return REGIONAL_PARTNERS.UK_EU;
  return REGIONAL_PARTNERS.GLOBAL;
}

function switchTab(tab){
  document.getElementById("tabVerify").classList.toggle("active", tab==="verify");
  document.getElementById("tabReport").classList.toggle("active", tab==="report");
  document.getElementById("verifyPanel").classList.toggle("hidden", tab!=="verify");
  document.getElementById("reportPanel").classList.toggle("hidden", tab!=="report");
  if(tab==="report") document.getElementById("resultCard").classList.add("hidden");
}

async function verifyVendor(){
  const identifier = document.getElementById("identifier").value.trim();
  if(!identifier){ alert("Please enter a website URL, handle, or phone number."); return; }
  const d = I18N[currentLang], btn = document.getElementById("verifyBtn"), card = document.getElementById("resultCard");
  btn.disabled = true; btn.textContent = d.scanning; card.classList.add("hidden");
  try{
    const res = await fetch(`${API_BASE}/api/v1/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier,platform:document.getElementById("platform").value,payment_method:document.getElementById("payment").value,bio_or_chat_text:document.getElementById("chatText").value})});
    const data = await res.json();
    const flagsHtml = data.flags.length ? `<div class="list-title">Warning Flags</div><ul>${data.flags.map(f=>`<li class="flag-item">${f}</li>`).join("")}</ul>` : "";
    const posHtml = data.positives.length ? `<div class="list-title">Positive Signals</div><ul>${data.positives.map(p=>`<li class="pos-item">${p}</li>`).join("")}</ul>` : "";
    let protectHtml = "";
    if(data.risk_level==="CAUTION" || data.risk_level==="HIGH_RISK"){
      const region = detectUserRegion(data.normalized_target);
      const btns = region.links.map(i=>`<a class="action-link ${i.primary?"action-primary":"action-secondary"}" href="${i.url}" target="_blank" rel="noopener">${i.text}</a>`).join("");
      protectHtml = `<div class="protect-box"><div class="protect-header"><span class="protect-title">${d.protectTitle}</span><span class="region-tag">${region.label}</span></div><p class="protect-sub">${d.protectSub}</p>${btns}</div>`;
    }
    card.innerHTML = `<div class="score-box"><div style="font-size:13px;color:#94a3b8;margin-bottom:6px">Target: <strong>${data.normalized_target}</strong></div><div class="score-num ${data.risk_level}">${data.trust_score}%</div><div class="risk-pill pill-${data.risk_level}">${data.risk_level.replace("_"," ")}</div></div><p class="rec">${data.recommendation}</p>${flagsHtml}${posHtml}${protectHtml}`;
    card.classList.remove("hidden");
  }catch(e){ alert("Could not reach VendorShield server. Please try again."); }
  finally{ btn.disabled = false; btn.textContent = d.btnVerify; }
}

async function submitReport(){
  const identifier = document.getElementById("repIdentifier").value.trim(), reason = document.getElementById("repReason").value.trim();
  if(!identifier || !reason){ alert("Please fill in both fields."); return; }
  const btn = document.getElementById("reportBtn"), status = document.getElementById("reportStatus");
  btn.disabled = true;
  try{
    const res = await fetch(`${API_BASE}/api/v1/report`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier,platform:document.getElementById("repPlatform").value,reason})});
    const data = await res.json();
    status.textContent = `${data.message} (Total reports for ${data.normalized_target}: ${data.total_reports})`;
const REGIONAL_PARTNERS = {
  NG:{label:"Nigeria",links:[{text:"Pay Safely with Escrow (Vesicash)",url:"https://vesicash.com",primary:true},{text:"Shop Verified on Jumia Nigeria",url:"https://jumia.com.ng",primary:false},{text:"Shop Verified on Konga",url:"https://konga.com",primary:false},{text:"Shop Global on AliExpress",url:"https://aliexpress.com",primary:false}]},
  UK_EU:{label:"UK & Europe",links:[{text:"Pay Safely with Escrow.com",url:"https://escrow.com",primary:true},{text:"Shop Verified on Amazon UK",url:"https://amazon.co.uk",primary:false},{text:"Shop Verified on eBay",url:"https://ebay.co.uk",primary:false},{text:"Shop Global on AliExpress",url:"https://aliexpress.com",primary:false}]},
  GLOBAL:{label:"Global",links:[{text:"Pay Safely with Escrow.com",url:"https://escrow.com",primary:true},{text:"Shop Verified on Amazon",url:"https://amazon.com",primary:false},{text:"Shop Verified on eBay",url:"https://ebay.com",primary:false},{text:"Shop Global on AliExpress",url:"https://aliexpress.com",primary:false}]}
};

function detectUserRegion(target){
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const lang = (navigator.language || "").toLowerCase();
  const t = (target || "").toLowerCase();
  if(tz.includes("Lagos") || lang.includes("-ng") || t.endsWith(".ng") || t.startsWith("+234")) return REGIONAL_PARTNERS.NG;
  if(tz.startsWith("Europe/") || lang.includes("-gb") || t.endsWith(".co.uk") || t.endsWith(".de") || t.endsWith(".fr")) return REGIONAL_PARTNERS.UK_EU;
  return REGIONAL_PARTNERS.GLOBAL;
}

function switchTab(tab){
  document.getElementById("tabVerify").classList.toggle("active", tab==="verify");
  document.getElementById("tabReport").classList.toggle("active", tab==="report");
  document.getElementById("verifyPanel").classList.toggle("hidden", tab!=="verify");
  document.getElementById("reportPanel").classList.toggle("hidden", tab!=="report");
  if(tab==="report") document.getElementById("resultCard").classList.add("hidden");
}

async function verifyVendor(){
  const identifier = document.getElementById("identifier").value.trim();
  if(!identifier){ alert("Please enter a website URL, handle, or phone number."); return; }
  const d = I18N[currentLang], btn = document.getElementById("verifyBtn"), card = document.getElementById("resultCard");
  btn.disabled = true; btn.textContent = d.scanning; card.classList.add("hidden");
  try{
    const res = await fetch(`${API_BASE}/api/v1/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier,platform:document.getElementById("platform").value,payment_method:document.getElementById("payment").value,bio_or_chat_text:document.getElementById("chatText").value})});
    const data = await res.json();
    const flagsHtml = data.flags.length ? `<div class="list-title">Warning Flags</div><ul>${data.flags.map(f=>`<li class="flag-item">${f}</li>`).join("")}</ul>` : "";
    const posHtml = data.positives.length ? `<div class="list-title">Positive Signals</div><ul>${data.positives.map(p=>`<li class="pos-item">${p}</li>`).join("")}</ul>` : "";
    let protectHtml = "";
    if(data.risk_level==="CAUTION" || data.risk_level==="HIGH_RISK"){
      const region = detectUserRegion(data.normalized_target);
      const btns = region.links.map(i=>`<a class="action-link ${i.primary?"action-primary":"action-secondary"}" href="${i.url}" target="_blank" rel="noopener">${i.text}</a>`).join("");
      protectHtml = `<div class="protect-box"><div class="protect-header"><span class="protect-title">${d.protectTitle}</span><span class="region-tag">${region.label}</span></div><p class="protect-sub">${d.protectSub}</p>${btns}</div>`;
    }
    card.innerHTML = `<div class="score-box"><div style="font-size:13px;color:#94a3b8;margin-bottom:6px">Target: <strong>${data.normalized_target}</strong></div><div class="score-num ${data.risk_level}">${data.trust_score}%</div><div class="risk-pill pill-${data.risk_level}">${data.risk_level.replace("_"," ")}</div></div><p class="rec">${data.recommendation}</p>${flagsHtml}${posHtml}${protectHtml}`;
    card.classList.remove("hidden");
  }catch(e){ alert("Could not reach VendorShield server. Please try again."); }
  finally{ btn.disabled = false; btn.textContent = d.btnVerify; }
}

async function submitReport(){
  const identifier = document.getElementById("repIdentifier").value.trim(), reason = document.getElementById("repReason").value.trim();
  if(!identifier || !reason){ alert("Please fill in both fields."); return; }
  const btn = document.getElementById("reportBtn"), status = document.getElementById("reportStatus");
  btn.disabled = true;
  try{
    const res = await fetch(`${API_BASE}/api/v1/report`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier,platform:document.getElementById("repPlatform").value,reason})});
    const data = await res.json();
    status.textContent = `${data.message} (Total reports for ${data.normalized_target}: ${data.total_reports})`;
    document.getElementById("repIdentifier").value = ""; document.getElementById("repReason").value = "";
  }catch(e){ alert("Failed to submit report."); }
  finally{ btn.disabled = false; }
}

const bl = (navigator.language||"en").slice(0,2).toLowerCase();
if(I18N[bl]){ document.getElementById("langSelect").value = bl; setLanguage(bl); }
