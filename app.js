import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

/*
  CONFIGURATION:
  1. Create a Supabase project.
  2. Run supabase/schema.sql in the SQL Editor.
  3. Paste your Project URL and anon/public key below.
  Never put a service_role key in this file.
*/
const SUPABASE_URL = "https://icnjvtoxzbmocjrhsoex.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jiZHyCLy38LFroMhpgweOA_BTrXTej8";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_") && SUPABASE_ANON_KEY.length > 30 && !SUPABASE_ANON_KEY.includes("YOUR_");
console.log("MEXORY CONFIG:", {
  urlConfigured: SUPABASE_URL.startsWith("https://"),
  keyConfigured: SUPABASE_ANON_KEY.length > 30,
  configured
});
const supabase = configured ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;

const I = {
 nl:{tagline:"Alles voor je business. Op één plek.",login:"Inloggen",signup:"Account maken",welcomeBack:"Welkom terug",loginSubtitle:"Log in op je MEXORY-werkruimte.",email:"E-mailadres",password:"Wachtwoord",forgot:"Wachtwoord vergeten?",createAccount:"Maak je account",signupSubtitle:"Start je eigen overzichtelijke werkruimte.",fullName:"Naam",confirmEmail:"Je ontvangt mogelijk een bevestigingsmail.",workspace:"WERKRUIMTE",overview:"Overzicht",finances:"Financiën",customers:"Klanten",products:"Producten",orders:"Bestellingen",tasks:"Taken",analytics:"Analyses",adminPanel:"Admin Panel",settings:"Instellingen",addNew:"Nieuw toevoegen",revenue:"Totale omzet",expenses:"Totale uitgaven",netResult:"Netto resultaat",openOrders:"Open bestellingen",allIncome:"Alle geregistreerde inkomsten",allExpenses:"Alle geregistreerde uitgaven",revenueMinusExpenses:"Omzet min uitgaven",awaiting:"Wachten op afronding",financialOverview:"Financieel overzicht",incomeVsExpenses:"Inkomsten tegenover uitgaven",incomeLabel:"Inkomsten",expenseLabel:"Uitgaven",recentActivity:"Recente activiteit",latestUpdates:"Laatste updates",recentOrders:"Recente bestellingen",latestOrders:"De meest recente bestellingen",viewAll:"Alles bekijken",order:"Bestelling",customer:"Klant",date:"Datum",amount:"Bedrag",status:"Status",transactions:"Transacties",trackMoney:"Houd inkomsten en uitgaven bij.",addTransaction:"Transactie toevoegen",description:"Omschrijving",type:"Type",category:"Categorie",customerSubtitle:"Beheer je klantrelaties.",addCustomer:"Klant toevoegen",name:"Naam",company:"Bedrijf",dateAdded:"Toegevoegd",productSubtitle:"Beheer producten, diensten en prijzen.",addProduct:"Product toevoegen",product:"Product",price:"Prijs",stock:"Voorraad",orderSubtitle:"Volg status en waarde van je orders.",addOrder:"Bestelling toevoegen",taskSubtitle:"Houd je volgende stappen overzichtelijk.",addTask:"Taak toevoegen",task:"Taak",deadline:"Deadline",priority:"Prioriteit",avgOrder:"Gem. bestelling",revenueByMonth:"Omzet per maand",fromIncome:"Gebaseerd op geregistreerde inkomsten",preferences:"Voorkeuren",chooseLanguage:"Kies de weergavetaal.",language:"Taal",currency:"Valuta",dataManagement:"Gegevensbeheer",backupDescription:"Download of herstel je werkruimte.",exportBackup:"Backup exporteren",importBackup:"Backup importeren",export:"Exporteren",import:"Importeren",cancel:"Annuleren",save:"Opslaan",noData:"Nog geen gegevens. Voeg je eerste item toe.",pending:"In behandeling",paid:"Betaald",completed:"Afgerond",cancelled:"Geannuleerd",low:"Laag",medium:"Normaal",high:"Hoog",revenueType:"Inkomsten",expenseType:"Uitgaven",delete:"Verwijderen",saved:"Opgeslagen.",deleted:"Item verwijderd.",confirmDelete:"Weet je zeker dat je dit item wilt verwijderen?",badConfig:"Vul eerst je Supabase URL en anon key in app.js in.",loginRequired:"Log eerst in.",noActivity:"Nog geen activiteit.",selectCustomer:"Selecteer klant",monthNames:["Jan","Feb","Mrt","Apr","Mei","Jun","Jul","Aug","Sep","Okt","Nov","Dec"],preferencesTitle:"Instellingen",confirmReset:"Weet je zeker dat je wilt doorgaan?",forgotSent:"Als het e-mailadres bestaat, ontvang je instructies.",invalidBackup:"Ongeldige backup.",imported:"Backup geïmporteerd.",backupNotice:"Gegevens uit backup worden toegevoegd aan je huidige werkruimte.",adminOnly:"Je hebt geen adminrechten.",licenseRequired:"Er is nog geen actieve licentie op je account.",error:"Er ging iets mis: ",connection:"Supabase is nog niet ingesteld. Volg SETUP.md."},
 en:{tagline:"Everything for your business. In one place.",login:"Log in",signup:"Create account",welcomeBack:"Welcome back",loginSubtitle:"Log in to your MEXORY workspace.",email:"Email address",password:"Password",forgot:"Forgot password?",createAccount:"Create your account",signupSubtitle:"Start your organized workspace.",fullName:"Name",confirmEmail:"You may receive a confirmation email.",workspace:"WORKSPACE",overview:"Overview",finances:"Finances",customers:"Customers",products:"Products",orders:"Orders",tasks:"Tasks",analytics:"Analytics",adminPanel:"Admin Panel",settings:"Settings",addNew:"Add new",revenue:"Total revenue",expenses:"Total expenses",netResult:"Net result",openOrders:"Open orders",allIncome:"All recorded income",allExpenses:"All recorded expenses",revenueMinusExpenses:"Revenue minus expenses",awaiting:"Awaiting completion",financialOverview:"Financial overview",incomeVsExpenses:"Income versus expenses",incomeLabel:"Income",expenseLabel:"Expenses",recentActivity:"Recent activity",latestUpdates:"Latest updates",recentOrders:"Recent orders",latestOrders:"Your latest orders",viewAll:"View all",order:"Order",customer:"Customer",date:"Date",amount:"Amount",status:"Status",transactions:"Transactions",trackMoney:"Track income and expenses.",addTransaction:"Add transaction",description:"Description",type:"Type",category:"Category",customerSubtitle:"Manage your customer relationships.",addCustomer:"Add customer",name:"Name",company:"Company",dateAdded:"Added",productSubtitle:"Manage products, services and prices.",addProduct:"Add product",product:"Product",price:"Price",stock:"Stock",orderSubtitle:"Track order status and value.",addOrder:"Add order",taskSubtitle:"Keep your next steps organized.",addTask:"Add task",task:"Task",deadline:"Deadline",priority:"Priority",avgOrder:"Average order",revenueByMonth:"Revenue by month",fromIncome:"Based on recorded income",preferences:"Preferences",chooseLanguage:"Choose your display language.",language:"Language",currency:"Currency",dataManagement:"Data management",backupDescription:"Download or restore your workspace.",exportBackup:"Export backup",importBackup:"Import backup",export:"Export",import:"Import",cancel:"Cancel",save:"Save",noData:"No data yet. Add your first item.",pending:"Pending",paid:"Paid",completed:"Completed",cancelled:"Cancelled",low:"Low",medium:"Normal",high:"High",revenueType:"Income",expenseType:"Expenses",delete:"Delete",saved:"Saved.",deleted:"Item deleted.",confirmDelete:"Are you sure you want to delete this item?",badConfig:"Add your Supabase URL and anon key in app.js first.",loginRequired:"Please log in first.",noActivity:"No activity yet.",selectCustomer:"Select customer",monthNames:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],preferencesTitle:"Settings",confirmReset:"Are you sure you want to continue?",forgotSent:"If the email exists, instructions will be sent.",invalidBackup:"Invalid backup.",imported:"Backup imported.",backupNotice:"Backup records will be added to your current workspace.",adminOnly:"You do not have admin access.",licenseRequired:"There is no active license on your account.",error:"Something went wrong: ",connection:"Supabase is not configured. Follow SETUP.md."}
};
let lang=localStorage.getItem("mexory_lang")||"nl", user=null, profile=null, license=null, page="overview", records={finances:[],customers:[],products:[],orders:[],tasks:[]};
const $=id=>document.getElementById(id), tr=k=>I[lang][k]??k;
const money=n=>new Intl.NumberFormat(lang==="nl"?"nl-NL":"en-GB",{style:"currency",currency:"EUR"}).format(Number(n)||0);
const today=()=>new Date().toISOString().slice(0,10);
const dateFmt=s=>s?new Date(s+"T12:00:00").toLocaleDateString(lang==="nl"?"nl-NL":"en-GB"):"—";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2600)}
function showAuth(tab="login"){$("authView").classList.remove("hidden");$("appView").classList.add("hidden");$("licenseGate").classList.add("hidden");document.querySelectorAll(".auth-tab").forEach(b=>b.classList.toggle("active",b.dataset.authTab===tab));$("loginForm").classList.toggle("hidden",tab!=="login");$("signupForm").classList.toggle("hidden",tab!=="signup")}
function showApp(){$("authView").classList.add("hidden");$("appView").classList.remove("hidden")}
function applyLanguage(){document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(I[lang][k])el.textContent=tr(k)});$("authLang").textContent=lang==="nl"?"EN":"NL";$("languageBtn").textContent=lang==="nl"?"EN":"NL";$("settingsLang").textContent=lang==="nl"?"English":"Nederlands";if(user){$("userName").textContent=profile?.full_name||user.email.split("@")[0];$("userEmail").textContent=user.email;$("userAvatar").textContent=($("userName").textContent[0]||"M").toUpperCase();}render()}
function setLang(){lang=lang==="nl"?"en":"nl";localStorage.setItem("mexory_lang",lang);applyLanguage()}
$("authLang").onclick=setLang;$("languageBtn").onclick=setLang;$("settingsLang").onclick=setLang;
document.querySelectorAll("[data-auth-tab]").forEach(b=>b.onclick=()=>showAuth(b.dataset.authTab));
async function ensureConfigured(){if(!configured){toast(tr("badConfig"));return false}return true}
$("loginForm").onsubmit=async e=>{e.preventDefault();if(!await ensureConfigured())return;const f=new FormData(e.currentTarget);const {error}=await supabase.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});if(error)toast(error.message);else await boot()};
$("signupForm").onsubmit = async e => {
  e.preventDefault();
  if (!await ensureConfigured()) return;

  const f = new FormData(e.currentTarget);

  const { data, error } = await supabase.auth.signUp({
    email: f.get("email"),
    password: f.get("password"),
    options: {
      data: { full_name: f.get("name") },
      emailRedirectTo: "https://hellolight424-ops.github.io/MEXORY/"
    }
  });

  if (error) {
    toast(error.message);
  } else if (data.session) {
    await boot();
  } else {
    toast("Account aangemaakt. Controleer je e-mail om te bevestigen.");
    showAuth("login");
  }
};
$("forgotBtn").onclick = async () => {
  if (!await ensureConfigured()) return;

  const email = $("loginForm").elements.email.value;

  if (!email) {
    toast("Vul eerst je e-mailadres in.");
    return;
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: "https://hellolight424-ops.github.io/MEXORY/"
  });

  toast(error ? error.message : tr("forgotSent"));
};

