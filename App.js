/* ============================================================
   DevKit Suite — app.js
   ============================================================ */

/* ---- NAVIGATION ---- */
const navLinks = document.querySelectorAll('.nav-link');
const pages    = document.querySelectorAll('.page');
const toolCards = document.querySelectorAll('.tool-card');
const hamburger = document.getElementById('hamburger');
const navLinksWrapper = document.querySelector('.nav-links');

function goTo(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  navLinks.forEach(l => l.classList.remove('active'));

  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  const link = document.querySelector(`[data-page="${pageId}"]`);
  if (link && link.classList.contains('nav-link')) link.classList.add('active');

  navLinksWrapper.classList.remove('open');
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    goTo(link.dataset.page);
  });
});

toolCards.forEach(card => {
  card.addEventListener('click', () => goTo(card.dataset.page));
});

hamburger.addEventListener('click', () => {
  navLinksWrapper.classList.toggle('open');
});

/* ============================================================
   1. PALINDROME CHECKER
   ============================================================ */
(function () {
  const input  = document.getElementById('pal-input');
  const btn    = document.getElementById('pal-btn');
  const result = document.getElementById('pal-result');

  function clean(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function check() {
    const raw = input.value;
    if (!raw.trim()) { alert('Please enter some text.'); return; }

    const cleaned = clean(raw);
    const reversed = cleaned.split('').reverse().join('');
    const isPalin  = cleaned === reversed;

    result.classList.remove('hidden', 'success', 'error');
    if (isPalin) {
      result.classList.add('success');
      result.textContent = `✓  "${raw}" is a palindrome`;
    } else {
      result.classList.add('error');
      result.textContent = `✗  "${raw}" is not a palindrome`;
    }
  }

  btn.addEventListener('click', check);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
})();

/* ============================================================
   2. ROMAN NUMERAL CONVERTER
   ============================================================ */
(function () {
  const input  = document.getElementById('roman-input');
  const btn    = document.getElementById('roman-btn');
  const result = document.getElementById('roman-result');

  const map = [
    [1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],
    [50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']
  ];

  function toRoman(n) {
    let res = '';
    map.forEach(([v, s]) => { while (n >= v) { res += s; n -= v; } });
    return res;
  }

  function convert() {
    const val = parseInt(input.value);
    result.classList.remove('hidden', 'success', 'error', 'warn');

    if (isNaN(val)) {
      result.classList.add('error');
      result.textContent = '✗  Please enter a valid number.';
    } else if (val < 1) {
      result.classList.add('warn');
      result.textContent = '⚠  Number must be greater than or equal to 1.';
    } else if (val > 3999) {
      result.classList.add('warn');
      result.textContent = '⚠  Number must be less than or equal to 3999.';
    } else {
      result.classList.add('success');
      result.textContent = `${val}  →  ${toRoman(val)}`;
    }
  }

  btn.addEventListener('click', convert);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') convert(); });
})();

/* ============================================================
   3. PHONE VALIDATOR
   ============================================================ */
(function () {
  const input    = document.getElementById('phone-input');
  const checkBtn = document.getElementById('phone-check-btn');
  const clearBtn = document.getElementById('phone-clear-btn');
  const result   = document.getElementById('phone-result');
  const regex    = /^(1\s?)?(\(\d{3}\)|\d{3})[\s-]?\d{3}[\s-]?\d{4}$/;

  function check() {
    const val = input.value.trim();
    if (!val) { alert('Please provide a phone number.'); return; }

    result.classList.remove('hidden', 'success', 'error');
    if (regex.test(val)) {
      result.classList.add('success');
      result.textContent = `✓  Valid US number: ${val}`;
    } else {
      result.classList.add('error');
      result.textContent = `✗  Invalid US number: ${val}`;
    }
  }

  checkBtn.addEventListener('click', check);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    result.textContent = '';
    result.className = 'result-box hidden';
  });
})();

