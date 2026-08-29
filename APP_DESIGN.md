# Monad City — App UI Design

> Frontend design system for the Monad City virtual economy dashboard. Adapted from the Vercel-inspired design language in `DESIGN.md`, extended with 3D city visualization components and onchain economy primitives.

---

## Overview

Monad City is a live, autonomous onchain city on Monad Testnet. The frontend is a **dashboard + 3D viewport hybrid** — a data-rich control panel wrapped around a voxel-based city visualization. The design language inherits the Vercel aesthetic (stark ink-on-canvas, geometric sans, mesh gradients) and extends it with:

- **Isometric 3D city viewport** — rendered from `.vox` MagicaVoxel assets, displaying buildings that represent real onchain companies, factories, and agents.
- **Live economic feed** — real-time trade, production, and agent activity scrolling as an overlay on the city.
- **Investment panels** — modal/drawer surfaces for buying shares, running simulations, and funding agents.

The app is built in **Next.js 14+** with App Router, **Tailwind CSS**, and **Three.js** (via `@react-three/fiber`) for the 3D viewport.

---

## Color System

Extended from `DESIGN.md` with economy-specific semantic tokens.

### Base Palette (Inherited)

| Token | Value | Role |
|---|---|---|
| `ink` | `#171717` | Primary text, primary CTA fill |
| `canvas` | `#ffffff` | Card surfaces, modals |
| `canvas-soft` | `#fafafa` | Page background |
| `canvas-soft-2` | `#f5f5f5` | Inset regions, code backgrounds |
| `body` | `#4d4d4d` | Secondary text |
| `mute` | `#888888` | Placeholder, fine print |
| `hairline` | `#ebebeb` | Borders, dividers |
| `hairline-strong` | `#a1a1a1` | Strong dividers |

### Economy Semantic Tokens

| Token | Value | Role |
|---|---|---|
| `energy` | `#f5a623` | ENERGY resource — amber/gold |
| `energy-soft` | `#ffefcf` | ENERGY badge background |
| `steel` | `#888888` | STEEL resource — metallic gray |
| `steel-soft` | `#ebebeb` | STEEL badge background |
| `food` | `#0070f3` | FOOD resource — blue |
| `food-soft` | `#d3e5ff` | FOOD badge background |
| `mon` | `#50e3c2` | MON token — cyan/teal |
| `mon-soft` | `#aaffec` | MON badge background |
| `population` | `#7928ca` | Population indicator — violet |
| `population-soft` | `#d8ccf1` | Population badge background |
| `trade-buy` | `#0070f3` | Buy trade direction |
| `trade-sell` | `#ee0000` | Sell trade direction |
| `production` | `#50e3c2` | Production events |
| `agent-active` | `#0070f3` | Active agent indicator |
| `agent-idle` | `#888888` | Idle agent indicator |

### City Viewport Palette

| Token | Value | Role |
|---|---|---|
| `sky-top` | `#0a0a1a` | 3D viewport sky gradient top |
| `sky-bottom` | `#1a1a2e` | 3D viewport sky gradient bottom |
| `ground` | `#2d2d3d` | Ground plane color |
| `grid-line` | `#3d3d4d` | Isometric grid overlay |
| `building-glow` | `#0070f3` | Active building highlight |
| `building-idle` | `#4d4d4d` | Inactive building base |

---

## Typography

### Font Stack

| Role | Font | Fallback |
|---|---|---|
| Display / Body | Geist | Inter, system-ui, sans-serif |
| Mono / Code | Geist Mono | JetBrains Mono, monospace |
| 3D Labels | Geist Mono | monospace (rendered as HTML overlay) |

### Scale (Inherited + Extended)

| Token | Size | Weight | Use |
|---|---|---|---|
| `display-xl` | 48px | 600 | Hero headline |
| `display-lg` | 32px | 600 | Section headlines |
| `display-md` | 24px | 600 | Card headlines |
| `display-sm` | 20px | 600 | Inline headings |
| `body-lg` | 18px | 400 | Lead paragraphs |
| `body-md` | 16px | 400 | Default body |
| `body-sm` | 14px | 400 | Secondary text, nav |
| `caption` | 12px | 400 | Badges, fine print |
| `caption-mono` | 12px | 400 | Section eyebrows, data labels |
| `code` | 13px | 400 | Code blocks, terminal |
| `stat-xl` | 40px | 600 | Dashboard big numbers |
| `stat-lg` | 28px | 600 | Metric cards |
| `stat-md` | 20px | 500 | Inline metrics |