function showPasswordReset() {
  $("authView").classList.remove("hidden");
  $("appView").classList.add("hidden");
  $("licenseGate").classList.add("hidden");

  $("loginForm").classList.add("hidden");
  $("signupForm").classList.add("hidden");
  $("resetPasswordForm").classList.remove("hidden");

  document.querySelectorAll(".auth-tab").forEach(b => {
    b.classList.remove("active");
  });
}

$("resetPasswordForm").onsubmit = async e => {
  e.preventDefault();

  const f = new FormData(e.currentTarget);
  const password = f.get("password");
  const confirmPassword = f.get("confirmPassword");

  if (password !== confirmPassword) {
    toast("De wachtwoorden komen niet overeen.");
    return;
  }

  if (password.length < 8) {
    toast("Je wachtwoord moet minimaal 8 tekens bevatten.");
    return;
  }


supabase?.auth.onAuthStateChange((event, session) => {
  if (event === "SIGNED_OUT") {
    user = null;
    profile = null;
    license = null;
    showAuth("login");
  }

  if (event === "PASSWORD_RECOVERY") {
    showPasswordReset();
  }
});


  if (error) {
    toast(error.message);
    return;
  }

  toast("Je wachtwoord is succesvol gewijzigd!");

  await supabase.auth.signOut();

  $("resetPasswordForm").reset();
  showAuth("login");
};

