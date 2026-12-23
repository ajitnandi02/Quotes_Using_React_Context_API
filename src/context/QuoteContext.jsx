import { useEffect, useState } from "react";

const QuoteContext = () => {
  const [quotes, setQuotes] = useState([]);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [liked, setLiked] = useState(
    () => JSON.parse(localStorage.getItem("liked")) || []
  );
  const [showLiked, setShowLiked] = useState(false);

  const fetchQuote = async () => {
    try {
      const response = await fetch("https://dummyjson.com/quotes");
      const data = await response.json();
      setQuotes(data.quotes);
    } catch (error) {
      console.error("failed to fetch the api data", error);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem("liked", JSON.stringify(liked));
  }, [liked]);

  const onClickHandler = () => {
    setQuoteIndex(Math.floor(Math.random() * quotes.length));
  };

  const current = quotes[quoteIndex];
  const isLiked = liked.some((q) => q.id === current?.id);

  const onLike = () => {
    if (!isLiked) setLiked([...liked, current]);
  };

  const onDelete = (id) => {
    setLiked(liked.filter((q) => q.id !== id));
  };

  const btn = "px-4 py-2 rounded-lg text-white cursor-pointer";

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center gap-6 p-6">
      <h1 className="text-3xl font-bold">Random Quotes</h1>

      {current && (
        <div className="bg-white p-6 rounded-xl shadow w-full max-w-md text-center">
          <h2 className="text-xl mb-2">{current.quote}</h2>
          <p className="text-gray-500 mb-4">- {current.author}</p>
          <div className="flex justify-center gap-3">
            <button className={`${btn} bg-blue-600`} onClick={onClickHandler}>
              Change Quote
            </button>
            <button className={`${btn} bg-pink-600`} onClick={onLike}>
              {isLiked ? "❤️ Liked" : "🤍 Like"}
            </button>
          </div>
        </div>
      )}

      <button className={`${btn} bg-gray-800`} onClick={() => setShowLiked(!showLiked)}>
        {showLiked ? "Hide" : "Show"} Liked Quotes ({liked.length})
      </button>

      {showLiked && (
        <ul className="w-full max-w-md space-y-3">
          {liked.length === 0 && <li className="text-center">No quote liked right now.</li>}
          {liked.map((q) => (
            <li key={q.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center gap-3">
              <span>{q.quote}</span>
              <button className={`${btn} bg-red-600`} onClick={() => onDelete(q.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default QuoteContext;