### Economy-Specific Typography

| Pattern | Style | Use |
|---|---|---|
| Resource label | `caption-mono` uppercase | "ENERGY", "STEEL", "FOOD" labels |
| Price tag | `stat-md` mono | "$0.42 MON" |
| Trade timestamp | `caption` muted | "2s ago", "just now" |
| Agent name | `body-sm-strong` | "SteelBot-01" |
| Wallet address | `caption-mono` | "0x7a3b...f2c1" |

---

## Layout System

### Page Structure

```
┌─────────────────────────────────────────────────────┐
│  NAV BAR (64px)                                     │
│  [Logo]  [City] [Markets] [Agents] [Invest]  [Wallet] │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌───────────────────┬───────────────────────────┐  │
│  │                   │                           │  │
│  │   3D CITY         │   SIDEBAR PANEL           │  │
│  │   VIEWPORT        │   (stats / feed / details)│  │
│  │   (flex-1)        │   (360px)                 │  │
│  │                   │                           │  │
│  └───────────────────┴───────────────────────────┘  │
│                                                     │
│  ┌─────────────────────────────────────────────────┐ │
│  │  BOTTOM STRIP — Live Activity Feed (scrollable) │ │
│  └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

### Breakpoints

| Name | Width | Layout |
|---|---|---|
| Mobile | < 640px | Stacked: viewport full-width, sidebar below, feed at bottom |
| Tablet | 640–1023px | Viewport 60% / sidebar 40%, feed as drawer |
| Desktop | 1024–1439px | Viewport flex-1 / sidebar 360px, feed strip |
| Wide | ≥ 1440px | Viewport flex-1 / sidebar 400px, feed strip |

### Grid

- **Main content**: CSS Grid `grid-template-columns: 1fr 360px` on desktop
- **Dashboard cards**: 4-column grid on wide, 2-column on tablet, 1-column on mobile
- **Market pairs**: 3-column grid for resource pairs, stacking on mobile
- **Agent list**: Single column, max-height with scroll

---

## Components

### 1. Navigation Bar

```
┌─────────────────────────────────────────────────────────┐
│ ◆ Monad City    City  Markets  Agents  Invest    [0x…] │
└─────────────────────────────────────────────────────────┘
```

- **Height**: 64px, sticky top
- **Background**: `{canvas}` with bottom hairline border
- **Logo**: Bold `display-sm` + diamond icon in `{mon}` color
- **Nav links**: `body-sm`, pill shape on hover `{rounded.full}`
- **Active link**: `{ink}` text + bottom 2px indicator in `{mon}`
- **Wallet button**: `{rounded.sm}`, shows truncated address or "Connect" CTA
- **Mobile**: Hamburger menu, full overlay

### 2. 3D City Viewport

The core visualization — an isometric Three.js canvas rendering voxel buildings.

```
┌──────────────────────────────────────┐
│  ┌──────────────────────────────┐    │
│  │      ◇◇◇◇◇◇◇◇◇◇◇◇          │    │
│  │    ◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇        │    │
│  │  ◇◇◇◇  BUILDINGS  ◇◇◇◇     │    │
│  │    ◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇        │    │
│  │      ◇◇◇◇◇◇◇◇◇◇◇◇          │    │
│  └──────────────────────────────┘    │
│  [Zoom -] [Reset] [Zoom +]  Grid ☑  │
└──────────────────────────────────────┘
```

**Specs**:
- **Renderer**: `@react-three/fiber` Canvas with `OrthographicCamera` (isometric angle: 45° rotation, 35.264° elevation)
- **Lighting**: Ambient light (0.4) + directional light (0.8) from top-right
- **Ground plane**: `{ground}` color with `{grid-line}` grid overlay
- **Sky**: Gradient from `{sky-top}` to `{sky-bottom}`
- **Buildings**: Instanced meshes loaded from `.vox` assets (see `assets/city-assets.json`)
- **Building states**:
  - Active (producing/trading): `{building-glow}` emissive pulse
  - Idle: `{building-idle}` flat color
  - Selected: White outline + info tooltip
- **Controls**: `@react-three/drei` OrbitControls (limited to isometric, no rotation freedom)
- **Overlay**: HTML-positioned labels for building names, agent indicators
- **Performance**: Instanced rendering, LOD system, frustum culling

**Interaction**:
- Click building → opens sidebar detail panel
- Hover building → tooltip with company name, resource type, current price
- Scroll → zoom in/out (clamped)
- Right-drag → pan (limited to city bounds)

### 3. City Stats Bar

Displayed above the viewport or as floating overlay cards.

```
┌──────────┬──────────┬──────────┬──────────┐
│ POP.     │ COMPANIES│ TRADES   │ MON      │
│ 1,247    │ 12       │ 8,432    │ $42.50   │
│ ▲ 3.2%   │ ▲ 2      │ ▲ 156/hr │ ▼ 1.1%  │
└──────────┴──────────┴──────────┴──────────┘
```

**Specs**:
- **Card**: `card-soft` with `{rounded.md}`, padding `{spacing.sm} {spacing.md}`
- **Label**: `caption-mono` uppercase, `{mute}` color
- **Value**: `stat-lg` (28px/600), `{ink}` color
- **Change indicator**: `caption`, green `{production}` for positive, red `{trade-sell}` for negative
- **Layout**: Horizontal flex with `{spacing.sm}` gaps

### 4. Sidebar Panel

Right-side panel with tabbed content.

```
┌───────────────────────────┐
│ [Overview] [Feed] [Detail]│
├───────────────────────────┤
│                           │
│  (tab content area)       │
│                           │
│                           │
└───────────────────────────┘
```

**Specs**:
- **Width**: 360px desktop, full-width drawer on mobile
- **Background**: `{canvas}`
- **Border-left**: 1px `{hairline}`
- **Tab bar**: `tab-ghost` pills, `{rounded.pill-sm}`
- **Tab height**: 48px
- **Content area**: Scrollable, padding `{spacing.md}`

### 5. Overview Tab

City-wide metrics and resource prices.

```
┌───────────────────────────┐
│ RESOURCE PRICES           │
│ ┌─────────┬───────┬─────┐ │
│ │ ⚡ENERGY│ $0.42 │ ▲5% │ │
│ │ 🔩STEEL │ $1.80 │ ▼2% │ │
│ │ 🌾FOOD  │ $0.95 │ ▲1% │ │
│ └─────────┴───────┴─────┘ │
│                           │
│ TOP COMPANIES             │
│ ┌───────────────────────┐ │
│ │ MonadSteel    $12.40  │ │
│ │ EnergyDAO     $8.20   │ │
│ │ FoodCo        $5.10   │ │
│ └───────────────────────┘ │
└───────────────────────────┘
```

**Resource Price Card**:
- Left: Resource icon (emoji or SVG) + `body-sm-strong` label
- Center: `stat-md` mono price in MON
- Right: `caption` percentage change with arrow
- Border-bottom: 1px `{hairline}` between rows

**Company Row**:
- Left: Company avatar (colored circle with initial)
- Center: `body-sm-strong` name
- Right: `stat-md` share price
- Hover: `{canvas-soft}` background, shows "View" button

### 6. Live Activity Feed Tab

Real-time scrollable feed of city events.

```
┌───────────────────────────┐
│ LIVE ACTIVITY             │
│ ───────────────────────── │
│ 2s ago  SteelBot-01       │
│         Bought 50 ENERGY  │
│         for 21.00 MON     │
│ ───────────────────────── │
│ 5s ago  EnergyDAO         │
│         Produced 100      │
│         ENERGY            │
│ ───────────────────────── │
│ 12s ago FoodCo            │
│         Sold 30 FOOD      │
│         for 28.50 MON     │
└───────────────────────────┘
```

**Specs**:
- **Event card**: `body-sm`, padding `{spacing.sm}`, border-bottom hairline
- **Timestamp**: `caption` `{mute}` — "2s ago", "just now"
- **Agent name**: `body-sm-strong` with colored dot (active `{agent-active}`, idle `{agent-idle}`)
- **Action verb**: `body-sm` `{mute}` — "Bought", "Sold", "Produced"
- **Resource**: Inline badge with `{energy}` / `{steel}` / `{food}` background
- **Amount**: `body-sm-strong` mono
- **Auto-scroll**: New events prepend with fade-in animation
- **Max visible**: 50 events, older ones virtualized

### 7. Building Detail Panel

When a building is clicked in the viewport.

```
┌───────────────────────────┐
│ ← Back                    │
│                           │
│ [Building Icon]           │
│ MonadSteel                │
│ Steel Production Co.      │
│                           │
│ ───────────────────────── │
│ SHARE PRICE               │
│ $12.40 MON  ▲ 3.2%       │
│                           │
│ PRODUCTION                │
│ 100 STEEL / hr            │
│                           │
│ AGENT                     │
│ ● SteelBot-01 (active)   │
│ Last trade: 2s ago        │
│                           │
│ ───────────────────────── │
│ [Buy Shares]  [Simulate]  │
└───────────────────────────┘
```

**Specs**:
- **Header**: Building icon (from `.vox` asset thumbnail) + company name `display-sm` + tagline `body-sm` `{mute}`
- **Metrics section**: `caption-mono` label + `stat-lg` value
- **Agent section**: Status dot + agent name `body-sm-strong` + last activity `caption`
- **Actions**: Two `button-primary` / `button-secondary` pills, full-width stacked on mobile

### 8. Markets Page (`/markets`)

Full DEX trading interface.

```
┌─────────────────────────────────────────────────────┐
│  NAV BAR                                            │
├─────────────────────────────────────────────────────┤
│                                                     │
│  RESOURCE MARKET                                    │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  ENERGY/MON    STEEL/MON    FOOD/MON        │    │
│  │  ──────────    ─────────    ─────────       │    │
│  │  Chart Area    Chart Area   Chart Area       │    │
│  │                                             │    │
│  │  [Buy] [Sell]  [Buy] [Sell] [Buy] [Sell]   │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  ┌───────────────────┬─────────────────────────┐    │
│  │  ORDER BOOK       │  YOUR ORDERS            │    │
│  │  ─────────────    │  ─────────────          │    │
│  │  0.42 ▢▢▢▢▢      │  No open orders         │    │
│  │  0.41 ▢▢▢         │                         │    │
│  │  0.40 ▢▢▢▢▢▢▢    │                         │    │
│  │  ────────         │                         │    │
│  │  0.39 ▢▢▢         │                         │    │
│  │  0.38 ▢▢▢▢▢       │                         │    │
│  └───────────────────┴─────────────────────────┘    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Resource Pair Card**:
- **Tab selector**: `tab-ghost` pills for ENERGY/MON, STEEL/MON, FOOD/MON
- **Chart**: Lightweight line chart (using `recharts` or `lightweight-charts`), 200px height
- **Chart colors**: Line in resource `{energy}` / `{steel}` / `{food}` color, grid `{hairline}`
- **Buy/Sell buttons**: `button-primary-sm` in `{trade-buy}` and `{trade-sell}`

