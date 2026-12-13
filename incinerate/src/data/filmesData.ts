import type { Filme } from '../types/filmes'
import imagem from '../assets/posters/carrossel.png'
import starwarsC from '../assets/carrosseis/starwarsCarrossel.png'
import starwarsP from '../assets/posters/starwarsPoster.jpg'
import cidadededeusC from '../assets/carrosseis/cidadededeusCarrossel.webp'
import cidadededeusP from '../assets/posters/cidadededeusPoster.jpg'
import harrypotterC from '../assets/carrosseis/harrypotterCarrossel.jpg'
import harrypotterP from '../assets/posters/harrypotterPoster.jpg'
import eusouorockyP from '../assets/posters/eusouorockyPoster.jpg'
import senhordosaneisP from '../assets/posters/senhordosaneisPoster.jpg'
import aodisseiaP from '../assets/posters/aodisseiaPoster.jpg'
import closeP from '../assets/posters/closePoster.jpg'
import mechamepeloseunomeP from '../assets/posters/mechamepeloseunomePoster.jpg'

export const filmes: Filme[] = [
    {
        id: 1,
        titulo: 'Star Wars: império contra-ataca',
        diretor: 'George Lucas',
        ano: 1980,
        genero: 'Fantasy',
        sinopse: 'Depois que o Império domina a Aliança Rebelde, Luke Skywalker começa a treinar com o Mestre Jedi Yoda, enquanto Darth Vader e o caçador de recompensas Boba Fett perseguem seus amigos pela galáxia.',
        poster: starwarsP,
        carrossel: starwarsC,
        aprovacao: '95%'
    },
    {
        id: 2,
        titulo: 'Cidade de Deus',
        diretor: 'Fernando Meirelles',
        ano: 2002,
        genero: 'Drama',
        sinopse: 'Dadinho (Douglas Silva) e Buscapé são grandes amigos, que cresceram juntos imersos em um universo de muita violência. Na Cidade de Deus, favela carioca conhecida por ser um dos locais mais violentos do Rio de Janeiro, os caminhos das duas crianças divergem, quando um se esforça para se tornar um fotógrafo e o outro o chefe do tráfico.',
        poster: cidadededeusP,
        carrossel: cidadededeusC,
        aprovacao: '88%'
    },
    {
        id: 3,
        titulo: 'Harry Potter e a pedra filosofal',
        diretor: 'Chris Colombus',
        ano: 2001,
        genero: 'Fantasy',
        sinopse: 'Harry Potter (Daniel Radcliffe) é um garoto órfão de 10 anos que vive infeliz com seus tios, os Dursley. Até que, repentinamente, ele recebe uma carta contendo um convite para ingressar em Hogwarts, uma famosa escola especializada em formar jovens bruxos.',
        poster: harrypotterP,
        carrossel: harrypotterC,
        aprovacao: '76%'
    },
    {
        id: 4,
        titulo: 'Eu sou o Rocky',
        diretor: 'Peter Farrelly',
        ano: 2026,
        genero: 'Drama',
        sinopse: 'Eu Sou o Rocky narra como Sylvester Stallone apostou em si mesmo para interpretar o papel-título de destaque em Rocky.',
        poster: eusouorockyP,
        carrossel: imagem,
        aprovacao: '93%'
    },
    {
        id: 5,
        titulo: 'Senhor dos anéis',
        diretor: 'Peter Jackson',
        ano: 2002,
        genero: 'Fantasy',
        sinopse: 'Numa terra fantástica e única, chamada Terra-Média, um hobbit (seres de estatura entre 80 cm e 1,20 m, com pés peludos e bochechas um pouco avermelhadas) recebe de presente de seu tio o Um Anel, um anel mágico e maligno que precisa ser destruído antes que caia nas mãos do mal.',
        poster: senhordosaneisP,
        carrossel: imagem,
        aprovacao: '94%'
    },
    {
        id: 6,
        titulo: 'A Odisseia',
        diretor: 'Christopher Nolan',
        ano: 2026,
        genero: 'Fantasy',
        sinopse: 'Após o fim da Guerra de Troia, o herói grego Odisseu (Matt Damon) inicia uma longa, perigosa e mítica jornada de volta para sua casa em Ítaca.',
        poster: aodisseiaP,
        carrossel: imagem,
        aprovacao: '90%'
    },
    {
        id: 7,
        titulo: 'Close',
        diretor: 'Lukas Dhont',
        ano: 2023,
        genero: 'Drama',
        sinopse: 'Em Close, seguimos a história de dois super próximos, Leo e Rémi, ambos com 13 anos, acabam tendo a amizade interrompida.',
        poster: closeP,
        carrossel: imagem,
        aprovacao: '83%'
    },
    {
        id: 8,
        titulo: 'Me chame pelo seu nome',
        diretor: 'Luca Guadagnino',
        ano: 2017,
        genero: 'Drama',
        sinopse: 'O jovem Elio está enfrentando outro verão preguiçoso na casa de seus pais na bela e lânguida paisagem italiana. Mas tudo muda com a chegada de Oliver, um acadêmico que veio ajudar a pesquisa de seu pai.',
        poster: mechamepeloseunomeP,
        carrossel: imagem,
        aprovacao: '79%'
    }
]