$("backToLogin").onclick = () => {
  $("resetPasswordForm").classList.add("hidden");
  showAuth("login");
};
$("logoutBtn").onclick=logout;$("gateLogout").onclick=logout;
async function logout(){if(supabase)await supabase.auth.signOut();user=null;profile=null;license=null;showAuth()}
// PASSWORD SETTINGS
const passwordPanel = $("passwordPanel");
let passwordCodeSent = false;

$("changePasswordBtn").onclick = () => {
  passwordPanel.classList.toggle("hidden");
};

$("oldPasswordMethod").onclick = () => {
  $("oldPasswordForm").classList.remove("hidden");
  $("emailCodePanel").classList.add("hidden");
};

$("emailCodeMethod").onclick = () => {
  $("oldPasswordForm").classList.add("hidden");
  $("emailCodePanel").classList.remove("hidden");
  $("passwordCodeEmail").textContent = user?.email || "";
};

function checkNewPasswords(formData) {
  const password = formData.get("newPassword");
  const confirm = formData.get("confirmPassword");

  if (password.length < 8) {
    toast("Je nieuwe wachtwoord moet minimaal 8 tekens bevatten.");
    return false;
  }

  if (password !== confirm) {
    toast("De nieuwe wachtwoorden komen niet overeen.");
    return false;
  }

  return true;
}

