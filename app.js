(() => {
  'use strict';
  const T = {
    fr: {
      topbar: 'Appartements, villas et terrains à Tamesna et Rabat', nav1: 'Nos biens', nav2: 'Prix', navO: 'Projets', nav3: 'Qui sommes-nous', nav4: 'Contact',
      other: 'العربية', cta: 'Écrire sur WhatsApp', kicker: 'Tamesna · Rabat', h1: 'Appartements, villas et terrains à vendre et à louer à Tamesna',
      lead: 'Chaque bien est visité et filmé par Youness : regardez la vidéo, puis fixez la visite sur WhatsApp.', qL: 'Recherche', qPh: 'Rechercher : villa, terrain, Tamesna, 208 m²…',
      dealL: 'Transaction', listH: 'Nos biens disponibles', viewAll: 'Voir tous les biens', popH: 'Recherches populaires', empty: 'Aucun bien dans cette catégorie pour le moment.', emptyLink: 'Demandez sur WhatsApp',
      ask: 'Demander sur WhatsApp', onAsk: 'Prix sur demande', video: 'Vidéo', photos: 'photos', dealNone: 'Détails sur demande',
      offH: 'Nos prix', offP: 'Les fourchettes de prix de nos offres actuelles. Au Maroc on compte en millions de centimes : 1 million = 10 000 DH.',
      projH: 'Biens par projet à Tamesna', projP: 'Choisissez un projet ou un quartier pour voir les biens disponibles.', projCta: 'Vous vendez dans un de ces projets ? Écrivez-nous',
      advH: 'Trouvez le bien qui vous convient avec Youness Immobilier', agentH: 'Youness Rahimi', agentRole: 'Agent immobilier, marketing digital et promotion immobilière',
      agentP: 'Basé à Tamesna, Youness accompagne acheteurs, vendeurs et locataires sur Tamesna et Rabat, et filme chaque bien pour que vous puissiez le découvrir avant de vous déplacer.',
      adv: ['Chaque bien visité et filmé en vidéo', 'Réponse rapide sur WhatsApp', 'Accompagnement à la visite et jusque chez le notaire', 'Appartements, villas et terrains à Tamesna et Rabat'],
      contactH: 'Contactez Youness', contactP: 'Pour plus d’informations ou pour fixer une visite, appelez ou écrivez sur WhatsApp.', wa: 'WhatsApp :', tel: 'Téléphone :', zone: 'Tamesna et Rabat, du lundi au samedi',
      fName: 'Nom complet', fPhone: 'Téléphone', fNeed: 'Je souhaite', fMsg: 'Votre message', send: 'Envoyer sur WhatsApp', sendNote: 'Votre demande s’ouvre dans WhatsApp, prête à être envoyée à Youness.',
      needs: ['Acheter', 'Vendre', 'Louer', 'Mettre en location', 'Faire estimer mon bien'], foot: 'Appartements, villas, locations et terrains', close: 'Fermer', swipe: 'Faites défiler pour voir toutes les photos.',
      cats: { all: 'Tous les biens', appartement: 'Appartements', villa: 'Villas', terrain: 'Terrains' }, deals: { all: 'Tout', vente: 'À vendre', location: 'À louer' },
      count: n => n === 1 ? '1 bien disponible' : n + ' biens disponibles', pcount: n => n === 1 ? '1 bien' : n + ' biens',
      quick: [['Appartements à vendre à Tamesna', 'appartement', 'vente'], ['Appartements à louer à Tamesna', 'appartement', 'location'], ['Villas à vendre à Tamesna', 'villa', 'vente'], ['Terrains à vendre', 'terrain', 'vente'], ['Terrains zone R4', 'terrain', 'all', 'R4'], ['Appartements meublés', 'appartement', 'all', 'meublé']],
      waMsg: 'Bonjour Youness, je suis intéressé(e) par : ', waLead: (n, p, w, m) => `Bonjour Youness, je m'appelle ${n} (${p}). Je souhaite : ${w}. ${m}`
    },
    ar: {
      topbar: 'شقق، فيلات وأراضي في تامسنا والرباط', nav1: 'عقاراتنا', nav2: 'الأثمنة', navO: 'المشاريع', nav3: 'من نحن', nav4: 'اتصل بنا',
      other: 'Français', cta: 'راسلنا على واتساب', kicker: 'تامسنا · الرباط', h1: 'شقق، فيلات وأراضي للبيع والكراء في تامسنا',
      lead: 'يونس كيزور ويصور كل عقار: شوف الفيديو ومن بعد حدد الزيارة على واتساب.', qL: 'البحث', qPh: 'قلب: فيلا، أرض، تامسنا، 208 متر…',
      dealL: 'نوع المعاملة', listH: 'العقارات المتوفرة', viewAll: 'شوف كل العقارات', popH: 'البحوث الأكثر طلبا', empty: 'ما كاين حتى عقار فهاد الصنف دابا.', emptyLink: 'سول على واتساب',
      ask: 'اسأل على واتساب', onAsk: 'الثمن عند الطلب', video: 'فيديو', photos: 'صور', dealNone: 'تفاصيل عند الطلب',
      offH: 'الأثمنة ديالنا', offP: 'أثمنة العروض الحالية. المليون = 10 000 درهم.',
      projH: 'العقارات حسب المشروع فتامسنا', projP: 'ختار مشروع ولا حي باش تشوف العقارات المتوفرة فيه.', projCta: 'عندك عقار للبيع فشي مشروع؟ راسلنا',
      advH: 'لقا العقار اللي كيناسبك مع يونس للعقار', agentH: 'يونس الراحيمي', agentRole: 'وكيل عقاري، مسوق إلكتروني ومطور عقاري قانوني',
      agentP: 'يونس كيرافق المشترين، البائعين والمكتريين فتامسنا والرباط، وكيصور كل عقار باش تشوفوه قبل ما تتنقلو.',
      adv: ['كل عقار مزور ومصور بالفيديو', 'جواب سريع على واتساب', 'مرافقة فالزيارة وحتى عند الموثق', 'شقق، فيلات وأراضي فتامسنا والرباط'],
      contactH: 'تواصل مع يونس', contactP: 'للمزيد من المعلومات وتحديد موعد زيارة، اتصل بنا أو راسلنا على واتساب.', wa: 'واتساب:', tel: 'الهاتف:', zone: 'تامسنا والرباط، من الاثنين إلى السبت',
      fName: 'الاسم الكامل', fPhone: 'رقم الهاتف', fNeed: 'بغيت', fMsg: 'رسالتكم', send: 'صيفط على واتساب', sendNote: 'الطلب ديالك كيتفتح فواتساب، واجد باش تصيفطو ليونس.',
      needs: ['شراء', 'بيع', 'كراء', 'عرض عقار للكراء', 'تقييم عقاري'], foot: 'شقق، فيلات، كراء وأراضي', close: 'إغلاق', swipe: 'سحب باش تشوف كاع الصور.',
      cats: { all: 'كل العقارات', appartement: 'شقق', villa: 'فيلات', terrain: 'أراضي' }, deals: { all: 'الكل', vente: 'للبيع', location: 'للكراء' },
      count: n => n + ' عقار متوفر', pcount: n => n + ' عقار',
      quick: [['شقق للبيع فتامسنا', 'appartement', 'vente'], ['شقق للكراء فتامسنا', 'appartement', 'location'], ['فيلات للبيع فتامسنا', 'villa', 'vente'], ['أراضي للبيع', 'terrain', 'vente'], ['أرض منطقة R4', 'terrain', 'all', 'R4'], ['شقق مفروشة', 'appartement', 'all', 'مفروشة']],
      waMsg: 'السلام يونس، مهتم بـ: ', waLead: (n, p, w, m) => `السلام يونس، أنا ${n} (${p}). بغيت: ${w}. ${m}`
    }
  };
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const url = v => { const s = String(v || ''); return /^(\/|https:\/\/)/.test(s) ? esc(s) : ''; };
  const $ = s => document.querySelector(s);
  let lang = 'fr';
  try { lang = localStorage.getItem('lang') || (navigator.language || '').startsWith('ar') && 'ar' || 'fr'; } catch (e) {}
  const st = { cat: 'all', deal: 'all', q: '', proj: '' };
  let S = {}, B = [], P = [];
  const t = () => T[lang];
  const L = (o, k) => (o[k + '_' + lang] || o[k + '_fr'] || '');
  const waHref = msg => 'https://wa.me/' + encodeURIComponent((S.whatsapp || '').replace(/\D/g, '')) + (msg ? '?text=' + encodeURIComponent(msg) : '');
  const ICON = {
    fb: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.3V2.1L14.2 2C10.7 2 10 4.5 10 6.2v2.3H7.5v3.9H10V22h4v-9.6h3.1l.4-3.9z"/></svg>',
    ig: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    wa: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
    pic: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 7"/></svg>'
  };

  function socials(size) {
    const s = size || 34, st2 = `width:${s}px;height:${s}px`;
    return (S.facebook ? `<a class="soc fb" style="${st2}" href="${url(S.facebook)}" aria-label="Facebook" rel="noopener">${ICON.fb}</a>` : '') +
      (S.instagram ? `<a class="soc ig" style="${st2}" href="${url(S.instagram)}" aria-label="Instagram" rel="noopener">${ICON.ig}</a>` : '') +
      `<a class="soc wa" style="${st2}" href="${esc(waHref())}" aria-label="WhatsApp">${ICON.wa}</a>`;
  }

  function staticTexts() {
    const d = t();
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => { const v = d[el.dataset.t]; if (typeof v === 'string') el.textContent = v; });
    const nom = L(S, 'nom'), parts = nom.split(' ');
    document.querySelectorAll('[data-site=logo1]').forEach(e => e.textContent = parts[0] || '');
    document.querySelectorAll('[data-site=logo2]').forEach(e => e.textContent = parts.slice(1).join(' '));
    document.querySelectorAll('[data-site=sous]').forEach(e => e.textContent = L(S, 'sous_titre'));
    document.querySelectorAll('[data-site=nom]').forEach(e => e.textContent = nom);
    $('#lang').textContent = d.other; $('#q').placeholder = d.qPh;
    $('#copy').textContent = '© ' + new Date().getFullYear() + ' ' + nom;
    document.querySelectorAll('.wa-link').forEach(a => a.href = waHref());
    $('#socials').innerHTML = socials(34); $('#socials2').innerHTML = socials(44);
    $('#avatar').src = $('#avatar2').src = S.photo_agent || '';
    $('#heroimg').src = S.image_accueil || ''; $('#heroimg').alt = lang === 'ar' ? 'فيلا عصرية بمسبح ونخل' : 'Villa moderne avec piscine et palmiers';
    const v = $('#agentvideo'); if (S.video_agent && v.getAttribute('src') !== S.video_agent) { v.src = S.video_agent; v.poster = S.video_agent_poster || ''; }
    $('#adv').innerHTML = d.adv.map(x => `<li>${esc(x)}</li>`).join('');
    $('#contactinfo').innerHTML = `<p style="margin:0">${esc(d.wa)} <a dir="ltr" href="${esc(waHref())}">${esc(S.telephone1)}</a></p>` +
      (S.telephone2 ? `<p style="margin:0">${esc(d.tel)} <a dir="ltr" href="tel:+212${esc(String(S.telephone2).replace(/\D/g, '').replace(/^0/, ''))}">${esc(S.telephone2)}</a></p>` : '') +
      `<p style="margin:0;color:var(--muted)">${esc(d.zone)}</p>`;
    $('#f-need').innerHTML = d.needs.map(n => `<option>${esc(n)}</option>`).join('');
    $('#deal').innerHTML = Object.entries(d.deals).map(([k, v2]) => `<option value="${k}">${esc(v2)}</option>`).join('');
    const tk = (S.bandeau || []).map(b => `<a href="#biens" dir="auto"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0 10 5 5 10 0 5z" fill="#E3C26B"/></svg><span>${esc(L(b, 'texte'))}</span><b>${esc(L(b, 'valeur'))}</b></a>`).join('');
    $('#ticker').innerHTML = tk + tk;
    $('#offers').innerHTML = (S.prix || []).map(o => `<div class="offer"><h3 style="margin:0;font-size:20px;font-weight:600">${esc(L(o, 'titre'))}</h3><b>${esc(L(o, 'fourchette'))}</b><small>${esc(o.dh)}</small></div>`).join('');
    $('#quick').innerHTML = d.quick.map((r, i) => `<a href="#biens" data-quick="${i}">${esc(r[0])}</a>`).join('');
  }

  function visible() {
    const q = st.q.trim().toLowerCase();
    return B.filter(b => b.visible !== false &&
      (st.cat === 'all' || b.type === st.cat) && (st.deal === 'all' || b.transaction === st.deal) && (!st.proj || b.projet === st.proj) &&
      (!q || [b.titre_fr, b.titre_ar, b.lieu_fr, b.lieu_ar, b.details_fr, b.details_ar, b.prix_fr].join(' ').toLowerCase().includes(q)));
  }

  function renderList() {
    const d = t();
    $('#tabs').innerHTML = Object.entries(d.cats).map(([k, v]) => `<button class="tab" type="button" role="tab" aria-selected="${st.cat === k}" data-cat="${k}">${esc(v)}</button>`).join('');
    $('#pills').innerHTML = Object.entries(d.cats).map(([k, v]) => `<button type="button" aria-pressed="${st.cat === k}" data-cat="${k}">${esc(v)}</button>`).join('');
    $('#seg').innerHTML = Object.entries(d.deals).map(([k, v]) => `<button type="button" aria-pressed="${st.deal === k}" data-deal="${k}">${esc(v)}</button>`).join('');
    $('#deal').value = st.deal; if ($('#q').value !== st.q) $('#q').value = st.q;
    const items = visible();
    $('#count').textContent = d.count(items.length);
    $('#empty').hidden = items.length > 0;
    $('#empty').innerHTML = `${esc(d.empty)} <a href="${esc(waHref())}">${esc(d.emptyLink)}</a>`;
    $('#viewall').hidden = !(st.cat !== 'all' || st.deal !== 'all' || st.q || st.proj);
    $('#grid').innerHTML = items.map(b => {
      const isV = !!b.video, nPh = (b.photos || []).length;
      const deal = (b.transaction === "vente" || b.transaction === "location") ? d.deals[b.transaction] : d.dealNone;
      const badge = b.transaction === 'vente' ? '#1d2532' : b.transaction === 'location' ? '#8a6d1f' : '#6b7280';
      return `<article class="card"><button class="media" type="button" data-open="${esc(b.id)}" aria-label="${esc(L(b, 'titre'))}">
<img class="ph" src="${url(b.couverture)}" alt="${esc(L(b, 'titre'))}" loading="lazy"><span class="badge" style="background:${badge}">${esc(deal)}</span>
<span class="mtag">${isV ? ICON.play + esc(d.video) : ICON.pic + nPh + ' ' + esc(d.photos)}</span></button>
<div class="body"><p class="price">${esc(L(b, 'prix') || d.onAsk)}</p><p class="specs">${esc(L(b, 'details'))} · <span style="text-decoration:underline">${esc(deal)}</span></p>
<button class="ttl" type="button" data-open="${esc(b.id)}">${esc(L(b, 'titre'))}</button><p class="place">${esc(L(b, 'lieu'))}</p>
<a class="btn btn-wa" href="${esc(waHref(d.waMsg + L(b, 'titre') + ' (' + b.id + ')'))}">${ICON.wa}${esc(d.ask)}</a></div></article>`;
    }).join('');
  }

  function renderProjects() {
    const d = t();
    const tiles = P.map(p => {
      const n = B.filter(b => b.visible !== false && b.projet === p.id).length;
      return `<a class="pjt" href="#biens" data-proj="${esc(p.id)}">${p.image ? `<img src="${url(p.image)}" alt="">` : ''}<span><b>${esc(L(p, 'nom'))}</b>${n ? `<small>${esc(d.pcount(n))}</small>` : ''}</span></a>`;
    }).join('');
    $('#projects').innerHTML = tiles + tiles;
  }

  function openModal(id) {
    const b = B.find(x => x.id === id); if (!b) return;
    const d = t();
    const media = b.video
      ? `<video src="${url(b.video)}" poster="${url(b.couverture)}" controls autoplay playsinline style="width:100%;max-height:70vh;background:#000;border-radius:14px"></video>`
      : `<div class="strip">${(b.photos || []).map(p => `<img src="${url(p.image || p)}" alt="${esc(L(b, 'titre'))}">`).join('')}</div><p style="margin:0;color:var(--muted);font-size:14px">${esc(d.swipe)}</p>`;
    $('#mbox').innerHTML = `<div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start"><div><h3 style="margin:0;font-size:20px">${esc(L(b, 'titre'))}</h3><p style="margin:2px 0 0;color:var(--navy);font-weight:700">${esc(L(b, 'prix') || d.onAsk)}</p></div>
<button class="x" type="button" data-close aria-label="${esc(d.close)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d2532" stroke-width="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
${media}<p style="margin:0">${esc(L(b, 'details'))} · ${esc(L(b, 'lieu'))}</p><a class="btn" style="background:#25d366;color:#fff;min-height:48px" href="${esc(waHref(d.waMsg + L(b, 'titre') + ' (' + b.id + ')'))}">${esc(d.ask)}</a>`;
    $('#modal').classList.add('open'); $('#modal').setAttribute('aria-label', L(b, 'titre'));
    const x = $('#mbox .x'); if (x) x.focus();
  }
  function closeModal() { $('#modal').classList.remove('open'); $('#mbox').innerHTML = ''; }

  function renderAll() { staticTexts(); renderList(); renderProjects(); }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-cat],[data-deal],[data-open],[data-close],[data-proj],[data-quick]');
    if (!el) return;
    if (el.dataset.cat) { st.cat = el.dataset.cat; st.proj = ''; renderList(); }
    else if (el.dataset.deal) { st.deal = el.dataset.deal; renderList(); }
    else if (el.dataset.open) { openModal(el.dataset.open); }
    else if (el.hasAttribute('data-close')) { closeModal(); }
    else if (el.dataset.proj) { Object.assign(st, { proj: el.dataset.proj, cat: 'all', deal: 'all', q: '' }); renderList(); }
    else if (el.dataset.quick) { const r = t().quick[+el.dataset.quick]; Object.assign(st, { cat: r[1], deal: r[2], q: r[3] || '', proj: '' }); renderList(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal').classList.contains('open')) closeModal(); });
  $('#viewall').addEventListener('click', () => { Object.assign(st, { cat: 'all', deal: 'all', q: '', proj: '' }); renderList(); });
  $('#q').addEventListener('input', e => { st.q = e.target.value; renderList(); });
  $('#deal').addEventListener('change', e => { st.deal = e.target.value; renderList(); });
  $('#search').addEventListener('submit', e => { e.preventDefault(); $('#biens').scrollIntoView(); });
  $('#lang').addEventListener('click', () => { lang = lang === 'ar' ? 'fr' : 'ar'; try { localStorage.setItem('lang', lang); } catch (e) {} renderAll(); });
  $('#lead').addEventListener('submit', e => {
    e.preventDefault();
    const msg = t().waLead($('#f-name').value, $('#f-phone').value, $('#f-need').value, $('#f-msg').value);
    window.location.href = waHref(msg);
  });

  const get = p => fetch(p, { cache: 'no-cache' }).then(r => r.json());
  Promise.all([get('/data/site.json'), get('/data/biens.json'), get('/data/projets.json')]).then(([s, b, p]) => {
    S = s || {}; B = (b && b.biens) || []; P = (p && p.projets) || [];
    B.sort((x, y) => String(y.date || '').localeCompare(String(x.date || '')));
    renderAll();
  }).catch(() => { document.getElementById('grid').textContent = 'Erreur de chargement des biens.'; });
})();
