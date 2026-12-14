// =========================================================
// DATOS BASE DE PRODUCTOS, PEDIDOS Y CONTENIDO POR SEGMENTO
// =========================================================
const PRODUCTS = [
  {
    id: "PRD-101",
    name: "Laptop ProBook 14\" Intel i5",
    category: "Computadoras",
    price: 780,
    shipping: 0,
    deliveryTime: "Entrega hoy (2h)",
    urgent: true,
    stock: 6,
    warranty: "24 meses oficial",
    returnPolicy: "30 días devolución sin costo",
    seller: "TechOficial Perú",
    sellerScore: 99,
    verified: true,
    promoAlert: null,
    specs: {
      procesador: "Intel Core i5-1235U (10 núcleos)",
      memoria: "16 GB DDR4",
      almacenamiento: "512 GB SSD NVMe",
      peso: "1.38 kg"
    }
  },
  {
    id: "PRD-102",
    name: "Monitor IPS 27\" 144Hz",
    category: "Monitores",
    price: 290,
    shipping: 15,
    deliveryTime: "Entrega mañana",
    urgent: true,
    stock: 3,
    warranty: "12 meses tienda",
    returnPolicy: "15 días cambio directo",
    seller: "VisionDigital SAC",
    sellerScore: 94,
    verified: true,
    promoAlert: null,
    specs: {
      procesador: "Panel IPS 2560x1440 QHD",
      memoria: "Tiempo respuesta 1ms",
      almacenamiento: "2x HDMI, 1x DisplayPort",
      peso: "4.2 kg"
    }
  },
  {
    id: "PRD-103",
    name: "Audífonos Cancelación Activa X9",
    category: "Audio",
    price: 110,
    shipping: 10,
    deliveryTime: "Entrega en 3 días",
    urgent: false,
    stock: 14,
    warranty: "6 meses limitada",
    returnPolicy: "7 días solo falla de fábrica",
    seller: "Importaciones Rápidas",
    sellerScore: 76,
    verified: false,
    promoAlert: "Descuento inflado (70% OFF ficticio) y vendedor sin verificación completa.",
    specs: {
      procesador: "Bluetooth 5.3 + ANC",
      memoria: "Batería 35 horas",
      almacenamiento: "Carga USB-C",
      peso: "0.25 kg"
    }
  }
];

const state = {
  segment: null,
  activeTab: "",
  // Segmento 1
  s1Search: "",
  s1FilterUrgent: "all",
  cart: [PRODUCTS[0]],
  orders: [
    {
      id: "PED-8941",
      item: "Teclado Mecánico Compacto",
      total: 85,
      date: "14/12/2026 08:15",
      status: "En reparto",
      step: 3
    }
  ],
  returnStep: 1,
  returnOrderId: "PED-8941",
  returnReason: "Producto no compatible",
  // Segmento 2
  s2Category: "Todas",
  s2VerifiedOnly: false,
  s2LightMode: false,
  compareIds: ["PRD-101", "PRD-102"],
  // Segmento 3
  s3Step: 1,
  s3UserData: {
    nombre: "María Elena Quispe",
    direccion: "Av. Arequipa 1420, Lima",
    sharePhone: true,
    saveCard: false
  },
  s3Inventory: [
    { item: "Laptop ProBook 14\"", stock: 6, status: "Disponible" },
    { item: "Monitor IPS 27\"", stock: 2, status: "Stock bajo" }
  ],
  s3Inquiries: [
    { client: "Carlos R.", question: "¿El envío llega hoy mismo?", answered: false }
  ]
};

function selectSegment(segmentNumber) {
  state.segment = segmentNumber;
  document.getElementById("selectorView").classList.add("hidden");
  document.getElementById("workspaceView").classList.remove("hidden");
  document.getElementById("globalNav").classList.remove("hidden");

  const labels = {
    1: "Segmento 1: Compradores apurados",
    2: "Segmento 2: Consumidores analíticos",
    3: "Segmento 3: Poca experiencia digital"
  };
  document.getElementById("currentSegmentLabel").textContent = labels[segmentNumber];

  if (segmentNumber === 1) state.activeTab = "buscar";
  if (segmentNumber === 2) state.activeTab = "fichas";
  if (segmentNumber === 3) state.activeTab = "guiaCompra";

  renderWorkspace();
}

