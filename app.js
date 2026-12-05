// Array methods

// Map
// const produtos = [
//     {nome: "Notebook", preco: 3000},
//     {nome: "Mouse", preco: 50},
//     {nome: "Teclado", preco: 150}
// ]

// let soma = 0
// produtos.map((produto) => {
//     soma = produto.preco + soma

// })
// console.log(soma);


// FIND

// const produto = produtos.find((produto) => produto.preco > 100)

// console.log(produto.nome);


// FILTER RETORNA UMA LISTA DE ELEMENTOS

// const produto = produtos.find((produto) => produto.preco > 100)
// console.log(produto);


// // PUSH insere elementos para dentro de um array

// let novoProduto = {nome: "Mousepad", preco: 200}

// produtos.push(novoProduto)

// console.log(produtos);


// const usuarios = [
//   { id: 1, nome: "Ana", idade: 20, ativo: true },
//   { id: 2, nome: "Carlos", idade: 17, ativo: true },
//   { id: 3, nome: "João", idade: 25, ativo: false },
//   { id: 4, nome: "Marina", idade: 30, ativo: true },
// ];

// map
// Find
// Filter
// push

// const usuariosAtivos = usuarios.filter((usuario) => usuario.ativo)
// console.log(usuariosAtivos);

// const usuario = usuarios.find((usuario) => usuario.nome === "João")
// console.log(usuario.nome);



// const clientes = [
//   {
//     id: 1,
//     nome: "Ana",
//     ativo: true,
//     endereco: { cidade: "Fortaleza", uf: "CE" },
//     compras: [
//       { produto: "Notebook", valor: 3000, quantidade: 1 },
//       { produto: "Mouse", valor: 50, quantidade: 2 },
//     ],
//   },
//   {
//     id: 2,
//     nome: "Carlos",
//     ativo: false,
//     endereco: { cidade: "São Paulo", uf: "SP" },
//     compras: [{ produto: "Teclado", valor: 150, quantidade: 1 }],
//   },
//   {
//     id: 3,
//     nome: "João",
//     ativo: true,
//     endereco: { cidade: "Recife", uf: "PE" },
//     compras: [],
//   },
//   {
//     id: 4,
//     nome: "Marina",
//     ativo: true,
//     endereco: { cidade: "Fortaleza", uf: "CE" },
//     compras: [
//       { produto: "Monitor", valor: 900, quantidade: 2 },
//       { produto: "Cabo HDMI", valor: 30, quantidade: 3 },
//       { produto: "Mouse", valor: 50, quantidade: 1 },
//     ],
//   },
// ];

// 1. Retorne os nomes dos clientes ativos que moram no estado do "CE"

// const usuariosFiltrados = clientes.filter((cliente) => cliente.ativo && cliente.endereco.uf === "CE")
// console.log(usuariosFiltrados);

// usuariosFiltrados.map((usuario) => {
//     console.log(usuario.nome);

// })

// 2. Crie um array com { nome, cidade } de todos os clientes,
//    achatando o objeto endereco.

// let novoArray = []

// clientes.map((cliente) => {
//     let obj = {
//         nome: cliente.nome,
//         endereco: cliente.endereco
//     }

//     novoArray.push(obj)
// })

// console.log(novoArray);


// 14. Crie uma função "adicionarCompra(clienteId, compra)" que:
//     - procura o cliente com find;
//     - se não achar, retorna "Cliente não encontrado";
//     - se o cliente estiver inativo, retorna "Cliente inativo";
//     - senão, faz push da compra em cliente.compras e retorna
//       a nova quantidade de compras do cliente.
//     Teste com os ids 1, 2 e 99.


// function adicionarCompra(clienteId,compra) {
//     const cliente = clientes.find((cliente) => clienteId === cliente.id)

//     if (cliente === undefined) {
//         console.log("Cliente não encontrado");
//         return
//     }

//     if (!cliente.ativo) {
//         console.log("Cliente inativo");
//         return
//     }

//     cliente.compras.push(compra)
//     console.log(cliente.compras.length);

// }
// const compra = {produto: "Celular Motorola", valor: 2300, quantidade: 1}

// adicionarCompra(1,compra)


// 20. Desafio final: monte um "carrinho" (array vazio) e um "recusados"
//     (array vazio) a partir desta lista de pedidos:
//     [{ sku: "A1", qtd: 2 }, { sku: "B2", qtd: 1 },
//      { sku: "E5", qtd: 150 }, { sku: "C3", qtd: 1 }, { sku: "Z9", qtd: 1 }]
//     Para cada pedido:
//       - se o sku não existir no estoque (find), faça push em recusados
//         { sku, motivo: "inexistente" };
//       - se a qtd pedida for maior que a do estoque, push em recusados
//         { sku, motivo: "sem estoque" };
//       - senão, push em carrinho { nome, qtd, subtotal }.
//     Ao final, exiba carrinho e recusados.



// const estoque = [

//     { sku: "A1", nome: "Camisa", preco: 80, qtd: 10, tags: ["roupa", "verao"] },
//     { sku: "B2", nome: "Jaqueta", preco: 300, qtd: 0, tags: ["roupa", "inverno"] },
//     { sku: "C3", nome: "Tenis", preco: 250, qtd: 4, tags: ["calcado", "esporte"] },
//     { sku: "D4", nome: "Bone", preco: 60, qtd: 25, tags: ["acessorio", "verao"] },
//     { sku: "E5", nome: "Meia", preco: 20, qtd: 100, tags: ["roupa", "esporte"] },
// ];

// let pedidos = [{ sku: "A1", qtd: 2 }, { sku: "B2", qtd: 1 }, { sku: "E5", qtd: 150 }, { sku: "C3", qtd: 1 }, { sku: "Z9", qtd: 1 }]

// let carrinho = []

// let recusados = []

// pedidos.map((pedido) => {
//     const produtoEstoque = estoque.find((produtoEstoque) => pedido.sku === produtoEstoque.sku)

//     if (produtoEstoque === undefined) {
//         let obj = {
//             sku: pedido.sku,
//             motivo: "Produto inexistente"
//         }
//         recusados.push(obj)
//         return

//     }

//     if (pedido.qtd > produtoEstoque.qtd) {
//         let obj = {
//             sku: pedido.sku,
//             motivo: "sem estoque"
//         }
//         recusados.push(obj)
//         return
//     }

//     carrinho.push(produtoEstoque)

// })

// console.log(carrinho);
// console.log(recusados);

// filter com objetos

// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 },
//   { nome: "Teclado", preco: 150 }
// ];

// // Retorne apenas os produtos com preço maior que 100.
// let dados = produtos.filter((produto) => produto.preco > 100)
// console.log(dados);


// find com objetos

// const usuarios = [
//   { id: 1, nome: "Ana" },
//   { id: 2, nome: "Carlos" },
//   { id: 3, nome: "João" }
// ];

// // 👉 Encontre o usuário com id = 2.

// const usuario = usuarios.find((usuario) => usuario.id === 2)
// console.log(usuario);


// filter com múltiplas condições

// const usuarios = [
//   { nome: "Ana", idade: 20, ativo: true },
//   { nome: "Carlos", idade: 17, ativo: true },
//   { nome: "João", idade: 25, ativo: false }
// ];

// // 👉 Retorne apenas usuários maiores de 18 e ativos

// let dados = usuarios.filter((usuario) => usuario.ativo === true && usuario.idade > 18)
// console.log(dados);

