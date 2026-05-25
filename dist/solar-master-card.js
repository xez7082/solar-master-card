import {
  LitElement,
  html,
  css
} from "https://unpkg.com/lit-element@2.4.0/lit-element.js?module";

/**
 * ==========================================
 * 🧠 ÉDITEUR DE CONFIGURATION COMPLET
 * ==========================================
 */
class SolarMasterCardEditor extends LitElement {
  static get properties() { return { hass: {}, _config: {}, _selectedTab: { type: String } }; }
  constructor() { super(); this._selectedTab = 'tab_solar'; }
  setConfig(config) { this._config = config; }

  _valueChanged(ev) {
    if (!this._config || !this.hass) return;
    const config = { ...this._config, ...ev.detail.value };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  render() {
    if (!this.hass || !this._config) return html``;
    const schemas = {
      tab_solar: [
        { name: "bg_url", label: "Image de fond (URL)", selector: { text: {} } },
        { name: "bg_opacity", label: "Opacité (0.1 à 1)", selector: { number: { min: 0.1, max: 1, step: 0.1 } } },
        { name: "conso_entity", label: "Import/Export Réseau (W)", selector: { entity: {} } },
        { name: "total_now", label: "Production Totale (W)", selector: { entity: {} } },
        { name: "solar_target", label: "Objectif Jour (kWh)", selector: { entity: {} } },
        { name: "solar_pct_sensor", label: "Capteur % (Optionnel)", selector: { entity: {} } },
        { name: "card_height", label: "Hauteur (px)", selector: { number: { min: 500, max: 1000 } } },
        ...[1, 2, 3, 4].map(i => [
          { name: `p${i}_name`, label: `Nom Panneau ${i}`, selector: { text: {} } },
          { name: `p${i}_w`, label: `Watts Panneau ${i}`, selector: { entity: {} } }
        ]).flat(),
        ...[4, 5, 6, 7, 8, 9].map(i => [
          { name: `d${i}_label`, label: `Label Info ${i}`, selector: { text: {} } },
          { name: `d${i}_entity`, label: `Entité Info ${i}`, selector: { entity: {} } }
        ]).flat()
      ],
      tab_weather: [
        { name: "weather_entity", label: "Météo Principale", selector: { entity: { domain: "weather" } } },
        { name: "moon_entity", label: "Phase de Lune", selector: { entity: {} } },
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => [
           { name: `w${i}_l`, label: `Label ${i}`, selector: { text: {} } },
           { name: `w${i}_e`, label: `Entité ${i}`, selector: { entity: {} } },
           { name: `w${i}_i`, label: `Icone (mdi:...) ${i}`, selector: { text: {} } }
        ]).flat()
      ],
      tab_batt: [
        ...[1, 2, 3, 4].map(i => [
          { name: `b${i}_n`, label: `Nom Bat ${i}`, selector: { text: {} } },
          { name: `b${i}_s`, label: `SOC % ${i}`, selector: { entity: {} } },
          { name: `b${i}_out`, label: `Puissance W ${i}`, selector: { entity: {} } },
          { name: `b${i}_t`, label: `Température ${i}`, selector: { entity: {} } }
        ]).flat()
      ],
      tab_eco: [
        { name: "eco_money", label: "Total Économies (€)", selector: { entity: {} } },
        { name: "eco_day_euro", label: "Gain Jour (€)", selector: { entity: {} } },
        { name: "main_cons", label: "Conso Maison (W)", selector: { entity: {} } },
        ...[1, 2, 3, 4, 5, 6].map(i => [
           { name: `e${i}_l`, label: `Label ${i}`, selector: { text: {} } },
           { name: `e${i}_e`, label: `Entité ${i}`, selector: { entity: {} } }
        ]).flat()
      ]
    };

    return html`
      <div class="edit-tabs">
        ${['tab_solar','tab_weather','tab_batt','tab_eco'].map(t => html`
          <button class="${this._selectedTab === t ? 'active' : ''}" @click=${() => this._selectedTab = t}>
            ${t.replace('tab_','').toUpperCase()}
          </button>
        `)}
      </div>
      <ha-form .hass=${this.hass} .data=${this._config} .schema=${schemas[this._selectedTab]} @value-changed=${this._valueChanged}></ha-form>
    `;
  }
  static styles = css`.edit-tabs { display: flex; gap: 4px; margin-bottom: 15px; } button { flex: 1; padding: 8px; font-size: 10px; cursor: pointer; background: #111; color: #666; border: 1px solid #333; border-radius: 4px; } button.active { background: #ffc107; color: #000; font-weight: bold; }`;
}
customElements.define("solar-master-card-editor", SolarMasterCardEditor);

