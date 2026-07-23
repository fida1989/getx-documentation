// GetX Interactive Simulators Module

// Helper to escape HTML characters
function escapeHTML(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ----------------------------------------------------
// 1. STATE MANAGEMENT SIMULATOR
// ----------------------------------------------------
function initStateSimulator(container) {
  let rxCount = 0;
  let simpleCount = 0;
  let activeTab = 'reactive'; // 'reactive' or 'simple'

  const codeSnippets = {
    reactive: `
<span class="token-keyword">class</span> <span class="token-type">CounterController</span> <span class="token-keyword">extends</span> <span class="token-type">GetxController</span> {
  <span class="token-comment">// Reactive variable (.obs)</span>
  <span class="token-keyword">var</span> count = <span class="token-string">0</span>.obs;

  <span class="token-keyword">void</span> increment() => count++;
}

<span class="token-comment">// UI Widget</span>
<span class="token-type">Obx</span>(() => <span class="token-type">Text</span>(<span class="token-string">"Clicks: \${controller.count}"</span>))
`,
    simple: `
<span class="token-keyword">class</span> <span class="token-type">CounterController</span> <span class="token-keyword">extends</span> <span class="token-type">GetxController</span> {
  <span class="token-comment">// Simple primitive integer</span>
  <span class="token-keyword">int</span> count = <span class="token-string">0</span>;

  <span class="token-keyword">void</span> increment() {
    count++;
    update(); <span class="token-comment">// Manually triggers GetBuilder</span>
  }
}

<span class="token-comment">// UI Widget</span>
<span class="token-type">GetBuilder</span>&lt;<span class="token-type">CounterController</span>&gt;(
  builder: (controller) => <span class="token-type">Text</span>(<span class="token-string">"Clicks: \${controller.count}"</span>)
)
`
  };

  container.innerHTML = `
    <div class="simulator-wrapper">
      <div class="simulator-header-info">
        <div class="simulator-title">
          <i class="fa-solid fa-gamepad"></i>
          <span>State Management Visualizer</span>
        </div>
        <div class="simulator-desc">
          Click the simulator buttons to see how Reactive (Obx) and Simple (GetBuilder) state managers rebuild widgets differently.
        </div>
      </div>
      
      <div class="simulator-body">
        <!-- Code pane (left) -->
        <div class="simulator-pane-code">
          <div style="display: flex; gap: 0.5rem; margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">
            <button class="sim-btn tab-btn active" id="tab-rx-btn" style="padding: 0.25rem 0.6rem; font-size: 0.75rem; border-radius: 4px;">Reactive (Obx)</button>
            <button class="sim-btn tab-btn" id="tab-simple-btn" style="padding: 0.25rem 0.6rem; font-size: 0.75rem; border-radius: 4px;">Simple (GetBuilder)</button>
          </div>
          <pre id="state-code-display" style="font-size: 0.8rem; margin: 0;"></pre>
        </div>
        
        <!-- Mock Phone (right) -->
        <div class="simulator-pane-interactive">
          <div class="mock-device">
            <div class="device-notch"></div>
            <div class="device-header">Counter App Screen</div>
            
            <div class="device-content" style="justify-content: space-evenly; background-color: #111827;">
              
              <!-- Reactive Node -->
              <div class="mock-ui-node" id="rx-node-ui">
                <div style="font-weight: 700; font-size: 0.7rem; color: var(--accent-color); text-transform: uppercase; margin-bottom: 0.25rem; display: flex; justify-content: space-between; align-items: center;">
                  <span>Obx() Wrapper</span>
                  <span style="font-size: 0.6rem; background: rgba(59, 130, 246, 0.2); padding: 1px 4px; border-radius: 3px;">Reactive</span>
                </div>
                <div style="font-size: 1.1rem; font-weight: 600;" id="rx-count-display">Clicks: 0</div>
                <div style="font-size: 0.6rem; color: var(--text-secondary); margin-top: 0.25rem; line-height: 1.2;">Rebuilds automatically when count.obs changes.</div>
              </div>
              
              <!-- Simple Node -->
              <div class="mock-ui-node" id="simple-node-ui">
                <div style="font-weight: 700; font-size: 0.7rem; color: var(--accent-secondary); text-transform: uppercase; margin-bottom: 0.25rem; display: flex; justify-content: space-between; align-items: center;">
                  <span>GetBuilder() Widget</span>
                  <span style="font-size: 0.6rem; background: rgba(139, 92, 246, 0.2); padding: 1px 4px; border-radius: 3px;">Simple</span>
                </div>
                <div style="font-size: 1.1rem; font-weight: 600;" id="simple-count-display">Clicks: 0</div>
                <div style="font-size: 0.6rem; color: var(--text-secondary); margin-top: 0.25rem; line-height: 1.2;">Rebuilds manually when update() is triggered.</div>
              </div>

              <!-- Legend -->
              <div class="simulator-legend">
                <div class="legend-item"><span class="legend-dot reactive"></span><span>Obx</span></div>
                <div class="legend-item"><span class="legend-dot simple"></span><span>GetBuilder</span></div>
              </div>
              
            </div>
            
            <div class="device-footer" style="flex-direction: column; gap: 0.4rem; padding: 0.5rem 0.75rem;">
              <button class="device-btn" id="btn-trigger-rx" style="width: 100%; padding: 0.4rem 0;">Increment Reactive</button>
              <button class="device-btn" id="btn-trigger-simple" style="width: 100%; padding: 0.4rem 0; background-color: var(--accent-secondary);">Increment Simple</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // DOM elements references
  const rxBtn = container.querySelector('#btn-trigger-rx');
  const simpleBtn = container.querySelector('#btn-trigger-simple');
  const rxDisplay = container.querySelector('#rx-count-display');
  const simpleDisplay = container.querySelector('#simple-count-display');
  const rxNode = container.querySelector('#rx-node-ui');
  const simpleNode = container.querySelector('#simple-node-ui');
  const tabRx = container.querySelector('#tab-rx-btn');
  const tabSimple = container.querySelector('#tab-simple-btn');
  const codeDisplay = container.querySelector('#state-code-display');

  // Load code snippet
  const updateCodeSnippet = () => {
    codeDisplay.innerHTML = codeSnippets[activeTab];
  };

  updateCodeSnippet();

  // Tab events
  tabRx.addEventListener('click', () => {
    activeTab = 'reactive';
    tabRx.classList.add('active');
    tabSimple.classList.remove('active');
    updateCodeSnippet();
  });

  tabSimple.addEventListener('click', () => {
    activeTab = 'simple';
    tabSimple.classList.add('active');
    tabRx.classList.remove('active');
    updateCodeSnippet();
  });

  // Action events
  rxBtn.addEventListener('click', () => {
    rxCount++;
    rxDisplay.innerText = `Clicks: ${rxCount}`;
    
    // Switch code tab to reactive if not already
    if (activeTab !== 'reactive') {
      activeTab = 'reactive';
      tabRx.classList.add('active');
      tabSimple.classList.remove('active');
      updateCodeSnippet();
    }
    
    // Add rebuild animation
    rxNode.classList.remove('flash');
    void rxNode.offsetWidth; // Trigger reflow
    rxNode.classList.add('flash');

    // Highlight active lines in code
    const lines = codeDisplay.innerHTML.split('\n');
    lines[3] = `<span class="active-line">${lines[3]}</span>`; // var count = 0.obs;
    lines[5] = `<span class="active-line">${lines[5]}</span>`; // void increment() => count++;
    lines[9] = `<span class="active-line">${lines[9]}</span>`; // Obx()
    codeDisplay.innerHTML = lines.join('\n');
    setTimeout(updateCodeSnippet, 1500);
  });

  simpleBtn.addEventListener('click', () => {
    simpleCount++;
    simpleDisplay.innerText = `Clicks: ${simpleCount}`;
    
    // Switch code tab to simple if not already
    if (activeTab !== 'simple') {
      activeTab = 'simple';
      tabSimple.classList.add('active');
      tabRx.classList.remove('active');
      updateCodeSnippet();
    }

    // Add rebuild animation
    simpleNode.classList.remove('flash-simple');
    void simpleNode.offsetWidth; // Trigger reflow
    simpleNode.classList.add('flash-simple');

    // Highlight active lines in code
    const lines = codeDisplay.innerHTML.split('\n');
    lines[6] = `<span class="active-line">${lines[6]}</span>`; // count++;
    lines[7] = `<span class="active-line">${lines[7]}</span>`; // update();
    lines[12] = `<span class="active-line">${lines[12]}</span>`; // GetBuilder
    codeDisplay.innerHTML = lines.join('\n');
    setTimeout(updateCodeSnippet, 1500);
  });
}


// ----------------------------------------------------
// 2. ROUTE MANAGEMENT SIMULATOR
// ----------------------------------------------------
function initRouteSimulator(container) {
  let routeStack = ['home']; // Initial stack
  
  const codeTemplates = {
    to: `<span class="token-type">Get</span>.to(<span class="token-type">DetailsScreen</span>());`,
    off: `<span class="token-type">Get</span>.off(<span class="token-type">ThirdScreen</span>());`,
    offAll: `<span class="token-type">Get</span>.offAll(<span class="token-type">HomeScreen</span>());`,
    back: `<span class="token-type">Get</span>.back();`,
    idle: `<span class="token-comment">// Navigate context-free from anywhere:</span>\n<span class="token-type">Get</span>.to(NextScreen());`
  };

  container.innerHTML = `
    <div class="simulator-wrapper">
      <div class="simulator-header-info">
        <div class="simulator-title">
          <i class="fa-solid fa-layer-group"></i>
          <span>Navigation Stack Simulator</span>
        </div>
        <div class="simulator-desc">
          Push, pop, replace, and clear routing layers contextlessly. Observe how the mock device stack dynamically changes.
        </div>
      </div>
      
      <div class="simulator-body">
        <!-- Code pane (left) -->
        <div class="simulator-pane-code" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div class="simulator-code-title">Execution Context</div>
            <pre id="route-code-display" style="font-size: 0.85rem; margin: 0;"></pre>
          </div>
          <div style="border-top: 1px solid var(--border-color); padding-top: 0.75rem; margin-top: 1rem; font-size: 0.75rem;">
            <div style="font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.25rem;">Live Route Stack Monitor:</div>
            <div id="route-stack-display" style="font-family: var(--font-mono); color: var(--accent-color); font-weight: 600;">[home]</div>
          </div>
        </div>
        
        <!-- Mock Phone (right) -->
        <div class="simulator-pane-interactive">
          <div class="mock-device">
            <div class="device-notch"></div>
            <div class="device-header">GetX Navigator</div>
            
            <div class="device-content" style="padding: 0; background-color: #000;">
              <div class="device-route-stack" id="route-stack-container">
                
                <!-- Home Screen Card -->
                <div class="mock-page home-page" id="page-home">
                  <div style="flex-grow: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.5rem;">
                    <i class="fa-solid fa-house" style="font-size: 2.5rem; color: var(--accent-color); margin-bottom: 1rem;"></i>
                    <h3 style="margin-bottom: 0.25rem;">Home Screen</h3>
                    <p style="font-size: 0.65rem; color: var(--text-secondary); line-height: 1.3;">This is the root page of your stack.</p>
                  </div>
                </div>
                
                <!-- Details Screen Card -->
                <div class="mock-page detail-page stack-hidden" id="page-details">
                  <div style="padding: 0.5rem 1rem; display: flex; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.08);">
                    <i class="fa-solid fa-chevron-left" style="font-size: 0.8rem; margin-right: 0.5rem; color: var(--text-muted);"></i>
                    <span style="font-size: 0.75rem; font-weight: 600;">Details</span>
                  </div>
                  <div style="flex-grow: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.5rem;">
                    <i class="fa-solid fa-circle-info" style="font-size: 2.5rem; color: var(--accent-secondary); margin-bottom: 1rem;"></i>
                    <h3 style="margin-bottom: 0.25rem;">Details Screen</h3>
                    <p style="font-size: 0.65rem; color: var(--text-secondary); line-height: 1.3;">Pushed contextlessly into the navigation stack.</p>
                  </div>
                </div>
                
                <!-- Third Screen Card -->
                <div class="mock-page third-page stack-hidden" id="page-third">
                  <div style="padding: 0.5rem 1rem; display: flex; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.08);">
                    <i class="fa-solid fa-chevron-left" style="font-size: 0.8rem; margin-right: 0.5rem; color: var(--text-muted);"></i>
                    <span style="font-size: 0.75rem; font-weight: 600;">Third Screen</span>
                  </div>
                  <div style="flex-grow: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.5rem;">
                    <i class="fa-solid fa-compass" style="font-size: 2.5rem; color: var(--success-color); margin-bottom: 1rem;"></i>
                    <h3 style="margin-bottom: 0.25rem;">Third Screen</h3>
                    <p style="font-size: 0.65rem; color: var(--text-secondary); line-height: 1.3;">A secondary screen level in your hierarchy.</p>
                  </div>
                </div>

              </div>
            </div>
            
            <div class="device-footer" style="padding: 0.5rem;">
              <span style="font-size: 0.65rem; color: var(--text-muted);">System Navigation Bar</span>
            </div>
          </div>
        </div>
        
        <!-- Controls (full width bottom) -->
        <div class="simulator-controls">
          <button class="sim-btn" id="route-btn-to">Get.to(Details)</button>
          <button class="sim-btn" id="route-btn-off">Get.off(Third)</button>
          <button class="sim-btn" id="route-btn-offall">Get.offAll(Home)</button>
          <button class="sim-btn" id="route-btn-back"><i class="fa-solid fa-arrow-left"></i> Get.back()</button>
        </div>
      </div>
    </div>
  `;

  // Elements
  const codeDisplay = container.querySelector('#route-code-display');
  const stackDisplay = container.querySelector('#route-stack-display');
  const btnTo = container.querySelector('#route-btn-to');
  const btnOff = container.querySelector('#route-btn-off');
  const btnOffAll = container.querySelector('#route-btn-offall');
  const btnBack = container.querySelector('#route-btn-back');

  const pageHome = container.querySelector('#page-home');
  const pageDetails = container.querySelector('#page-details');
  const pageThird = container.querySelector('#page-third');

  const showCode = (type) => {
    codeDisplay.innerHTML = `<span class="active-line">${codeTemplates[type]}</span>`;
    setTimeout(() => {
      codeDisplay.innerHTML = codeTemplates[type];
    }, 1500);
  };

  codeDisplay.innerHTML = codeTemplates.idle;

  // Render visual stack state
  const renderStack = () => {
    stackDisplay.innerText = `[ ${routeStack.join(' -> ')} ]`;
    
    // Default reset classes
    pageHome.className = 'mock-page home-page stack-hidden';
    pageDetails.className = 'mock-page detail-page stack-hidden';
    pageThird.className = 'mock-page third-page stack-hidden';

    // Loop stack and assign styling layers
    for (let i = 0; i < routeStack.length; i++) {
      const pageId = routeStack[i];
      const pageEl = container.querySelector(`#page-${pageId}`);
      if (!pageEl) continue;

      if (i === routeStack.length - 1) {
        // Active top page
        pageEl.className = `mock-page ${pageId}-page`;
      } else if (i === routeStack.length - 2) {
        // One layer behind (scale and fade)
        pageEl.className = `mock-page ${pageId}-page stack-back`;
      } else {
        // Completely hidden behind the stack
        pageEl.className = `mock-page ${pageId}-page stack-hidden`;
      }
    }
  };

  // Nav actions
  btnTo.addEventListener('click', () => {
    // Can only push details if it's not already top
    if (routeStack[routeStack.length - 1] === 'details') {
      alert("DetailsScreen is already on top of the stack!");
      return;
    }
    
    // If third is active, push details on it, or if home is active push details
    routeStack.push('details');
    showCode('to');
    renderStack();
  });

  btnOff.addEventListener('click', () => {
    if (routeStack.length < 2) {
      // If we are at home, replace home with third
      routeStack = ['third'];
    } else {
      // Replace top
      routeStack[routeStack.length - 1] = 'third';
    }
    showCode('off');
    renderStack();
  });

  btnOffAll.addEventListener('click', () => {
    routeStack = ['home'];
    showCode('offAll');
    renderStack();
  });

  btnBack.addEventListener('click', () => {
    if (routeStack.length <= 1) {
      alert("Cannot navigate back! You are at the root screen (HomeScreen).");
      return;
    }
    routeStack.pop();
    showCode('back');
    renderStack();
  });

  renderStack();
}


