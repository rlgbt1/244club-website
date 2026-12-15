type Copy = [english: string, portuguese: string]
type Photo = [file: string, english: string, portuguese: string]
export type ClubEvent = {
  id: string
  date: string
  city: Copy
  title: Copy
  description: Copy
  photos: Photo[]
  film?: 'ambassador' | 'games'
}
const london: Copy = ['London', 'Londres']
export const events: ClubEvent[] = [
  {
    id: 'consulate', date: '2026-11-11', city: london, film: 'ambassador',
    title: ['An evening at the Consulate General of Angola', 'Uma noite no Consulado Geral de Angola'],
    description: ['The Consulate General of Angola in London welcomed 244 Club for an evening with Ambassador José Patrício. A milestone for a community started by students.', 'O Consulado Geral de Angola em Londres recebeu o 244 Club para uma noite com o Embaixador José Patrício. Um marco para uma comunidade criada por estudantes.'],
    photos: [
      ['group', 'The community gathers around the Ambassador', 'A comunidade reúne-se com o Embaixador'],
      ['team', 'The 244 Club team with the Ambassador and hosts', 'A equipa do 244 Club com o Embaixador e os anfitriões'],
      ['speech', 'The Ambassador addresses the guests', 'O Embaixador dirige-se aos convidados'],
      ['audience', 'Guests listening during the reception', 'Convidados atentos durante a recepção'],
      ['guests', 'Three guests pose together', 'Três convidadas posam para uma fotografia'],
    ],
  },
  {
    id: 'halloween', date: '2026-10-30', city: london,
    title: ['244 Halloween Party', 'Festa de Halloween do 244'],
    description: ['We swapped sportswear for costumes at 244 Fright Night in South Kensington, 17A Harrington Road.', 'Trocámos a roupa de desporto por disfarces na 244 Fright Night em South Kensington, no número 17A da Harrington Road.'],
    photos: [['fright', 'Red and black Fright Night party flyer', 'Cartaz vermelho e preto da festa Fright Night']],
  },
  {
    id: 'back-to-school', date: '2026-10-10', city: london, film: 'games',
    title: ['Back to School', 'Back to School'],
    description: ['New and returning students kicked off the academic year in the sports hall with dodgeball and team games.', 'Estudantes novos e veteranos deram início ao ano lectivo no pavilhão desportivo com jogos de equipa e bola ao caçador (dodgeball).'],
    photos: [
      ['games', 'Students lining up in the sports hall', 'Estudantes em fila no pavilhão desportivo'],
      ['players', 'Teammates beside the court', 'Colegas de equipa junto ao campo'],
      ['cap', 'A participant shows a yellow cap', 'Um participante mostra um boné amarelo'],
      ['sports', 'Green sports day flyer', 'Cartaz verde do encontro desportivo'],
    ],
  },
  {
    id: 'lisbon', date: '2026-08', city: ['Lisbon', 'Lisboa'],
    title: ['244 Sip & Connect: Lisbon Edition', '244 Sip & Connect: Edição de Lisboa'],
    description: ['Our first event outside the UK brought the community together in Portugal for an evening of introductions and conversation.', 'O nosso primeiro encontro fora do Reino Unido reuniu a comunidade em Portugal para uma noite de apresentações e conversas.'],
    photos: [
      ['lisbon', 'Guests gather for a group photograph', 'Convidados juntos para a fotografia de grupo'],
      ['chairs', 'Guests talking in the lounge', 'Convidados à conversa na sala'],
      ['talk', 'Members meeting over drinks', 'Membros à conversa com bebidas'],
      ['crowd', 'A full room at the reception', 'Sala cheia durante a recepção'],
      ['wall', 'The club logo projected on the wall', 'O logótipo do clube projectado na parede'],
    ],
  },
  {
    id: 'london', date: '2026-05-16', city: london,
    title: ['244 Sip & Connect: London Edition', '244 Sip & Connect: Edição de Londres'],
    description: ['Students and young professionals met by the Thames for a networking evening at All Bar One, Butler’s Wharf.', 'Estudantes e jovens profissionais juntaram-se à beira do Tamisa para uma noite de networking no All Bar One, Butler’s Wharf.'],
    photos: [
      ['london', 'Club members posing beside the Thames', 'Membros do clube junto ao Tamisa'],
      ['sign', 'Handwritten welcome sign', 'Mensagem de boas-vindas escrita à mão'],
      ['bridge', 'Night view of the riverside', 'Vista nocturna à beira-rio'],
      ['londonflyer', 'Invitation to the networking evening', 'Convite para a noite de networking'],
    ],
  },
  {
    id: 'first', date: '2026-03-07', city: london,
    title: ['The first event', 'O primeiro encontro'],
    description: ['The day our WhatsApp group met in person. For many of us, it was the first time we could put a face to a name.', 'O dia em que o nosso grupo de WhatsApp se encontrou ao vivo. Para muitos de nós, foi a primeira vez que associámos um rosto a um nome.'],
    photos: [
      ['first', 'Members posing together at the first gathering', 'Membros reunidos para a primeira fotografia de grupo'],
      ['cards', 'Printed cards laid out on the table', 'Cartões impressos sobre a mesa'],
      ['welcome', 'A guest receives a card', 'Um convidado recebe um cartão'],
    ],
  },
]
