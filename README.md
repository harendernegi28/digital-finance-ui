# Digital Finance UI

React component library + Tailwind preset for the Digital Finance design system (deep-indigo #150671, Geist type, 8px grid, 12px radius). 31 components.

## Install
```bash
npm install react react-dom
npm install git+https://github.com/<you>/digital-finance-ui.git
```

## Use
```jsx
import { Button, Card, StatCard, HNIcon } from 'digital-finance-ui';
import 'digital-finance-ui/styles.css';

<Card title="Send money">
  <Button variant="primary" leadingIcon={<HNIcon n="send" size={16} />}>Continue</Button>
</Card>
```

## Tailwind
```js
const dfPreset = require('digital-finance-ui/tailwind.preset');
module.exports = { presets:[dfPreset], content:['./src/**/*.{js,jsx,ts,tsx}','./node_modules/digital-finance-ui/src/**/*.{js,jsx}'] };
```
Utilities `bg-brand`, `text-h1`, `rounded-lg`, `shadow-brand` map to the tokens.

## Push to GitHub
```bash
cd digital-finance-ui
git init && git add . && git commit -m "Digital Finance UI v1.0.0"
git branch -M main
git remote add origin https://github.com/<you>/digital-finance-ui.git
git push -u origin main
```

## Components
Button · IconButton · Input · Textarea · Select · Checkbox · Radio · Switch · Card · Badge · Tag · Avatar · Table · Modal · Toast · Tooltip · Sidebar · SidebarSection · NavItem · SidebarNav · Tabs · Topbar · StatCard · ProgressBar · BarChart · Header · Footer · HeroSection · FeatureCard · CalculatorCard · CalculatorField · ResultCard · Accordion · HNIcon

Fonts (Geist) load via Google Fonts @import; self-host for production. Icons use lucide-react.
