import React, { useState, useMemo } from 'react';

const App2 = () => {
  const [items] = useState(
    Array.from({ length: 100 }, (_, i) => ({
      id: i,
      value: i,
      isActive: i % 3 === 0
    }))
  );
  const [multiplier, setMultiplier] = useState(2);

  
  //wrap in useMemo
  const processedItems = useMemo(() => {
    console.log(' Processing items (useMemo)...');
    return items
      .filter(item => item.isActive) // filter first
      .map(item => {
        console.log(` Processing item ${item.id}`);
        return {
          ...item,
          processedValue: item.value * multiplier * Math.PI,
          expensiveCalc: Math.sqrt(item.value) * Math.log(item.value + 1)
        };
      });
  }, [items, multiplier]); //depemndency array

  console.log(" Processed Items (useMemo):", processedItems);

  return (
    <div>
      <h1>Process Active Items (useMemo)</h1>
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

export default App2;
