// Rastreamento simples local (localStorage) para cliques e "vendas simuladas".
// Em produção, substitua por chamadas ao seu servidor/analytics.
(function(){
  const STORAGE_KEY = '044luiza_stats_v1';

  // Inicializa estrutura armazenada
  function loadData(){
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const base = { clicks: {}, totalClicks: 0, totalSales: 0, createdAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(base));
      return base;
    }
    try { return JSON.parse(raw); } catch(e){ 
      const base = { clicks: {}, totalClicks: 0, totalSales: 0, createdAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(base));
      return base;
    }
  }
  function saveData(data){ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }

  // Atualiza UI
  function renderStats(){
    const data = loadData();
    document.getElementById('total-clicks').textContent = data.totalClicks || 0;
    document.getElementById('total-sales').textContent = data.totalSales || 0;

    const details = [];
    for (const id of Object.keys(data.clicks)){
      const item = data.clicks[id];
      details.push(`${id} → cliques: ${item.clicks || 0} | vendas simuladas: ${item.sales || 0}`);
    }
    const detailsEl = document.getElementById('click-details');
    detailsEl.textContent = details.length ? details.join('\n') : 'Nenhum clique registrado ainda.';
  }

  // Registra clique de afiliado
  function registerClick(affiliateId){
    const data = loadData();
    data.totalClicks = (data.totalClicks || 0) + 1;
    if (!data.clicks[affiliateId]) data.clicks[affiliateId] = { clicks: 0, sales: 0 };
    data.clicks[affiliateId].clicks += 1;
    saveData(data);
    renderStats();
  }

  // Registra venda simulada (para testes)
  function registerSale(affiliateId){
    const data = loadData();
    data.totalSales = (data.totalSales || 0) + 1;
    if (!data.clicks[affiliateId]) data.clicks[affiliateId] = { clicks: 0, sales: 0 };
    data.clicks[affiliateId].sales = (data.clicks[affiliateId].sales || 0) + 1;
    saveData(data);
    renderStats();
    alert('Venda simulada registrada para ' + affiliateId + '. Em produção, esse evento deve vir do servidor/afiliadora.');
  }

  // Adiciona parâmetro de rastreamento ao link (opcional)
  function addTrackingParamToHref(el){
    try {
      const href = el.getAttribute('href');
      if (!href) return;
      const url = new URL(href, location.origin);
      url.searchParams.set('aff', '044Luiza');
      el.setAttribute('href', url.toString());
    } catch(e){
      // se for uma URL relativa que não parseia, ignore
    }
  }

  // Setup listeners
  document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('year').textContent = new Date().getFullYear();
    renderStats();

    // Links de afiliado
    const affLinks = document.querySelectorAll('a.affiliate');
    affLinks.forEach(link => {
      addTrackingParamToHref(link);
      link.addEventListener('click', function(evt){
        const id = link.dataset.affiliateId || link.href;
        registerClick(id);
        // Abre em nova aba já definido com target="_blank". Não bloqueamos nada.
        // Nota: em produção, implementar redirect no servidor para garantir registro antes do redirecionamento.
      });
    });

    // Botões marcar venda (simulação)
    const saleButtons = document.querySelectorAll('button.mark-sale');
    saleButtons.forEach(btn=>{
      btn.addEventListener('click', function(){
        const id = btn.dataset.affiliateId || 'unknown';
        if (confirm('Marcar venda simulada para ' + id + '?')) {
          registerSale(id);
        }
      });
    });

    // Reset
    const resetBtn = document.getElementById('reset-data');
    resetBtn.addEventListener('click', function(){
      if (confirm('Deseja resetar todos os dados locais (cliques e vendas simuladas)?')){
        localStorage.removeItem(STORAGE_KEY);
        renderStats();
      }
    });

    // Botão flutuante WhatsApp (id: whatsapp-float)
    const waBtn = document.getElementById('whatsapp-float');
    if (waBtn) {
      waBtn.addEventListener('click', function(evt){
        // Registrar clique localmente antes de abrir (id: whatsapp-support)
        try {
          registerClick('whatsapp-support');
        } catch(e) {
          // se falhar, continuar normalmente
        }
        // O link tem target="_blank", então deixamos o navegador abrir o WhatsApp.
      });
    }
  });
})();