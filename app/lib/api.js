export async function fetchData() {
  const rest = await fetch('https://jsonplaceholder.typicode.com/posts')
    const result = await rest.json();
    return result
  }

export async function fetchDataById(id) {
  const rest = await fetch('https://jsonplaceholder.typicode.com/posts/'+id)
  const result = await rest.json();
    return result
}