// METHODE 1: OUD WACHTWOORD
$("oldPasswordForm").onsubmit = async e => {
  e.preventDefault();

  if (!user || !supabase) return;

  const form = new FormData(e.currentTarget);

  if (!checkNewPasswords(form)) return;

  const currentPassword = form.get("currentPassword");

  const { error: verifyError } =
    await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword
    });

  if (verifyError) {
    toast("Je huidige wachtwoord is onjuist.");
    return;
  }

  const { error } = await supabase.auth.updateUser({
    password: form.get("newPassword")
  });

  if (error) {
    toast("Wachtwoord wijzigen mislukt: " + error.message);
    return;
  }

  e.currentTarget.reset();
  passwordPanel.classList.add("hidden");
  toast("Je wachtwoord is succesvol gewijzigd!");
};

// METHODE 2: E-MAILCODE VERSTUREN
$("sendPasswordCode").onclick = async () => {
  if (!user || !supabase) return;

  const { error } = await supabase.auth.resetPasswordForEmail(
    user.email
  );

  if (error) {
    toast("Code versturen mislukt: " + error.message);
    return;
  }

  passwordCodeSent = true;
  $("emailCodeForm").classList.remove("hidden");
  toast("Controleer je e-mail voor de verificatiecode.");
};

// E-MAILCODE CONTROLEREN EN WACHTWOORD WIJZIGEN
$("emailCodeForm").onsubmit = async e => {
  e.preventDefault();

  if (!user || !supabase || !passwordCodeSent) return;

  const form = new FormData(e.currentTarget);

  if (!checkNewPasswords(form)) return;

  const code = String(form.get("code")).trim();

  const { error: verifyError } = await supabase.auth.verifyOtp({
    email: user.email,
    token: code,
    type: "recovery"
  });

  if (verifyError) {
    toast("De verificatiecode is ongeldig of verlopen.");
    return;
  }

  const { error } = await supabase.auth.updateUser({
    password: form.get("newPassword")
  });

  if (error) {
    toast("Wachtwoord wijzigen mislukt: " + error.message);
    return;
  }

  e.currentTarget.reset();
  passwordCodeSent = false;
  passwordPanel.classList.add("hidden");
  toast("Je wachtwoord is succesvol gewijzigd!");
};
async function boot() {
  if (!configured) {
    showAuth();
    toast(tr("connection"));
    return;
  }

  const { data: { session }, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError || !session) {
    showAuth();
    return;
  }

  user = session.user;

  const p = await supabase
    .from("profiles")
    .select("id,full_name,role")
    .eq("id", user.id)
    .maybeSingle();

  if (p.error) {
    toast(tr("error") + p.error.message);
    return;
  }

  if (!p.data) {
    const { data: newProfile, error } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        full_name: user.user_metadata?.full_name || "",
        role: "user"
      })
      .select("id,full_name,role")
      .single();

    if (error) {
      toast("Profiel aanmaken mislukt: " + error.message);
      return;
    }

    profile = newProfile;
  } else {
    profile = p.data;
  }

  const lic = await supabase
    .from("licenses")
    .select("plan,status")
    .eq("user_id", user.id)
    .eq("status", "active")
    .maybeSingle();

  if (lic.error) {
    toast(tr("error") + lic.error.message);
    return;
  }

  license = lic.data;

  showApp();

  $("adminNavWrap").classList.toggle(
    "hidden",
    !["owner", "admin"].includes(profile.role)
  );

  $("settingsEmail").textContent = user.email;
  $("settingsRole").textContent = profile.role.toUpperCase();

  $("planChip").textContent = license
    ? license.plan.toUpperCase() + " LICENSE"
    : "NO LICENSE";

  if (!license && !["owner", "admin"].includes(profile.role)) {
    $("licenseGate").classList.remove("hidden");
    return;
  }

  await loadAll();
  showPage("overview");
}

