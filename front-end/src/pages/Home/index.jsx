import Trash from "../../assets/trash.svg";
import "./style.css";

export function Home() {
  const users = [
    {
      id: 1,
      name: "João",
      age: 25,
      email: "joao@example.com",
    },
    {
      id: 2,
      name: "Maria",
      age: 30,
      email: "maria@example.com",
    },
  ];

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" name="name" type="text" />
        <input placeholder="Idade" name="age" type="number" />
        <input placeholder="Email" name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>
              Nome: <span>{user.name}</span>
            </p>
            <p>
              Idade: <span>{user.age}</span>
            </p>
            <p>
              Email: <span>{user.email}</span>
            </p>
          </div>

          <button>
            <img src={Trash} />
          </button>
        </div>
      ))}
    </div>
  );
}
