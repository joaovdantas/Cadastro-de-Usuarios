import { useEffect, useRef, useState } from "react";
import Trash from "../../assets/trash.svg";
import api from "../../services/api";
import "./style.css";

export function Home() {
  const [users, setUsers] = useState([]);

  const inputNomeRef = useRef(null);
  const inputIdadeRef = useRef(null);
  const inputEmailRef = useRef(null);

  async function getUsers() {
    const usersFromApi = await api.get("/usuarios");

    setUsers(usersFromApi.data);
  }

  async function createUsers() {
    try {
      await api.post("/usuarios", {
        nome: inputNomeRef.current.value,
        idade: Number(inputIdadeRef.current.value),
        email: inputEmailRef.current.value,
      });

      inputNomeRef.current.value = "";
      inputIdadeRef.current.value = "";
      inputEmailRef.current.value = "";

      getUsers();
    } catch (error) {
      alert(error.response?.data?.error ?? "Erro ao cadastrar usuário");
    }
  }

  async function deleteUsers(id) {
    try {
      await api.delete(`/usuarios/${id}`);
      getUsers();
    } catch (error) {
      alert(error.response?.data?.error ?? "Erro ao excluir usuário");
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type="text" ref={inputNomeRef} />
        <input
          placeholder="Idade"
          name="idade"
          type="number"
          ref={inputIdadeRef}
        />
        <input
          placeholder="E-mail"
          name="email"
          type="email"
          ref={inputEmailRef}
        />
        <button type="button" onClick={createUsers}>
          Cadastrar
        </button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>
              Nome: <span>{user.nome}</span>
            </p>
            <p>
              Idade: <span>{user.idade}</span>
            </p>
            <p>
              Email: <span>{user.email}</span>
            </p>
          </div>

          <button type="button" onClick={() => deleteUsers(user.id)}>
            <img src={Trash} alt="Excluir" />
          </button>
        </div>
      ))}
    </div>
  );
}