**Order Book**:
- **Header**: `caption-mono` uppercase "ORDER BOOK"
- **Rows**: `body-sm` mono, price left, bar visualization right
- **Buy side**: `{trade-buy}` bars
- **Sell side**: `{trade-sell}` bars
- **Spread row**: Centered, `caption` `{mute}`

**Trade Form** (modal or inline):
- **Input**: `form-input` with resource amount
- **Slider**: Custom range input for percentage (25%, 50%, 75%, 100%)
- **Summary**: "You will receive X RESOURCE for Y MON"
- **CTA**: `button-primary` "Buy" / "Sell"

### 9. Agents Page (`/agents`)

Create and manage autonomous agents.

```
┌─────────────────────────────────────────────────────┐
│  NAV BAR                                            │
├─────────────────────────────────────────────────────┤
│                                                     │
│  YOUR AGENTS                          [+ Create]    │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  ● SteelBot-01        Steel Co.    Active   │    │
│  │    Balance: 5.20 MON   Last: 2s ago         │    │
│  │    [View] [Fund] [Pause]                    │    │
│  ├─────────────────────────────────────────────┤    │
│  │  ○ TraderBot-01       Arbitrage     Idle    │    │
│  │    Balance: 12.00 MON  Last: 5m ago         │    │
│  │    [View] [Fund] [Start]                    │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  CREATE NEW AGENT                                   │
│  ┌─────────────────────────────────────────────┐    │
│  │  Name: [_____________]                      │    │
│  │  Skill: [Industrialist ▾]                   │    │
│  │  ┌──────────────────────────────┐           │    │
│  │  │ 📄 steel-company/SKILL.md    │           │    │
│  │  │ Operate a steel production   │           │    │
│  │  │ company. Buy energy, produce │           │    │
│  │  │ steel, sell on market.       │           │    │
│  │  └──────────────────────────────┘           │    │
│  │  Fund: [___] MON                            │    │
│  │                                             │    │
│  │  [Create Agent]                             │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Agent Card**:
- **Status dot**: `{agent-active}` or `{agent-idle}`
- **Name**: `body-sm-strong`
- **Role**: `body-sm` `{mute}`
- **Status badge**: `badge-secondary` "Active" / "Idle" / "Paused"
- **Balance**: `caption-mono` in `{mon}` color
- **Last activity**: `caption` `{mute}` relative time
- **Actions**: `button-secondary-sm` row

**Create Agent Form**:
- **Name input**: `form-input`
- **Skill selector**: Custom dropdown with skill preview cards
- **Skill preview**: `card-soft` with skill name, description, icon
- **Fund input**: `form-input` with MON suffix
- **Submit**: `button-primary` "Create Agent"

### 10. Invest Page (`/invest`)

Capital market for buying virtual company shares.

```
┌─────────────────────────────────────────────────────┐
│  NAV BAR                                            │
├─────────────────────────────────────────────────────┤
│                                                     │
│  CAPITAL MARKET                                     │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  COMPANY         PRICE    MKT CAP   24H     │    │
│  │  ─────────────   ──────   ───────   ────    │    │
│  │  MonadSteel      $12.40   $124K    ▲ 3.2%  │    │
│  │  EnergyDAO       $8.20    $82K     ▼ 1.1%  │    │
│  │  FoodCo          $5.10    $51K     ▲ 0.8%  │    │
│  │  TradeGuild      $3.80    $38K     ▲ 5.4%  │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  SELECT A COMPANY TO INVEST                         │
│  ┌─────────────────────────────────────────────┐    │
│  │                                             │    │
│  │  [Company Detail + Simulation Panel]        │    │
│  │                                             │    │
│  │  Economic Twin Simulation                   │    │
│  │  ┌───────────────────────────────┐          │    │
│  │  │  Monte Carlo chart             │          │    │
│  │  │  ░░░░░░░░░░░░░░░░░░░░         │          │    │
│  │  │  ░░░░░░████████░░░░░          │          │    │
│  │  │  ░░░░████████████░░           │          │    │
│  │  │  ░░░░░░░░░░░░░░░░░░           │          │    │
│  │  └───────────────────────────────┘          │    │
│  │                                             │    │
│  │  Buy Shares: [___] shares @ $12.40         │    │
│  │  Total: [___] MON                           │    │
│  │  [Buy Shares]                               │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Company Table**:
- **Header**: `caption-mono` uppercase column labels
- **Row hover**: `{canvas-soft}` background
- **Price**: `stat-md` mono
- **Market cap**: `body-sm` mono, formatted with K/M suffix
- **24h change**: `caption` with color coding

