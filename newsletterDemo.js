'use strict';
/* ============================================================
   newsletter-script.js  —  Newsletter Subscription Validation Demo
   Drives the live flowchart, code panel and explanation panel.
   ============================================================ */

// ── Script lines ─────────────────────────────────────────────
const LINES = [
  { t: '// This runs when the Subscribe button is clicked', k: 'comment' },
  { t: 'function validateForm() {', k: 'code', step: 'fn-start' },
  { t: '' },
  { t: '    // Get values from the input fields', k: 'comment' },
  {
    t: '    let name  = document.getElementById("name").value;',
    k: 'code',
    step: 'get-name',
  },
  {
    t: '    let email = document.getElementById("email").value;',
    k: 'code',
    step: 'get-email',
  },
  {
    t: '    let terms = document.getElementById("terms").checked;',
    k: 'code',
    step: 'get-terms',
  },
  { t: '' },
  { t: '    // Assume valid until we find a problem', k: 'comment' },
  { t: '    let isValid = true;', k: 'code', step: 'init-valid' },
  { t: '' },
  { t: '    // ── Check name ──', k: 'comment' },
  { t: '    if (name === "") {', k: 'code', step: 'check-name' },
  {
    t: '        document.getElementById("nameError").innerHTML = "Please enter your name";',
    k: 'code',
    step: 'name-error',
  },
  { t: '        isValid = false;', k: 'code', step: 'name-flag' },
  { t: '    } else {', k: 'code', step: 'name-pass' },
  {
    t: '        document.getElementById("nameError").innerHTML = "";',
    k: 'code',
    step: 'name-clear',
  },
  { t: '    }', k: 'code' },
  { t: '' },
  { t: '    // ── Check email ──', k: 'comment' },
  { t: '    if (email === "") {', k: 'code', step: 'check-email' },
  {
    t: '        document.getElementById("emailError").innerHTML = "Please enter your email";',
    k: 'code',
    step: 'email-error',
  },
  { t: '        isValid = false;', k: 'code', step: 'email-flag' },
  { t: '    } else {', k: 'code', step: 'email-pass' },
  {
    t: '        document.getElementById("emailError").innerHTML = "";',
    k: 'code',
    step: 'email-clear',
  },
  { t: '    }', k: 'code' },
  { t: '' },
  { t: '    // ── Check terms checkbox ──', k: 'comment' },
  { t: '    if (terms === false) {', k: 'code', step: 'check-terms' },
  {
    t: '        document.getElementById("termsError").innerHTML = "You must agree to the terms";',
    k: 'code',
    step: 'terms-error',
  },
  { t: '        isValid = false;', k: 'code', step: 'terms-flag' },
  { t: '    } else {', k: 'code', step: 'terms-pass' },
  {
    t: '        document.getElementById("termsError").innerHTML = "";',
    k: 'code',
    step: 'terms-clear',
  },
  { t: '    }', k: 'code' },
  { t: '' },
  { t: '    // ── Subscribe only if all passed ──', k: 'comment' },
  { t: '    if (isValid === true) {', k: 'code', step: 'check-valid' },
  {
    t: '        let confirmed = confirm("Ready to subscribe?");',
    k: 'code',
    step: 'confirm',
  },
  { t: '        if (confirmed === true) {', k: 'code', step: 'confirmed' },
  {
    t: '            alert("Thank you! You have been subscribed.");',
    k: 'code',
    step: 'alert',
  },
  { t: '        }', k: 'code' },
  { t: '    }', k: 'code', step: 'invalid-gate' },
  { t: '' },
  { t: '}', k: 'code', step: 'fn-end' },
];

