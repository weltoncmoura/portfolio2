const projetos = [
  {
    nome: "Portfólio HTML",
    descricao: "Primeira versão do meu portfólio.",
    link: "https://github.com/seuusuario/portfolio-html"
  },
  {
    nome: "Site Responsivo",
    descricao: "Exemplo de site com CSS Grid.",
    link: "https://github.com/seuusuario/site-responsivo"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.classList.add("projeto");
  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank">Ver projeto</a>
  `;
  lista.appendChild(div);
});