/* ============================================================
   4. CASH REGISTER
   ============================================================ */
(function () {
  let price = 19.5;
  let cid = [
    ['PENNY', 1.01], ['NICKEL', 2.05], ['DIME', 3.1],
    ['QUARTER', 4.25], ['ONE', 90], ['FIVE', 55],
    ['TEN', 20], ['TWENTY', 60], ['ONE HUNDRED', 100]
  ];

  const drawerIds = ['d-penny','d-nickel','d-dime','d-quarter','d-one','d-five','d-ten','d-twenty','d-hundred'];
  const currencyUnits = [
    ['ONE HUNDRED',100],['TWENTY',20],['TEN',10],['FIVE',5],['ONE',1],
    ['QUARTER',0.25],['DIME',0.1],['NICKEL',0.05],['PENNY',0.01]
  ];

  document.getElementById('cash-price-display').textContent = `$${price.toFixed(2)}`;

  function updateDrawer() {
    cid.forEach((item, i) => {
      document.getElementById(drawerIds[i]).textContent = `$${item[1].toFixed(2)}`;
    });
  }

  function changeCounter(due) {
    let dueC = Math.round(due * 100);
    let changeArr = [];
    let cidC = cid.map(([n,a]) => [n, Math.round(a*100)]);

    for (const [name, value] of currencyUnits) {
      const vC = Math.round(value * 100);
      const idx = cidC.findIndex(x => x[0] === name);
      if (idx === -1) continue;

      let avail = cidC[idx][1], returned = 0;
      while (dueC >= vC && avail >= vC) { dueC -= vC; avail -= vC; returned += vC; }
      if (returned > 0) { changeArr.push([name, returned/100]); cidC[idx][1] = avail; }
    }

    if (dueC > 0) return { status:'INSUFFICIENT_FUNDS', change:[] };

    // commit
    cid.forEach((item, i) => {
      const idx = cidC.findIndex(x => x[0] === item[0]);
      if (idx !== -1) item[1] = cidC[idx][1] / 100;
    });
    return { status:'OPEN', change:changeArr };
  }

  function cashRegister(cash) {
    const due = cash - price;
    let total = Math.round(cid.reduce((s,c) => s+c[1], 0) * 100) / 100;

    if (total < due) return { status:'INSUFFICIENT_FUNDS', change:[] };
    if (Math.abs(total - due) < 0.001) {
      const ret = cid.map(a=>[...a]);
      cid.forEach(x => x[1]=0);
      return { status:'CLOSED', change: ret };
    }
    return changeCounter(due);
  }

  const input  = document.getElementById('cash-input');
  const btn    = document.getElementById('cash-btn');
  const result = document.getElementById('cash-change-due');

  updateDrawer();

  btn.addEventListener('click', () => {
    const cash = Number(input.value);
    result.classList.remove('hidden','success','error','warn');

    if (!input.value) { alert('Please enter a cash amount.'); return; }
    if (cash < price) { alert('Customer does not have enough money to purchase the item.'); return; }
    if (cash === price) {
      result.classList.add('success');
      result.textContent = '✓  No change due — customer paid exact amount.';
      input.value = ''; return;
    }

    const snap = JSON.parse(JSON.stringify(cid));
    const res  = cashRegister(cash);

    if (res.status === 'INSUFFICIENT_FUNDS') {
      cid.length = 0; snap.forEach(x => cid.push(x));
      result.classList.add('error');
      result.textContent = '✗  Insufficient funds — cannot provide exact change.';
    } else if (res.status === 'CLOSED') {
      result.classList.add('warn');
      result.textContent = 'Status: CLOSED  |  ' + res.change.filter(x=>x[1]>0).map(x=>`${x[0]}: $${x[1].toFixed(2)}`).join('  ');
      updateDrawer();
    } else {
      result.classList.add('success');
      result.textContent = 'Status: OPEN  |  Change: ' + res.change.map(x=>`${x[0]}: $${x[1].toFixed(2)}`).join('  ');
      updateDrawer();
    }

    input.value = '';
  });

  input.addEventListener('keydown', e => { if (e.key === 'Enter') btn.click(); });
})();

