import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Button,
  CircularProgress
} from '@mui/material';
import api from '../services/api';

export default function SupportPage() {
  const { user } = useAuth();
  const [redes, setRedes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRedes = async () => {
      try {
        const response = await api.get('/redes');
        setRedes(response.data);
      } catch (error) {
        console.error('Erro ao carregar redes:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {  // Só faz fetch se o usuário estiver autenticado
      fetchRedes();
    }
  }, [user]);  // Adicionei user como dependência

  if (!user) {
    return <Navigate to="/login" />;
  }

  const handleExecutarOperacao = async (operacao, redeId) => {
    try {
      await api.post('/suporte/operacao', { operacao, redeId });
      alert(`${operacao} executado com sucesso!`);
      
      // Atualiza a lista após operação
      const response = await api.get('/redes');
      setRedes(response.data);
    } catch (error) {
      alert(`Erro: ${error.response?.data?.error || error.message}`);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Painel de Suporte
      </Typography>
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Rede</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Descrição</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {redes.map((rede) => (
              <TableRow key={rede.id}>
                <TableCell>{rede.nome}</TableCell>
                <TableCell>{rede.descricao}</TableCell>
                <TableCell>
                  <Button 
                    variant="contained" 
                    color="primary"
                    sx={{ mr: 1 }}
                    onClick={() => handleExecutarOperacao('SWEEP', rede.id)}
                  >
                    SWEEP
                  </Button>
                  <Button 
                    variant="outlined"
                    color="secondary"
                    onClick={() => handleExecutarOperacao('LIMPEZA', rede.id)}
                  >
                    Limpar Tabelas
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}