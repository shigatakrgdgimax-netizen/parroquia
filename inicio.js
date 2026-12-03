/* Sección: Inicio */
P.inicio=()=>{const h=D.inicio,d=h.don,p=h.pj,m=h.msc,ms=(h.velocidad||6)*1000;
const hero=car(h.slides.map((s,i)=>({c:'im'+(s.recortar?' rc':''),st:`--bgi:url(${esc(s.img||phImg(i))})`,h:`<div><small>${esc(s.bienvenida)}</small><h1>${esc(s.titulo)}</h1><p>${esc(s.sub)}</p></div>`})),{cls:'hero-c',ms,bar:1,x:'<span class="dn">↓</span>'});
const cards=car(h.tarjetas.map(x=>({h:`<div class="gi">${esc(x.icono)}</div><h2>${esc(x.titulo)}</h2><p>${esc(x.txt)}</p><a class="btn gl" href="${esc(x.url)}">${esc(x.boton)}</a>`})),{cls:'cd',ms});
const gal=car(h.galSlides.map((s,i)=>({c:'im'+(s.recortar?' rc':''),st:`--bgi:url(${esc(s.img||phImg(i+1))})`,h:`<div><small>${esc(h.galSub)}</small><h2>${esc(h.galTit)}</h2><p>${esc(s.titulo)}</p><p>${esc(h.galTxt)}</p><a class="btn" href="galeria.html">Ver Galería</a></div>`})),{cls:'gal-c',ms,bar:1});
return hero+`<section class="glass" style="${bg(h.tarjetasFondo,2)}">${cards}</section>
<div class="pg"><div class="don"><h2 style="margin:0">${esc(d.titulo)}</h2><p>${esc(d.sub)}</p><dl><dt>Banco</dt><dd>${esc(d.banco)}</dd><dt>Cuenta de Ahorros S/.</dt><dd>${esc(d.cuenta)}</dd><dt>CCI</dt><dd>${esc(d.cci)}</dd><dt>Titular</dt><dd>${esc(d.titular)}</dd></dl></div>
<h2 class="c">Síguenos</h2><p class="c tag">En redes sociales</p><div class="g3">${['instagram','youtube','facebook'].map(k=>`<div class="card c"><h3>${k[0].toUpperCase()+k.slice(1)}</h3><a class="btn s" href="${esc(D.site.redes[k])}" target="_blank" rel="noopener">Visitar</a></div>`).join('')}</div></div>
${gal}
<div class="pg"><div class="g2"><div class="card"><h2>${esc(p.titulo)}</h2><p>${esc(p.txt)}</p>${['instagram','facebook','tiktok'].filter(k=>p[k]).map(k=>`<a class="btn s" style="margin-right:6px" href="${esc(p[k])}" target="_blank" rel="noopener">${k}</a>`).join('')}</div><div class="img" style="background-image:url(${esc(p.img||phImg(2))})"></div></div><br>
<div class="g2"><div class="img" style="background-image:url(${esc(m.img||phImg(3))})"></div><div class="card"><h3 class="tag">${esc(m.sup)}</h3><h2>${esc(m.titulo)}</h2><p>${esc(m.txt)}</p><a class="btn" href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.boton)}</a></div></div>
<h2 class="c">Páginas de Interés</h2><p class="c tag">Recursos adicionales</p><div class="g3">${h.paginas.map(x=>`<a class="card c" href="${esc(x.url)}">${esc(x.n)}</a>`).join('')}</div></div>`};
PAGE='inicio';boot();