// ── Explanations ──────────────────────────────────────────────
const EXPLAIN = {
  idle: {
    html: `<p class="demo-explain__idle">Start filling in the form above — this panel will explain what the JavaScript is doing at each step.</p>`,
  },
  'fn-start': {
    tag: 'Function called',
    cls: '',
    html: `<p class="demo-explain__step">The <strong>Subscribe</strong> button was clicked. The browser reads its <code>onclick="validateForm()"</code> attribute and <strong>calls the function</strong> by that name in <code>newsletter-script.js</code>.<br><br>JavaScript finds our <code>function validateForm()</code> definition and begins running the code inside the curly brackets <code>{ }</code>.</p>`,
  },
  'get-name': {
    tag: 'Getting values',
    cls: '',
    html: `<p class="demo-explain__step"><code>document.getElementById("name")</code> finds the name input field on the page.<br><br>Adding <code>.value</code> reads whatever the user typed. The result is stored in a <strong>variable</strong> called <code>name</code>. A variable is like a labelled box that holds a piece of information.</p>`,
  },
  'get-email': {
    tag: 'Getting values',
    cls: '',
    html: `<p class="demo-explain__step">The same technique grabs the email field. <code>getElementById("email").value</code> finds the email input and copies whatever is typed into a variable called <code>email</code>.</p>`,
  },
  'get-terms': {
    tag: 'Getting checkbox state',
    cls: '',
    html: `<p class="demo-explain__step">A checkbox works differently to a text field. Instead of reading <code>.value</code>, we read <code>.checked</code>.<br><br><code>.checked</code> is a <strong>boolean</strong> — it is either <code>true</code> (the box is ticked) or <code>false</code> (the box is unticked). We store this in a variable called <code>terms</code>.</p>`,
  },
  'init-valid': {
    tag: 'Flag set to true',
    cls: 'tag--flag',
    html: `<p class="demo-explain__step">We create a variable called <code>isValid</code> and set it to <code>true</code>.<br><br>This is our <strong>flag variable</strong>. We start by assuming the form is fine. If any field fails its check, we flip this to <code>false</code>. At the end we only allow submission if it is still <code>true</code>.<br><br>This approach means <em>all</em> errors are shown at once, not just the first one.</p>`,
  },
  'check-name': {
    tag: 'Decision: name field',
    cls: '',
    html: `<p class="demo-explain__step">This <strong>if statement</strong> asks a yes/no question: is the <code>name</code> variable equal to an empty string?<br><br><code>name === ""</code> — the <strong>triple equals</strong> <code>===</code> means <em>exactly equal to</em>. The empty quotes <code>""</code> represent nothing typed.<br><br>If the user left the field blank → condition is <code>true</code> → error block runs.<br>If they typed something → condition is <code>false</code> → <code>else</code> block runs.</p>`,
  },
  'name-error': {
    tag: 'Error shown',
    cls: 'tag--error',
    html: `<p class="demo-explain__step">The name field was empty so we display an error message.<br><br><code>getElementById("nameError")</code> finds the empty <code>&lt;span&gt;</code> placed next to the name field in the HTML. Setting its <code>.innerHTML</code> inserts the error text into it, making it appear on the page.</p>`,
  },
  'name-flag': {
    tag: 'isValid = false',
    cls: 'tag--flag',
    html: `<p class="demo-explain__step"><code>isValid = false</code> — note the <strong>single equals sign</strong>. One <code>=</code> <em>sets</em> a value. Three <code>===</code> <em>compares</em> values.<br><br>We record that a problem was found. The form will not submit at the end because <code>isValid</code> is now <code>false</code>, but we continue to check the remaining fields so all errors show at once.</p>`,
  },
  'name-pass': {
    tag: 'Name passed',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The name field was <strong>not</strong> empty — the user typed something. The <code>else</code> block runs.<br><br>We clear any previous error message by setting <code>innerHTML</code> back to <code>""</code>.</p>`,
  },
  'name-clear': {
    tag: 'Error cleared',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">Setting <code>innerHTML = ""</code> empties the error span — the error message disappears. The field has passed. We move on to check the email field.</p>`,
  },
  'check-email': {
    tag: 'Decision: email field',
    cls: '',
    html: `<p class="demo-explain__step">The exact same pattern repeats for the email field. <code>if (email === "")</code> checks whether the email variable is empty.<br><br>Once students understand one field check, the rest are immediately readable — this is the power of consistent patterns in code.</p>`,
  },
  'email-error': {
    tag: 'Error shown',
    cls: 'tag--error',
    html: `<p class="demo-explain__step">The email field was empty. We find the <code>emailError</code> span and insert the error message text into it.</p>`,
  },
  'email-flag': {
    tag: 'isValid = false',
    cls: 'tag--flag',
    html: `<p class="demo-explain__step"><code>isValid</code> is set to <code>false</code> again — a second problem has been recorded. Even if it was already <code>false</code> from the name check, setting it again causes no problems.</p>`,
  },
  'email-pass': {
    tag: 'Email passed',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The email field has content. The <code>else</code> block runs — we clear any previous error and move on to the terms checkbox.</p>`,
  },
  'email-clear': {
    tag: 'Error cleared',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The email error span is cleared. The email field passed. On to the terms checkbox.</p>`,
  },
  'check-terms': {
    tag: 'Decision: terms checkbox',
    cls: '',
    html: `<p class="demo-explain__step">This check is different. Instead of comparing to an empty string, we ask: is <code>terms === false</code>?<br><br>Remember, <code>terms</code> holds the <code>.checked</code> boolean. If the checkbox is <strong>unticked</strong>, <code>terms</code> is <code>false</code> and the condition is <code>true</code> — the error block runs.<br><br>If it <strong>is</strong> ticked, <code>terms</code> is <code>true</code>, the condition is <code>false</code>, and the <code>else</code> block runs.</p>`,
  },
  'terms-error': {
    tag: 'Error shown',
    cls: 'tag--error',
    html: `<p class="demo-explain__step">The terms checkbox was not ticked. We find the <code>termsError</code> span and insert the error message into it, prompting the user to agree before they can subscribe.</p>`,
  },
  'terms-flag': {
    tag: 'isValid = false',
    cls: 'tag--flag',
    html: `<p class="demo-explain__step"><code>isValid = false</code>. The terms were not agreed to — the subscription cannot proceed until this is fixed.</p>`,
  },
  'terms-pass': {
    tag: 'Terms accepted',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The checkbox is ticked — <code>terms</code> is <code>true</code>, so <code>terms === false</code> is <code>false</code>, and the <code>else</code> block runs.<br><br>We clear any previous error on the terms field.</p>`,
  },
  'terms-clear': {
    tag: 'Error cleared',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The terms error span is cleared. All three fields have now been checked. <code>isValid</code> is still <code>true</code> — every field passed.</p>`,
  },
  'check-valid': {
    tag: 'Final gate',
    cls: '',
    html: `<p class="demo-explain__step"><code>if (isValid === true)</code> — this is the <strong>gatekeeper</strong>. We only reach the submission code if <code>isValid</code> is still <code>true</code>.<br><br>If any field failed earlier, <code>isValid</code> is <code>false</code>, this condition fails, and <strong>nothing is submitted</strong>. The user sees their error messages and tries again.</p>`,
  },
  'invalid-gate': {
    tag: 'Blocked — errors found',
    cls: 'tag--error',
    html: `<p class="demo-explain__step"><code>isValid</code> is <code>false</code>, so the code inside the <code>if</code> block is <strong>skipped entirely</strong> — no confirm, no alert, no subscription.<br><br>The error messages are already visible. The user must fix them and click Subscribe again.</p>`,
  },
  confirm: {
    tag: 'confirm() called',
    cls: '',
    html: `<p class="demo-explain__step">All fields passed, so we reach <code>confirm()</code>. Unlike <code>alert()</code> which only shows a message, <code>confirm()</code> shows a pop-up with <strong>OK</strong> and <strong>Cancel</strong> buttons.<br><br>It returns <code>true</code> if the user clicks OK, <code>false</code> if they click Cancel. We store this in a variable called <code>confirmed</code>.</p>`,
  },
  confirmed: {
    tag: 'User clicked OK',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The user clicked <strong>OK</strong>, so <code>confirmed</code> is <code>true</code>. The inner <code>if (confirmed === true)</code> passes and we move to the success alert.</p>`,
  },
  alert: {
    tag: 'alert() — success',
    cls: 'tag--success',
    html: `<p class="demo-explain__step"><code>alert()</code> shows a simple pop-up with a success message. In a real application this is where you would send the subscription data to a server.</p>`,
  },
  'fn-end': {
    tag: 'Function complete',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The closing <code>}</code> marks the end of <code>validateForm</code>. All validation ran, the subscription was submitted successfully, and the function stops executing.<br><br>Control returns to the browser and the page waits for the next user interaction.</p>`,
  },
};