/**
 * ==========================================
 * ⚡ CARTE PRINCIPALE SOLAIRE AVEC MOTEUR HAUTE FLUIDITÉ (WEB ANIMATIONS API)
 * ==========================================
 */
class SolarMasterCard extends LitElement {
  static getConfigElement() { return document.createElement("solar-master-card-editor"); }
  static get properties() { return { hass: {}, config: {}, _tab: { type: String } }; }
  
  constructor() {
    super();
    this._tab = 'SOLAIRE';
  }

  // Déclenchement automatique des animations natives après chaque rendu graphique de la carte
  updated() {
    super.updated();
    this._applyNativeAnimations();
  }

  _applyNativeAnimations() {
    const lines = this.shadowRoot.querySelectorAll('.flux-line');
    lines.forEach(line => {
      // Si la ligne doit être visible et n'a pas encore d'animation native active
      if (line.getAttribute('data-active') === 'true' && !line.hasAttribute('data-animating')) {
        line.setAttribute('data-animating', 'true');
        const direction = line.getAttribute('data-dir') === 'reverse' ? [0, 12] : [12, 0];
        
        // Utilisation de l'API Web Animations du navigateur (60 FPS garanti, géré par le GPU)
        line.animate([
          { strokeDashoffset: direction[0] },
          { strokeDashoffset: direction[1] }
        ], {
          duration: 800, // Vitesse de glissement (plus bas = plus rapide)
          iterations: Infinity,
          easing: 'linear'
        });
      }
    });
  }

  setConfig(config) { this.config = config; }

  _getVal(id) {
    if (!this.hass || !id || !this.hass.states[id]) return { val: '0', unit: '', attr: {} };
    const s = this.hass.states[id];
    return { val: s.state, unit: s.attributes.unit_of_measurement || '', attr: s.attributes };
  }

  render() {
    if (!this.config || !this.hass) return html``;
    const c = this.config;
    return html`
      <ha-card style="height:${c.card_height || 600}px;">
        <div class="main-container">
          ${c.bg_url ? html`<div class="bg-img" style="background-image: url('${c.bg_url}'); opacity: ${c.bg_opacity || 0.3};"></div>` : ''}
          <div class="content-area">
            ${this._tab === 'SOLAIRE' ? this._renderSolar() : ''}
            ${this._tab === 'METEO' ? this._renderWeather() : ''}
            ${this._tab === 'BATTERIE' ? this._renderBattery() : ''}
            ${this._tab === 'ECONOMIE' ? this._renderEco() : ''}
          </div>
          <div class="bottom-nav">
            <div class="nav-item ${this._tab === 'SOLAIRE' ? 'active' : ''}" @click=${() => this._tab = 'SOLAIRE'}><ha-icon icon="mdi:solar-power"></ha-icon><span>SOLAR</span></div>
            <div class="nav-item ${this._tab === 'METEO' ? 'active' : ''}" @click=${() => this._tab = 'METEO'}><ha-icon icon="mdi:weather-cloudy"></ha-icon><span>METEO</span></div>
            <div class="nav-item ${this._tab === 'BATTERIE' ? 'active' : ''}" @click=${() => this._tab = 'BATTERIE'}><ha-icon icon="mdi:battery-high"></ha-icon><span>BATT</span></div>
            <div class="nav-item ${this._tab === 'ECONOMIE' ? 'active' : ''}" @click=${() => this._tab = 'ECONOMIE'}><ha-icon icon="mdi:cash-multiple"></ha-icon><span>ECO</span></div>
          </div>
        </div>
      </ha-card>`;
  }

