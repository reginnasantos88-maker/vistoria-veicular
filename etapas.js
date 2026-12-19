const ETAPAS_VISTORIA = [
  {
    id: 1,
    titulo: 'Selfie com o Veículo na traseira mostrando rosto e placa',
    instrucao: 'Segure o celular EM PÉ e faça uma selfie pegando seu rosto, a frente do carro e a placa (ou use o botão Virar Câmera se outra pessoa for tirar).',
    tipo: 'foto',
    orientacao: 'vertical'
  },
  {
    id: 2,
    titulo: 'Frente Reta',
    instrucao: 'Fotografe a frente do veículo, bem de frente.',
    tipo: 'foto',
    orientacao: 'vertical'
  },
  {
    id: 3,
    titulo: 'Traseira Reta',
    instrucao: 'Fotografe a traseira do veículo, bem de frente.',
    tipo: 'foto',
    orientacao: 'vertical'
  },
  {
    id: 4,
    titulo: 'Lateral Direita completa com duas rodas',
    instrucao: 'Fotografe toda a lateral direita, incluindo as duas rodas.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 5,
    titulo: 'Lateral Esquerda completa com duas rodas',
    instrucao: 'Fotografe toda a lateral esquerda, incluindo as duas rodas.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 6,
    titulo: 'Diagonal Traseira Esquerda',
    instrucao: 'Fotografe o veículo pela diagonal traseira esquerda.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 7,
    titulo: 'Diagonal Traseira Direita',
    instrucao: 'Fotografe o veículo pela diagonal traseira direita.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 8,
    titulo: 'Diagonal Dianteira Direita',
    instrucao: 'Fotografe o veículo pela diagonal dianteira direita.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 9,
    titulo: 'Diagonal Dianteira Esquerda',
    instrucao: 'Fotografe o veículo pela diagonal dianteira esquerda.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 10,
    titulo: 'Capa Retrovisor Direito',
    instrucao: 'Fotografe de perto a capa do retrovisor direito.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 11,
    titulo: 'Capa Retrovisor Esquerdo',
    instrucao: 'Fotografe de perto a capa do retrovisor esquerdo.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 12,
    titulo: 'Espelho Retrovisor Direito',
    instrucao: 'Fotografe de perto o espelho do retrovisor direito.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 13,
    titulo: 'Espelho Retrovisor Esquerdo',
    instrucao: 'Fotografe de perto o espelho do retrovisor esquerdo.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 14,
    titulo: 'Para-brisa por Fora',
    instrucao: 'Fotografe o para-brisa pelo lado de fora.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 15,
    titulo: 'Vidro Traseiro por Fora',
    instrucao: 'Fotografe o vidro traseiro pelo lado de fora.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 16,
    titulo: 'Painel e Para-brisa por Dentro',
    instrucao: 'Fotografe o painel e o para-brisa pelo lado de dentro.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 17,
    titulo: 'Vidro Traseiro por Dentro',
    instrucao: 'Fotografe o vidro traseiro pelo lado de dentro.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 18,
    titulo: 'Quilometragem com painel aceso',
    instrucao: 'Ligue o painel e fotografe a quilometragem.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 19,
    titulo: 'Console Central e Câmbio',
    instrucao: 'Fotografe o console central e o câmbio.',
    tipo: 'foto',
    orientacao: 'vertical'
  },
  {
    id: 20,
    titulo: 'Estepe no Porta-malas',
    instrucao: 'Abra o porta-malas e fotografe o estepe.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 21,
    titulo: 'Número do Chassi bem próximo',
    instrucao: 'Fotografe o número do chassi bem de perto e com boa nitidez.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 22,
    titulo: 'Lanterna Traseira Esquerda',
    instrucao: 'Fotografe de perto a lanterna traseira esquerda.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 23,
    titulo: 'Lanterna Traseira Direita',
    instrucao: 'Fotografe de perto a lanterna traseira direita.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 24,
    titulo: 'Farol Direito com capô aberto',
    instrucao: 'Abra o capô e fotografe o farol direito.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 25,
    titulo: 'Farol Esquerdo com capô aberto',
    instrucao: 'Abra o capô e fotografe o farol esquerdo.',
    tipo: 'foto',
    orientacao: 'horizontal'
  },
  {
    id: 26,
    titulo: 'Motor Completo com capô aberto',
    instrucao: 'Abra o capô e fotografe todo o motor.',
    tipo: 'foto',
    orientacao: 'vertical'
  },
  {
    id: 27,
    titulo: 'Vídeo Completo da Vistoria',
    instrucao: 'Com o capô aberto e o carro ligado, filme a quilometragem. Saia do carro, afaste-se 1 metro e dê a volta pela lateral esquerda, traseira, lateral direita e frente. Aproxime-se do motor funcionando e termine filmando o chassi.',
    tipo: 'video',
    orientacao: 'vertical'
  }
];