/* ============================================================
   5. CREATURE SEARCH
   ============================================================ */
(function () {
  const input  = document.getElementById('creature-input');
  const btn    = document.getElementById('creature-btn');
  const area   = document.getElementById('creature-result-area');

  const statIds = [
    ['sb-hp','sv-hp'],['sb-atk','sv-atk'],['sb-def','sv-def'],
    ['sb-spa','sv-spa'],['sb-spd','sv-spd'],['sb-spe','sv-spe']
  ];

  function setBar(barId, valId, val) {
    const pct = Math.min(Math.round((val / 255) * 100), 100);
    document.getElementById(valId).textContent = val;
    setTimeout(() => { document.getElementById(barId).style.width = pct + '%'; }, 80);
  }

  function populate(d) {
    document.getElementById('cr-name').textContent = d.name.toUpperCase();
    document.getElementById('cr-id').textContent   = '#' + d.id;
    document.getElementById('cr-weight').textContent = d.weight;
    document.getElementById('cr-height').textContent = d.height;

    const typesEl = document.getElementById('cr-types');
    typesEl.innerHTML = '';
    d.types.forEach(t => {
      const sp = document.createElement('span');
      sp.className   = 'type-pill';
      sp.textContent = t.name.toUpperCase();
      typesEl.appendChild(sp);
    });

    document.getElementById('cr-special-name').textContent = d.special?.name || '';
    document.getElementById('cr-special-desc').textContent = d.special?.description || '';
    document.getElementById('cr-img-wrap').innerHTML = `<img src="${d.image}" alt="${d.name}">`;

    // reset bars then animate
    statIds.forEach(([bId, vId]) => { document.getElementById(bId).style.width = '0%'; });
    d.stats.forEach((s, i) => {
      if (statIds[i]) setBar(statIds[i][0], statIds[i][1], s.base_stat);
    });

    area.classList.remove('hidden');
  }

  async function search() {
    const q = input.value.trim();
    if (!q) { alert('Please enter a creature name or ID.'); return; }

    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Searching…';

    try {
      const API = 'https://rpg-creature-api.freecodecamp.rocks/api/creature/';
      let res = await fetch(API + encodeURIComponent(q));
      if (!res.ok && !isNaN(q)) res = await fetch(API + Number(q));

      if (!res.ok) { alert('Creature not found.'); area.classList.add('hidden'); return; }
      populate(await res.json());
    } catch (err) {
      alert('Network error — please try again.');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Search';
    }
  }

  btn.addEventListener('click', search);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') search(); });
})();