  _renderSolar() {
    const c = this.config;
    
    const p1Val = Math.abs(parseFloat(this._getVal(c.p1_w).val)) || 0;
    const p2Val = Math.abs(parseFloat(this._getVal(c.p2_w).val)) || 0;
    const p3Val = Math.abs(parseFloat(this._getVal(c.p3_w).val)) || 0;
    
    const prodVal = Math.abs(parseFloat(this._getVal(c.total_now).val)) || (p1Val + p2Val + p3Val);
    const netVal = parseFloat(this._getVal(c.conso_entity).val) || 0;
    const homeConso = Math.abs(parseFloat(this._getVal(c.main_cons).val)) || (prodVal + netVal);

    let totalBattPower = 0;
    let avgSoc = 0;
    let activeBats = 0;
    for(let i=1; i<=4; i++) {
      if(c[`b${i}_s`]) {
        totalBattPower += parseFloat(this._getVal(c[`b${i}_out`]).val) || 0;
        avgSoc += parseFloat(this._getVal(c[`b${i}_s`]).val) || 0;
        activeBats++;
      }
    }
    avgSoc = activeBats > 0 ? Math.round(avgSoc / activeBats) : 0;

    return html`
      <div class="page-solar">
        
        <div class="synoptic-container">
          <svg viewBox="0 0 300 210" class="synoptic-svg">
            
            <path d="M 50,35 L 50,55 L 150,55" fill="none" class="base-line" />
            <path d="M 150,35 L 150,55" fill="none" class="base-line" />
            <path d="M 250,35 L 250,55 L 150,55" fill="none" class="base-line" />
            <path d="M 150,55 L 150,110" fill="none" class="base-line" />
            <path d="M 35,110 L 150,110" fill="none" class="base-line" />
            <path d="M 150,110 L 265,110" fill="none" class="base-line" />
            <path d="M 150,110 L 150,175" fill="none" class="base-line" />

            <path d="M 50,35 L 50,55 L 150,55" fill="none" class="flux-line solar" 
              data-active="${p1Val > 5}" data-dir="normal" />

            <path d="M 150,35 L 150,55" fill="none" class="flux-line solar" 
              data-active="${p2Val > 5}" data-dir="normal" />

            <path d="M 250,35 L 250,55 L 150,55" fill="none" class="flux-line solar" 
              data-active="${p3Val > 5}" data-dir="normal" />
            
            <path d="M 150,55 L 150,110" fill="none" class="flux-line solar" 
              data-active="${prodVal > 5}" data-dir="normal" />

            <path d="M 35,110 L 150,110" fill="none" class="flux-line ${netVal >= 0 ? 'grid-import' : 'grid-export'}" 
              data-active="${Math.abs(netVal) > 5}" data-dir="${netVal >= 0 ? 'normal' : 'reverse'}" />

            <path d="M 150,110 L 265,110" fill="none" class="flux-line home" 
              data-active="${homeConso > 5}" data-dir="normal" />

            <path d="M 150,110 L 150,175" fill="none" class="flux-line ${totalBattPower >= 0 ? 'batt-charge' : 'batt-discharge'}" 
              data-active="${Math.abs(totalBattPower) > 5}" data-dir="${totalBattPower >= 0 ? 'normal' : 'reverse'}" />


            <g transform="translate(15, 5)">
              <rect width="70" height="30" rx="5" class="node-box solar-node"/>
              <text x="35" y="13" class="node-title">${c.p1_name || 'BEEM 1'}</text>
              <text x="35" y="25" class="node-value">${p1Val.toFixed(0)}W</text>
            </g>

            <g transform="translate(115, 5)">
              <rect width="70" height="30" rx="5" class="node-box solar-node"/>
              <text x="35" y="13" class="node-title">${c.p2_name || 'BEEM 2'}</text>
              <text x="35" y="25" class="node-value">${p2Val.toFixed(0)}W</text>
            </g>

            <g transform="translate(215, 5)">
              <rect width="70" height="30" rx="5" class="node-box solar-node"/>
              <text x="35" y="13" class="node-title">${c.p3_name || 'BEEM 3'}</text>
              <text x="35" y="25" class="node-value">${p3Val.toFixed(0)}W</text>
            </g>

            <g transform="translate(5, 95)">
              <rect width="65" height="32" rx="6" class="node-box ${netVal >= 0 ? 'grid-import-node' : 'grid-export-node'}"/>
              <text x="32" y="13" class="node-title">RÉSEAU</text>
              <text x="32" y="26" class="node-value">${Math.abs(netVal).toFixed(0)}W</text>
            </g>

            <g transform="translate(230, 95)">
              <rect width="65" height="32" rx="6" class="node-box home-node"/>
              <text x="32" y="13" class="node-title">MAISON</text>
              <text x="32" y="26" class="node-value">${homeConso.toFixed(0)}W</text>
            </g>

            <g transform="translate(110, 165)">
              <rect width="80" height="32" rx="6" class="node-box batt-node"/>
              <text x="40" y="13" class="node-title">3 BATT.</text>
              <text x="40" y="27" class="node-value">${avgSoc}% | ${totalBattPower.toFixed(0)}W</text>
            </g>

            <circle cx="150" cy="110" r="4" fill="#666" />
          </svg>
        </div>

        <div class="info-grid" style="margin-top: 10px;">
          ${[4,5,6,7,8,9].map(i => {
            const d = this._getVal(c[`d${i}_entity`]);
            if(!c[`d${i}_entity`]) return '';
            return html`<div class="info-card"><span>${c[`d${i}_label`]}</span><b>${d.val}${d.unit}</b></div>`;
          })}
        </div>
      </div>`;
  }

