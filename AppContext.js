import { createContext, useContext, useState } from 'react';
import { loadData, saveData, genId } from './store';

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [data, setData] = useState(loadData);

  const update = (newData) => {
    setData(newData);
    saveData(newData);
  };

  // Импорт из резервной копии
  const loadImported = (imported) => {
    update(imported);
  };

  // Объекты
  const addObject = (name) => update({
    ...data,
    objects: [...data.objects, { id: genId(), name }]
  });

  const editObject = (id, name) => update({
    ...data,
    objects: data.objects.map(o => o.id === id ? { ...o, name } : o)
  });

  const deleteObject = (id) => update({
    ...data,
    objects: data.objects.filter(o => o.id !== id),
    meters: data.meters.filter(m => m.objectId !== id)
  });

  // Приборы
  const addMeter = (meter) => update({
    ...data,
    meters: [...data.meters, { id: genId(), ...meter }]
  });

  const editMeter = (id, meter) => update({
    ...data,
    meters: data.meters.map(m => m.id === id ? { ...m, ...meter } : m)
  });

  const deleteMeter = (id) => update({
    ...data,
    meters: data.meters.filter(m => m.id !== id),
    readings: data.readings.filter(r => r.meterId !== id)
  });

  // Показания
  const setReading = (meterId, year, month, value, date) => {
    const exists = data.readings.find(
      r => r.meterId === meterId && r.year === year && r.month === month
    );
    const readings = exists
      ? data.readings.map(r =>
          r.meterId === meterId && r.year === year && r.month === month
            ? { ...r, value, date } : r)
      : [...data.readings, { id: genId(), meterId, year, month, value, date }];
    update({ ...data, readings });
  };

  return (
    <Ctx.Provider value={{
      ...data,
      data,
      addObject, editObject, deleteObject,
      addMeter, editMeter, deleteMeter,
      setReading, loadImported
    }}>
      {children}
    </Ctx.Provider>
  );
}