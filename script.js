const campoNota1 = document.querySelector('#nota1');
const campoNota2 = document.querySelector('#nota2');
const botao = document.querySelector('#btn-calcular');
const textoResultado = document.querySelector('#resultado');

botao.addEventListener('click', function(){
	let n1 = Number(campoNota1.value);
	let n2 = Number(campoNota2.value);
	
	let media = (n1+n2)/2;
	
	if (media >= 7){
		textoResultado.innerText =`Média: ${media.toFixed(1)} - Aprovado!`;
		textoResultado.style.color = '#008000';
	}  else {
		textoResultado.innerText =`Média: ${media.toFixed(1)} - Reprovado!`;
		textoResultado.style.color = 'red';
	}
})