// ── Flowchart shape IDs per step ──────────────────────────────
const FLOW = {
  'fn-start': [['shape-start', 'active']],
  'get-name': [['shape-get-name', 'active']],
  'get-email': [['shape-get-email', 'active']],
  'get-terms': [['shape-get-terms', 'active']],
  'init-valid': [],
  'check-name': [['shape-check-name', 'active']],
  'name-error': [
    ['shape-check-name', 'active'],
    ['shape-name-err', 'errored'],
  ],
  'name-flag': [['shape-flag1', 'flagged']],
  'name-pass': [['shape-check-name', 'active']],
  'name-clear': [['shape-check-name', 'done']],
  'check-email': [['shape-check-email', 'active']],
  'email-error': [
    ['shape-check-email', 'active'],
    ['shape-email-err', 'errored'],
  ],
  'email-flag': [['shape-flag2', 'flagged']],
  'email-pass': [['shape-check-email', 'active']],
  'email-clear': [['shape-check-email', 'done']],
  'check-terms': [['shape-check-terms', 'active']],
  'terms-error': [
    ['shape-check-terms', 'active'],
    ['shape-terms-err', 'errored'],
  ],
  'terms-flag': [['shape-flag3', 'flagged']],
  'terms-pass': [['shape-check-terms', 'active']],
  'terms-clear': [['shape-check-terms', 'done']],
  'check-valid': [['shape-check-valid', 'active']],
  'invalid-gate': [['shape-check-valid', 'errored']],
  confirm: [['shape-confirm', 'active']],
  confirmed: [['shape-confirm', 'active']],
  alert: [['shape-alert', 'active']],
  'fn-end': [['shape-end', 'done']],
};

