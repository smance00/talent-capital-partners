(() => {
  const jobs = window.TCP_OPPORTUNITIES || [];
  const list = document.querySelector('#job-list');
  const search = document.querySelector('#job-search');
  const count = document.querySelector('#job-count');
  const filters = [...document.querySelectorAll('[data-job-category]')];
  let category = 'All';
  const el = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value) node.textContent = value;
    return node;
  };
  function render() {
    const query = search.value.trim().toLowerCase();
    const results = jobs.filter(j => (category === 'All' || j.category === category) &&
      [j.title,j.company,j.location,j.category,j.summary].join(' ').toLowerCase().includes(query));
    count.textContent = results.length + (results.length === 1 ? ' opportunity' : ' opportunities');
    list.replaceChildren();
    if (!results.length) {
      list.append(el('p','job-empty','No matching opportunities. Try another search or choose All roles.'));
      return;
    }
    results.forEach(j => {
      const card=el('article','job-card'), top=el('div','job-card-top'), company=el('div','job-company');
      const initials=j.company.split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
      const monogram=el('span','job-monogram',initials); monogram.setAttribute('aria-hidden','true');
      company.append(monogram,el('span','',j.company)); top.append(company,el('span','job-tag',j.category));
      card.append(top,el('h3','',j.title),el('p','job-location',j.location));
      if (j.pay) card.append(el('p','job-pay',j.pay));
      card.append(el('p','job-summary',j.summary));
      const bottom=el('div','job-card-bottom'), link=el('a','btn','View job & apply ↗');
      link.href=j.url; link.target='_blank'; link.rel='noopener noreferrer'; link.setAttribute('aria-label','View '+j.title+' at '+j.company+' on employer site (opens in a new tab)');
      const date=new Date(j.checked+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
      bottom.append(el('small','','Checked '+date),link); card.append(bottom); list.append(card);
    });
  }
  filters.forEach(btn=>btn.addEventListener('click',()=>{category=btn.dataset.jobCategory;filters.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});render();}));
  search.addEventListener('input',render); render();
})();
