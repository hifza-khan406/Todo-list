import { db, auth } from "../config/firestore";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  deleteDoc,doc,updateDoc
} from "firebase/firestore";

// =======================
// Add Todo
// =======================
export const addTodo = async (todoData) => {
  const user = auth.currentUser;

  await addDoc(collection(db, "todos"), {
    ...todoData,
    completed: false,
    uid: user.uid,
    createdAt: new Date(),
  });
};

// =======================
// Get Todos (Real Time)
// =======================
export const getTodos = (callback) => {
  const user = auth.currentUser;

  if (!user) return;

  const q = query(
    collection(db, "todos"),
  where("uid", "==", user.uid),
    orderBy("createdAt", "desc")
   );

  return onSnapshot(q, (snapshot) => {
    const todos = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(todos);
  });
};
export const deleteTodo = async (id) => {
  try {
    await deleteDoc(doc(db, "todos", id));
    console.log("Todo Deleted Successfully");
  } catch (error) {
    console.log(error);
  }
};
export const updateTodo = async (id, updatedTodo) => {
  try {
    const todoRef = doc(db, "todos", id);

    await updateDoc(todoRef, updatedTodo);
  } catch (error) {
    console.log(error);
  }
};
// export const toggleTodo = async (id, status) => {
//   try {
//     await updateDoc(doc(db, "todos", id), {
//       completed: !status,
//     });
//   } catch (error) {
//     console.log(error);
//   }
// };
export const toggleTodo = async (id, status) => {
  console.log("Clicked:", id, status);

  try {
    await updateDoc(doc(db, "todos", id), {
      completed: !status,
    });
    console.log("Updated Successfully");
  } catch (error) {
    console.log(error);
  }
};