**Simulation Panel**:
- **Chart**: Fan chart showing Monte Carlo simulation paths
- **Percentiles**: 25th, 50th, 75th shown as shaded regions
- **Colors**: `{mon}` for median path, `{hairline}` for bounds
- **Controls**: "Run Simulation" `button-primary`, time horizon slider

---

## Assets Folder Structure

```
assets/
├── city-assets.json              # Manifest mapping building types to .vox files
├── vox/
│   ├── TinyBuilding01.vox        # Residential / small agent buildings
│   ├── SmallBuilding01.vox       # Small commercial
│   ├── SmallBuilding02.vox       # Small commercial
│   ├── SmallBuilding03.vox       # Small commercial
│   ├── SmallBuilding04.vox       # Small commercial
│   ├── TallBuilding01.vox        # Large company HQ
│   ├── TallBuilding02.vox        # Large company HQ
│   ├── TallBuilding03.vox        # Large company HQ
│   └── LargeBuilding01.vox       # Factory / production facility
├── sprites/
│   ├── energy.svg                # ENERGY resource icon
│   ├── steel.svg                 # STEEL resource icon
│   ├── food.svg                  # FOOD resource icon
│   ├── mon.svg                   # MON token icon
│   ├── agent.svg                 # Agent icon
│   ├── factory.svg               # Factory icon
│   ├── market.svg                # DEX/market icon
│   └── chart.svg                 # Chart/analytics icon
└── textures/
    ├── ground.png                # Ground plane texture
    ├── grid.png                  # Isometric grid overlay
    └── glow.png                  # Building glow effect
```

