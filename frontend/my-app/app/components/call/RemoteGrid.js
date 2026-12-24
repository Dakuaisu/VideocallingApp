import RemoteTile from "./RemoteTile";

const columnsFor = (count) => {
  if (count === 2) return "landscape:grid-cols-2";
  if (count <= 4) return "grid-cols-2";
  return "grid-cols-2 landscape:grid-cols-3";
};

const RemoteGrid = ({ people }) => {
  const isAlone = people.length === 1;

  return (
    <div className={`absolute inset-0 grid auto-rows-fr ${isAlone ? "" : `gap-3 p-3 ${columnsFor(people.length)}`}`}>
      {people.map(({ socketId, ...person }, index) => (
        <RemoteTile
          key={socketId}
          name={isAlone ? "Guest" : `Guest ${index + 1}`}
          isAlone={isAlone}
          {...person}
        />
      ))}
    </div>
  );
};

export default RemoteGrid;