function goToSelector() {
  state.segment = null;
  document.getElementById("workspaceView").classList.add("hidden");
  document.getElementById("globalNav").classList.add("hidden");
  document.getElementById("selectorView").classList.remove("hidden");
}

function setTab(tabId) {
  state.activeTab = tabId;
  renderWorkspace();
}

function renderWorkspace() {
  renderAiBanner();
  renderTabs();
  const container = document.getElementById("segmentContent");
  container.classList.toggle("light-mode", state.segment === 2 && state.s2LightMode);

  if (state.segment === 1) renderSegment1(container);
  if (state.segment === 2) renderSegment2(container);
  if (state.segment === 3) renderSegment3(container);
}

function renderAiBanner() {
  const box = document.getElementById("aiAssistantBox");

  if (state.segment === 1) {
    const subtotal = state.cart.reduce((acc, p) => acc + p.price + p.shipping, 0);
    box.innerHTML = `
      <div>
        <div class="ai-banner-title">Asistente de Compra Rápida (Control del usuario activo)</div>
        <div class="ai-banner-text">
          Tienes <strong>${state.cart.length} producto(s)</strong> listos por un costo total de
          <strong>$${subtotal}</strong> y <strong>${state.orders.length} pedido activo</strong>.
          Ningún pago o devolución se ejecutará sin tu confirmación explícita.
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-sm" onclick="openCheckoutModal()">
        Confirmar pago ahora ($${subtotal})
      </button>
    `;
  } else if (state.segment === 2) {
    const alerts = PRODUCTS.filter((p) => p.promoAlert).length;
    box.innerHTML = `
      <div>
        <div class="ai-banner-title">Verificador Inteligente de Confiabilidad</div>
        <div class="ai-banner-text">
          Criterios aplicados: <strong>verificación fiscal del vendedor, historial de garantía y consistencia de precios</strong>.
          Se detectó <strong>${alerts} producto</strong> con promoción sospechosa en el catálogo.
        </div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="toggleLightMode()">
        ${state.s2LightMode ? "Desactivar Modo Ligero" : "Activar Modo Ligero de Lectura"}
      </button>
    `;
  } else if (state.segment === 3) {
    box.innerHTML = `
      <div>
        <div class="ai-banner-title">Acompañamiento Paso a Paso y Control de Datos</div>
        <div class="ai-banner-text">
          Estás en el <strong>Paso ${state.s3Step} de 3</strong>. Te mostramos exactamente qué datos se guardan
          para que tú decidas confirmar o corregir antes de continuar.
        </div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="openFaqModal()">
        Ver preguntas frecuentes de este paso
      </button>
    `;
  }
}

function renderTabs() {
  const tabsEl = document.getElementById("segmentTabs");
  let tabs = [];

  if (state.segment === 1) {
    tabs = [
      { id: "buscar", label: "1. Búsqueda rápida y costo total" },
      { id: "rastreo", label: "2. Confirmación y rastreo visual" },
      { id: "devolucion", label: "3. Flujo guiado de devolución" }
    ];
  } else if (state.segment === 2) {
    tabs = [
      { id: "fichas", label: "1. Ficha completa y verificación" },
      { id: "comparador", label: "2. Comparador de productos" }
    ];
  } else if (state.segment === 3) {
    tabs = [
      { id: "guiaCompra", label: "1. Compra y protección de datos (Paso a paso)" },
      { id: "requisitos", label: "2. Guía de requisitos comprador/vendedor" },
      { id: "panelOperativo", label: "3. Panel de pedidos, stock y consultas" }
    ];
  }

  tabsEl.innerHTML = tabs
    .map(
      (t) => `
      <button
        type="button"
        class="tab-btn ${state.activeTab === t.id ? "active" : ""}"
        onclick="setTab('${t.id}')"
      >
        ${t.label}
      </button>
    `
    )
    .join("");
}

