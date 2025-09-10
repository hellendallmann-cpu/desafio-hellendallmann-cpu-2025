class AbrigoAnimais {
  constructor() {
    this.ANIMAIS_DATA = {
      rexcão: { nomeOriginal: 'Rexcão', tipo: 'cao', brinquedos: ['RATO', 'BOLA'] },
      mimigato: { nomeOriginal: 'Mimigato', tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      fofogato: { nomeOriginal: 'Fofogato', tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      zerogato: { nomeOriginal: 'Zerogato', tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      bolacão: { nomeOriginal: 'Bolacão', tipo: 'cao', brinquedos: ['CAIXA', 'NOVELO'] },
      bebecão: { nomeOriginal: 'Bebecão', tipo: 'cao', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      locojabuti: { nomeOriginal: 'Locojabuti', tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    this.BRINQUEDOS_VALIDOS = new Set(
      Object.values(this.ANIMAIS_DATA).flatMap(animal => animal.brinquedos)
    );
  }

  _isSubsequence(brinquedosPessoa, brinquedosAnimal) {
    let i = 0;
    let j = 0;

    while (i < brinquedosAnimal.length && j < brinquedosPessoa.length) {
      if (brinquedosAnimal[i] === brinquedosPessoa[j]) {
        i++;
      }
      j++;
    }
    return i === brinquedosAnimal.length;
  }

  _validaEntradas(listaAnimais, brinquedosP1, brinquedosP2) {
    const animaisVistos = new Set();
    for (const nome of listaAnimais) {
      const nomeLower = nome.toLowerCase();

      const animalEncontrado = Object.values(this.ANIMAIS_DATA).find(
        dbAnimal => dbAnimal.nomeOriginal.toLowerCase().startsWith(nomeLower)
      );

      if (!animalEncontrado) {
        return { erro: 'Animal inválido' };
      }

      if (animaisVistos.has(nomeLower)) {
        return { erro: 'Animal inválido' };
      }
      animaisVistos.add(nomeLower);
    }

    const todosBrinquedos = [...brinquedosP1, ...brinquedosP2];
    for (const brinquedo of todosBrinquedos) {
      if (!this.BRINQUEDOS_VALIDOS.has(brinquedo)) {
        return { erro: 'Brinquedo inválido' };
      }
    }
    if (new Set(brinquedosP1).size !== brinquedosP1.length) {
      return { erro: 'Brinquedo inválido' };
    }
    if (new Set(brinquedosP2).size !== brinquedosP2.length) {
      return { erro: 'Brinquedo inválido' };
    }

    return null;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const listaBrinquedosP1 = (brinquedosPessoa1 || '').split(',').map(b => b.trim()).filter(b => b);
    const listaBrinquedosP2 = (brinquedosPessoa2 || '').split(',').map(b => b.trim()).filter(b => b);
    const listaAnimaisConsiderados = (ordemAnimais || '').split(',').map(a => a.trim()).filter(a => a);

    const erroValidacao = this._validaEntradas(listaAnimaisConsiderados, listaBrinquedosP1, listaBrinquedosP2);
    if (erroValidacao) {
      return erroValidacao;
    }

    const adocoesPessoa1 = [];
    const adocoesPessoa2 = [];
    const resultado = [];

    for (const nomeAnimal of listaAnimaisConsiderados) {
      const animal = Object.values(this.ANIMAIS_DATA).find(
        dbAnimal => dbAnimal.nomeOriginal.toLowerCase().startsWith(nomeAnimal.toLowerCase())
      );

      if (!animal) continue;

      let qualificaPessoa1 = false;
      let qualificaPessoa2 = false;

      if (adocoesPessoa1.length < 3) {
        if (animal.tipo === 'jabuti') {
          if (adocoesPessoa1.length > 0 && animal.brinquedos.every(b => listaBrinquedosP1.includes(b))) {
            qualificaPessoa1 = true;
          }
        } else {
          if (this._isSubsequence(listaBrinquedosP1, animal.brinquedos)) {
            qualificaPessoa1 = true;
          }
        }
      }

      if (adocoesPessoa2.length < 3) {
        if (animal.tipo === 'jabuti') {
          if (adocoesPessoa2.length > 0 && animal.brinquedos.every(b => listaBrinquedosP2.includes(b))) {
            qualificaPessoa2 = true;
          }
        } else {
          if (this._isSubsequence(listaBrinquedosP2, animal.brinquedos)) {
            qualificaPessoa2 = true;
          }
        }
      }

      const nomeEntrada = listaAnimaisConsiderados.find(n => n.toLowerCase() === nomeAnimal.toLowerCase()) || nomeAnimal;

      if (qualificaPessoa1 && qualificaPessoa2) {
        resultado.push(`${nomeEntrada} - abrigo`);
      } else if (qualificaPessoa1) {
        resultado.push(`${nomeEntrada} - pessoa 1`);
        adocoesPessoa1.push(nomeEntrada);
      } else if (qualificaPessoa2) {
        resultado.push(`${nomeEntrada} - pessoa 2`);
        adocoesPessoa2.push(nomeEntrada);
      } else {
        resultado.push(`${nomeEntrada} - abrigo`);
      }
    }

    resultado.sort();
    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };