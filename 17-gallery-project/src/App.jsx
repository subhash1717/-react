// Import React hooks (for state and side effects), axios (for API calls) and the Card component
import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from './components/Card';

// Main App component - this is the root of our gallery app
const App = () => {
  // userData: list of photos (objects) fetched from the API. Starts empty.
  const [userData, setUserData] = useState([]);

  // index: current page number (starts at page 1)
  const [index, setIndex] = useState(1);

  // getData: fetches 10 photos from the picsum API for the current page
  const getData = async () => {
    // Make a GET request to the API, using the current page number
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`,
    );
    // Save the fetched photos into the userData state
    setUserData(response.data);
  };

  // useEffect: runs getData() automatically whenever the page number (index) changes
  useEffect(
    function () {
      getData();
    },
    [index],
  );

  // printUserData: what we show in the gallery area. Defaults to a "Loading..." message.
  let printUserData = (
    <h3 className="text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">
      Loading...
    </h3>
  );

  // If we have photos, replace the loading message with a Card for each photo
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white">
      {/* Gallery grid: displays all the photo cards */}
      <div className="flex h-[82%] flex-wrap gap-4 p-2">{printUserData}</div>

      {/* Pagination controls: Prev / Next buttons to change pages */}
      <div className="flex justify-center gap-6 items-center p-4">
        {/* Prev button - dimmed when on the first page */}
        <button
          style={{ opacity: index == 1 ? 0.6 : 1 }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
          onClick={() => {
            // Only go to the previous page if we are not already on page 1
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]); // clear the photos so "Loading..." shows again
            }
          }}
        >
          Prev
        </button>
        {/* Shows the current page number */}
        <h4>Page {index}</h4>
        {/* Next button - always goes to the next page */}
        <button
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
          onClick={() => {
            setUserData([]); // clear the photos so "Loading..." shows again

            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
