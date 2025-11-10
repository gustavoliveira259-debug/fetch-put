export default function App(){
  const updateUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users/3255",{
        method : "PUT",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({"name": "Renato Imperador", "email": "RenatoImperador@gmail.com"})
      });
      const data = await response.json();
      console.log("Usuario atualizado ", data)
    } catch (error) {
      console.error("Erro ao atualizar ", error)
    }
  }
  

  return(
    <div>
      <button onClick={updateUser}>ATUALIZAR</button>
    </div>
  );
}