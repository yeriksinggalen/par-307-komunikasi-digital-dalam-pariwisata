// Panduan belajar mandiri. Semua catatan hanya hidup di tab ini.
(() => {
  'use strict';
  const {code, rows, target, fallback, moodle} = {
  "code": "PAR 307",
  "rows": [
    [
      "01",
      "Kanal informasi",
      "Kebutuhan",
      "Kanal",
      "Rujukan resmi",
      "Kapan wisatawan perlu beralih dari media sosial ke sumber resmi?"
    ],
    [
      "02",
      "Perjalanan wisatawan",
      "Inspirasi",
      "Perencanaan",
      "Kunjungan",
      "Di mana informasi yang kurang jelas menghambat keputusan berkunjung?"
    ],
    [
      "03",
      "Titik kontak",
      "Pesan",
      "Pemeriksaan",
      "Pembaruan",
      "Jika dua kanal berbeda, informasi mana yang perlu diverifikasi dahulu?"
    ],
    [
      "04",
      "Cerita destinasi",
      "Objek",
      "Konteks",
      "Cerita",
      "Bagaimana membedakan cerita yang menarik dari klaim tanpa bukti?"
    ],
    [
      "05",
      "Etika dan akses",
      "Izin",
      "Aksesibilitas",
      "Kelayakan",
      "Mengapa materi berizin masih bisa sulit diakses pengunjung?"
    ],
    [
      "06",
      "Media sosial",
      "Tujuan",
      "Format",
      "Respons",
      "Apa yang berubah jika tujuan beralih dari pengenalan ke tindakan?"
    ],
    [
      "07",
      "Kalender editorial",
      "Pilar konten",
      "Kapasitas",
      "Jadwal",
      "Bagaimana menjaga variasi pesan ketika kapasitas produksi turun?"
    ],
    [
      "09",
      "Komunitas",
      "Komentar",
      "Kebutuhan",
      "Respons",
      "Kapan tanggapan publik perlu dilanjutkan melalui kanal pribadi?"
    ],
    [
      "10",
      "Komunikasi krisis",
      "Laporan",
      "Verifikasi",
      "Klarifikasi",
      "Informasi apa yang sudah aman disampaikan tanpa berspekulasi?"
    ],
    [
      "11",
      "Kreator",
      "Audiens",
      "Transparansi",
      "Kecocokan",
      "Mengapa kreator dengan pengikut terbanyak belum tentu paling sesuai?"
    ],
    [
      "12",
      "Strategi kampanye",
      "Sasaran",
      "Kanal",
      "Ajakan",
      "Apakah ajakan bertindak sesuai dengan kesiapan audiens?"
    ],
    [
      "13",
      "Produksi konten",
      "Naskah",
      "Pemeriksaan",
      "Publikasi",
      "Apa yang perlu diperbaiki sebelum video layak ditayangkan?"
    ],
    [
      "14",
      "Analitik dan KPI",
      "Interaksi",
      "Penyebut",
      "Rasio",
      "Bagaimana pemilihan penyebut mengubah interpretasi kinerja?"
    ],
    [
      "15",
      "Evaluasi",
      "Hasil",
      "Batas bukti",
      "Keputusan",
      "Hasil mana yang dapat dikaitkan dengan kampanye dan mana yang masih belum pasti?"
    ]
  ],
  "target": "#lesson > h2",
  "fallback": "01",
  "moodle": [
    72463,
    72464,
    72465,
    72466,
    72467,
    72468,
    72469,
    72471,
    72472,
    72473,
    72474,
    72475,
    72476,
    72477
  ]
};
  const notes = new Map();
  const byID = new Map(rows.map(row => [row[0],row]));
  const app = document.createElement('div');
  app.setAttribute('data-panduan-belajar',code);
  app.style.cssText = 'display:block;grid-column:1/-1;min-width:0;width:100%;margin:14px 0 20px';
  const view = app.attachShadow({mode:'open'});
  const [course,about,goals,simSelector,extra] = ["Komunikasi Digital dalam Pariwisata", "Rancang pesan untuk calon wisatawan, pilih kanal yang sesuai, lalu ukur respons audiens terhadap kampanye destinasi.", ["Tentukan kanal yang sesuai dengan kebutuhan informasi wisatawan.", "Pasangkan pesan dengan tahap perjalanan wisatawan.", "Temukan titik kontak yang menimbulkan kebingungan.", "Susun cerita destinasi dengan bukti yang dapat ditelusuri.", "Kenali risiko etika dan hambatan akses pada konten.", "Sesuaikan bentuk unggahan dengan perilaku audiens.", "Atur waktu dan urutan penerbitan konten.", "Pilih tanggapan yang membantu anggota komunitas.", "Prioritaskan informasi terverifikasi saat situasi berubah.", "Nilai kesesuaian kreator dengan tujuan kampanye.", "Hubungkan sasaran kampanye dengan pesan dan saluran.", "Tentukan unsur konten yang perlu diperbaiki sebelum tayang.", "Pilih indikator yang sesuai dengan tujuan komunikasi.", "Gunakan hasil kampanye untuk menentukan perbaikan berikutnya."], "#simulasi", true];
  const mast=document.createElement('div'), topView=mast.attachShadow({mode:'open'});
  const end=document.createElement('div'), endView=end.attachShadow({mode:'open'});
  mast.dataset.kelas=code;end.dataset.evaluasi=code;
  const sheet=document.createElement('style');
  sheet.textContent=`
    body.kelas{background:#f8f5ef;color:#242d34;font-family:system-ui,sans-serif}
    .kelas:not(.lihat) > header,.kelas #navigation,.kelas #nav,.kelas .layout>aside,.kelas main>nav#modules,.kelas main>.moduleNav,.kelas main:has(#pt-guide)>.hero,.kelas #forumLink,.kelas .hero-actions{display:none!important}
    .kelas .layout{display:block!important;padding-top:0;margin-top:0}
    .kelas .layout,.kelas>main,.kelas>main.wrap,.kelas>[data-kelas]{box-sizing:border-box;width:min(1140px,94%);max-width:1140px;margin-inline:auto;padding-inline:0}
    .kelas>#main.wrap{padding:0 0 28px}.kelas>main,.kelas .layout>main{padding-top:0;margin-top:0;min-width:0}
    .kelas main h2,.kelas main #title,.kelas #p09 h1{font-family:Georgia,serif;letter-spacing:-.025em;line-height:1.16;text-wrap:balance;font-size:clamp(24px,3vw,35px);margin-block:7px 12px}
    .kelas main :is(.card,.paper,.case,.simulation,.overview){border-radius:15px;border-color:#dfd7cb}
    .kelas main :is(.card,.case,.overview,.paper,.simulation) p{line-height:1.58}
    .kelas [data-evaluasi]{grid-column:1/-1;min-width:0;margin:24px 0 16px}
    .kelas .suplement{background:#fffdf9;border:1px solid #dfd7cb;padding:12px 16px;margin-block:12px;border-radius:13px}
    .kelas .suplement>summary{color:#863919;font:650 15px/1.5 system-ui;cursor:pointer}
    .kelas main :is(button,input,select,textarea){font-family:system-ui,sans-serif}
    .kelas main :is(button.primary,button#run,button#sendPost){background:#98411f;color:#fff}
    .kelas main :is(input[type=range],input[type=checkbox],input[type=radio]){accent-color:#98411f}
    .kelas main button:not([hidden]){border-radius:9px}
    .kelas main :focus-visible{outline:3px solid #bc5125;outline-offset:3px}
    @media(max-width:600px){.kelas main .case,.kelas main .overview{padding:14px}.kelas #case-figure img{max-height:200px;object-fit:cover}.kelas .layout>main{padding-inline:0}.kelas main{overflow-wrap:anywhere}}
  `;
  document.head.append(sheet);
  function jump(el){
    if(!el)return;
    el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
  }
  function assessment(){
    node('.test').open=true;jump(end);
  }
  function comments(){
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    if(forum?.hidden)document.getElementById('explore')?.click();
    jump(forum);
  }
  function start(){jump(document.querySelector(simSelector)||document.querySelector('main'))}
  function heading(id){
    const pos=rows.findIndex(r=>r[0]===id);
    const arrow=(row,sign,label)=>row?`<a href="${href(row[0])}" aria-label="${label} · P${row[0]}" title="${row[1]}">${sign}</a>`:`<span aria-hidden="true">${sign}</span>`;
    topView.innerHTML=`<style>
      *{box-sizing:border-box}:host{display:block;font:15px/1.5 system-ui,sans-serif;color:#242d34;padding:18px 0 22px;text-align:left}
      .hero{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 20px}
      img{width:clamp(114px,13vw,154px);grid-area:1/2/3/3;mix-blend-mode:multiply}
      h1{font:700 clamp(28px,3.3vw,44px)/1.06 Georgia,serif;letter-spacing:-.036em;margin:6px 0 0;text-wrap:balance}
      small{font-size:12px;letter-spacing:.09em;color:#94401e;font-weight:750;text-transform:uppercase}
      p{margin:0;max-width:82ch;color:#475765;text-wrap:pretty}
      nav,.actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
      nav{border-top:1px solid #dacfc0;padding-top:14px;margin-top:15px}
      .actions{margin-left:auto}
      button,a,span,select{display:inline-flex;align-items:center;justify-content:center;min-height:42px;background:#fffefa;
        color:#293e51;text-decoration:none;border:1px solid #d8cdbc;border-radius:10px;cursor:pointer;font:650 14px system-ui;padding:7px 13px}
      select{width:min(30vw,330px);text-overflow:ellipsis;font-size:16px}
      span,nav>a{width:42px;font-size:20px}span{opacity:.45;cursor:default}
      .more{font-size:13px;text-decoration:underline;background:none;border:none;padding:0 0 0 8px;min-height:26px;color:#8e3e1d}
      .primary{background:#9a411f;color:white;border-color:#9a411f}
      :is(button,a,select):hover{border-color:#9a411f;background:#fbe6d6;color:#7a3013}
      :focus-visible{outline:3px solid #b14f24;outline-offset:2px}
      @media(max-width:900px){select{flex:1;min-width:0;width:0}.actions{width:100%}.actions button{flex:1}}
      @media(max-width:600px){:host{padding:12px 0 16px}.hero{gap:8px}small{font-size:10px}img{width:75px;grid-row:1}h1{font-size:24px}p{grid-column:1/-1;font-size:14px}nav{margin-top:10px;padding-top:10px}nav,.actions{gap:5px}button,select{padding:5px 7px}button{font-size:13px}.actions button:first-child{flex:1.5}}
    </style><div class="hero"><div><small>${code} · ${rows.length} pertemuan</small><h1>${course}</h1></div>
    <img alt="" src="data:image/jpeg;base64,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">
    <p>${about}${extra?'<button class="more" aria-expanded="'+document.body.classList.contains('lihat')+'">Lihat pengantar</button>':code==='SFT 401'?'<a class="more" href="hub.html#daftar">Semua pertemuan</a>':''}</p></div>
    <nav aria-label="Navigasi belajar">${arrow(rows[pos-1],'←','Sebelumnya')}
      <select aria-label="Pilih pertemuan">${rows.map(([n,t])=>`<option value="${n}" ${n===id?'selected':''}>P${n} · ${t}</option>`).join('')}</select>
      ${arrow(rows[pos+1],'→','Berikutnya')}<button class="search" aria-haspopup="dialog">Cari topik</button>
      <div class="actions"><button class="primary">Simulasi ↓</button><button class="eval">Evaluasi</button><button class="reviews">Ulasan</button></div>
    </nav>`;
    const get=s=>topView.querySelector(s);
    get('select').onchange=e=>{location.href=href(e.target.value)};
    get('.primary').onclick=start;get('.eval').onclick=assessment;get('.reviews').onclick=comments;
    get('.search').onclick=()=>node('.open').click();
    if(extra){
      const more=get('.more');
      const toggle=show=>{more.textContent=show?'Tutup pengantar':'Lihat pengantar';more.setAttribute('aria-expanded',show)};
      toggle(document.body.classList.contains('lihat'));
      more.onclick=()=>toggle(document.body.classList.toggle('lihat'));
    }
  }
  function fold(selector,label){
    const piece=document.querySelector(selector);
    if(!piece)return;
    let wrap=piece.parentNode;
    if(!wrap.classList.contains('suplement')){
      wrap=document.createElement('details');wrap.className='suplement';
      const text=document.createElement('summary');text.textContent=label;
      piece.before(wrap);wrap.append(text,piece);
      wrap.open=selector==='#kuis-p01'&&new URLSearchParams(location.search).get('kuis')==='1';
    }
    wrap.hidden=piece.hidden;
  }
  function layout(){
    if(!mast.isConnected){
      (document.querySelector('body>header')||main).before(mast);
      document.body.classList.add('kelas');
    }
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    const guide=document.getElementById('pt-guide');
    if(guide&&forum&&(guide.compareDocumentPosition(forum)&Node.DOCUMENT_POSITION_PRECEDING))guide.after(forum);
    if(forum){if(forum.previousElementSibling!==end)forum.before(end)}
    else if(!end.isConnected)main.append(end);
    for(const e of main.querySelectorAll('h2 + div,h1 + div,[data-panduan-belajar]+div')){
      if(e!==app&&e!==end&&e.shadowRoot?.querySelector('button')&&e!==forum)e.hidden=true;
    }
    if(code==='PMB 102'){
      fold('#guide','Panduan dan contoh perjalanan');fold('#website-pendamping','Situs pendamping');fold('#watch','Hal yang perlu diamati');
    }
    if(code==='PAR 307')fold('#lesson .guide','Panduan membaca kasus');
    if(code==='PAR 103')fold('#kuis-p01','Kuis lengkap pertemuan 01');
  }
  const node = selector => view.querySelector(selector)||endView.querySelector(selector);
  const style = `
    :host{isolation:isolate;color-scheme:light}
    *{box-sizing:border-box}
    .panel,dialog{font:normal 15px/1.48 system-ui,sans-serif;text-align:left;color:#172f47;letter-spacing:normal}
    .panel{container-type:inline-size;overflow:hidden;background:#fff;border:1px solid #d2dee8;border-radius:16px;box-shadow:0 3px 9px #193d5109}
    .bar,.tools,.end{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;justify-content:space-between}
    .bar{background:#233e51;color:white;padding:11px 16px;border-left:5px solid #de793e}
    .bar b{font-size:13px;letter-spacing:.055em;text-transform:uppercase}
    .tools{justify-content:flex-start}
    button,a,input,textarea{font:inherit;color:inherit}
    button,a{font-size:14px;cursor:pointer;font-weight:670;text-underline-offset:3px}
    button{border:0;background:none;border-radius:9px;min-height:36px;padding:6px 10px}
    .bar button{background:#ffffff1c;border:1px solid #ffffff60}
    .bar button:hover{background:#ffffff35}
    :focus-visible{outline:3px solid #f38131;outline-offset:2px}
    .body{padding:14px 16px 10px}
    .q{margin:0 0 12px;font-size:clamp(16px,2.2cqi,19px);line-height:1.4;font-weight:700;text-wrap:pretty}
    ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;gap:22px;margin:0;padding:0}
    li{position:relative;display:flex;align-items:center;gap:9px;background:#e9f2ff;color:#244b77;border-radius:11px;padding:11px;font-size:14px;font-weight:660;overflow-wrap:anywhere}
    li:nth-child(2){background:#fff0df;color:#843506}
    li:nth-child(3){background:#f0edfd;color:#4d3d83}
    li:not(:last-child)::after{content:"→";position:absolute;right:-20px;width:18px;text-align:center;color:#86654c;font-size:18px}
    svg{flex:none;width:25px;height:25px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    details{margin-top:9px}summary{cursor:pointer;font-weight:650;font-size:14px;padding:5px 0;color:#994316}
    .hint{margin:6px 0 12px;color:#415b6b}
    .notes{display:grid;gap:10px;grid-template-columns:1fr 1fr}
    label{display:block;font-weight:630}
    input,textarea{display:block;margin-top:5px;resize:vertical;font:400 16px/1.5 system-ui;color:#142f46;background:#fff;padding:9px 11px;border-radius:8px;border:1px solid #9eafbe;width:100%;min-width:0}
    .end{margin:10px 0 4px}.end span{flex:1 1 200px;font-size:13px;color:#4a606c}
    .save{background:#173747;color:white;padding:9px 14px}.save:disabled{opacity:.5;cursor:default}
    dialog{width:min(94vw,660px);padding:20px;border:none;border-radius:18px;box-shadow:0 16px 50px #16263e45;max-height:85dvh}
    dialog::backdrop{background:#102337a8}
    dialog button{background:#ecf1f5}
    dialog strong{font-size:20px}
    .menu{display:grid;gap:7px;margin-top:14px}
    .menu a{display:flex;gap:12px;text-decoration:none;color:#173747;align-items:center;background:#f4f7fa;padding:10px 12px;border-radius:9px}
    .menu a:hover,.menu a[aria-current]{background:#ffeddb;color:#843506}
    .menu small{display:block;font-size:13px;font-weight:440}
    @container(max-width:550px){.body{padding:12px}.bar{padding:8px 12px}.bar b{font-size:12px}ol{grid-template-columns:1fr;gap:8px}li{padding:7px 11px}li:not(:last-child)::after{content:none}li svg{width:21px;height:21px}.notes{grid-template-columns:1fr}.q{font-size:16px}}
    .story{margin:4px 0 10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px}
    .story strong{font-size:15px;font-weight:720;line-height:1.35}
    .story small,.detail small{font-size:12px;display:block;color:#506575}
    .story .play,.judge{color:white;background:#173747;padding:8px 14px}
    .play:hover,.judge:hover{background:#295576}
    .flow li{padding:0;align-items:stretch;flex-direction:column;transition:background-color .3s}
    .flow li::after{top:calc(50% - 14px)}
    .flow .step{display:flex;width:100%;align-items:center;gap:9px;text-align:left;padding:10px;line-height:1.28;overflow-wrap:anywhere;min-width:0}
    .flow .step:hover{background:#ffffff70}
    .step svg{width:46px;height:46px;background:#ffffffdb;padding:5px;border-radius:12px;stroke-width:1.5}
    .step small{font-weight:650;display:block;font-size:11px;letter-spacing:.09em;margin-bottom:4px}
    .flow .chosen{box-shadow:inset 0 0 0 2px currentColor}
    .flow .chosen:not(:last-child)::after{color:#a64000}
    .step span{min-width:0}
    .detail{padding:0 12px 12px;color:#233d52;font-size:14px;font-weight:450;line-height:1.45}
    .storyNav{display:flex;gap:5px;align-items:center;margin:9px 0;flex-wrap:wrap}
    .storyNav button,.retry{color:#163747;background:#e8eff3}
    .storyNav span{margin-right:auto;font-size:13px;font-weight:650}
    .storyNav button:disabled{opacity:.45;cursor:default}
    .test{margin-top:12px;padding-top:8px;border-top:1px solid #dbe6ed}
    .test summary{color:#214978}
    .test fieldset{border:0;min-width:0;padding:0;margin:10px 0}
    .test legend{font-weight:700;margin:0 0 10px;padding:0;font-size:16px}
    .answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .answers label{display:flex;position:relative;align-items:center;gap:10px;font-weight:480;font-size:14px;line-height:1.4;padding:10px;border:1px solid #c4d4e2;border-radius:10px;cursor:pointer;grid-column:auto;overflow-wrap:anywhere}
    .answers label:hover,.answers label:has(:checked){background:#eff5ff;border-color:#23508a}
    .answers input{flex:none;accent-color:#173747;margin:0;padding:0;width:17px;height:17px}
    .answers .right{outline:2px solid #286384}
    .answers .wrong{outline:2px solid #ad421b}
    .reply:not(:empty){margin:12px 0 4px;padding:12px;background:#edf3ff;border-left:4px solid #315782;color:#173658;border-radius:4px 10px 10px 4px;font-size:14px}
    .reply.warn:not(:empty){background:#fff3e8;border-color:#b34b19;color:#7a3913}
    .reply b{display:block;margin-bottom:4px}
    [hidden]{display:none!important}
    @keyframes travel{from{transform:translateX(-4px);opacity:.35}to{transform:translateX(4px);opacity:1}}
    @keyframes rise{from{transform:translateY(5px);opacity:.35}to{transform:translateY(0);opacity:1}}
    @keyframes trace{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}
    @media(prefers-reduced-motion:no-preference){
      .moving .chosen .detail{animation:rise .38s ease-out}
      .moving .chosen svg path{stroke-dasharray:160;animation:trace 1.1s ease-out}
      .moving .chosen:not(:last-child)::after{animation:travel .72s alternate 5 ease-in-out}
    }
    @container(max-width:660px){
      .flow,.answers{grid-template-columns:1fr;gap:7px}
      .flow li:not(:last-child)::after{content:none}
      .flow .step{padding:7px 11px;gap:10px}
      .flow .step small{display:inline;margin-right:6px}
      .flow .step svg{width:35px;height:35px;padding:3px;border-radius:8px}
      .detail{padding:0 12px 10px 56px}
      .storyNav span{flex-basis:100%}
    }

    .flow li.pending .detail{visibility:hidden}
    .flow .step:focus-visible{outline-offset:-3px}
    .storyNav button{min-width:42px}
    @media print{.play,.storyNav,.judge,.retry{display:none!important}}
    @media print{.bar{color:#172f47}.tools,dialog,.save{display:none}}
  `;
  // Skema proses. Tiap simpul berpasangan dengan satu bukti pada kasus.
  const cases = {
  "01": [
    "Feri menuju Liberty Island",
    "phone clock ticket",
    "Video perjalanan menampilkan jadwal lama.",
    "Wisatawan hendak membeli tiket minggu ini.",
    "Operator menyediakan jadwal bertanggal.",
    "Sumber mana yang harus diutamakan sebelum membeli?",
    [
      "Tangkapan layar tanpa tanggal",
      "Komentar terpopuler pada video",
      "Jadwal resmi operator untuk tanggal kunjungan",
      "Durasi perjalanan kreator"
    ],
    2,
    "Jadwal resmi yang sesuai tanggal lebih relevan untuk keputusan keberangkatan daripada pengalaman masa lalu."
  ],
  "02": [
    "Kunjungan ke Louvre",
    "phone map ticket",
    "Foto koleksi menarik perhatian.",
    "Pengunjung mencari slot masuk.",
    "Tautan berhenti di galeri foto.",
    "Di mana hambatan terjadi?",
    [
      "Saat pengambilan foto di lokasi",
      "Saat penulisan ulasan",
      "Peralihan dari inspirasi ke perencanaan",
      "Ketika wisatawan pulang"
    ],
    2,
    "Pengunjung sudah tertarik tetapi belum menemukan informasi praktis untuk merencanakan kunjungan."
  ],
  "03": [
    "Status kunjungan Arches",
    "phone lens check",
    "Poster lama menyebut jalur terbuka.",
    "Halaman kondisi memuat pemberitahuan baru.",
    "Tanggal unggahan ulang poster lebih baru dari isi aslinya.",
    "Apa yang harus dibandingkan terlebih dahulu?",
    [
      "Warna poster",
      "Jumlah pengikut pengunggah",
      "Banyaknya unggahan ulang",
      "Waktu berlaku dan lokasi dalam pengumuman resmi"
    ],
    3,
    "Tanggal berbagi ulang tidak mengubah periode berlaku informasi yang dibagikan."
  ],
  "04": [
    "Koleksi Batu Rosetta",
    "museum file talk",
    "Katalog mencatat ciri objek.",
    "Penulis menambahkan dialog imajinatif.",
    "Pembaca perlu membedakan fakta dan reka cerita.",
    "Bagaimana menyajikan dialog tersebut?",
    [
      "Tandai sebagai dramatisasi dan rujuk katalog untuk fakta",
      "Sajikan sebagai kutipan asli",
      "Hilangkan asal informasi",
      "Anggap dialog benar karena menarik"
    ],
    0,
    "Penanda dramatisasi memisahkan interpretasi kreatif dari informasi koleksi yang dapat diperiksa."
  ],
  "05": [
    "Akses video destinasi",
    "check phone talk",
    "Produser telah memperoleh izin tayang.",
    "Narasi menjelaskan pilihan jalur.",
    "Video belum dapat dipahami tanpa suara.",
    "Apa yang perlu ditambahkan?",
    [
      "Takarir narasi dan bunyi penting",
      "Musik yang lebih keras",
      "Transisi lebih cepat",
      "Logo pemberi izin"
    ],
    0,
    "Izin mengatur penggunaan materi. Takarir menyampaikan informasi audio kepada penonton yang tidak mendengarnya."
  ],
  "06": [
    "Kampanye Tourism Australia",
    "phone people ticket",
    "Film pendek memperkenalkan destinasi.",
    "Tim ingin penonton menyusun perjalanan.",
    "Halaman rencana perjalanan tersedia.",
    "Indikator apa yang paling dekat dengan sasaran baru?",
    [
      "Lama musik pembuka",
      "Jumlah pengikut awal",
      "Impresi film",
      "Jumlah pengunjung yang menyimpan rencana"
    ],
    3,
    "Menyimpan rencana menunjukkan langkah perencanaan. Tayangan hanya menunjukkan paparan."
  ],
  "07": [
    "Kalender Destination NSW",
    "file clock phone",
    "Tim memiliki enam jam produksi.",
    "Satu video memerlukan empat jam.",
    "Satu panduan singkat memerlukan dua jam.",
    "Kombinasi apa yang memuat dua format dalam batas waktu?",
    [
      "Satu video dan satu panduan",
      "Tiga panduan",
      "Satu video dan dua panduan",
      "Dua video"
    ],
    0,
    "Empat jam ditambah dua jam memenuhi kapasitas dan mempertahankan dua format."
  ],
  "09": [
    "Moderasi Destination Canada",
    "talk ticket lock",
    "Pengunjung mengeluhkan pesanan.",
    "Pemeriksaan memerlukan nomor reservasi.",
    "Balasan awal akan terlihat publik.",
    "Bagaimana menindaklanjuti keluhan?",
    [
      "Minta kode pemesanan di komentar",
      "Akui keluhan dan arahkan ke layanan privat resmi",
      "Unggah tangkapan layar transaksi",
      "Abaikan pertanyaan"
    ],
    1,
    "Tanggapan publik dapat menjelaskan proses. Informasi transaksi perlu kanal yang membatasi siapa yang dapat membacanya."
  ],
  "10": [
    "Pembaruan kondisi Arches",
    "alert lens phone",
    "Laporan pengunjung menyebut gangguan.",
    "Petugas baru mengonfirmasi satu area.",
    "Waktu pembukaan kembali belum diketahui.",
    "Apa yang layak diumumkan saat ini?",
    [
      "Area terkonfirmasi dan waktu pembaruan informasi",
      "Kepastian waktu buka tanpa sumber",
      "Penutupan seluruh kawasan",
      "Perkiraan penyebab dari komentar"
    ],
    0,
    "Batasi pengumuman pada lokasi dan status yang diketahui. Sampaikan kapan informasi berikutnya tersedia."
  ],
  "11": [
    "Kreator wisata Singapura",
    "people chart lens",
    "Kreator A menjangkau 10.000 orang.",
    "Kreator B menjangkau 4.000 orang.",
    "Proporsi audiens sasaran A 10% dan B 50%.",
    "Siapa menjangkau lebih banyak orang dalam sasaran?",
    [
      "B dengan 4.000 orang",
      "A dengan 1.000 orang",
      "A dengan 10.000 orang",
      "B dengan 2.000 orang"
    ],
    3,
    "Jumlah sasaran A adalah 1.000 dan B 2.000. Jangkauan total tidak menggambarkan kecocokan audiens."
  ],
  "12": [
    "Starring GREAT Britain",
    "phone pin route",
    "Penonton tertarik lokasi syuting.",
    "Mereka belum memilih tanggal wisata.",
    "Peta lokasi dan contoh rute tersedia.",
    "Ajakan apa yang paling sesuai untuk tahap ini?",
    [
      "Beri ulasan pascakunjungan",
      "Jelajahi rute lokasi syuting",
      "Unduh bukti pembayaran",
      "Konfirmasi kedatangan hari ini"
    ],
    1,
    "Peta membantu penonton mengubah minat menjadi alternatif perjalanan sebelum memilih tanggal."
  ],
  "13": [
    "If You Seek",
    "file lens phone",
    "Naskah memuat rute pendakian.",
    "Video memperlihatkan lokasi berbeda.",
    "Tim menyiapkan publikasi.",
    "Pemeriksaan apa yang paling relevan?",
    [
      "Percepat narasi",
      "Perbesar logo",
      "Cocokkan gambar, nama lokasi, dan sumber rute",
      "Tambah efek transisi"
    ],
    2,
    "Ketidaksesuaian lokasi berpotensi mengarahkan wisatawan secara keliru meskipun kualitas produksi tinggi."
  ],
  "14": [
    "Metrik VisitScotland",
    "people chart lens",
    "Sebuah unggahan menghasilkan 200 interaksi.",
    "Jangkauan mencakup 4.000 akun.",
    "Tayangan berjumlah 5.000.",
    "Berapa rasio interaksi berbasis jangkauan?",
    [
      "5%",
      "20%",
      "4%",
      "25%"
    ],
    0,
    "Gunakan 200 dibagi 4.000 akun. Empat persen memakai jumlah tayangan sebagai penyebut."
  ],
  "15": [
    "Evaluasi kampanye VisitBritain",
    "chart clock check",
    "Kunjungan naik setelah kampanye.",
    "Periode yang sama bertepatan dengan liburan.",
    "Tidak tersedia kelompok pembanding.",
    "Kesimpulan mana yang dapat dipertanggungjawabkan?",
    [
      "Kunjungan meningkat dan pengaruh kampanye perlu diuji",
      "Liburan pasti tidak berpengaruh",
      "Seluruh kenaikan disebabkan iklan",
      "Kampanye terbukti gagal"
    ],
    0,
    "Urutan waktu saja belum memisahkan pengaruh kampanye dari musim liburan."
  ]
};
  const symbols = {
    museum:'M2 9L16 2 30 9Z M4 12H28 M6 13V25M11 13V25M16 13V25M21 13V25M26 13V25M4 26H28M2 29H30',
    people:'M12 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8 27V24a8 7 0 0 1 16 0V27ZM7 9a3 3 0 1 0 0 6M6 18Q2 19 2 25H5M25 9a3 3 0 1 1 0 6M26 18Q30 19 30 25H27',
    talk:'M3 4H24V18H12L6 23V18H3ZM9 9H19M9 13H16M28 11H30V25H26V29L20 25H14V22',
    chart:'M3 4V28H30M8 24V16H12V24ZM16 24V12H20V24ZM24 24V7H28V24ZM7 11L15 7L19 8L26 3',
    clock:'M3 16a13 13 0 1 0 26 0a13 13 0 1 0-26 0M16 8V16L22 19M6 16H7M25 16H26M16 25V26',
    route:'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M11 8H24a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8H26M21 19L26 24 21 29',
    pin:'M16 26S6 17 6 12a10 10 0 1 1 20 0Q26 17 16 26ZM12 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M7 23C-8 31 40 31 25 23',
    lens:'M3 13a10 10 0 1 0 20 0a10 10 0 1 0-20 0M20 20L29 29M7 13L11 10L15 14L19 10',
    ticket:'M2 7H30V13a3 3 0 0 0 0 6V25H2V19a3 3 0 0 0 0-6ZM21 7V10M21 14V18M21 22V25M8 13H16M8 18H13',
    check:'M28 14V27H4V5H21M9 14L15 20L29 5',
    map:'M2 7L11 3L21 7L30 3V25L21 29L11 25L2 29ZM11 3V25M21 7V29M5 19L10 14L18 19L26 12',
    money:'M3 10H29V26H3ZM6 6H26M12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 18H8M24 18H26',
    phone:'M9 2H23Q25 2 25 5V27Q25 30 23 30H9Q7 30 7 27V5Q7 2 9 2ZM12 6H20M14 26H18M11 20L15 16L18 18L22 12',
    alert:'M16 3L30 28H2ZM16 12V19M16 23V24',
    file:'M6 3H19L26 10V29H6ZM19 3V10H26M11 14H21M11 19H21M11 24H17',
    lock:'M5 13H27V29H5ZM10 13V9a6 6 0 0 1 12 0V13M14 20a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 22V25',
    server:'M3 4H29V13H3ZM3 17H29V26H3ZM7 8H9M14 8H24M7 21H9M14 21H24M16 13V17',
    network:'M11 3H21V10H11ZM2 21H12V28H2ZM20 21H30V28H20ZM16 10V15M7 21V15H25V21'
  };
  let cancelPlay=()=>{};
  function casePanel(id,labels){
    const [name,sequence,first,second,third,prompt,choices]=cases[id];
    const figures=sequence.split(' ');
    return `<div class="story"><div><strong>${name}</strong><small>Contoh dengan data simulasi tetap</small></div>
      <button type="button" class="play" aria-controls="alur">▶ Putar kasus</button></div>
      <ol class="flow" id="alur" aria-label="Alur kasus">${labels.map((label,i)=>`
      <li><button type="button" class="step" aria-expanded="false" aria-controls="bukti${i}">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="${symbols[figures[i]]}"/></svg>
        <span><small>0${i+1}</small>${label}</span></button>
        <div id="bukti${i}" class="detail" hidden>${[first,second,third][i]}</div></li>`).join('')}</ol>
      <div class="storyNav" hidden><span aria-live="polite"></span>
        <button class="prev" type="button" aria-label="Tahap sebelumnya">←</button>
        <button class="next" type="button" aria-label="Tahap berikutnya">→</button>
        <button class="shrink" type="button">Ringkas</button></div>
      <details class="test"><summary>Cek pemahaman · 1 soal</summary>
        <fieldset><legend>${prompt}</legend><div class="answers">${choices.map((answer,i)=>`
          <label><input type="radio" name="jawaban" value="${i}"><span>${'ABCD'[i]}. ${answer}</span></label>`).join('')}</div></fieldset>
        <div class="end"><button type="button" class="judge">Periksa jawaban</button>
          <button type="button" class="retry" hidden>Coba lagi</button><span>Evaluasi mandiri tanpa pengiriman nilai.</span></div>
        <div class="reply" role="status" aria-live="polite"></div></details>`;
  }
  function wireCase(id){
    const [,,,,,,choices,solution,why]=cases[id];
    const play=node('.play'), flow=node('.flow'), nav=node('.storyNav'), test=node('.test');
    const all=sel=>[...view.querySelectorAll(sel),...endView.querySelectorAll(sel)];
    const steps=all('.step'), details=all('.detail'), radios=all('.answers input');
    let index=-1, timer=null;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop(){
      clearTimeout(timer);timer=null;flow.classList.remove('moving');
      play.textContent=index<0?(reduce?'Baca kasus':'▶ Putar kasus'):index===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
    }
    cancelPlay=stop;
    function show(n,auto=false){
      stop();index=n;
      nav.hidden=n<0;
      if(auto){flow.classList.add('moving')}
      steps.forEach((button,i)=>{
        const chosen=n===i;
        button.parentElement.classList.toggle('chosen',chosen);
        button.parentElement.classList.toggle('pending',auto && i>n);
        if(auto&&i>n)details[i].setAttribute('aria-hidden','true');else details[i].removeAttribute('aria-hidden');
        button.setAttribute('aria-expanded',String(n>=0));
        if(chosen)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
        details[i].hidden=n<0;
      });
      node('.prev').disabled=n<=0;node('.next').disabled=n===2;
      node('.storyNav span').textContent=n<0?'':'Tahap '+(n+1)+' dari 3 · '+steps[n].querySelector('span').lastChild.textContent;
      if(auto&&n<2){
        play.textContent='Ⅱ Jeda';
        timer=setTimeout(()=>show(n+1,true),4300);
      }else{
        play.textContent=n<0?(reduce?'Baca kasus':'▶ Putar kasus'):n===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
      }
    }
    play.onclick=()=>{if(timer!==null)show(index);else show((index+1)%3,!reduce)};
    steps.forEach((b,i)=>b.onclick=()=>show(i));
    node('.prev').onclick=()=>show(Math.max(0,index-1));
    node('.next').onclick=()=>show(Math.min(2,index+1));
    node('.shrink').onclick=()=>{show(-1);play.focus()};
    test.ontoggle=()=>{if(test.open&&timer!==null)show(index)};
    const reply=node('.reply'), retry=node('.retry');
    function clean(){
      reply.replaceChildren();retry.hidden=true;
      radios.forEach(r=>r.parentElement.classList.remove('right','wrong'));
    }
    radios.forEach(r=>r.onchange=clean);
    node('.judge').onclick=()=>{
      clean();const ix=radios.findIndex(r=>r.checked);
      reply.classList.toggle('warn',ix!==solution);
      if(ix<0){reply.textContent='Pilih satu jawaban terlebih dahulu.';return}
      const correct=ix===solution;
      radios[ix].parentElement.classList.add(correct?'right':'wrong');
      const title=document.createElement('b');
      title.textContent=correct?'Tepat. '+choices[solution]:'Belum tepat. Periksa kembali pilihan '+ 'ABCD'[ix]+'.';
      reply.append(title,why);retry.hidden=false;
    };
    retry.onclick=()=>{clean();radios.forEach(r=>r.checked=false);radios[0].focus()};
    stop();
  }
  function lessonID(){
    if(code==='SFT 401'){
      if(document.getElementById('p09'))return '09';
      return new URLSearchParams(location.search).get('p') || location.hash.slice(2);
    }
    const current=document.querySelector('#nav [aria-current],#navigation [aria-current],#modules a[aria-current]');
    const hash=current?.hash || location.hash;
    const id=hash.match(/^#p(\d{2})$/i)?.[1];
    return byID.has(id)?id:fallback;
  }
  function href(id){
    if(code==='SFT 401')return id==='09'?'p09.html#p09':'module.html?p='+id;
    return '#p'+id;
  }
  let active;
  function render(id){
    cancelPlay();
    active=id;
    const [key,title,one,two,three,question]=byID.get(id);
    const values=notes.get(id)||['',''];
    const url=moodle?'<a target="_blank" rel="noopener" href="https://elearning.atmajaya.ac.id/lms/course/section.php?id='+moodle[rows.findIndex(r=>r[0]===id)]+'">Moodle ↗</a>':'';
    view.innerHTML=`<style>${style}</style>
      <section class="panel" aria-label="Panduan belajar">
        <div class="bar"><b>Tujuan belajar · P${key}</b>
          <div class="tools">${url}<button class="open" hidden type="button" aria-haspopup="dialog">Cari topik</button></div>
        </div>
        <div class="body">
          <p style="margin:0 0 8px;color:#495969">${goals[rows.findIndex(r=>r[0]===id)]}</p><p class="q">${question}</p>
          ${casePanel(id,[one,two,three])}
          <div class="end"><button class="start" style="background:#99401e;color:white;padding:10px 16px" type="button">Mulai simulasi ↓</button></div>
          <details><summary>Bandingkan dua percobaan</summary>
            <p class="hint">Catat kondisi awal dan hasilnya. Ubah satu pilihan di simulasi, lalu catat hasil kedua dengan ukuran yang sama.</p>
            <div class="notes">${['A · Kondisi awal dan hasil','B · Perubahan dan hasil'].map((text,i)=>'<label>'+text+'<textarea autocomplete="off" rows="2" maxlength="3000" placeholder="'+['Apa yang Anda amati?','Apa yang berubah?'][i]+'"></textarea></label>').join('')}</div>
            <div class="end"><span>Catatan pribadi hanya ada di halaman ini. Unduh sebelum memuat ulang atau berpindah halaman.</span><button type="button" class="save">Unduh catatan .txt</button></div>
          </details>
        </div>
      </section>
      <dialog aria-label="Cari topik pertemuan">
        <div class="end"><strong>${code} · Peta belajar</strong><button class="close" type="button">Tutup ×</button></div>
        <label>Cari nomor, topik, atau konsep<input type="search" autofocus placeholder="Contoh: P09 atau ${one.toLowerCase()}"></label>
        <div class="menu"></div>
      </dialog>`;
    heading(id);
    endView.innerHTML=`<style>${style}</style><section class="panel" aria-label="Evaluasi mandiri">
      <div class="bar"><b>Evaluasi mandiri · P${key}</b></div>
      <div class="body"><strong>${title}</strong></div></section>`;
    endView.querySelector('.body').append(...view.querySelectorAll('details'));
    const recap=document.createElement('p');recap.className='hint';
    recap.textContent=cases[id][0]+' · '+cases[id].slice(2,5).join(' ');
    node('.test summary').after(recap);
    node('.start').onclick=start;
    wireCase(id);
    const inputs=Array.from(endView.querySelectorAll('textarea'));
    const save=node('.save');
    function update(){save.disabled=!values.some(v=>v.trim())}
    inputs.forEach((field,i)=>{
      field.value=values[i];
      field.oninput=()=>{values[i]=field.value;notes.set(id,values);update()};
    });
    update();
    save.onclick=()=>{
      const data=[code+' · P'+key+' · '+title,question,[one,two,three].join(' → '),
        'A · Kondisi awal dan hasil',values[0],'B · Perubahan dan hasil',values[1]];
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([data.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      link.download=code.replace(' ','')+'-P'+key+'-catatan.txt';
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
    const dialog=node('dialog'), search=node('input'), menu=node('.menu');
    function filter(){
      const term=search.value.trim().toLowerCase();
      menu.replaceChildren();
      for(const [n,caption,x,y,z,q] of rows){
        if(!('p'+[n,caption,x,y,z,q].join(' ')).toLowerCase().includes(term))continue;
        const a=document.createElement('a');
        a.href=href(n);
        if(n===key)a.setAttribute('aria-current','page');
        a.innerHTML='<b>P'+n+'</b><span>'+caption+'<small>'+x+' → '+y+' → '+z+'</small></span>';
        a.onclick=event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          dialog.close();
          if(n===key){event.preventDefault();return}
          
        };
        menu.append(a);
      }
      if(!menu.childElementCount) menu.textContent='Topik belum ditemukan. Coba kata lain atau nomor pertemuan.';
    }
    node('.open').onclick=()=>{search.value='';filter();dialog.showModal();search.focus()};
    node('.close').onclick=()=>dialog.close();
    search.oninput=filter;
  }
  function mount(){
    const anchor=document.querySelector(target),id=lessonID();
    if(!anchor||!byID.has(id))return;
    if(active!==id)render(id);
    if(anchor.nextElementSibling!==app)anchor.after(app);
    layout();
  }
  // Beberapa simulasi mengganti judul dan isi ketika fragmen URL berubah.
  const main=document.querySelector('main');
  if(main){
    mount();
    new MutationObserver(mount).observe(main,{childList:true,subtree:true});
    window.addEventListener('hashchange',()=>{
      mount();
      if(/^#p\d{2}$/.test(location.hash))requestAnimationFrame(()=>mast.scrollIntoView({block:'start'}));
    });
    if(code==='PAR 103'){
      const params=new URLSearchParams(location.search);
      if(params.get('kuis')==='1'||params.get('peta')==='nyata')
        requestAnimationFrame(()=>document.querySelector(params.get('kuis')==='1'?'#kuis-p01':'#sim-nyata')?.scrollIntoView());
    }
  }
})();