  _renderWeather() {
    const c = this.config;
    const sun = this.hass.states['sun.sun'];
    if (!sun) return html`<div style="padding:20px;">Soleil non trouvé</div>`;
    const elevation = sun.attributes.elevation ?? 0;
    const azimuth = sun.attributes.azimuth ?? 0;
    const sunX = 40 + ((azimuth / 360) * 120); 
    const sunY = 40 - (Math.max(0, elevation) * 0.25); 
    const moonState = this.hass.states[c.moon_entity]?.state;
    const moonTranslations = { 'new_moon': 'Nouvelle lune', 'waxing_crescent': 'Premier croissant', 'first_quarter': 'Premier quartier', 'waxing_gibbous': 'Gibbeuse croissante', 'full_moon': 'Pleine lune', 'waning_gibbous': 'Gibbeuse décroissante', 'last_quarter': 'Dernier quartier', 'waning_crescent': 'Dernier croissant' };
    return html`
      <div class="page-weather" style="display: flex; flex-direction: column; gap: 10px;">
        <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 10px; border: 1px solid rgba(255,255,255,0.1); height: 75px; position: relative;">
          <svg viewBox="0 0 200 50" style="width: 100%; height: 50px; overflow: visible;">
            <line x1="20" y1="45" x2="180" y2="45" stroke="rgba(255,255,255,0.2)" stroke-width="1" />
            <path d="M 30,45 A 80,20 0 0 1 170,45" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="2" stroke-dasharray="4,4" />
            <circle cx="${sunX}" cy="${sunY}" r="5" fill="#ffc107" style="filter: drop-shadow(0 0 5px #ffc107);" />
          </svg>
          <div style="display: flex; justify-content: space-between; font-size: 11px; color: #eee; margin-top: -12px; padding: 0 15px; font-weight: bold;">
              <span>${sun.attributes.next_rising?.split('T')[1].substring(0, 5)}</span>
              <span style="color:#ffc107;">${elevation.toFixed(1)}°</span>
              <span>${sun.attributes.next_setting?.split('T')[1].substring(0, 5)}</span>
          </div>
        </div>
        <div style="background: rgba(255,255,255,0.03); padding: 8px; border-radius: 8px; display: flex; align-items: center; gap: 10px; border: 1px solid rgba(255,255,255,0.05);">
           <ha-icon icon="mdi:moon-waning-crescent" style="color: #00f9f9; --mdc-icon-size: 20px;"></ha-icon>
           <span style="font-size: 13px; color: white;">${moonTranslations[moonState] || moonState || 'N/A'}</span>
        </div>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => {
            const e = c[`w${i}_e`];
            if(!e || !this.hass.states[e]) return '';
            const s = this.hass.states[e];
            return html`<div style="background: rgba(255,255,255,0.05); border-radius: 8px; border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; align-items: center; justify-content: center; height: 55px;">
              <ha-icon icon="${c[`w${i}_i`] || 'mdi:circle-small'}" style="color: #00f9f9; --mdc-icon-size: 18px;"></ha-icon>
              <span style="font-size: 8px; color: #888;">${c[`w${i}_l`]}</span>
              <span style="font-size: 16px; font-weight: 900; color: white;">${s.state}</span>
            </div>`;
          })}
        </div>
      </div>`;
  }

