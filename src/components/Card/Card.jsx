function Card({ title, description, image }) {
  return (
    <div className="bg-gray-800 text-white rounded-xl shadow-lg p-4 m-4 w-64">
      
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-lg"
      />

      <h2 className="text-xl font-bold mt-2">{title}</h2>

      <p className="text-gray-300">{description}</p>

      <button
        onClick={() => alert(title)}
        className="mt-3 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition"
      >
        Дізнатися більше
      </button>

    </div>
  );
}

export default Card;;