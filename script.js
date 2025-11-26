const API_URL = "http://3.138.110.18:3000"; // ex: http://3.122.45.67:3000

// Consultar todos os produtos
async function getProdutos() {
  const response = await fetch(`${API_URL}/produtos`);
  const produtos = await response.json();
  const tbody = document.querySelector("#produtosTable tbody");
  tbody.innerHTML = "";

  produtos.forEach(produto => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${produto.id}</td>
      <td>${produto.nome}</td>
      <td>${produto.descricao}</td>
      <td>${produto.preco}</td>
      <td>
        <button onclick="deleteProduto(${produto.id})">Deletar</button>
        <button onclick="showUpdate(${produto.id}, '${produto.nome}', '${produto.descricao}', ${produto.preco})">Atualizar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Consultar produto por ID
async function getProdutoById() {
  const id = document.getElementById("produtoId").value;
  const response = await fetch(`${API_URL}/produtos/${id}`);
  const produto = await response.json();
  const detalhe = document.getElementById("produtoDetalhe");
  if (produto.id) {
    detalhe.innerHTML = `ID: ${produto.id} | Nome: ${produto.nome} | Descrição: ${produto.descricao} | Preço: ${produto.preco}`;
  } else {
    detalhe.innerHTML = "Produto não encontrado!";
  }
}

// Adicionar produto
async function addProduto() {
  const nome = document.getElementById("nome").value;
  const descricao = document.getElementById("descricao").value;
  const preco = parseFloat(document.getElementById("preco").value);

  await fetch(`${API_URL}/produtos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, descricao, preco })
  });

  getProdutos();
}

// Deletar produto
async function deleteProduto(id) {
  await fetch(`${API_URL}/produtos/${id}`, { method: "DELETE" });
  getProdutos();
}

// Mostrar formulário de update
function showUpdate(id, nome, descricao, preco) {
  const newNome = prompt("Novo nome:", nome);
  const newDescricao = prompt("Nova descrição:", descricao);
  const newPreco = parseFloat(prompt("Novo preço:", preco));
  if (newNome && newDescricao && !isNaN(newPreco)) {
    updateProduto(id, newNome, newDescricao, newPreco);
  }
}

// Atualizar produto
async function updateProduto(id, nome, descricao, preco) {
  await fetch(`${API_URL}/produtos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, descricao, preco })
  });
  getProdutos();
}

// Inicializa a lista
getProdutos();