  _renderBattery() {
    const c = this.config;
    return html`
      <div class="page-batt">
        <div class="rack-list">
        ${[1,2,3,4].map(i => {
          if(!c[`b${i}_s`]) return '';
          const soc = parseFloat(this._getVal(c[`b${i}_s`]).val) || 0;
          const power = parseFloat(this._getVal(c[`b${i}_out`]).val) || 0;
          const temp = this._getVal(c[`b${i}_t`]).val;
          let color = soc < 20 ? "#ff4444" : (soc < 50 ? "#ffc107" : "#00f9f9");
          return html`
            <div class="rack-unit">
              <div class="rack-meta"><span>${c[`b${i}_n`] || 'BAT '+i}</span><span>${temp}°C</span></div>
              <div class="segment-bar">${Array(15).fill().map((_, idx) => html`<div class="trait ${idx < (soc / 6.6) ? 'on' : ''}" style="--clr: ${color}"></div>`)}</div>
              <div class="rack-values"><div class="v-main">${soc}%</div><div class="v-details"><span style="color: ${power >= 0 ? '#00ff00' : '#ff4444'}">${Math.abs(power)}W</span></div></div>
            </div>`;
        })}
        </div>
      </div>`;
  }

  _renderEco() {
    const c = this.config;
    return html`
      <div class="page-eco">
        <div class="eco-hero"><div class="val">${this._getVal(c.eco_money).val}€</div><div class="sub">ÉCONOMIES TOTALES</div></div>
        <div class="eco-grid">
          <div class="e-card"><span>GAIN JOUR</span><b>${this._getVal(c.eco_day_euro).val} €</b></div>
          <div class="e-card"><span>CONSO MAISON</span><b>${this._getVal(c.main_cons).val} W</b></div>
          ${[1,2,3,4,5,6].map(i => {
            const e = this._getVal(c[`e${i}_e`]);
            if(!c[`e${i}_e`]) return '';
            return html`<div class="e-card"><span>${c[`e${i}_l`]}</span><b>${e.val}${e.unit}</b></div>`;
          })}
        </div>
      </div>`;
  }

