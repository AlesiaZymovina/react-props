import CardList from './components/CardList/CardList';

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
      image: "https://i.redd.it/oo90j5dbsxya1.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      
      <h1 className="text-center text-red-500 text-3xl font-bold py-6">
        Дім Таргарієнів
      </h1>

      <CardList cards={cardsData} />

    </div>
  );
}

export default App;