import express from 'express';
import { supabase } from './supabase.js';

const app = express();
app.use(express.json());

app.post('/usuarios', async (req, res) => {
  const { nome, email, idade } = req.body;

  const { data, error } = await supabase
    .from('usuarios')
    .insert({ nome, email, idade })
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

app.get('/usuarios', async (req, res) => {
  const { data, error } = await supabase.from('usuarios').select('*');

  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json(data);
});

app.put('/usuarios/:id', async (req, res) => {
    
    const id = req.params.id;
    const { nome, email, idade } = req.body;

    const { data, error } = await supabase
      .from('usuarios')
      .update({ nome, email, idade })
      .eq('id', id)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    res.status(200).json(data);
});
  
app.delete('/usuarios/:id', async (req, res) => {
    const id = req.params.id;
    
    const { data, error } = await supabase
        .from('usuarios')
        .delete()
        .eq('id', id)
        .select()
        .single();
  
    if (error) return res.status(400).json({ error: error.message });
    res.status(200).json({message: 'Usuário excluído com sucesso' });
    });


app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});