
let usuario = "";
let saldo = 300;

const jogos = JSON.parse(localStorage.getItem("jogos")) || [];

function salvarJogos(){
  localStorage.setItem("jogos", JSON.stringify(jogos));
}

function login(){

  const nome = document.getElementById("usuario").value;

  if(nome.trim() === ""){
    alert("Digite seu nome");
    return;
  }

  usuario = nome;
  alert("Bem-vindo " + nome);

  atualizarRanking();
}

function liberarAdmin(){

  const senha = document.getElementById("senhaAdmin").value;

  if(senha === "wm123"){
    document.getElementById("painel").style.display = "block";
    alert("Painel liberado");
  }else{
    alert("Senha incorreta");
  }
}

function criarJogo(){

  const time1 = document.getElementById("time1").value;
  const time2 = document.getElementById("time2").value;
  const data = document.getElementById("dataJogo").value;

  if(!time1 || !time2){
    alert("Preencha os times");
    return;
  }

  jogos.push({
    time1,
    time2,
    data
  });

  salvarJogos();
  renderJogos();

  alert("Confronto criado");
}

function renderJogos(){

  const jogosDiv = document.getElementById("jogos");

  jogosDiv.innerHTML = "";

  jogos.forEach((jogo, index)=>{

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${jogo.time1} x ${jogo.time2}</h3>

      <p>📅 ${jogo.data || "Sem data"}</p>

      <div class="mercados">
        <button onclick="apostar('${jogo.time1} vence')">Vitória ${jogo.time1}</button>

        <button onclick="apostar('Empate')">Empate</button>

        <button onclick="apostar('${jogo.time2} vence')">Vitória ${jogo.time2}</button>

        <button onclick="apostar('Ambos marcam')">Ambos marcam</button>

        <button onclick="apostar('Mais de 2.5 gols')">+2.5 gols</button>

        <button onclick="apostar('Menos de 2.5 gols')">-2.5 gols</button>
      </div>
    `;

    jogosDiv.appendChild(card);
  });
}

function apostar(aposta){

  if(usuario === ""){
    alert("Faça login primeiro");
    return;
  }

  if(saldo < 10){
    alert("Saldo insuficiente");
    return;
  }

  saldo -= 10;

  document.getElementById("saldo").innerText = saldo;

  const item = document.createElement("li");

  item.innerHTML = `${usuario} apostou em <strong>${aposta}</strong>`;

  document.getElementById("historico").prepend(item);

  atualizarRanking();
}

function atualizarRanking(){

  const ranking = document.getElementById("ranking");

  ranking.innerHTML = "";

  const jogadores = [
    {nome: usuario || "Você", moedas: saldo},
    {nome:"Jogador X", moedas:260},
    {nome:"Jogador Y", moedas:220}
  ];

  jogadores.sort((a,b)=>b.moedas-a.moedas);

  jogadores.forEach(j=>{

    const li = document.createElement("li");

    li.innerHTML = `${j.nome} - ${j.moedas} moedas`;

    ranking.appendChild(li);
  });
}

function atualizarPlacar(){

  const placar = document.getElementById("placarInput").value;

  const div = document.createElement("div");

  div.className = "placar-box";

  div.innerHTML = "⚽ " + placar;

  document.getElementById("placares").prepend(div);
}

renderJogos();
atualizarRanking();
