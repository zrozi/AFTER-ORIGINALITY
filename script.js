/* ===== 중간 stage (Ted Nelson) ===== */

const stages = document.querySelectorAll('.observe');

const stageObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const stage = entry.target;
    const overlay = stage.querySelector('.overlay');

    if (stage.dataset.triggered === "true") return;

    // 한 번 화면에 들어온 적이 있고
    if (entry.isIntersecting) {
      stage.dataset.seen = "true";
    }

    // 들어온 적이 있었는데, 다시 벗어나면
    if (!entry.isIntersecting && stage.dataset.seen === "true") {
      stage.dataset.triggered = "true";
      overlay.style.opacity = 1;
    }
  });
}, {
  threshold: 0
});

stages.forEach(stage => stageObserver.observe(stage));


/* ===== 최종 stage (색반전) ===== */

const finalStage = document.querySelector('.final-trigger');
let finalSeen = false;
let invertDone = false;

const finalObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {

    if (invertDone) return;

    if (entry.isIntersecting) {
      finalSeen = true;
    }

    if (!entry.isIntersecting && finalSeen) {
      document.body.classList.add('invert');
      invertDone = true;
    }
  });
}, {
  threshold: 0
});

finalObserver.observe(finalStage);