// ── Syntax highlighter ────────────────────────────────────────
const KW = new Set([
  'function',
  'let',
  'const',
  'var',
  'if',
  'else',
  'for',
  'return',
  'true',
  'false',
  'new',
  'typeof',
  'while',
  'do',
]);

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlight(raw) {
  if (!raw.trim()) return '';
  if (raw.trim().startsWith('//'))
    return `<span class="tok-comment">${esc(raw)}</span>`;

  let out = '',
    buf = '',
    i = 0;
  const flush = (text, cls) => {
    if (!text) return;
    out += cls ? `<span class="${cls}">${esc(text)}</span>` : esc(text);
  };

  while (i < raw.length) {
    if (raw[i] === '/' && raw[i + 1] === '/') {
      flush(buf, '');
      buf = '';
      flush(raw.slice(i), 'tok-comment');
      break;
    }
    if (raw[i] === '"' || raw[i] === "'") {
      flush(buf, '');
      buf = '';
      const q = raw[i];
      let s = q;
      i++;
      while (i < raw.length) {
        if (raw[i] === '\\') {
          s += raw[i] + (raw[i + 1] || '');
          i += 2;
          continue;
        }
        if (raw[i] === q) {
          s += q;
          i++;
          break;
        }
        s += raw[i];
        i++;
      }
      flush(s, 'tok-string');
      continue;
    }
    if (/[A-Za-z_$]/.test(raw[i])) {
      flush(buf, '');
      buf = '';
      let w = '';
      while (i < raw.length && /[A-Za-z_$0-9]/.test(raw[i])) {
        w += raw[i];
        i++;
      }
      flush(w, KW.has(w) ? 'tok-keyword' : '');
      continue;
    }
    if (/[0-9]/.test(raw[i])) {
      flush(buf, '');
      buf = '';
      let n = '';
      while (i < raw.length && /[0-9.]/.test(raw[i])) {
        n += raw[i];
        i++;
      }
      flush(n, 'tok-number');
      continue;
    }
    buf += raw[i];
    i++;
  }
  flush(buf, '');
  return out;
}

