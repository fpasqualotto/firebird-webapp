const express = require('express');
const cors = require('cors');
const app = express();

// Rota de teste ESSENCIAL
app.get('/api', (req, res) => {
  res.json({ 
    status: 'Backend online',
    message: 'API Firebird WebApp funcionando!',
    timestamp: new Date().toISOString()
  });
});

// =============================================
// 1. Configurações Iniciais
// =============================================
app.use(cors()); // Permite conexão com o frontend
app.use(express.json()); // Para receber JSON no body

// =============================================
// 2. Rotas da API
// =============================================

// Rota de teste
app.get('/api/test', (req, res) => {
  res.json({ message: "Backend conectado com sucesso!" });
});

// Rota para listar redes (simulada)
app.get('/api/redes', (req, res) => {
  const redes = [
    { id: 1, nome: "Rede Matriz", descricao: "Filial principal" },
    { id: 2, nome: "Rede Norte", descricao: "Filial região norte" }
  ];
  res.json(redes);
});

// Rota para operações de suporte (SWEEP/Limpeza)
app.post('/api/suporte/operacao', (req, res) => {
  const { redeId, operacao } = req.body;
  
  console.log(`[LOG] Operação solicitada: ${operacao} na rede ${redeId}`);
  
  // Simulação - substitua depois pelas chamadas reais ao Firebird
  if (operacao === 'SWEEP') {
    res.json({ 
      success: true, 
      message: `SWEEP executado na rede ${redeId} (simulado)` 
    });
  } else if (operacao === 'LIMPEZA') {
    res.json({ 
      success: true, 
      message: `Tabelas limpas na rede ${redeId} (simulado)` 
    });
  } else {
    res.status(400).json({ 
      error: 'Operação desconhecida' 
    });
  }
});

// Rota de login (simulada)
app.post('/api/login', (req, res) => {
  const { usuario, senha } = req.body;
  if (usuario === 'admin' && senha === 'admin123') {
    res.json({ 
      success: true, 
      user: { nome: 'Administrador' }, 
      token: 'token-simulado' 
    });
  } else {
    res.status(401).json({ error: 'Credenciais inválidas' });
  }
});


// =============================================
// 3. Inicialização do Servidor
// =============================================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend rodando em http://localhost:${PORT}/api`);
});