  static styles = css`
    ha-card { background: #000; color: #fff; border-radius: 20px; overflow: hidden; border: 1px solid #222; }
    .main-container { height: 100%; display: flex; flex-direction: column; position: relative; }
    .bg-img { position: absolute; top:0; left:0; width:100%; height:100%; background-size: cover; z-index: 0; }
    .content-area { flex: 1; padding: 15px; z-index: 1; overflow-y: auto; }
    .bottom-nav { display: flex; background: rgba(0,0,0,0.9); border-top: 1px solid #222; padding: 10px 0; z-index: 2; }
    .nav-item { flex: 1; text-align: center; color: #555; cursor: pointer; }
    .nav-item.active { color: #ffc107; }
    .nav-item ha-icon { --mdc-icon-size: 24px; }
    .nav-item span { display: block; font-size: 9px; font-weight: bold; }

    /* Synoptique */
    .synoptic-container { background: rgba(255,255,255,0.01); border-radius: 12px; padding: 5px; border: 1px solid #111; display: flex; justify-content: center; }
    .synoptic-svg { width: 100%; max-height: 280px; overflow: visible; }
    
    /* Rails statiques */
    .base-line { stroke: rgba(255,255,255,0.05); stroke-width: 3; stroke-linecap: round; }
    
    /* Flux ultra-fluides (Gérés par Web Animations API) */
    .flux-line { stroke-width: 3; stroke-linecap: round; stroke-dasharray: 6, 6; opacity: 0; pointer-events: none; }
    .flux-line[data-active="true"] { opacity: 1; }
    
    /* Nuances de couleurs fines */
    .flux-line.solar { stroke: #ffc107; }
    .flux-line.home { stroke: #ffffff; }
    .flux-line.grid-import { stroke: #ff4444; }
    .flux-line.grid-export { stroke: #00ff00; }
    .flux-line.batt-charge { stroke: #00f9f9; }
    .flux-line.batt-discharge { stroke: #ff9800; }

    /* Noeuds boîtiers */
    .node-box { fill: #0a0a0a; stroke: #222; stroke-width: 1.5; }
    .solar-node { stroke: #ffc107; fill: rgba(255, 193, 7, 0.03); }
    .home-node { stroke: #ffffff; fill: rgba(255, 255, 255, 0.03); }
    .grid-import-node { stroke: #ff4444; fill: rgba(255, 68, 68, 0.03); }
    .grid-export-node { stroke: #00ff00; fill: rgba(0, 255, 0, 0.03); }
    .batt-node { stroke: #00f9f9; fill: rgba(0, 249, 249, 0.03); }
    
    .node-title { font-size: 8px; fill: #777; text-anchor: middle; font-weight: bold; }
    .node-value { font-size: 10px; fill: #fff; text-anchor: middle; font-weight: 900; }

    /* Reste du style */
    .info-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .info-card { background: rgba(255,255,255,0.05); padding: 8px; border-radius: 8px; text-align: center; border: 1px solid #222; }
    .info-card span { font-size: 8px; color: #888; display: block; }
    .rack-list { display: flex; flex-direction: column; gap: 12px; }
    .rack-unit { background: rgba(255,255,255,0.03); padding: 12px; border-radius: 10px; border: 1px solid #222; }
    .rack-meta { display: flex; justify-content: space-between; font-size: 11px; color: #888; margin-bottom: 8px; }
    .segment-bar { display: flex; gap: 4px; height: 10px; margin-bottom: 8px; }
    .trait { flex: 1; background: #1a1a1a; }
    .trait.on { background: var(--clr); box-shadow: 0 0 5px var(--clr); }
    .rack-values { display: flex; justify-content: space-between; align-items: center; }
    .v-main { font-size: 22px; font-weight: 900; }
    .eco-hero { text-align: center; padding: 20px; background: rgba(0,255,0,0.05); border-radius: 15px; margin-bottom: 15px; }
    .eco-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .e-card { background: rgba(255,255,255,0.05); padding: 10px; border-radius: 8px; text-align: center; border: 1px solid #222; }
  `;
}
customElements.define("solar-master-card", SolarMasterCard);
