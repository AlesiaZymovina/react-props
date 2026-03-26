import CardList from './components/CardList/CardList';
import './App.css';

function App() {
  const cardsData = [
    {
      id: 1,
      title: "Сіракс",
      description: "Дракон Рейніри",
      image: "https://i.pinimg.com/736x/95/ab/8d/95ab8d42111e3b9050fa94735b4fe4e8.jpg"
    },
    {
      id: 2,
      title: "Караксес",
      description: "Кривавий змій",
      image: "https://i.pinimg.com/736x/bb/c9/86/bbc986fdd613af956db76897c6e7b448.jpg"
    },
    {
      id: 3,
      title: "Вагар",
      description: "Стародавній дракон",
      image: "https://preview.redd.it/does-anyone-else-not-really-like-vhagars-saggy-neck-v0-jcjetxmepdwa1.jpg?width=640&crop=smart&auto=webp&s=f11686e604f3bd0ae071599fd518464620e4ab0b"
    }
  ];

  return (
    <div>
      <h1 style={{ textAlign: 'center', color: 'darkred' }}>
        Дім Таргарієнів
      </h1>

      <CardList cards={cardsData} />
    </div>
  );
}

export default App;