// ── Build full code panel HTML ────────────────────────────────
function buildCode(activeStep, scrollMode) {
  return LINES.map((line) => {
    const h = highlight(line.t);
    if (scrollMode && line.step) {
      return `<span class="code-line--step" data-step="${line.step}">${h || ' '}</span>\n`;
    }
    if (!scrollMode) {
      const isActive = line.step && line.step === activeStep;
      if (isActive)
        return `<span class="code-line--active">${h || ' '}</span>\n`;
    }
    return (h || '') + '\n';
  }).join('');
}

// ── DOM refs ──────────────────────────────────────────────────
const nameInput = document.getElementById('demoName');
const emailInput = document.getElementById('demoEmail');
const termsInput = document.getElementById('demoTerms');
const nameErr = document.getElementById('nameError');
const emailErr = document.getElementById('emailError');
const termsErr = document.getElementById('termsError');
const formStatus = document.getElementById('formStatus');
const btnSubmit = document.getElementById('btnSubmit');
const btnReset = document.getElementById('btnReset');
const codeDisplay = document.getElementById('codeDisplay');
const explainBody = document.getElementById('explainBody');

// ── State ─────────────────────────────────────────────────────
let hasSubmitted = false;
let scrollModeActive = false;
let scrollObserver = null;
let submitResult = {
  nameOk: false,
  emailOk: false,
  termsOk: false,
  allOk: false,
};

// ── Flowchart helpers ─────────────────────────────────────────
const STATE_CLASSES = [
  'flow-shape--active',
  'flow-shape--errored',
  'flow-shape--flagged',
  'flow-shape--done',
];

function clearFlow() {
  document
    .querySelectorAll('.flow-shape')
    .forEach((el) => el.classList.remove(...STATE_CLASSES));
}

function applyFlow(step) {
  clearFlow();
  (FLOW[step] || []).forEach(([id, state]) => {
    const el = document.getElementById(id);
    if (el) el.classList.add(`flow-shape--${state}`);
  });
  const firstId = (FLOW[step] || [])[0]?.[0];
  if (firstId) {
    const el = document.getElementById(firstId);
    if (el) {
      const scrollPanel = document.querySelector('.demo-flow__scroll');
      if (scrollPanel) {
        const bbox = el.getBBox();
        const shapeMidInSVG = bbox.y + bbox.height / 2;
        const padding = 12;
        const targetScrollTop =
          padding + shapeMidInSVG - scrollPanel.clientHeight / 2;
        scrollPanel.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
      }
    }
  }
}

// ── Explanation helper ────────────────────────────────────────
function applyExplain(step) {
  const data = EXPLAIN[step] || EXPLAIN.idle;
  let html = '';
  if (data.tag)
    html += `<span class="demo-explain__tag ${data.cls || ''}">${data.tag}</span><br>`;
  html += data.html;
  explainBody.innerHTML = html;
}

