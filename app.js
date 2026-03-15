// Micro-interactions for StudyFlow UI

// Chip selection
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.closest('.subject-chips').querySelectorAll('.chip').forEach(c => c.classList.remove('chip-active'));
    chip.classList.add('chip-active');
  });
});

// Date box selection
document.querySelectorAll('.date-box').forEach(box => {
  box.addEventListener('click', () => {
    box.closest('.date-picker-row').querySelectorAll('.date-box').forEach(b => b.classList.remove('active-date'));
    box.classList.add('active-date');
  });
});

// Priority selection
document.querySelectorAll('.prio-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.priority-row').querySelectorAll('.prio-btn').forEach(b => {
      b.classList.remove('active-prio');
    });
    btn.classList.add('active-prio');
    const colors = { '🔴 High': '#EF4444', '🟡 Medium': '#F59E0B', '🟢 Low': '#10B981' };
    const key = btn.textContent.trim();
    if (colors[key]) {
      btn.style.borderColor = colors[key];
      btn.style.background = colors[key] + '15';
      btn.style.color = colors[key];
    }
  });
});

// Task check toggle
document.querySelectorAll('.task-check').forEach(chk => {
  chk.addEventListener('click', () => {
    chk.classList.toggle('checked');
    if (chk.classList.contains('checked')) chk.textContent = '✓';
    else chk.textContent = '';
  });
});

// FAB pulse animation
const fab = document.querySelector('.fab');
if (fab) {
  setInterval(() => {
    fab.style.transform = 'scale(1.08)';
    setTimeout(() => fab.style.transform = 'scale(1)', 200);
  }, 3000);
}

// Animate bars on load
window.addEventListener('load', () => {
  document.querySelectorAll('.subj-bar').forEach(bar => {
    const w = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => { bar.style.transition = 'width 0.8s ease'; bar.style.width = w; }, 300);
  });
  document.querySelectorAll('.bar').forEach((bar, i) => {
    const h = bar.style.height;
    bar.style.height = '0';
    setTimeout(() => { bar.style.transition = 'height 0.5s ease'; bar.style.height = h; }, 200 + i * 60);
  });
  document.querySelectorAll('.prog-bar-fill').forEach(fill => {
    const w = fill.style.width;
    fill.style.width = '0';
    setTimeout(() => { fill.style.transition = 'width 1s ease'; fill.style.width = w; }, 400);
  });
});
