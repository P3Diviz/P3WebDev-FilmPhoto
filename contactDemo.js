'use strict';
/* ============================================================
   js-demo.js  —  Form Validation Demo
   Drives the live flowchart, code panel and explanation panel.
   ============================================================ */

// ── Script lines ─────────────────────────────────────────────
// Each line has a `step` tag that links it to an animation state.
// Lines without a step are rendered but never highlighted.
const LINES = [
  { t: '// This runs when the Submit button is clicked', k: 'comment' },
  { t: 'function validateForm() {', k: 'code', step: 'fn-start' },
  { t: '' },
  { t: '    // Get values from all three fields', k: 'comment' },
  {
    t: '    let name    = document.getElementById("name").value;',
    k: 'code',
    step: 'get-name',
  },
  {
    t: '    let email   = document.getElementById("email").value;',
    k: 'code',
    step: 'get-email',
  },
  {
    t: '    let message = document.getElementById("message").value;',
    k: 'code',
    step: 'get-message',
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
  { t: '    // ── Check message ──', k: 'comment' },
  { t: '    if (message === "") {', k: 'code', step: 'check-msg' },
  {
    t: '        document.getElementById("messageError").innerHTML = "Please enter a message";',
    k: 'code',
    step: 'msg-error',
  },
  { t: '        isValid = false;', k: 'code', step: 'msg-flag' },
  { t: '    } else {', k: 'code', step: 'msg-pass' },
  {
    t: '        document.getElementById("messageError").innerHTML = "";',
    k: 'code',
    step: 'msg-clear',
  },
  { t: '    }', k: 'code' },
  { t: '' },
  { t: '    // ── Submit only if all passed ──', k: 'comment' },
  { t: '    if (isValid === true) {', k: 'code', step: 'check-valid' },
  {
    t: '        let confirmed = confirm("Ready to submit?");',
    k: 'code',
    step: 'confirm',
  },
  { t: '        if (confirmed === true) {', k: 'code', step: 'confirmed' },
  {
    t: '            alert("Thank you! Your message has been sent.");',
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
    html: `<p class="demo-explain__step">The <strong>Submit</strong> button was clicked. The browser reads its <code>onclick="validateForm()"</code> attribute and <strong>calls the function</strong> by that name in <code>script.js</code>.<br><br>JavaScript finds our <code>function validateForm()</code> definition and begins running the code inside the curly brackets <code>{ }</code>.</p>`,
  },
  'get-name': {
    tag: 'Getting values',
    cls: '',
    html: `<p class="demo-explain__step"><code>document.getElementById("name")</code> tells the browser to find the element on the page whose <code>id</code> is <code>"name"</code> — our name input field.<br><br>Adding <code>.value</code> reads whatever the user typed. The result is stored in a <strong>variable</strong> called <code>name</code>. A variable is like a labelled box that holds a piece of information.</p>`,
  },
  'get-email': {
    tag: 'Getting values',
    cls: '',
    html: `<p class="demo-explain__step">The same technique grabs the email field. <code>getElementById("email").value</code> finds the email input and copies whatever is typed into a variable called <code>email</code>.<br><br>Notice the exact same pattern — only the ID and variable name change.</p>`,
  },
  'get-message': {
    tag: 'Getting values',
    cls: '',
    html: `<p class="demo-explain__step">The message textarea value is stored in a variable called <code>message</code>.<br><br>All three field values are now in memory and ready to check. We have only <em>read</em> the data — nothing has been validated yet.</p>`,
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
    html: `<p class="demo-explain__step">The name field was empty so we display an error message.<br><br><code>getElementById("nameError")</code> finds the empty <code>&lt;span&gt;</code> we placed next to the name field in the HTML. Setting its <code>.innerHTML</code> inserts the error text into it, making it appear on the page.</p>`,
  },
  'name-flag': {
    tag: 'isValid = false',
    cls: 'tag--flag',
    html: `<p class="demo-explain__step"><code>isValid = false</code> — note the <strong>single equals sign</strong>. One <code>=</code> <em>sets</em> a value. Three <code>===</code> <em>compares</em> values.<br><br>We record that a problem was found. The form will not submit at the end because <code>isValid</code> is now <code>false</code>, but we continue to check the remaining fields so all errors show at once.</p>`,
  },
  'name-pass': {
    tag: 'Name passed',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The name field was <strong>not</strong> empty — the user typed something. The <code>else</code> block runs.<br><br>We clear any previous error message by setting <code>innerHTML</code> back to <code>""</code>. This removes any red error text left from a previous failed submission attempt.</p>`,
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
    html: `<p class="demo-explain__step">The email field has content. The <code>else</code> block runs — we clear any previous error and move on to the message field.</p>`,
  },
  'email-clear': {
    tag: 'Error cleared',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The email error span is cleared. The email field passed. On to the message field.</p>`,
  },
  'check-msg': {
    tag: 'Decision: message field',
    cls: '',
    html: `<p class="demo-explain__step">Final field check. <code>if (message === "")</code> — was the message textarea left empty?</p>`,
  },
  'msg-error': {
    tag: 'Error shown',
    cls: 'tag--error',
    html: `<p class="demo-explain__step">The message field was empty. The error message is inserted into the <code>messageError</code> span next to the textarea.</p>`,
  },
  'msg-flag': {
    tag: 'isValid = false',
    cls: 'tag--flag',
    html: `<p class="demo-explain__step"><code>isValid = false</code>. All three fields failed — the form will definitely not submit.</p>`,
  },
  'msg-pass': {
    tag: 'Message passed',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The message field has content. All three field checks are complete. Because <code>isValid</code> was never changed from <code>true</code>, all three fields must have passed.</p>`,
  },
  'msg-clear': {
    tag: 'Error cleared',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The message error span is cleared. Every field has passed. <code>isValid</code> is still <code>true</code>.</p>`,
  },
  'check-valid': {
    tag: 'Final gate',
    cls: '',
    html: `<p class="demo-explain__step"><code>if (isValid === true)</code> — this is the <strong>gatekeeper</strong>. We only reach the submission code if <code>isValid</code> is still <code>true</code>.<br><br>If any field failed earlier, <code>isValid</code> is <code>false</code>, this condition fails, and <strong>nothing is submitted</strong>. The user sees their error messages and tries again.</p>`,
  },
  'invalid-gate': {
    tag: 'Blocked — errors found',
    cls: 'tag--error',
    html: `<p class="demo-explain__step"><code>isValid</code> is <code>false</code>, so the code inside the <code>if</code> block is <strong>skipped entirely</strong> — no confirm, no alert, no submission.<br><br>The error messages next to each empty field are already visible. The user must fill them in and click Submit again.</p>`,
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
    html: `<p class="demo-explain__step"><code>alert()</code> shows a simple pop-up with a message and an OK button. This is our success confirmation.<br><br>In a real application this is where you would send the data to a server, but <code>alert()</code> makes it visually clear that the process completed successfully for demonstration purposes.</p>`,
  },
  'fn-end': {
    tag: 'Function complete',
    cls: 'tag--success',
    html: `<p class="demo-explain__step">The closing <code>}</code> marks the end of <code>validateForm</code>. All validation ran, the form was submitted successfully, and the function stops executing.<br><br>Control returns to the browser and the page waits for the next user interaction.</p>`,
  },
};

// ── Flowchart shape IDs per step ──────────────────────────────
// Each step maps to an array of [shapeId, styleClass] pairs.
const FLOW = {
  'fn-start': [['shape-start', 'active']],
  'get-name': [['shape-get-name', 'active']],
  'get-email': [['shape-get-email', 'active']],
  'get-message': [['shape-get-msg', 'active']],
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
  'check-msg': [['shape-check-msg', 'active']],
  'msg-error': [
    ['shape-check-msg', 'active'],
    ['shape-msg-err', 'errored'],
  ],
  'msg-flag': [['shape-flag3', 'flagged']],
  'msg-pass': [['shape-check-msg', 'active']],
  'msg-clear': [['shape-check-msg', 'done']],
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
    // Inline comment
    if (raw[i] === '/' && raw[i + 1] === '/') {
      flush(buf, '');
      buf = '';
      flush(raw.slice(i), 'tok-comment');
      break;
    }
    // String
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
    // Identifier / keyword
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
    // Number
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
// live mode (scrollMode=false): highlights the single activeStep line.
// scroll mode (scrollMode=true): wraps every step-line in a span with
// data-step so the IntersectionObserver can react as the user scrolls.
function buildCode(activeStep, scrollMode) {
  return LINES.map((line) => {
    const h = highlight(line.t);
    if (scrollMode && line.step) {
      return `<span class="code-line--step" data-step="${line.step}">${h || ' '}</span>\n`;
    }
    if (!scrollMode) {
      const isActive = line.step && line.step === activeStep;
      if (isActive) {
        return `<span class="code-line--active">${h || ' '}</span>\n`;
      }
    }
    return (h || '') + '\n';
  }).join('');
}

// ── DOM refs ──────────────────────────────────────────────────
const nameInput = document.getElementById('demoName');
const emailInput = document.getElementById('demoEmail');
const msgInput = document.getElementById('demoMessage');
const nameErr = document.getElementById('nameError');
const emailErr = document.getElementById('emailError');
const msgErr = document.getElementById('messageError');
const formStatus = document.getElementById('formStatus');
const btnSubmit = document.getElementById('btnSubmit');
const btnReset = document.getElementById('btnReset');
const codeDisplay = document.getElementById('codeDisplay');
const explainBody = document.getElementById('explainBody');

// ── State ─────────────────────────────────────────────────────
let hasSubmitted = false; // true after first submit click
let scrollModeActive = false; // true while in scroll-driven mode after submit
let scrollObserver = null; // active IntersectionObserver instance

// Snapshot of field outcomes captured when Submit is clicked
let submitResult = {
  nameOk: false,
  emailOk: false,
  msgOk: false,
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
  // Scroll the flowchart panel so the active shape is centred vertically
  const firstId = (FLOW[step] || [])[0]?.[0];
  if (firstId) {
    const el = document.getElementById(firstId);
    if (el) {
      const scrollPanel = document.querySelector('.demo-flow__scroll');
      if (scrollPanel) {
        // SVG rendered at 1px-per-unit so getBBox().y == pixel offset from SVG top
        const bbox = el.getBBox();
        const shapeMidInSVG = bbox.y + bbox.height / 2;
        const padding = 12; // matches padding on .demo-flow__scroll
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
  if (data.tag) {
    html += `<span class="demo-explain__tag ${data.cls || ''}">${data.tag}</span><br>`;
  }
  html += data.html;
  explainBody.innerHTML = html;
}

// ── Code panel helper (live / pre-submit mode only) ───────────
function applyCode(step) {
  codeDisplay.innerHTML = buildCode(step, false);
  const active = codeDisplay.querySelector('.code-line--active');
  if (active) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

// ── Single unified show-step (live mode) ─────────────────────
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

// ── Apply form state for a given step in scroll mode ─────────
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
  if (step === 'msg-error' || step === 'msg-flag') {
    setError(msgInput, msgErr, 'Please enter a message');
  } else if (step === 'msg-pass' || step === 'msg-clear') {
    setSuccess(msgInput, msgErr);
  }
  if (step === 'invalid-gate') {
    formStatus.textContent = '✕  Please fill in all highlighted fields.';
    formStatus.className = 'demo-form__status is-error';
  }
  if (step === 'fn-end') {
    formStatus.textContent = '✓  Form submitted successfully!';
    formStatus.className = 'demo-form__status';
  }
}

// ── Highlight the matching line in the code panel ────────────
function highlightCodeLine(step) {
  codeDisplay.querySelectorAll('.code-line--active').forEach((el) => {
    el.classList.remove('code-line--active');
  });
  const target = codeDisplay.querySelector(`[data-step="${step}"]`);
  if (target) target.classList.add('code-line--active');
}

// ── Teardown the scroll observer ─────────────────────────────
function teardownObserver() {
  if (scrollObserver) {
    scrollObserver.disconnect();
    scrollObserver = null;
  }
  scrollModeActive = false;
}

// ── Build ordered step sequence for this submission ──────────
function buildStepSequence(nameOk, emailOk, msgOk, allOk) {
  const steps = [
    'fn-start',
    'get-name',
    'get-email',
    'get-message',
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
  steps.push('check-msg');
  if (!msgOk) {
    steps.push('msg-error', 'msg-flag');
  } else {
    steps.push('msg-pass', 'msg-clear');
  }
  steps.push('check-valid');
  if (!allOk) {
    steps.push('invalid-gate');
  } else {
    steps.push('confirm', 'confirmed', 'alert', 'fn-end');
  }
  return steps;
}

// ── Enter scroll-driven mode ──────────────────────────────────
function enterScrollMode(nameOk, emailOk, msgOk, allOk) {
  teardownObserver();
  scrollModeActive = true;
  hasSubmitted = true;
  submitResult = { nameOk, emailOk, msgOk, allOk };

  // Reset form visuals ready for the scroll replay
  clearState(nameInput, nameErr);
  clearState(emailInput, emailErr);
  clearState(msgInput, msgErr);
  formStatus.textContent = '';
  formStatus.className = 'demo-form__status';
  clearFlow();

  const stepSequence = buildStepSequence(nameOk, emailOk, msgOk, allOk);

  // Render all lines at once with data-step tags
  codeDisplay.innerHTML = buildCode(null, true);

  // Show or create the scroll hint bar
  let hint = codeDisplay.parentElement.querySelector('.code-scroll-hint');
  if (!hint) {
    hint = document.createElement('p');
    hint.className = 'code-scroll-hint';
    codeDisplay.parentElement.insertBefore(hint, codeDisplay);
  }
  hint.textContent = '↓  Scroll through the code to walk through each step';
  hint.style.display = 'block';

  // Reset code panel to top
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

      // Trigger confirm/alert dialogs when student scrolls to that point
      if (step === 'confirm' && allOk) {
        setTimeout(() => {
          const ok = window.confirm('Are you ready to submit your message?');
          if (ok) {
            applyFlow('confirmed');
            applyExplain('confirmed');
            highlightCodeLine('confirmed');
            setTimeout(() => {
              applyFlow('alert');
              applyExplain('alert');
              highlightCodeLine('alert');
              window.alert('Thank you! Your message has been sent.');
              applyFlow('fn-end');
              applyExplain('fn-end');
              highlightCodeLine('fn-end');
              formStatus.textContent = '✓  Form submitted successfully!';
              formStatus.className = 'demo-form__status';
            }, 300);
          }
        }, 500);
      }
    },
    {
      root: codeDisplay,
      rootMargin: '-10% 0px -55% 0px',
      threshold: 0,
    },
  );

  codeDisplay.querySelectorAll('.code-line--step').forEach((el) => {
    scrollObserver.observe(el);
  });

  // Fire the first step immediately so the chart isn't blank
  applyFlow('fn-start');
  applyExplain('fn-start');
  highlightCodeLine('fn-start');
}

// ── Main validation — called on Submit click ─────────────────
function validateForm() {
  if (scrollModeActive) return;

  const nameOk = nameInput.value !== '';
  const emailOk = emailInput.value !== '';
  const msgOk = msgInput.value !== '';
  const allOk = nameOk && emailOk && msgOk;

  enterScrollMode(nameOk, emailOk, msgOk, allOk);
}

// ── Live per-keystroke feedback (after first submit) ─────────
function liveCheck(input, errEl, errMsg, stepPass, stepFail) {
  if (!hasSubmitted || scrollModeActive) return;
  if (input.value === '') {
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
msgInput.addEventListener('input', () =>
  liveCheck(
    msgInput,
    msgErr,
    'Please enter a message',
    'msg-pass',
    'msg-error',
  ),
);

// ── Focus hints (before first submit) ────────────────────────
nameInput.addEventListener('focus', () => {
  if (!hasSubmitted) showStep('get-name');
});
emailInput.addEventListener('focus', () => {
  if (!hasSubmitted) showStep('get-email');
});
msgInput.addEventListener('focus', () => {
  if (!hasSubmitted) showStep('get-message');
});

// ── Submit ────────────────────────────────────────────────────
btnSubmit.addEventListener('click', validateForm);

// ── Reset ─────────────────────────────────────────────────────
btnReset.addEventListener('click', () => {
  teardownObserver();
  hasSubmitted = false;

  nameInput.value = '';
  emailInput.value = '';
  msgInput.value = '';
  clearState(nameInput, nameErr);
  clearState(emailInput, emailErr);
  clearState(msgInput, msgErr);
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
