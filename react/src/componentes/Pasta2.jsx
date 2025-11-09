import React, { useState, useEffect } from "react";
import "./Pasta1.css";

function Pasta2() {
  const [imagemGato, setImagemGato] = useState("");
  const [erro, setErro] = useState("");

  
  async function buscarGato() {
    try {
      setErro("");
      const resposta = await fetch("https://api.thecatapi.com/v1/images/search");
      if (!resposta.ok) {
        throw new Error("Erro ao buscar imagem do gato");
      }
      const dados = await resposta.json();
      setImagemGato(dados[0].url);
    } catch (erro) {
      setErro("Não foi possível carregar a imagem ");
      console.error(erro);
    }
  }

 
  useEffect(() => {
    buscarGato();
  }, []);

  return (
    <div className="container">
      <h1 className="titulo"> Gatinhos aleatório  </h1>

      {erro && <p className="erro">{erro}</p>}

      {imagemGato ? (
        <img src={imagemGato} alt="Gatinhos aleatório" className="imagem-gato" />
      ) : (
        <p>Carregando imagem...</p>
      )}

      <button className="botao" onClick={buscarGato}>
        Próxima imagem
      </button>
    </div>
  );
}


export default Pasta2;