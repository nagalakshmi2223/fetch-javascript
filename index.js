async function getTodos() {
  await fetch("https://jsonplaceholder.typicode.com/todos");
  console.log("done");
}

async function postTodo() {
  await fetch("https://jsonplaceholder.typicode.com/todos?title=todo1&name=lakshmi", {
    method: "POST"
  });
  console.log("added");
}

async function putTodo() {
  await fetch("https://jsonplaceholder.typicode.com/todos/1?title=todo2&name=lakshmi", {
    method: "PUT"
  });
  console.log("updated");
}

async function patchTodo() {
  await fetch("https://jsonplaceholder.typicode.com/todos/1?done=true", {
    method: "PATCH"
  });
  console.log("patched");
}

async function deleteTodo() {
  await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    method: "DELETE"
  });
  console.log("deleted");
}

async function X() {
  try {
    await getTodos();
    await postTodo();
    await putTodo();
    await patchTodo();
    await deleteTodo();
  } catch (err) {
    console.log("error");
  }
}

X();

