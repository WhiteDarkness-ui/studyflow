// StudyFlow - tasks + Pomodoro with basic cycle logic and task-linking
(function(){
  const taskForm = document.getElementById('task-form');
  const titleInput = document.getElementById('task-title');
  const courseInput = document.getElementById('task-course');
  const estInput = document.getElementById('task-estimate');
  const taskList = document.getElementById('task-list');
  const linkSelect = document.getElementById('link-task-select');

  const workInput = document.getElementById('work-mins');
  const shortInput = document.getElementById('short-mins');
  const longInput = document.getElementById('long-mins');

  const startBtn = document.getElementById('start-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const resetBtn = document.getElementById('reset-btn');
  const minsEl = document.getElementById('timer-mins');
  const secsEl = document.getElementById('timer-secs');
  const labelEl = document.getElementById('timer-label');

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

  // Pomodoro state and helpers
  const SETTINGS = () => ({
    work: Math.max(1, Number(workInput.value||25)),
    short: Math.max(1, Number(shortInput.value||5)),
    long: Math.max(1, Number(longInput.value||15)),
  });

  let timer = {
    running:false,
    remaining: SETTINGS().work * 60,
    interval:null,
    mode:'work', // 'work' | 'short' | 'long'
    cycles:0 // completed work sessions
  };

  function setRemainingForMode(mode){
    const s = SETTINGS();
    if(mode === 'work') timer.remaining = s.work * 60;
    else if(mode === 'short') timer.remaining = s.short * 60;
    else timer.remaining = s.long * 60;
  }

  function renderTimer(){
    const m = Math.floor(timer.remaining/60).toString().padStart(2,'0');
    const s = (timer.remaining%60).toString().padStart(2,'0');
    minsEl.textContent = m; secsEl.textContent = s;
    labelEl.textContent = timer.mode === 'work' ? 'Work' : (timer.mode === 'short' ? 'Break' : 'Long Break');
  }

  function tick(){
    if(timer.remaining>0){ timer.remaining--; renderTimer(); }
    else handleTimerEnd();
  }

  function handleTimerEnd(){
    if(timer.interval) clearInterval(timer.interval);
    timer.running = false;
    // If a work session ended, increment cycles
    if(timer.mode === 'work'){
      timer.cycles++;
      // If task linked, offer to mark done
      const idx = linkSelect.value;
      if(idx !== ''){
        const task = tasks[Number(idx)];
        if(task){
          if(confirm(`Work session finished. Mark "${task.title}" as done?`)){
            tasks[Number(idx)].done = true; save(); renderTasks();
          }
        }
      }
      // choose short or long break
      if(timer.cycles % 4 === 0){ timer.mode = 'long'; }
      else { timer.mode = 'short'; }
    } else {
      // break finished; go back to work
      timer.mode = 'work';
    }
    setRemainingForMode(timer.mode);
    renderTimer();
    // audible/visual cue
    try { new Notification('StudyFlow', {body: 'Timer finished: ' + labelEl.textContent}); } catch(e){}
  }

  startBtn.addEventListener('click', ()=>{
    if(timer.running) return;
    timer.running = true;
    // ensure remaining is set based on inputs if not running
    if(!timer.interval && timer.remaining <= 0) setRemainingForMode(timer.mode);
    timer.interval = setInterval(tick,1000);
  });

  pauseBtn.addEventListener('click', ()=>{ if(timer.interval) clearInterval(timer.interval); timer.running=false; timer.interval=null; });

  resetBtn.addEventListener('click', ()=>{ if(timer.interval) clearInterval(timer.interval); timer.running=false; timer.interval=null; timer.mode='work'; timer.cycles=0; setRemainingForMode('work'); renderTimer(); });

  // update remaining when user changes settings
  [workInput, shortInput, longInput].forEach(inp => inp.addEventListener('change', ()=>{
    // only update displayed remaining if mode corresponds and timer is not running
    if(!timer.running) setRemainingForMode(timer.mode);
    renderTimer();
  }));

  // request notification permission softly
  if(window.Notification && Notification.permission !== 'granted'){
    try{ Notification.requestPermission().then(()=>{}); }catch(e){}
  }

  // initial render
  setRemainingForMode('work'); renderTasks(); renderTimer();
})();
