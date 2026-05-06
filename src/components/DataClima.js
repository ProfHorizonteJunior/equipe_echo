import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export function DataClima() {
  const [busca, setBusca] = useState('');
  const [cidade, setCidade] = useState('Sao Paulo');
  const [dadosClima, setDadosClima] = useState(null);
  const [erro, setErro] = useState(null);
  
  const [historico, setHistorico] = useState([]);

  const API_KEY = '59b2abb7e7a47264960b274d2e584aea';

  useEffect(() => {
    const salvo = localStorage.getItem('historicoCidades');
    if (salvo) {
      setHistorico(JSON.parse(salvo));
    }
  }, []);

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

        const nomeCidadeApi = data.name; 
        
        setHistorico((historicoAtual) => {
          const listaSemDuplicada = historicoAtual.filter(c => c.toLowerCase() !== nomeCidadeApi.toLowerCase());
          const novaLista = [nomeCidadeApi, ...listaSemDuplicada].slice(0, 5);
          
          
          localStorage.setItem('historicoCidades', JSON.stringify(novaLista));
          
          return novaLista;
        });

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
    if (busca.trim() !== '') {
      setCidade(busca);
    }
  };


  const cliqueNoAtalho = (cidadeAtalho) => {
    setBusca(cidadeAtalho); 
    setCidade(cidadeAtalho);
  };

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

      
      {historico.length > 0 && (
        <div style={{ marginTop: '15px', marginBottom: '20px' }}>
          <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#555' }}>Buscas recentes:</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {historico.map((c, index) => (
              <button 
                key={index} 
                onClick={() => cliqueNoAtalho(c)}
                style={{ cursor: 'pointer', padding: '5px 10px', borderRadius: '5px', border: '1px solid #ccc' }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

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