// StudyFlow - basic tasks and Pomodoro wiring (initial)
(function(){
  const taskForm = document.getElementById('task-form');
  const titleInput = document.getElementById('task-title');
  const courseInput = document.getElementById('task-course');
  const estInput = document.getElementById('task-estimate');
  const taskList = document.getElementById('task-list');
  const linkSelect = document.getElementById('link-task-select');

  let tasks = JSON.parse(localStorage.getItem('sf_tasks')||'[]');

  function save(){ localStorage.setItem('sf_tasks', JSON.stringify(tasks)); }

  function renderTasks(){
    taskList.innerHTML = '';
    linkSelect.innerHTML = '<option value="">(none)</option>';
    tasks.forEach((t, idx)=>{
      const li = document.createElement('li'); li.className='task-item';
      const left = document.createElement('div');
      left.innerHTML = `<strong>${t.title}</strong><div class="meta">${t.course||''} • ${t.estimate? t.estimate+' min':''}</div>`;
      const actions = document.createElement('div'); actions.className='task-actions';
      const doneBtn = document.createElement('button'); doneBtn.textContent = t.done? 'Undone' : 'Done';
      doneBtn.onclick = ()=>{ tasks[idx].done = !tasks[idx].done; save(); renderTasks(); };
      const del = document.createElement('button'); del.textContent='Delete'; del.onclick = ()=>{ tasks.splice(idx,1); save(); renderTasks(); };
      actions.appendChild(doneBtn); actions.appendChild(del);
      li.appendChild(left); li.appendChild(actions);
      taskList.appendChild(li);

      const opt = document.createElement('option'); opt.value = idx; opt.textContent = t.title; linkSelect.appendChild(opt);
    });
  }

  taskForm.addEventListener('submit', e =>{
    e.preventDefault();
    tasks.push({title: titleInput.value.trim(), course: courseInput.value.trim(), estimate: estInput.value? Number(estInput.value):null, done:false});
    titleInput.value=''; courseInput.value=''; estInput.value=''; save(); renderTasks();
  });

  // Basic timer wiring (will be enhanced in next commit)
  const startBtn = document.getElementById('start-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const resetBtn = document.getElementById('reset-btn');
  const minsEl = document.getElementById('timer-mins');
  const secsEl = document.getElementById('timer-secs');
  const labelEl = document.getElementById('timer-label');

  let timer = {running:false, remaining:25*60, interval:null, mode:'work'};

  function renderTimer(){
    const m = Math.floor(timer.remaining/60).toString().padStart(2,'0');
    const s = (timer.remaining%60).toString().padStart(2,'0');
    minsEl.textContent = m; secsEl.textContent = s;
    labelEl.textContent = timer.mode === 'work' ? 'Work' : 'Break';
  }

  startBtn.addEventListener('click', ()=>{
    if(timer.running) return;
    timer.running = true;
    timer.interval = setInterval(()=>{
      if(timer.remaining>0){ timer.remaining--; renderTimer(); }
      else{ clearInterval(timer.interval); timer.running=false; alert('Timer finished'); }
    },1000);
  });
  pauseBtn.addEventListener('click', ()=>{ if(timer.interval) clearInterval(timer.interval); timer.running=false; });
  resetBtn.addEventListener('click', ()=>{ if(timer.interval) clearInterval(timer.interval); timer.remaining = 25*60; timer.running=false; renderTimer(); });

  renderTasks(); renderTimer();
})();