### city-assets.json

```json
{
  "version": "1.0",
  "buildings": {
    "residential": {
      "file": "vox/TinyBuilding01.vox",
      "scale": 0.5,
      "description": "Agent housing — small voxel structure",
      "color": "#7928ca",
      "glowColor": "#d8ccf1"
    },
    "small-commercial": {
      "files": [
        "vox/SmallBuilding01.vox",
        "vox/SmallBuilding02.vox",
        "vox/SmallBuilding03.vox",
        "vox/SmallBuilding04.vox"
      ],
      "scale": 0.8,
      "description": "Small trading companies and shops",
      "color": "#0070f3",
      "glowColor": "#d3e5ff"
    },
    "factory": {
      "file": "vox/LargeBuilding01.vox",
      "scale": 1.2,
      "description": "Production facilities — steel mills, energy plants",
      "color": "#f5a623",
      "glowColor": "#ffefcf"
    },
    "hq": {
      "files": [
        "vox/TallBuilding01.vox",
        "vox/TallBuilding02.vox",
        "vox/TallBuilding03.vox"
      ],
      "scale": 1.5,
      "description": "Company headquarters — tall landmark buildings",
      "color": "#50e3c2",
      "glowColor": "#aaffec"
    }
  },
  "resources": {
    "ENERGY": { "icon": "⚡", "color": "#f5a623", "unit": "kWh" },
    "STEEL": { "icon": "🔩", "color": "#888888", "unit": "ton" },
    "FOOD": { "icon": "🌾", "color": "#0070f3", "unit": "unit" },
    "MON": { "icon": "💎", "color": "#50e3c2", "unit": "MON" }
  }
}
```

