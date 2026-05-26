let todos = [
  "Learn Cloudflare",
  "Build API",
  "Deploy Project"
];

export default {
  async fetch(request) {

    const url = new URL(request.url);

    // API ROUTE
    if (url.pathname === "/api/todos") {

      return new Response(
        JSON.stringify({
          success: true,
          todos: todos
        }),
        {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
          }
        }
      );
    }

    // WEBSITE HTML
    return new Response(`
<!DOCTYPE html>
<html>
<head>
  <title>Todo Test API</title>

  <style>
    body{
      font-family:sans-serif;
      background:#111;
      color:white;
      padding:40px;
    }

    h1{
      color:#00ff99;
    }

    button{
      padding:10px 20px;
      border:none;
      background:#00ff99;
      cursor:pointer;
      font-size:16px;
      border-radius:8px;
    }

    ul{
      margin-top:20px;
    }

    li{
      padding:10px;
      margin:10px 0;
      background:#222;
      border-radius:8px;
    }
  </style>

</head>

<body>

<h1>Todo API Test</h1>

<button onclick="loadTodos()">
Load Todos
</button>

<ul id="todoList"></ul>

<script>

async function loadTodos(){

  const response =
    await fetch('/api/todos');

  const data =
    await response.json();

  const list =
    document.getElementById('todoList');

  list.innerHTML = '';

  data.todos.forEach(todo => {

    const li =
      document.createElement('li');

    li.textContent = todo;

    list.appendChild(li);

  });

}

</script>

</body>
</html>
`, {
      headers: {
        "Content-Type": "text/html"
      }
    });

  }
}