function renderSegment1(container) {
  const filtered = PRODUCTS.filter((p) => {
    const matchText = p.name.toLowerCase().includes(state.s1Search.toLowerCase());
    const matchUrgent = state.s1FilterUrgent === "all" || (state.s1FilterUrgent === "urgent" && p.urgent);
    return matchText && matchUrgent;
  });

  const totalCart = state.cart.reduce((sum, item) => sum + item.price + item.shipping, 0);
  let mainColumn = "";

  if (state.activeTab === "buscar") {
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Búsqueda rápida con filtros de urgencia</h2>
        <div class="filter-bar">
          <input
            type="text"
            class="input-control"
            placeholder="Buscar laptop, monitor, audífonos..."
            value="${state.s1Search}"
            oninput="state.s1Search = this.value; renderWorkspace();"
          />
          <select
            class="select-control"
            onchange="state.s1FilterUrgent = this.value; renderWorkspace();"
          >
            <option value="all" ${state.s1FilterUrgent === "all" ? "selected" : ""}>Todos los envíos</option>
            <option value="urgent" ${state.s1FilterUrgent === "urgent" ? "selected" : ""}>Solo envío inmediato</option>
          </select>
        </div>

        <div class="item-list">
          ${filtered
            .map(
              (p) => `
            <article class="item-card">
              <div class="item-header">
                <div>
                  <span class="badge ${p.urgent ? "badge-blue" : "badge-black"}">${p.deliveryTime}</span>
                  <h3>${p.name}</h3>
                  <p>Stock: ${p.stock} unid. · Garantía: ${p.warranty} · ${p.returnPolicy}</p>
                </div>
                <div style="text-align:right">
                  <div class="price-tag">$${p.price + p.shipping}</div>
                  <small>Producto $${p.price} + Envío $${p.shipping}</small>
                </div>
              </div>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:0.6rem;">
                <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">
                  + Agregar al resumen
                </button>
                <button type="button" class="btn btn-outline btn-sm" onclick="openQuickDetail('${p.id}')">
                  Ver ficha rápida
                </button>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    `;
  } else if (state.activeTab === "rastreo") {
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Comprobantes inmediatos y rastreo visual</h2>
        <div class="item-list">
          ${state.orders
            .map(
              (ord) => `
            <article class="item-card">
              <div class="item-header">
                <div>
                  <span class="badge badge-blue">Comprobante #${ord.id}</span>
                  <h3>${ord.item}</h3>
                  <p>Fecha de confirmación: <strong>${ord.date}</strong></p>
                </div>
                <div class="price-tag">$${ord.total}</div>
              </div>
              <div class="stepper" style="margin-top:0.75rem;">
                <div class="step-pill ${ord.step >= 1 ? "done" : ""}">1. Pago confirmado</div>
                <div class="step-pill ${ord.step >= 2 ? "done" : ""}">2. Preparando</div>
                <div class="step-pill ${ord.step >= 3 ? "current" : ""}">3. En camino</div>
                <div class="step-pill ${ord.step >= 4 ? "done" : ""}">4. Entregado</div>
              </div>
              <p>Estado actual: <strong>${ord.status}</strong></p>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    `;
  } else {
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Flujo guiado de devolución paso a paso</h2>
        <div class="stepper">
          <div class="step-pill ${state.returnStep === 1 ? "current" : "done"}">Paso 1: Elegir pedido</div>
          <div class="step-pill ${state.returnStep === 2 ? "current" : state.returnStep > 2 ? "done" : ""}">Paso 2: Motivo</div>
          <div class="step-pill ${state.returnStep === 3 ? "current" : ""}">Paso 3: Confirmar reembolso</div>
        </div>

        ${
          state.returnStep === 1
            ? `
          <p style="margin-bottom:0.75rem;">Selecciona el pedido que deseas devolver:</p>
          <select class="select-control" style="width:100%; margin-bottom:1rem;" onchange="state.returnOrderId = this.value">
            ${state.orders.map((o) => `<option value="${o.id}">${o.id} — ${o.item} ($${o.total})</option>`).join("")}
          </select>
          <button type="button" class="btn btn-primary" onclick="state.returnStep = 2; renderWorkspace();">
            Continuar al Paso 2
          </button>
        `
            : state.returnStep === 2
            ? `
          <p style="margin-bottom:0.75rem;">Indica el motivo del reembolso:</p>
          <select class="select-control" style="width:100%; margin-bottom:1rem;" onchange="state.returnReason = this.value">
            <option>Producto no compatible</option>
            <option>Llegó con daño físico</option>
            <option>Ya no lo necesito</option>
          </select>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-outline" onclick="state.returnStep = 1; renderWorkspace();">Atrás</button>
            <button type="button" class="btn btn-primary" onclick="state.returnStep = 3; renderWorkspace();">Continuar al Paso 3</button>
          </div>
        `
            : `
          <div class="item-card" style="margin-bottom:1rem;">
            <p><strong>Pedido:</strong> ${state.returnOrderId}</p>
            <p><strong>Motivo:</strong> ${state.returnReason}</p>
            <p><strong>Reembolso estimado:</strong> 100% al método original en 24h.</p>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-outline" onclick="state.returnStep = 2; renderWorkspace();">Atrás</button>
            <button type="button" class="btn btn-dark" onclick="confirmReturnRequest()">Confirmar solicitud de reembolso</button>
          </div>
        `
        }
      </section>
    `;
  }

  const sideColumn = `
    <aside class="panel panel-blue">
      <h2 class="panel-title">Resumen de costo total</h2>
      ${
        state.cart.length === 0
          ? `<p>Tu lista está vacía. Agrega un producto para ver el total final.</p>`
          : `
        <ul style="list-style:none; margin-bottom:1rem;">
          ${state.cart
            .map(
              (item, idx) => `
            <li style="display:flex; justify-content:space-between; align-items:center; padding:0.45rem 0; border-bottom:1px solid var(--border-neutral);">
              <span>${item.name} <small>($${item.price} + $${item.shipping} envío)</small></span>
              <button type="button" class="btn btn-outline btn-sm" onclick="removeFromCart(${idx})">Quitar</button>
            </li>
          `
            )
            .join("")}
        </ul>
        <p style="font-size:1.2rem; font-weight:800; margin-bottom:1rem;">
          Total Final: $${totalCart}
        </p>
        <button type="button" class="btn btn-primary btn-block" onclick="openCheckoutModal()">
          Pagar con confirmación explícita
        </button>
      `
      }
    </aside>
  `;

  container.innerHTML = mainColumn + sideColumn;
}

function renderSegment2(container) {
  const categories = ["Todas", ...new Set(PRODUCTS.map((p) => p.category))];
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = state.s2Category === "Todas" || p.category === state.s2Category;
    const matchVer = !state.s2VerifiedOnly || p.verified;
    return matchCat && matchVer;
  });

  let mainColumn = "";

  if (state.activeTab === "fichas") {
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Fichas técnicas centralizadas y verificación de vendedor</h2>
        <div class="filter-bar">
          <select class="select-control" onchange="state.s2Category = this.value; renderWorkspace();">
            ${categories.map((c) => `<option value="${c}" ${state.s2Category === c ? "selected" : ""}>Categoría: ${c}</option>`).join("")}
          </select>
          <label style="display:flex; align-items:center; gap:0.4rem; font-weight:600;">
            <input type="checkbox" ${state.s2VerifiedOnly ? "checked" : ""} onchange="state.s2VerifiedOnly = this.checked; renderWorkspace();" />
            Solo vendedores verificados
          </label>
        </div>

        <div class="item-list">
          ${filtered
            .map(
              (p) => `
            <article class="item-card">
              <div class="item-header">
                <div>
                  <span class="badge ${p.verified ? "badge-blue" : "badge-black"}">
                    ${p.verified ? `Vendedor Verificado (${p.sellerScore}% confianza)` : `Precaución (${p.sellerScore}% confianza)`}
                  </span>
                  <h3>${p.name}</h3>
                  <p>Vendedor: <strong>${p.seller}</strong> · Disponibilidad: ${p.stock} unidades</p>
                </div>
                <div class="price-tag">$${p.price} <small style="font-size:0.8rem;">(+ $${p.shipping} envío)</small></div>
              </div>

              ${
                p.promoAlert
                  ? `<p style="background:#111827; color:#fff; padding:0.5rem; border-radius:4px; margin:0.5rem 0; font-size:0.88rem;">
                      Alerta de inconsistencia: ${p.promoAlert}
                     </p>`
                  : ""
              }

              <div class="spec-block">
                <p><strong>Especificaciones:</strong> ${p.specs.procesador} | ${p.specs.memoria} | ${p.specs.almacenamiento}</p>
                <p><strong>Garantía y políticas:</strong> ${p.warranty} · ${p.returnPolicy}</p>
              </div>

              <div style="margin-top:0.75rem; display:flex; gap:0.5rem;">
                <button type="button" class="btn btn-outline btn-sm" onclick="toggleCompare('${p.id}')">
                  ${state.compareIds.includes(p.id) ? "Quitar de comparador" : "Añadir a comparador"}
                </button>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    `;
  } else {
    const compared = PRODUCTS.filter((p) => state.compareIds.includes(p.id));
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Comparador técnico y de costo total</h2>
        ${
          compared.length === 0
            ? `<p>Selecciona productos en la pestaña anterior para compararlos.</p>`
            : `
          <div style="overflow-x:auto;">
            <table class="compare-table">
              <thead>
                <tr>
                  <th>Criterio</th>
                  ${compared.map((p) => `<th>${p.name}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Precio Total (con envío)</strong></td>
                  ${compared.map((p) => `<td><strong>$${p.price + p.shipping}</strong> ($${p.price} + $${p.shipping})</td>`).join("")}
                </tr>
                <tr>
                  <td><strong>Vendedor y Reputación</strong></td>
                  ${compared.map((p) => `<td>${p.seller} (${p.sellerScore}%)</td>`).join("")}
                </tr>
                <tr>
                  <td><strong>Garantía</strong></td>
                  ${compared.map((p) => `<td>${p.warranty}</td>`).join("")}
                </tr>
                <tr>
                  <td><strong>Política de Devolución</strong></td>
                  ${compared.map((p) => `<td>${p.returnPolicy}</td>`).join("")}
                </tr>
                <tr>
                  <td><strong>Especificaciones clave</strong></td>
                  ${compared.map((p) => `<td>${p.specs.procesador}<br>${p.specs.memoria}</td>`).join("")}
                </tr>
              </tbody>
            </table>
          </div>
        `
        }
      </section>
    `;
  }

  const sideColumn = `
    <aside class="panel panel-blue">
      <h2 class="panel-title">Panel de Control Analítico</h2>
      <p style="margin-bottom:0.75rem;">
        <strong>Productos en comparación:</strong> ${state.compareIds.length}
      </p>
      <p style="margin-bottom:1rem;">
        <strong>Modo de lectura:</strong> ${state.s2LightMode ? "Ligero (bloques espaciados)" : "Estándar"}
      </p>
      <button type="button" class="btn btn-primary btn-block" style="margin-bottom:0.5rem;" onclick="setTab('comparador')">
        Ir a tabla comparativa
      </button>
      <button type="button" class="btn btn-outline btn-block" onclick="toggleLightMode()">
        Alternar Modo Ligero
      </button>
    </aside>
  `;

  container.innerHTML = mainColumn + sideColumn;
}

function renderSegment3(container) {
  let mainColumn = "";

  if (state.activeTab === "guiaCompra") {
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Guía paso a paso: Compra segura y cuidado de tus datos</h2>
        <div class="stepper">
          <div class="step-pill ${state.s3Step === 1 ? "current" : "done"}">1. Tus datos básicos</div>
          <div class="step-pill ${state.s3Step === 2 ? "current" : state.s3Step > 2 ? "done" : ""}">2. Privacidad clara</div>
          <div class="step-pill ${state.s3Step === 3 ? "current" : ""}">3. Confirmar compra</div>
        </div>

        ${
          state.s3Step === 1
            ? `
          <div class="item-card">
            <h3>Paso 1 de 3: Revisa dónde enviaremos tu pedido</h3>
            <p style="margin:0.5rem 0;">Solo pedimos tu nombre y dirección para que el repartidor llegue a tu casa.</p>
            <label style="display:block; margin:0.6rem 0; font-weight:600;">Tu nombre completo:</label>
            <input type="text" class="input-control" style="width:100%;" value="${state.s3UserData.nombre}" oninput="state.s3UserData.nombre = this.value" />
            <label style="display:block; margin:0.6rem 0; font-weight:600;">Tu dirección de entrega:</label>
            <input type="text" class="input-control" style="width:100%;" value="${state.s3UserData.direccion}" oninput="state.s3UserData.direccion = this.value" />
            <div style="margin-top:1rem;">
              <button type="button" class="btn btn-primary" onclick="state.s3Step = 2; renderWorkspace();">
                Guardar y pasar al Paso 2
              </button>
            </div>
          </div>
        `
            : state.s3Step === 2
            ? `
          <div class="item-card">
            <h3>Paso 2 de 3: Tú decides cómo protegemos tus datos</h3>
            <p style="margin:0.5rem 0;">Tus datos nunca se venden ni se comparten con publicidad externa.</p>
            <label style="display:block; margin:0.75rem 0;">
              <input type="checkbox" ${state.s3UserData.sharePhone ? "checked" : ""} onchange="state.s3UserData.sharePhone = this.checked" />
              Permitir que el repartidor me llame solo al llegar a mi puerta.
            </label>
            <label style="display:block; margin:0.75rem 0;">
              <input type="checkbox" ${state.s3UserData.saveCard ? "checked" : ""} onchange="state.s3UserData.saveCard = this.checked" />
              Recordar mi tarjeta (si lo desmarcas, se borra al terminar la compra).
            </label>
            <div style="display:flex; gap:0.5rem; margin-top:1rem;">
              <button type="button" class="btn btn-outline" onclick="state.s3Step = 1; renderWorkspace();">Volver al Paso 1</button>
              <button type="button" class="btn btn-primary" onclick="state.s3Step = 3; renderWorkspace();">Continuar al Paso 3</button>
            </div>
          </div>
        `
            : `
          <div class="item-card">
            <h3>Paso 3 de 3: Revisa antes de confirmar</h3>
            <p><strong>Nombre:</strong> ${state.s3UserData.nombre}</p>
            <p><strong>Dirección:</strong> ${state.s3UserData.direccion}</p>
            <p><strong>Protección de tarjeta:</strong> ${state.s3UserData.saveCard ? "Guardada con clave" : "No se guardará (máxima privacidad)"}</p>
            <div style="display:flex; gap:0.5rem; margin-top:1rem;">
              <button type="button" class="btn btn-outline" onclick="state.s3Step = 2; renderWorkspace();">Corregir datos</button>
              <button type="button" class="btn btn-dark" onclick="finishS3GuidedFlow()">Confirmar que todo está correcto</button>
            </div>
          </div>
        `
        }
      </section>
    `;
  } else if (state.activeTab === "requisitos") {
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Guía ordenada de requisitos para Comprar o Vender</h2>
        <div class="item-list">
          <article class="item-card">
            <span class="badge badge-blue">Para Compradores</span>
            <h3>Requisitos sencillos para comprar</h3>
            <p>1. Tener un documento de identidad vigente.</p>
            <p>2. Indicar una dirección exacta y un número de contacto.</p>
            <p>3. Elegir pago contra entrega o tarjeta protegida.</p>
          </article>
          <article class="item-card">
            <span class="badge badge-black">Para Vendedores</span>
            <h3>Pasos para empezar a vender en la tienda</h3>
            <p>1. Registrar tu negocio con documento fiscal válido.</p>
            <p>2. Publicar fotos reales del producto y su precio final con envío.</p>
            <p>3. Comprometerse a responder consultas en menos de 24 horas y respetar la garantía.</p>
          </article>
        </div>
      </section>
    `;
  } else {
    mainColumn = `
      <section class="panel">
        <h2 class="panel-title">Panel operativo: Pedidos, alertas de stock y consultas</h2>
        <h3 style="margin-bottom:0.5rem;">Alertas de inventario disponible</h3>
        <div class="item-list" style="margin-bottom:1.25rem;">
          ${state.s3Inventory
            .map(
              (inv) => `
            <div class="item-card" style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong>${inv.item}</strong>
                <p>Unidades en almacén: ${inv.stock}</p>
              </div>
              <span class="badge ${inv.stock <= 2 ? "badge-black" : "badge-blue"}">${inv.status}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <h3 style="margin-bottom:0.5rem;">Consultas recientes de clientes</h3>
        <div class="item-list">
          ${state.s3Inquiries
            .map(
              (q, idx) => `
            <div class="item-card">
              <p><strong>${q.client}:</strong> "${q.question}"</p>
              <p>Estado: <strong>${q.answered ? "Respondida con éxito" : "Pendiente de respuesta"}</strong></p>
              ${
                !q.answered
                  ? `<button type="button" class="btn btn-primary btn-sm" style="margin-top:0.5rem;" onclick="answerInquiry(${idx})">
                      Marcar como respondida
                    </button>`
                  : ""
              }
            </div>
          `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  const sideColumn = `
    <aside class="panel panel-blue">
      <h2 class="panel-title">Tu Resumen Seguro</h2>
      <p style="margin-bottom:0.6rem;"><strong>Usuario:</strong> ${state.s3UserData.nombre}</p>
      <p style="margin-bottom:0.6rem;"><strong>Estado de datos:</strong> Protegidos y bajo tu control.</p>
      <p style="margin-bottom:1rem;"><strong>Ayuda rápida:</strong> No se realiza ningún cobro ni envío sin mostrarte primero el resumen.</p>
      <button type="button" class="btn btn-outline btn-block" onclick="openFaqModal()">
        ¿Cómo protegemos tus datos?
      </button>
    </aside>
  `;

  container.innerHTML = mainColumn + sideColumn;
}

function addToCart(productId) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (prod) {
    state.cart.push(prod);
    renderWorkspace();
  }
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  renderWorkspace();
}

function openCheckoutModal() {
  const total = state.cart.reduce((s, p) => s + p.price + p.shipping, 0);
  openModal(
    "Confirmación explícita de pago",
    `
      <p style="margin-bottom:0.75rem;">Estás a punto de confirmar el pago de <strong>${state.cart.length} producto(s)</strong>.</p>
      <p style="font-size:1.2rem; font-weight:800; color:var(--blue-primary);">Monto total a cobrar: $${total}</p>
      <p style="margin-top:0.5rem; font-size:0.9rem;">Al confirmar, se generará tu comprobante inmediato y podrás rastrear el envío.</p>
    `,
    `
      <button type="button" class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button type="button" class="btn btn-primary" onclick="processOrder(${total})">Confirmar y pagar $${total}</button>
    `
  );
}

function processOrder(total) {
  const newOrder = {
    id: "PED-" + Math.floor(1000 + Math.random() * 9000),
    item: state.cart.map((c) => c.name).join(", "),
    total,
    date: "14/12/2026 Ahora",
    status: "Pago confirmado - Preparando envío",
    step: 1
  };
  state.orders.unshift(newOrder);
  state.cart = [];
  state.activeTab = "rastreo";
  closeModal();
  renderWorkspace();
}

function openQuickDetail(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  openModal(
    p.name,
    `
      <p><strong>Disponibilidad:</strong> ${p.stock} unidades (${p.deliveryTime})</p>
      <p><strong>Garantía:</strong> ${p.warranty}</p>
      <p><strong>Condiciones de devolución:</strong> ${p.returnPolicy}</p>
      <p><strong>Especificaciones:</strong> ${p.specs.procesador}, ${p.specs.memoria}, ${p.specs.almacenamiento}</p>
      <p style="margin-top:0.75rem; font-weight:700;">Costo total con envío: $${p.price + p.shipping}</p>
    `,
    `<button type="button" class="btn btn-primary" onclick="closeModal()">Entendido</button>`
  );
}

function confirmReturnRequest() {
  openModal(
    "Devolución registrada con éxito",
    `<p>Tu solicitud de reembolso para el pedido <strong>${state.returnOrderId}</strong> fue recibida. Te notificaremos cada avance.</p>`,
    `<button type="button" class="btn btn-primary" onclick="state.returnStep = 1; closeModal(); renderWorkspace();">Aceptar</button>`
  );
}

function toggleCompare(productId) {
  if (state.compareIds.includes(productId)) {
    state.compareIds = state.compareIds.filter((id) => id !== productId);
  } else {
    state.compareIds.push(productId);
  }
  renderWorkspace();
}

function toggleLightMode() {
  state.s2LightMode = !state.s2LightMode;
  renderWorkspace();
}

function finishS3GuidedFlow() {
  openModal(
    "Datos y preferencias guardados",
    `<p>Hemos guardado tus preferencias con éxito, <strong>${state.s3UserData.nombre}</strong>. Puedes cambiarlas cuando quieras.</p>`,
    `<button type="button" class="btn btn-primary" onclick="state.s3Step = 1; closeModal(); renderWorkspace();">Listo</button>`
  );
}

function answerInquiry(idx) {
  state.s3Inquiries[idx].answered = true;
  renderWorkspace();
}

function openFaqModal() {
  openModal(
    "Preguntas frecuentes de ayuda",
    `
      <p style="margin-bottom:0.6rem;"><strong>¿Mis datos están seguros?</strong><br>Sí, se guardan cifrados y solo se usan para entregar tu pedido.</p>
      <p><strong>¿Puedo corregir algo antes de terminar?</strong><br>Sí, siempre verás un resumen final antes de confirmar cualquier operación.</p>
    `,
    `<button type="button" class="btn btn-primary" onclick="closeModal()">Cerrar ayuda</button>`
  );
}

function openModal(title, bodyHtml, footerHtml) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = bodyHtml;
  document.getElementById("modalFooter").innerHTML = footerHtml;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}