// ── Code panel helper (live mode) ────────────────────────────
function applyCode(step) {
  codeDisplay.innerHTML = buildCode(step, false);
  const active = codeDisplay.querySelector('.code-line--active');
  if (active) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function showStep(step) {
  applyFlow(step);
  applyCode(step);
  applyExplain(step);
}

// ── Field state helpers ───────────────────────────────────────
function setError(input, errEl, msg) {
  input.classList.add('is-error');
  input.classList.remove('is-success');
  errEl.textContent = msg;
}
function setSuccess(input, errEl) {
  input.classList.remove('is-error');
  input.classList.add('is-success');
  errEl.textContent = '';
}
function clearState(input, errEl) {
  input.classList.remove('is-error', 'is-success');
  errEl.textContent = '';
}

// ── Apply form state for scroll mode ─────────────────────────
function applyFormStateForStep(step) {
  if (step === 'name-error' || step === 'name-flag') {
    setError(nameInput, nameErr, 'Please enter your name');
  } else if (step === 'name-pass' || step === 'name-clear') {
    setSuccess(nameInput, nameErr);
  }
  if (step === 'email-error' || step === 'email-flag') {
    setError(emailInput, emailErr, 'Please enter your email');
  } else if (step === 'email-pass' || step === 'email-clear') {
    setSuccess(emailInput, emailErr);
  }
  if (step === 'terms-error' || step === 'terms-flag') {
    setError(termsInput, termsErr, 'You must agree to the terms');
  } else if (step === 'terms-pass' || step === 'terms-clear') {
    setSuccess(termsInput, termsErr);
  }
  if (step === 'invalid-gate') {
    formStatus.textContent = '✕  Please fix the highlighted fields.';
    formStatus.className = 'demo-form__status is-error';
  }
  if (step === 'fn-end') {
    formStatus.textContent = '✓  Subscription confirmed!';
    formStatus.className = 'demo-form__status';
  }
}

function highlightCodeLine(step) {
  codeDisplay
    .querySelectorAll('.code-line--active')
    .forEach((el) => el.classList.remove('code-line--active'));
  const target = codeDisplay.querySelector(`[data-step="${step}"]`);
  if (target) target.classList.add('code-line--active');
}

function teardownObserver() {
  if (scrollObserver) {
    scrollObserver.disconnect();
    scrollObserver = null;
  }
  scrollModeActive = false;
}

function buildStepSequence(nameOk, emailOk, termsOk, allOk) {
  const steps = [
    'fn-start',
    'get-name',
    'get-email',
    'get-terms',
    'init-valid',
    'check-name',
  ];
  if (!nameOk) {
    steps.push('name-error', 'name-flag');
  } else {
    steps.push('name-pass', 'name-clear');
  }
  steps.push('check-email');
  if (!emailOk) {
    steps.push('email-error', 'email-flag');
  } else {
    steps.push('email-pass', 'email-clear');
  }
  steps.push('check-terms');
  if (!termsOk) {
    steps.push('terms-error', 'terms-flag');
  } else {
    steps.push('terms-pass', 'terms-clear');
  }
  steps.push('check-valid');
  if (!allOk) {
    steps.push('invalid-gate');
  } else {
    steps.push('confirm', 'confirmed', 'alert', 'fn-end');
  }
  return steps;
}

function enterScrollMode(nameOk, emailOk, termsOk, allOk) {
  teardownObserver();
  scrollModeActive = true;
  hasSubmitted = true;
  submitResult = { nameOk, emailOk, termsOk, allOk };

  clearState(nameInput, nameErr);
  clearState(emailInput, emailErr);
  clearState(termsInput, termsErr);
  formStatus.textContent = '';
  formStatus.className = 'demo-form__status';
  clearFlow();

  const stepSequence = buildStepSequence(nameOk, emailOk, termsOk, allOk);
  codeDisplay.innerHTML = buildCode(null, true);

  let hint = codeDisplay.parentElement.querySelector('.code-scroll-hint');
  if (!hint) {
    hint = document.createElement('p');
    hint.className = 'code-scroll-hint';
    codeDisplay.parentElement.insertBefore(hint, codeDisplay);
  }
  hint.textContent = '↓  Scroll through the code to walk through each step';
  hint.style.display = 'block';

  codeDisplay.scrollTop = 0;
  let lastStep = null;

  scrollObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const step = visible[0].target.dataset.step;
      if (!step || step === lastStep) return;
      if (!stepSequence.includes(step)) return;
      lastStep = step;

      highlightCodeLine(step);
      applyFlow(step);
      applyExplain(step);
      applyFormStateForStep(step);

      if (step === 'confirm' && allOk) {
        setTimeout(() => {
          const ok = window.confirm(
            'Ready to subscribe to the Mythos newsletter?',
          );
          if (ok) {
            applyFlow('confirmed');
            applyExplain('confirmed');
            highlightCodeLine('confirmed');
            setTimeout(() => {
              applyFlow('alert');
              applyExplain('alert');
              highlightCodeLine('alert');
              window.alert(
                'Thank you! You have been subscribed to the Mythos newsletter.',
              );
              applyFlow('fn-end');
              applyExplain('fn-end');
              highlightCodeLine('fn-end');
              formStatus.textContent = '✓  Subscription confirmed!';
              formStatus.className = 'demo-form__status';
            }, 300);
          }
        }, 500);
      }
    },
    { root: codeDisplay, rootMargin: '-10% 0px -55% 0px', threshold: 0 },
  );

  codeDisplay
    .querySelectorAll('.code-line--step')
    .forEach((el) => scrollObserver.observe(el));

  applyFlow('fn-start');
  applyExplain('fn-start');
  highlightCodeLine('fn-start');
}