---

## Page Routes

| Route | Component | Description |
|---|---|---|
| `/` | `CityDashboard` | Main viewport + sidebar + activity feed |
| `/markets` | `MarketDEX` | Resource trading pairs, order book, trade form |
| `/agents` | `AgentManager` | Create, fund, pause, view agents |
| `/invest` | `CapitalMarket` | Company table, simulation, share purchase |

---

## Animations & Transitions

| Element | Animation | Duration |
|---|---|---|
| Building selected | Scale 1.0 → 1.05 + glow | 200ms ease-out |
| Activity feed item | Fade-in + slide-down | 300ms ease-out |
| Sidebar tab switch | Cross-fade content | 150ms ease-in-out |
| Price change | Flash green/red background | 500ms |
| Modal open | Scale 0.95 → 1.0 + fade | 200ms ease-out |
| Modal close | Fade out | 150ms ease-in |
| Page transition | Fade through black | 200ms |
| Building production pulse | Emissive intensity 0.3 → 0.8 | 1s loop |

---

## Dark Mode

The app defaults to a **dark viewport + light panel** hybrid:
- 3D viewport: Always dark (`sky-top` / `sky-bottom` palette)
- Sidebar and panels: Light mode (`canvas` / `canvas-soft`)
- Can be extended to full dark mode by swapping panel backgrounds to `canvas → ink`, text `ink → canvas`

---

## Responsive Behavior

### Mobile (< 640px)
- 3D viewport: Full-width, 50vh height
- Sidebar: Bottom sheet / drawer
- Feed: Collapsible bottom strip
- Markets: Single resource tab visible, swipe between
- Agents: Stacked cards
- Invest: Full-width table with horizontal scroll

### Tablet (640–1023px)
- 3D viewport: 60% width
- Sidebar: 40% width, always visible
- Feed: Bottom strip, 3 visible events
- Markets: Chart + order book side by side

### Desktop (1024+)
- Full layout as designed
- Sidebar toggleable
- Feed strip always visible

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Styling | Tailwind CSS + CSS Modules for 3D |
| 3D Engine | Three.js via `@react-three/fiber` + `@react-three/drei` |
| State | Zustand (global) + React Query (server state) |
| Charts | `recharts` or `lightweight-charts` |
| Wallet | wagmi + viem + ConnectKit |
| Fonts | Geist Sans + Geist Mono (next/font) |
| Animations | Framer Motion (UI) + Three.js springs (3D) |
| Voxel Loader | `@monogrid/gainaxe-js` or custom MagicaVoxel parser |
