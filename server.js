import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors());

app.get("/", (req, res) => {
  res.send("Servidor HTTP da Mini Conveniência está ativo!");
});

app.post("/pedido", (req, res) => {
  const { nome, telefone, email, item, quantidade, pagamento, observacoes } = req.body;

  console.log("Pedido recebido:", req.body);

  res.json({
    mensagem: `Valeu, ${nome}! Pedido de ${quantidade}x ${item} recebido. Pagamento: ${pagamento}.`
  });
});

app.listen(3000, () => {
  console.log("Servidor ativo na porta 3000");
});