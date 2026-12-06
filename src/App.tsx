import './App.css';
import Budget from './components/Budget/Budget';
import MainChart from './components/MainChart/MainChart';
import NavMonth from './components/NavMonth/NavMonth';
import { StoreProvider } from './store/StoreProvider';

function App() {
  return (
    <StoreProvider>
      <main className="main">
        <article className='main_article_1'>
          <MainChart />
          <Budget />
        </article>
        <NavMonth />
      </main>
    </StoreProvider>
  );
}

export default App;
