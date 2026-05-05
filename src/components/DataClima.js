import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'

export function DataClima() {
  // 1. Removi a função interna ClimaComponent. 
  // Agora os hooks pertencem diretamente ao DataClima.
  const [busca, setBusca] = useState('');
  const [cidade, setCidade] = useState('Sao Paulo');
  const [dadosClima, setDadosClima] = useState(null);
  const [erro, setErro] = useState(null);

  const API_KEY = '59b2abb7e7a47264960b274d2e584aea';

  useEffect(() => {
    const buscarClima = async () => {
      try {
        setErro(null);
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=${API_KEY}&lang=pt_br`
        );
        
        if (!response.ok) {
          throw new Error('Cidade não encontrada');
        }

        const data = await response.json();
        setDadosClima(data);
      } catch (err) {
        setErro(err.message);
        setDadosClima(null);
      }
    };

    if (cidade) {
      buscarClima();
    }
  }, [cidade]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setCidade(busca);
  };

  // 2. Este return agora pertence à função exportada DataClima
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          value={busca} 
          onChange={(e) => setBusca(e.target.value)} 
          placeholder="Digite a cidade..."
        />
        <button type="submit">Buscar</button>
      </form>

      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      {dadosClima && (
        <div>
          <h3>{dadosClima.name}</h3>
          <p>Temperatura: {dadosClima.main.temp}°C</p>
          <p>Condição: {dadosClima.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}