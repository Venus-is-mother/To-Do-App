import { useState } from "react";
import { useDispatch } from "react-redux";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (description.trim() === "") return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        description,
        isDone: false,
      },
    });

    setDescription("");
  };

  return (
    <div>
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add task..."
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddTask;
