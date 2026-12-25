// A lesson provides a prediction, an explanation and the setup used by run().
function makeGuide(lessons, run) {
  const $ = id => document.getElementById(id);
  const feedback = $('feedback');
  let experiment = -1, prediction;
  function dismiss() {
    experiment = -1;
    feedback.hidden = true;
  }
  function showResult() {
    const lesson = lessons[experiment];
    const verdict = prediction === lesson.answer ? 'You predicted it.' : 'You predicted “' + lesson.choices[prediction] + '”.';
    feedback.hidden = false;
    feedback.querySelector('strong').textContent = 'Experiment ' + (experiment + 1) + ' of ' + lessons.length + ' · ' + verdict;
    feedback.querySelector('p').textContent = lesson.why;
    $('next').textContent = experiment + 1 === lessons.length ? 'Finish' : 'Next experiment';
  }
  function ask(index) {
    const lesson = lessons[index];
    $('step').textContent = 'Experiment ' + (index + 1) + ' of ' + lessons.length;
    $('question').textContent = lesson.title;
    $('setup').textContent = lesson.setup;
    $('choices').replaceChildren();
    lesson.choices.forEach((choice, i) => {
      const button = document.createElement('button');
      button.className = 'action';
      button.textContent = choice;
      button.onclick = () => {
        $('experiment').close();
        run(lesson);
        experiment = index;
        prediction = i;
        showResult();
        feedback.scrollIntoView({ block: 'nearest' });
      };
      $('choices').append(button);
    });
    $('experiment').showModal();
  }
  $('guide').onclick = () => ask(0);
  $('dismiss').onclick = dismiss;
  $('next').onclick = () => experiment + 1 === lessons.length ? dismiss() : ask(experiment + 1);

  return {
    dismiss,
    save: () => ({ experiment, prediction }),
    restore(saved) {
      ({ experiment, prediction } = saved);
      if (lessons[experiment]) showResult();
    }
  };
}

// Each lab has its own state. Preserve it when visiting a fundamentals lesson.
function labSession(id, snapshot) {
  const key = 'physics.' + id + '.v1';
  window.addEventListener('pagehide', () => {
    const saved = snapshot();
    history.replaceState(saved, '');
    try { sessionStorage.setItem(key, JSON.stringify(saved)); } catch { /* local file */ }
  });
  let saved = history.state;
  if (location.hash === '#resume') {
    try { saved = JSON.parse(sessionStorage.getItem(key)) || saved; } catch { /* local file */ }
    history.replaceState(saved, '', location.href.split('#')[0]);
  }
  return saved;
}
