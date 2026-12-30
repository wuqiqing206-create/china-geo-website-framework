import { ProvinceList } from './components/ProvinceList'
import './styles.css'

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">China Geo Website Framework</p>
        <h1>中国地理网站框架</h1>
        <p className="subtitle">
          用于展示中国地理信息的前端起始框架，可在 <code>src/data/</code> 扩展数据与地图模块。
        </p>
      </header>
      <main>
        <ProvinceList />
      </main>
      <footer>基于 Vite + React + TypeScript · 通过 GitHub Actions 部署至 GitHub Pages</footer>
    </div>
  )
}
