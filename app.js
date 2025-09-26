// TaskFlow — простий ToDo з localStorage
(function(){
  const listEl = document.getElementById('list');
  const addBtn = document.getElementById('addBtn');
  const titleEl = document.getElementById('taskTitle');
  const tagEl = document.getElementById('taskTag');
  const dueEl = document.getElementById('taskDue');
  const filterStatusEl = document.getElementById('filterStatus');
  const filterTagEl = document.getElementById('filterTag');
  const clearDoneBtn = document.getElementById('clearDoneBtn');

  let tasks = loadTasks();

  function uid(){ return Math.random().toString(36).slice(2, 10); }

  function loadTasks(){
    try {
      const raw = localStorage.getItem('tf_tasks');
      return raw ? JSON.parse(raw) : [];
    } catch(e){
      console.warn('loadTasks error', e); return [];
    }
  }
  function saveTasks(){ localStorage.setItem('tf_tasks', JSON.stringify(tasks)); }

  function addTask(title, tag, due){
    if(!title || !title.trim()) return;
    const t = { id: uid(), title: title.trim(), tag: (tag||'').trim() || undefined, due: due || undefined, done:false, created: Date.now() };
    tasks.unshift(t);
    saveTasks();
    render();
  }

  function toggleDone(id){
    const t = tasks.find(x => x.id === id);
    if(t){ t.done = !t.done; saveTasks(); render(); }
  }

  function removeTask(id){
    tasks = tasks.filter(x => x.id !== id);
    saveTasks(); render();
  }

  function clearDone(){
    tasks = tasks.filter(x => !x.done);
    saveTasks(); render();
  }

  function filterTasks(){
    const status = filterStatusEl.value;
    const tag = (filterTagEl.value || '').trim().toLowerCase();
    return tasks.filter(t => {
      const byStatus = status === 'all' ? true : (status === 'done' ? t.done : !t.done);
      const byTag = tag ? (t.tag || '').toLowerCase().includes(tag) : true;
      return byStatus && byTag;
    });
  }

  function render(){
    const filtered = filterTasks();
    listEl.innerHTML = '';
    if(filtered.length === 0){
      const li = document.createElement('li');
      li.className = 'item';
      li.textContent = 'Немає задач.';
      listEl.appendChild(li);
      return;
    }
    for(const t of filtered){
      const li = document.createElement('li');
      li.className = 'item' + (t.done ? ' done' : '');

      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = t.done;
      chk.addEventListener('change', () => toggleDone(t.id));

      const info = document.createElement('div');
      const title = document.createElement('div');
      title.textContent = t.title;
      const meta = document.createElement('div');
      meta.className = 'meta';
      const parts = [];
      if(t.tag) parts.push('#' + t.tag);
      if(t.due) parts.push('до ' + t.due);
      meta.textContent = parts.join(' • ');

      info.appendChild(title);
      if(parts.length) info.appendChild(meta);

      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = t.done ? 'Готово' : 'Активна';

      const del = document.createElement('button');
      del.className = 'icon-btn';
      del.textContent = 'Видалити';
      del.addEventListener('click', () => removeTask(t.id));

      li.appendChild(chk);
      li.appendChild(info);
      li.appendChild(badge);
      li.appendChild(del);
      listEl.appendChild(li);
    }
  }

  // Bind
  addBtn.addEventListener('click', () => addTask(titleEl.value, tagEl.value, dueEl.value));
  titleEl.addEventListener('keydown', (e) => { if(e.key === 'Enter') addTask(titleEl.value, tagEl.value, dueEl.value); });
  filterStatusEl.addEventListener('change', render);
  filterTagEl.addEventListener('input', render);
  clearDoneBtn.addEventListener('click', clearDone);

  // Initial demo data
  if(tasks.length === 0){
    addTask('Скласти User Stories', 'docs', '');
    addTask('Налаштувати GitHub Pages', 'devops', '');
    addTask('Зробити діаграму класів', 'design', '');
  } else {
    render();
  }
})();