// ── Main validation ───────────────────────────────────────────
function validateForm() {
  if (scrollModeActive) return;
  const nameOk = nameInput.value !== '';
  const emailOk = emailInput.value !== '';
  const termsOk = termsInput.checked === true;
  const allOk = nameOk && emailOk && termsOk;
  enterScrollMode(nameOk, emailOk, termsOk, allOk);
}

// ── Live per-keystroke / change feedback ──────────────────────
function liveCheck(input, errEl, errMsg, stepPass, stepFail) {
  if (!hasSubmitted || scrollModeActive) return;
  const empty = input.type === 'checkbox' ? !input.checked : input.value === '';
  if (empty) {
    setError(input, errEl, errMsg);
    showStep(stepFail);
  } else {
    setSuccess(input, errEl);
    showStep(stepPass);
  }
}

nameInput.addEventListener('input', () =>
  liveCheck(
    nameInput,
    nameErr,
    'Please enter your name',
    'name-pass',
    'name-error',
  ),
);
emailInput.addEventListener('input', () =>
  liveCheck(
    emailInput,
    emailErr,
    'Please enter your email',
    'email-pass',
    'email-error',
  ),
);
termsInput.addEventListener('change', () =>
  liveCheck(
    termsInput,
    termsErr,
    'You must agree to the terms',
    'terms-pass',
    'terms-error',
  ),
);

// ── Focus hints (before first submit) ────────────────────────
nameInput.addEventListener('focus', () => {
  if (!hasSubmitted) showStep('get-name');
});
emailInput.addEventListener('focus', () => {
  if (!hasSubmitted) showStep('get-email');
});
termsInput.addEventListener('focus', () => {
  if (!hasSubmitted) showStep('get-terms');
});

// ── Submit ────────────────────────────────────────────────────
btnSubmit.addEventListener('click', validateForm);

// ── Reset ─────────────────────────────────────────────────────
btnReset.addEventListener('click', () => {
  teardownObserver();
  hasSubmitted = false;
  nameInput.value = '';
  emailInput.value = '';
  termsInput.checked = false;
  clearState(nameInput, nameErr);
  clearState(emailInput, emailErr);
  clearState(termsInput, termsErr);
  formStatus.textContent = '';
  formStatus.className = 'demo-form__status';
  clearFlow();
  codeDisplay.innerHTML = buildCode(null, false);
  applyExplain('idle');
  const hint = codeDisplay.parentElement.querySelector('.code-scroll-hint');
  if (hint) hint.style.display = 'none';
});

// ── Init ──────────────────────────────────────────────────────
codeDisplay.innerHTML = buildCode(null, false);
applyExplain('idle');
