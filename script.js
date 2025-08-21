// 1. Criar Lista de Compras combinando dois arrays
function criarListaCompras() {
  const frutas = ["banana", "maçã", "uva"];
  const laticinios = ["leite", "queijo"];
  const lista = [...frutas, ...laticinios];
  exibir(`🛒 Lista de compras: ${lista.join(", ")}`);
}

// 2. Atualizar Perfil de Usuário
function atualizarUsuario() {
  const usuario = {
    nome: document.getElementById("usuarioNome").value,
    email: document.getElementById("usuarioEmail").value
  };
  const usuarioAtualizado = { ...usuario, status: "ativo" };
  exibir(`👤 Perfil atualizado: ${JSON.stringify(usuarioAtualizado, null, 2)}`);
}

// 3. Lista de convidados usando argumentos variáveis
function listarConvidados() {
  const convidadosStr = document.getElementById("nomesConvidados").value;
  const convidados = convidadosStr.split(",").map(n => n.trim());
  mostrarConvidados(...convidados);
}

function mostrarConvidados(...nomes) {
  const lista = nomes.map((nome, i) => `${i + 1}. ${nome}`).join("\n");
  exibir(`🎉 Lista de convidados:\n${lista}`);
}

// 4. Clonar array de músicas e modificar sem alterar o original
function clonarMusicas() {
  const musicasOriginais = ["Samba", "Rock", "Jazz"];
  const musicasCopia = [...musicasOriginais];
  musicasCopia[1] = "MPB";
  const resultado = `🎵 Original: ${musicasOriginais.join(", ")}\n🎶 Copia: ${musicasCopia.join(", ")}`;
  exibir(resultado);
}

// 5. Mesclar objetos de filme
function mesclarFilmes() {
  const filmeBasico = {
    titulo: document.getElementById("filmeTitulo").value,
    diretor: document.getElementById("filmeDiretor").value
  };
  const complemento = {
    ano: document.getElementById("filmeAno").value,
    genero: document.getElementById("filmeGenero").value
  };
  const filmeCompleto = { ...filmeBasico, ...complemento };
  exibir(`🎬 Filme completo:\n${JSON.stringify(filmeCompleto, null, 2)}`);
}

// 6. Criar menu de restaurante com spread
function criarMenu() {
  const entradas = ["Sopa", "Salada"];
  const pratos = ["Bife", "Peixe"];
  const sobremesas = ["Pudim", "Sorvete"];
  const menu = [...entradas, ...pratos, ...sobremesas];
  exibir(`🍽️ Menu completo: ${menu.join(", ")}`);
}

// Função utilitária
function exibir(msg) {
  document.getElementById("saida").textContent = msg;
}