// ----------------------------------------------------
// 3. DEPENDENCY INJECTION SIMULATOR
// ----------------------------------------------------
function initDependencySimulator(container) {
  let dependencies = []; // Array of { name, type: 'put'|'lazy', active: bool }
  let screenClosed = false;

  const codeSnippets = {
    put: `<span class="token-type">Get</span>.put(<span class="token-type">UserController</span>());\n<span class="token-comment">// Dependency registered and instantiated instantly.</span>`,
    lazyPut: `<span class="token-type">Get</span>.lazyPut(() => <span class="token-type">AuthService</span>());\n<span class="token-comment">// Dependency registered in idle state. Memory conserved.</span>`,
    find: `<span class="token-type">AuthService</span> auth = <span class="token-type">Get</span>.find();\n<span class="token-comment">// Locates instance. Triggers lazy initialization if idle.</span>`,
    close: `<span class="token-comment">// Screen closes (Get.back()). Dependency Manager runs:</span>\n<span class="token-type">Get</span>.delete&lt;<span class="token-type">UserController</span>&gt;(); \n<span class="token-comment">// Instantly garbage collected from RAM.</span>`
  };

  container.innerHTML = `
    <div class="simulator-wrapper">
      <div class="simulator-header-info">
        <div class="simulator-title">
          <i class="fa-solid fa-microchip"></i>
          <span>Dependency Injection Monitor</span>
        </div>
        <div class="simulator-desc">
          Register controllers to the GetX dependency manager. Watch them initialize and automatically clean up from RAM.
        </div>
      </div>
      
      <div class="simulator-body">
        <!-- Code pane (left) -->
        <div class="simulator-pane-code" style="display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div class="simulator-code-title">GetX DI Logger</div>
            <pre id="dep-code-display" style="font-size: 0.85rem; margin: 0; min-height: 80px;"></pre>
          </div>
          
          <div class="mem-gauge-container">
            <div class="mem-gauge-label">
              <span>Allocated Instance RAM</span>
              <span id="mem-gauge-pct">0%</span>
            </div>
            <div class="mem-gauge-bar">
              <div class="mem-gauge-fill" id="mem-gauge-fill"></div>
            </div>
          </div>
        </div>
        
        <!-- Interactive Panel (right) -->
        <div class="simulator-pane-interactive" style="background-color: var(--bg-secondary); border-color: var(--border-color);">
          <div style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted); margin-bottom: 0.75rem; width: 100%;">
            GetX Dependency Container Pool:
          </div>
          
          <div id="dependency-pool-wrapper" style="width: 100%; min-height: 180px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <!-- Dynamic elements will mount here -->
          </div>
        </div>
        
        <!-- Controls -->
        <div class="simulator-controls" style="flex-wrap: wrap;">
          <button class="sim-btn" id="dep-btn-put">Get.put(UserController)</button>
          <button class="sim-btn" id="dep-btn-lazy">Get.lazyPut(AuthService)</button>
          <button class="sim-btn" id="dep-btn-find">Get.find&lt;AuthService&gt;()</button>
          <button class="sim-btn" id="dep-btn-close" style="border-color: var(--error-color); color: var(--error-color);"><i class="fa-solid fa-trash-can"></i> Close Screen (Dispose)</button>
        </div>
      </div>
    </div>
  `;

  // Elements
  const codeDisplay = container.querySelector('#dep-code-display');
  const memPct = container.querySelector('#mem-gauge-pct');
  const memFill = container.querySelector('#mem-gauge-fill');
  const poolWrapper = container.querySelector('#dependency-pool-wrapper');
  
  const btnPut = container.querySelector('#dep-btn-put');
  const btnLazy = container.querySelector('#dep-btn-lazy');
  const btnFind = container.querySelector('#dep-btn-find');
  const btnClose = container.querySelector('#dep-btn-close');

  const showCode = (type) => {
    codeDisplay.innerHTML = `<span class="active-line">${codeSnippets[type]}</span>`;
  };

  codeDisplay.innerHTML = `<span class="token-comment">// Ready to inject dependencies. Click a control below.</span>`;

  // Render pool contents
  const renderPool = () => {
    if (dependencies.length === 0) {
      poolWrapper.innerHTML = `
        <div class="empty-dep-msg">
          <i class="fa-solid fa-box" style="font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
          <div>Dependency Pool is empty</div>
        </div>
      `;
      memPct.innerText = '0%';
      memFill.style.width = '0%';
      return;
    }

    let html = '<div class="dependency-container">';
    let activeCount = 0;
    
    dependencies.forEach((dep, idx) => {
      const isLazyIdle = dep.type === 'lazy' && !dep.active;
      const classAttr = isLazyIdle ? 'dependency-node lazy-uninstantiated' : 'dependency-node';
      
      if (dep.active) activeCount++;

      html += `
        <div class="${classAttr}" id="dep-node-${idx}">
          <div class="dep-meta">
            <span class="dep-name">${dep.name}</span>
            <span class="dep-type">${dep.type === 'put' ? 'Get.put()' : 'Get.lazyPut()'}</span>
          </div>
          <div style="display: flex; gap: 0.4rem; align-items: center;">
            <span class="dep-badge ${dep.type}">${dep.type}</span>
            <span class="dep-status ${dep.active ? 'active' : 'lazy'}">
              ${dep.active ? 'Active' : 'Idle'}
            </span>
          </div>
        </div>
      `;
    });

    html += '</div>';
    poolWrapper.innerHTML = html;

    // Calculate RAM usage (put = 30% each, lazy active = 30%, lazy idle = 0%)
    const pct = Math.min(activeCount * 35, 100);
    memPct.innerText = `${pct}%`;
    memFill.style.width = `${pct}%`;
  };

  // Actions
  btnPut.addEventListener('click', () => {
    // Check if UserController is already in pool
    if (dependencies.some(d => d.name === 'UserController')) {
      alert("UserController is already registered in GetX container!");
      return;
    }

    dependencies.push({
      name: 'UserController',
      type: 'put',
      active: true
    });
    
    showCode('put');
    renderPool();
  });

  btnLazy.addEventListener('click', () => {
    // Check if AuthService is already in pool
    if (dependencies.some(d => d.name === 'AuthService')) {
      alert("AuthService is already registered!");
      return;
    }

    dependencies.push({
      name: 'AuthService',
      type: 'lazy',
      active: false
    });
    
    showCode('lazyPut');
    renderPool();
  });

  btnFind.addEventListener('click', () => {
    const authDep = dependencies.find(d => d.name === 'AuthService');
    
    if (!authDep) {
      codeDisplay.innerHTML = `<span style="color: var(--error-color); font-weight: 600;">GetX Error: "AuthService" not found in container! You must Get.lazyPut it first.</span>`;
      return;
    }

    if (authDep.active) {
      // Already active, just highlight
      codeDisplay.innerHTML = `<span class="token-comment">// AuthService is already running. Returning cached instance.</span>`;
      const idx = dependencies.indexOf(authDep);
      const el = container.querySelector(`#dep-node-${idx}`);
      if (el) {
        el.classList.add('active-access');
        setTimeout(() => el.classList.remove('active-access'), 1000);
      }
      return;
    }

    // Initialize lazy instance
    authDep.active = true;
    showCode('find');
    renderPool();

    // Trigger pulse on the newly activated element
    setTimeout(() => {
      const idx = dependencies.indexOf(authDep);
      const el = container.querySelector(`#dep-node-${idx}`);
      if (el) {
        el.classList.add('active-access');
        setTimeout(() => el.classList.remove('active-access'), 1000);
      }
    }, 50);
  });

  btnClose.addEventListener('click', () => {
    if (dependencies.length === 0) {
      alert("Nothing to close. The dependency container is already clean!");
      return;
    }

    // Filter out all non-lazy or non-permanent items.
    // In typical GetX, controllers are cleaned up. Let's clean up UserController
    // and AuthService to simulate route closing.
    dependencies = [];
    showCode('close');
    renderPool();
  });

  renderPool();
}

// Global attachment point
window.GetXSimulators = {
  initStateSimulator,
  initRouteSimulator,
  initDependencySimulator
};