/* ============================================================
   6. PLATFORMER GAME
   ============================================================ */
  (function () {
    const startBtn          = document.getElementById("start-btn");
    const canvas            = document.getElementById("canvas");
    const gameStartScreen   = document.getElementById("game-start-screen");
    const checkpointScreen  = document.getElementById("game-checkpoint-screen");
    const checkpointMessage = document.querySelector(".checkpoint-screen-msg");
    const ctx               = canvas.getContext("2d");
  
    const gravity = 0.5;
    let animFrameId = null;
    let gameRunning = false;
    let isCheckpointCollisionDetectionActive = true;
  
    // ---- resize canvas to wrapper ----
    function resizeCanvas() {
      const wrapper = canvas.parentElement;
      canvas.width  = wrapper.clientWidth  || 800;
      canvas.height = wrapper.clientHeight || 500;
    }
  
    const proportionalSize = (size) =>
      canvas.height < 500 ? Math.ceil((size / 500) * canvas.height) : size;
  
    // ---- Classes ----
    class Player {
      constructor() {
        this.position = { x: proportionalSize(10), y: proportionalSize(400) };
        this.velocity = { x: 0, y: 0 };
        this.width    = proportionalSize(40);
        this.height   = proportionalSize(40);
      }
      draw() {
        ctx.fillStyle = "#99c9ff";
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
      }
      update() {
        this.draw();
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
  
        if (this.position.y + this.height + this.velocity.y <= canvas.height) {
          if (this.position.y < 0) { this.position.y = 0; this.velocity.y = gravity; }
          this.velocity.y += gravity;
        } else {
          this.velocity.y = 0;
        }
  
        if (this.position.x < this.width) this.position.x = this.width;
        if (this.position.x >= canvas.width - this.width * 2)
          this.position.x = canvas.width - this.width * 2;
      }
    }
  
    class Platform {
      constructor(x, y) {
        this.position = { x, y };
        this.width  = 200;
        this.height = proportionalSize(40);
      }
      draw() {
        ctx.fillStyle = "#acd157";
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
      }
    }
  
    class CheckPoint {
      constructor(x, y) {
        this.position = { x, y };
        this.width   = proportionalSize(40);
        this.height  = proportionalSize(70);
        this.claimed = false;
      }
      draw() {
        ctx.fillStyle = "#f1be32";
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
      }
      claim() {
        this.width = 0; this.height = 0;
        this.position.y = Infinity;
        this.claimed = true;
      }
    }
  
    // ---- Game state ----
    let player, platforms, checkpoints;
    const keys = { rightKey: { pressed: false }, leftKey: { pressed: false } };
  
    function buildLevel() {
      player = new Player();
      isCheckpointCollisionDetectionActive = true;
  
      const platformPositions = [
        { x: 500,  y: proportionalSize(450) },
        { x: 700,  y: proportionalSize(400) },
        { x: 850,  y: proportionalSize(350) },
        { x: 900,  y: proportionalSize(350) },
        { x: 1050, y: proportionalSize(150) },
        { x: 2500, y: proportionalSize(450) },
        { x: 2900, y: proportionalSize(400) },
        { x: 3150, y: proportionalSize(350) },
        { x: 3900, y: proportionalSize(450) },
        { x: 4200, y: proportionalSize(400) },
        { x: 4400, y: proportionalSize(200) },
        { x: 4700, y: proportionalSize(150) },
      ];
      platforms = platformPositions.map(p => new Platform(p.x, p.y));
  
      const checkpointPositions = [
        { x: 1170, y: proportionalSize(80)  },
        { x: 2900, y: proportionalSize(330) },
        { x: 4800, y: proportionalSize(80)  },
      ];
      checkpoints = checkpointPositions.map(c => new CheckPoint(c.x, c.y));
    }
  
    // ---- Animation loop ----
    function animate() {
      animFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      platforms.forEach(p => p.draw());
      checkpoints.forEach(c => c.draw());
      player.update();
  
      if (keys.rightKey.pressed && player.position.x < proportionalSize(400)) {
        player.velocity.x = 5;
      } else if (keys.leftKey.pressed && player.position.x > proportionalSize(100)) {
        player.velocity.x = -5;
      } else {
        player.velocity.x = 0;
        if (keys.rightKey.pressed && isCheckpointCollisionDetectionActive) {
          platforms.forEach(p => p.position.x -= 5);
          checkpoints.forEach(c => c.position.x -= 5);
        } else if (keys.leftKey.pressed && isCheckpointCollisionDetectionActive) {
          platforms.forEach(p => p.position.x += 5);
          checkpoints.forEach(c => c.position.x += 5);
        }
      }
  
      // Platform collision
      platforms.forEach(platform => {
        const landRules = [
          player.position.y + player.height <= platform.position.y,
          player.position.y + player.height + player.velocity.y >= platform.position.y,
          player.position.x >= platform.position.x - player.width / 2,
          player.position.x <= platform.position.x + platform.width - player.width / 3,
        ];
        if (landRules.every(r => r)) { player.velocity.y = 0; return; }
  
        const sideRules = [
          player.position.x >= platform.position.x - player.width / 2,
          player.position.x <= platform.position.x + platform.width - player.width / 3,
          player.position.y + player.height >= platform.position.y,
          player.position.y <= platform.position.y + platform.height,
        ];
        if (sideRules.every(r => r)) {
          player.position.y = platform.position.y + player.height;
          player.velocity.y = gravity;
        }
      });
  
      // Checkpoint collision
      checkpoints.forEach((checkpoint, index, arr) => {
        const rules = [
          player.position.x >= checkpoint.position.x,
          player.position.y >= checkpoint.position.y,
          player.position.y + player.height <= checkpoint.position.y + checkpoint.height,
          isCheckpointCollisionDetectionActive,
          player.position.x - player.width <= checkpoint.position.x - checkpoint.width + player.width * 0.9,
          index === 0 || arr[index - 1].claimed === true,
        ];
        if (rules.every(r => r)) {
          checkpoint.claim();
          if (index === arr.length - 1) {
            isCheckpointCollisionDetectionActive = false;
            showCheckpointScreen("You reached the final checkpoint!");
            player.velocity.x = 0;
            player.velocity.y = 0;
          } else {
            showCheckpointScreen("Checkpoint reached! Keep going!");
          }
        }
      });
    }
  
    // ---- Player movement ----
    function movePlayer(key, xVelocity, isPressed) {
      if (!isCheckpointCollisionDetectionActive) {
        player.velocity.x = 0; player.velocity.y = 0; return;
      }
      switch (key) {
        case "ArrowLeft":
          keys.leftKey.pressed = isPressed;
          if (xVelocity === 0) player.velocity.x = xVelocity;
          player.velocity.x -= xVelocity;
          break;
        case "ArrowUp":
        case " ":
        case "Spacebar":
          player.velocity.y -= 8;
          break;
        case "ArrowRight":
          keys.rightKey.pressed = isPressed;
          if (xVelocity === 0) player.velocity.x = xVelocity;
          player.velocity.x += xVelocity;
          break;
      }
    }
  
    // ---- UI helpers ----
    function showCheckpointScreen(msg) {
      checkpointMessage.textContent = msg;
      checkpointScreen.style.display = "block";
      if (isCheckpointCollisionDetectionActive) {
        setTimeout(() => { checkpointScreen.style.display = "none"; }, 2000);
      }
    }
  
    function startGame() {
      resizeCanvas();
      buildLevel();
      keys.rightKey.pressed = false;
      keys.leftKey.pressed  = false;
      checkpointScreen.style.display = "none";
      canvas.style.display = "block";
      gameStartScreen.style.display = "none";
      gameRunning = true;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      animate();
    }
  
    function resetGame() {
      if (animFrameId) { cancelAnimationFrame(animFrameId); animFrameId = null; }
      canvas.style.display  = "none";
      gameStartScreen.style.display = "block";
      checkpointScreen.style.display = "none";
      gameRunning = false;
    }
  
    // ---- Key listeners (only active when game page is shown) ----
    function onKeyDown({ key }) { if (gameRunning) movePlayer(key, 8, true); }
    function onKeyUp({ key })   { if (gameRunning) movePlayer(key, 0, false); }
  
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup",   onKeyUp);
  
    // ---- Hook into the navigation system ----
    // When leaving the game page, pause; when entering, show start screen
    const origGoTo = window.devkitGoTo;   // may not exist yet — patched below
  
    // We patch after app.js has defined goTo by hooking the nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (link.dataset.page !== 'game' && gameRunning) resetGame();
      });
    });
    document.querySelectorAll('.tool-card').forEach(card => {
      card.addEventListener('click', () => {
        if (card.dataset.page !== 'game' && gameRunning) resetGame();
      });
    });
  
    startBtn.addEventListener("click", startGame);
  })();