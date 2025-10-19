class Atleta {
  constructor(name, age, weight, height, grades) {
    this.nome = name;
    this.idade = age;
    this.peso = weight;
    this.tamanho = height;
    this.notas = grades;
    this.imc = null;
    this.mediaValida= this.calculaMediaValida(); // calcula ao instanciar
  }

  calculaCategoria() {
    switch (true) {
      case this.idade >= 9 && this.idade <= 11:
        this.categoria="Infantil"
        break;
      case this.idade >= 12 && this.idade <= 13:
         this.categoria="Juvenil"
        break;
      case this.idade >= 14 && this.idade <= 15:
         this.categoria="Intermediario"
        break;
      case this.idade >= 16 && this.idade <= 30:
        this.categoria="Adulto"
        break;
      case this.idade > 30:
        this.categoria="Sem categoria Definida"
        break;
      default:
        console.log("Idade inválida");
    }
  }

  calculaIMC() {
    this.imc = this.peso / (this.tamanho * this.tamanho);
    return this.imc;
  }

ordenarValores(valores) {
  if (Array.isArray(valores)) {
    return [...valores].sort((a, b) => a - b);
  } else {
    console.log("Você só pode ordenar arrays");
    return [];
  }
}
filtrarNotas(notasOrdenadas) {
  if (Array.isArray(notasOrdenadas) && notasOrdenadas.length > 2) {
    return notasOrdenadas.slice(1, -1); 
  } else {
    console.log("Notas insuficientes para filtrar.");
    return [];
  }
}

  calculaMediaValida() {
    let valorTotal=0;
    let contador=0;
    const notasOrdenadas = this.ordenarValores(this.notas);
    const notasFiltradas = this.filtrarNotas(notasOrdenadas);
    notasFiltradas.forEach(function(e){
        valorTotal+=e;
        contador++
    })
    return valorTotal/contador;
  }
  obtemNomeAtleta(){
    return console.log("Nome:"+this.nome);
  }
obtemIdadeAtleta(){
     return console.log("Idade:"+this.idade);}
obtemPesoAtleta(){
  return console.log("Peso:"+this.peso);
}
obtemNotasAtleta(){
   return console.log("Notas:"+this.notas);
  }
obtemCategoria(){
  return console.log(`A Categoria do atleta é : ${this.categoria}`);
};
obtemIMC(){
  if(this.imc != null){
    return console.log("IMC: "+this.imc)
  }
  else{
    return console.log("voce precisa calcular um IMC antes,chame o metodo calcular IMC");
  }
};
obtemMediaValida(){
  return console.log("Media Valida "+this.mediaValida);
};
}
let rafael = new Atleta("Cesar Abascal",30,80,1.7,[10,9.34,8.42,10,7.88]);
rafael.calculaCategoria();
rafael.calculaIMC();
rafael.calculaMediaValida();
rafael.obtemNomeAtleta();
rafael.obtemIdadeAtleta();
rafael.obtemPesoAtleta();
console.log("Altura:"+rafael.tamanho);
rafael.obtemNotasAtleta();
rafael.obtemCategoria();
rafael.obtemIMC();
rafael.obtemMediaValida();


