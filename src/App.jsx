import React, { useState } from 'react';

const App = () => {
  const [items] = useState(
    Array.from({ length: 100 }, (_, i) => ({
      id: i,
      value: i,
      isActive: i % 3 === 0
    }))
  );
  const [multiplier, setMultiplier] = useState(2);

  const processItems = () => {
    console.log(' Processing items (original)...');
    return items
      .map(item => {
        console.log(` Processing item ${item.id}`);
        return {
          ...item,
          processedValue: item.value * multiplier * Math.PI,
          expensiveCalc: Math.sqrt(item.value) * Math.log(item.value + 1)
        };
      })
      .filter(item => item.isActive);
  };

  const processedItems = processItems();

  console.log(" Processed Items (original):", processedItems);

  return (
    <div>
      <h1>Process Active Items (Original)</h1>
      <button onClick={() => setMultiplier(multiplier + 1)}>
        Increase Multiplier ({multiplier})
      </button>
      <p>Active Items: {processedItems.length} of {items.length}</p>
      {processedItems.slice(0, 5).map(item => (
        <p key={item.id}>
          Item {item.id}: {item.processedValue.toFixed(2)}
        </p>
      ))}
    </div>
  );
};

export default App;