async function loadTable(table){const {data,error}=await supabase.from(table).select("*").order("created_at",{ascending:false});if(error)throw error;return data||[]}
async function loadAll(){try{const [finances,customers,products,orders,tasks]=await Promise.all(["transactions","customers","products","orders","tasks"].map(loadTable));records={finances,customers,products,orders,tasks};render()}catch(e){toast(tr("error")+e.message)}}
function showPage(p){if(p==="admin"&&!["owner","admin"].includes(profile?.role)){toast(tr("adminOnly"));return}page=p;document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id==="page-"+p));document.querySelectorAll("#mainNav .nav-item,[data-page='admin']").forEach(x=>x.classList.toggle("active",x.dataset.page===p));const titleKeys={overview:"overview",finances:"finances",customers:"customers",products:"products",orders:"orders",tasks:"tasks",analytics:"analytics",admin:"adminPanel",settings:"settings"};$("pageTitle").textContent=tr(titleKeys[p]||p);$("crumb").textContent=p.toUpperCase();if(p==="admin")loadAdmin()}
$("sidebar").addEventListener("click", e => {
  const button = e.target.closest("[data-page]");

  if (button) {
    showPage(button.dataset.page);
  }
});
function rows(html){return html.length?html.join(""):`<tr><td colspan="8" class="empty">${tr("noData")}</td></tr>`}
function pill(s){const c=["paid","completed"].includes(s)?"green":s==="pending"?"yellow":"red";return `<span class="pill ${c}">${esc(tr(s))}</span>`}
function render(){if(!user)return;const rev=records.finances.filter(x=>x.kind==="income").reduce((a,x)=>a+Number(x.amount),0),exp=records.finances.filter(x=>x.kind==="expense").reduce((a,x)=>a+Number(x.amount),0);$("totalRevenue").textContent=money(rev);$("totalExpenses").textContent=money(exp);$("netResult").textContent=money(rev-exp);$("openOrders").textContent=records.orders.filter(x=>x.status==="pending").length;
 $("financeRows").innerHTML=rows(records.finances.map(x=>`<tr><td>${esc(x.description)}</td><td>${x.kind==="income"?pill("paid"):pill("cancelled")}</td><td>${esc(x.category||"—")}</td><td>${dateFmt(x.entry_date)}</td><td><b>${money(x.amount)}</b></td><td><button class="btn outline small" data-delete data-table="transactions" data-id="${x.id}">${tr("delete")}</button></td></tr>`));
 $("customerRows").innerHTML=rows(records.customers.map(x=>`<tr><td><b>${esc(x.name)}</b></td><td>${esc(x.email||"—")}</td><td>${esc(x.company||"—")}</td><td>${dateFmt(x.created_at?.slice(0,10))}</td><td><button class="btn outline small" data-delete data-table="customers" data-id="${x.id}">${tr("delete")}</button></td></tr>`));
 $("productRows").innerHTML=rows(records.products.map(x=>`<tr><td><b>${esc(x.name)}</b></td><td>${esc(x.sku||"—")}</td><td>${money(x.price)}</td><td>${x.stock??0}</td><td><button class="btn outline small" data-delete data-table="products" data-id="${x.id}">${tr("delete")}</button></td></tr>`));
 $("orderRows").innerHTML=rows(records.orders.map(x=>`<tr><td><b>#${esc(x.order_number||String(x.id).slice(0,8))}</b></td><td>${esc(x.customer_name)}</td><td>${dateFmt(x.order_date)}</td><td>${money(x.amount)}</td><td><select class="input" style="padding:6px" data-status data-id="${x.id}"><option value="pending" ${x.status==="pending"?"selected":""}>${tr("pending")}</option><option value="paid" ${x.status==="paid"?"selected":""}>${tr("paid")}</option><option value="completed" ${x.status==="completed"?"selected":""}>${tr("completed")}</option><option value="cancelled" ${x.status==="cancelled"?"selected":""}>${tr("cancelled")}</option></select></td><td><button class="btn outline small" data-delete data-table="orders" data-id="${x.id}">${tr("delete")}</button></td></tr>`));
 $("taskRows").innerHTML=rows(records.tasks.map(x=>`<tr><td><b>${esc(x.title)}</b></td><td>${dateFmt(x.due_date)}</td><td>${pill(x.priority)}</td><td><select class="input" style="padding:6px" data-task-status data-id="${x.id}"><option value="pending" ${x.status==="pending"?"selected":""}>${tr("pending")}</option><option value="completed" ${x.status==="completed"?"selected":""}>${tr("completed")}</option></select></td><td><button class="btn outline small" data-delete data-table="tasks" data-id="${x.id}">${tr("delete")}</button></td></tr>`));
 $("recentOrders").innerHTML=rows([...records.orders].slice(0,5).map(x=>`<tr><td>#${esc(x.order_number||String(x.id).slice(0,8))}</td><td>${esc(x.customer_name)}</td><td>${dateFmt(x.order_date)}</td><td>${money(x.amount)}</td><td>${pill(x.status)}</td></tr>`));
 const activity=[...records.finances.map(x=>({date:x.entry_date,label:x.description,amount:money(x.amount),icon:x.kind==="income"?"↗":"↘"})),...records.customers.map(x=>({date:x.created_at?.slice(0,10),label:x.name,amount:"",icon:"♙"})),...records.orders.map(x=>({date:x.order_date,label:x.customer_name,amount:money(x.amount),icon:"▤"}))].sort((a,b)=>(b.date||"").localeCompare(a.date||"")).slice(0,5);$("activity").innerHTML=activity.length?activity.map(x=>`<div class="activity-item"><div class="activity-icon">${x.icon}</div><div><b>${esc(x.label)}</b><small>${dateFmt(x.date)}</small></div><span class="activity-amount">${x.amount}</span></div>`).join(""):`<div class="empty">${tr("noActivity")}</div>`;
 $("countCustomers").textContent=records.customers.length;$("countProducts").textContent=records.products.length;$("countOrders").textContent=records.orders.length;$("averageOrder").textContent=money(records.orders.length?records.orders.reduce((a,x)=>a+Number(x.amount),0)/records.orders.length:0);drawChart();
}
function drawChart(){const c=$("chart");if(!c||!c.getContext)return;const ctx=c.getContext("2d"),w=c.clientWidth,h=230,dpr=devicePixelRatio||1;c.width=w*dpr;c.height=h*dpr;ctx.scale(dpr,dpr);const months=Array.from({length:6},(_,i)=>{let d=new Date();d.setMonth(d.getMonth()-(5-i));const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");return{label:tr("monthNames")[d.getMonth()],income:records.finances.filter(x=>x.kind==="income"&&x.entry_date?.startsWith(k)).reduce((a,x)=>a+Number(x.amount),0),expense:records.finances.filter(x=>x.kind==="expense"&&x.entry_date?.startsWith(k)).reduce((a,x)=>a+Number(x.amount),0)}});const max=Math.max(1,...months.flatMap(x=>[x.income,x.expense]))*1.15,L=35,R=8,T=10,B=28,H=h-T-B,W=w-L-R;ctx.font="10px sans-serif";ctx.fillStyle="#777";ctx.strokeStyle="#29292f";for(let i=0;i<4;i++){let y=T+H*i/3;ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(w-R,y);ctx.stroke();ctx.fillText(Math.round(max*(1-i/3)).toString(),2,y+3)}let gw=W/6,bw=Math.min(15,gw*.24);months.forEach((m,i)=>{let x=L+gw*i+gw/2,ih=m.income/max*H,eh=m.expense/max*H;ctx.fillStyle="#ef3038";ctx.fillRect(x-bw-2,T+H-ih,bw,ih);ctx.fillStyle="#777";ctx.fillRect(x+2,T+H-eh,bw,eh);ctx.fillStyle="#888";ctx.textAlign="center";ctx.fillText(m.label,x,h-7)});ctx.textAlign="left";
 const maxMonth=Math.max(1,...months.map(x=>x.income));$("monthlyBars").innerHTML=months.map(m=>`<div class="bar-row"><span>${m.label}</span><div class="bar-track"><div class="bar-fill" style="width:${m.income/maxMonth*100}%"></div></div><b>${money(m.income)}</b></div>`).join("")}
window.addEventListener("resize",()=>{if(page==="overview")drawChart()});
function field(label,name,type="text",required=true,extra=""){return `<label>${label}<input name="${name}" type="${type}" ${required?"required":""} ${extra}></label>`}
function selectField(label,name,opts){return `<label>${label}<select name="${name}" required>${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select></label>`}
let modalType="";
function openModal(type){modalType=type;let f="",title="";if(type==="finance"){title=tr("addTransaction");f=field(tr("description"),"description")+selectField(tr("type"),"kind",[["income",tr("revenue")],["expense",tr("expenses")]])+field(tr("category"),"category","text",false)+field(tr("date"),"entry_date","date",true,`value="${today()}"`)+field(tr("amount")+" (€)","amount","number",true,'min="0.01" step="0.01"')}
if(type==="customer"){title=tr("addCustomer");f=field(tr("name"),"name")+field(tr("email"),"email","email",false)+field(tr("company"),"company","text",false)}
if(type==="product"){title=tr("addProduct");f=field(tr("product"),"name")+field("SKU","sku","text",false)+field(tr("price")+" (€)","price","number",true,'min="0" step="0.01"')+field(tr("stock"),"stock","number",true,'min="0"')}
if(type==="order"){title=tr("addOrder");f=field(tr("customer"),"customer_name")+field(tr("date"),"order_date","date",true,`value="${today()}"`)+field(tr("amount")+" (€)","amount","number",true,'min="0.01" step="0.01"')+selectField(tr("status"),"status",[["pending",tr("pending")],["paid",tr("paid")],["completed",tr("completed")],["cancelled",tr("cancelled")]])}
if(type==="task"){title=tr("addTask");f=field(tr("task"),"title")+field(tr("deadline"),"due_date","date",true,`value="${today()}"`)+selectField(tr("priority"),"priority",[["low",tr("low")],["medium",tr("medium")],["high",tr("high")]])}
$("modalTitle").textContent=title;$("modalFields").innerHTML=f;$("modalBackdrop").classList.add("show")}
function closeModal(){$("modalBackdrop").classList.remove("show");$("recordForm").reset()}
$("closeModal").onclick=closeModal;$("cancelModal").onclick=closeModal;$("modalBackdrop").onclick=e=>{if(e.target===$("modalBackdrop"))closeModal()};
$("recordForm").onsubmit=async e=>{e.preventDefault();const raw=Object.fromEntries(new FormData(e.currentTarget).entries());let table,payload;if(modalType==="finance"){table="transactions";payload={...raw,amount:Number(raw.amount)}}if(modalType==="customer"){table="customers";payload=raw}if(modalType==="product"){table="products";payload={...raw,price:Number(raw.price),stock:Number(raw.stock)}}if(modalType==="order"){table="orders";payload={...raw,amount:Number(raw.amount)}}if(modalType==="task"){table="tasks";payload={...raw,status:"pending"}}const {error}=await supabase.from(table).insert(payload);if(error){toast(tr("error")+error.message);return}closeModal();await loadAll();toast(tr("saved"))};
async function deleteRecord(table,id){if(!confirm(tr("confirmDelete")))return;const {error}=await supabase.from(table).delete().eq("id",id);if(error)toast(tr("error")+error.message);else{await loadAll();toast(tr("deleted"))}}
document.addEventListener("change",async e=>{const s=e.target.closest("[data-status]");const task=e.target.closest("[data-task-status]");if(s||task){const el=s||task,table=s?"orders":"tasks",field=s?"status":"status";const {error}=await supabase.from(table).update({[field]:el.value}).eq("id",el.dataset.id);if(error)toast(tr("error")+error.message);else await loadAll()}});
$("quickAdd").onclick=()=>openModal("finance");
$("customerSearch").oninput=e=>{const q=e.target.value.toLowerCase();document.querySelectorAll("#customerRows tr").forEach(r=>r.style.display=r.textContent.toLowerCase().includes(q)?"":"none")};
$("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify({app:"MEXORY",version:2,records},null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mexory-backup-"+today()+".json";a.click();URL.revokeObjectURL(a.href)};
$("importBtn").onclick=()=>$("importFile").click();$("importFile").onchange=async e=>{try{const obj=JSON.parse(await e.target.files[0].text());if(obj.app!=="MEXORY"||!obj.records)throw Error();toast(tr("backupNotice"));for(const [key,table] of Object.entries({finances:"transactions",customers:"customers",products:"products",orders:"orders",tasks:"tasks"})){const arr=obj.records[key]||[];for(const item of arr){const copy={...item};delete copy.id;delete copy.user_id;delete copy.created_at;const {error}=await supabase.from(table).insert(copy);if(error)throw error}}await loadAll();toast(tr("imported"))}catch(err){toast(tr("invalidBackup")+" "+(err.message||""))}e.target.value=""};
$("year").textContent=new Date().getFullYear();

async function loadAdmin(){try{const [users,lics,staff]=await Promise.all([supabase.from("admin_user_directory").select("*").order("created_at",{ascending:false}),supabase.from("licenses").select("id,status"),supabase.from("profiles").select("id").in("role",["owner","admin"])]);if(users.error)throw users.error;if(lics.error)throw lics.error;if(staff.error)throw staff.error;$("adminUsersCount").textContent=users.data.length;$("adminLicensesCount").textContent=lics.data.filter(x=>x.status==="active").length;$("adminStaffCount").textContent=staff.data.length;$("adminUserRows").innerHTML=users.data.map(x=>`<tr><td>${esc(x.full_name||"—")}</td><td>${esc(x.email)}</td><td>${esc(x.role)}</td><td>${esc(x.plan||"—")}</td><td>${esc(x.license_status||"Geen licentie")}</td></tr>`).join("")||`<tr><td colspan="5" class="empty">Geen gebruikers.</td></tr>`;$("licenseUser").innerHTML=users.data.map(x=>`<option value="${x.id}">${esc(x.email)}</option>`).join("")}catch(e){toast(tr("error")+e.message)}}
$("refreshAdmin").onclick=loadAdmin;
$("licenseForm").onsubmit=async e=>{e.preventDefault();const uid=$("licenseUser").value;if(!uid)return;const {error}=await supabase.from("licenses").upsert({user_id:uid,plan:$("licensePlan").value,status:"active",note:$("licenseNote").value||null,activated_at:new Date().toISOString()},{onConflict:"user_id"});if(error)toast(tr("error")+error.message);else{toast("Licentie geactiveerd.");e.target.reset();await loadAdmin()}};
$("staffForm").onsubmit=async e=>{e.preventDefault();const email=$("staffEmail").value.trim().toLowerCase();const {data,error}=await supabase.rpc("promote_user_to_admin",{target_email:email});if(error)toast(tr("error")+error.message);else{toast("Adminrechten toegekend.");e.target.reset();await loadAdmin()}};
supabase?.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_OUT"){showAuth()}else if(event==="PASSWORD_RECOVERY"){toast("Stel je nieuwe wachtwoord in via je accountinstellingen.")}});
applyLanguage();boot();
