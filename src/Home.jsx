import React, { useState } from "react";
import  "@fontsource/press-start-2p" ; 
const Home = () => {
  const personagensKOF2002 = [
    {
      id: 1,
      nome: "Iori Yagami",
      imagem: "/src/assets/personagens/Iori_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_Japan.webp",
      profile: "/src/assets/profile/50px-KOF2002_Iori_Face.png",
      altura: "1.82 m",
      peso: "76 kg",
    },
    {
      id: 2,
      nome: "Kula Diamond",
      imagem: "/src/assets/personagens/Kula_stance.gif",
      localNascimento: "",
      profile: "/src/assets/profile/50px-KOF2002_Kula_Face.png",
      altura: "1.69 m",
      peso: "48 kg",
    },
    {
      id: 3,
      nome: "Sie Kensou",
      imagem: "/src/assets/personagens/Kensou02_stance.gif",
      localNascimento: "/src/assets/pais/china.webp",
      profile: "/src/assets/profile/50px-KOF2002_Kensou_Face.png",
      altura: "1.72 m",
      peso: "61 kg",
    },
    {
      id: 4,
      nome: "Chang Koehan",
      imagem: "/src/assets/personagens/Chang02_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_South_Korea.webp",
      profile: "/src/assets/profile/50px-KOF2002_Chang_Face.png",
      altura: "2.42 m",
      peso: "303 kg",
    },
    {
      id: 5,
      nome: "Chin Gentsai",
      imagem: "/src/assets/personagens/Chin02_stance.gif",
      localNascimento: "/src/assets/pais/china.webp",
      profile: "/src/assets/profile/50px-KOF2002_Chin_Face.png",
      altura: "1.64 m",
      peso: "53 kg",
    },
    {
      id: 6,
      nome: "Choi Bounge",
      imagem: "/src/assets/personagens/Choi02_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_South_Korea.webp",
      profile: "/src/assets/profile/50px-KOF2002_Choi_Face.png",
      altura: "1.53 m",
      peso: "44 kg",
    },
    {
      id: 7,
      nome: "Benimaru Nikaido",
      imagem: "/src/assets/personagens/Benimaru02_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_Japan.webp",
      profile: "/src/assets/profile/50px-KOF2002_Benimaru_Face.png",
      altura: "1.80 m",
      peso: "63 kg",
    },
    {
      id: 8,
      nome: "Terry Bogard",
      imagem: "/src/assets/personagens/Terry_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_the_United_States.webp",
      profile: "/src/assets/profile/50px-KOF2002_Terry_Face.png",
      altura: "1.82 m",
      peso: "83 kg",
    },
    {
      id: 9,
      nome: "Seth",
      imagem: "/src/assets/personagens/Seth02_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_the_United_States.webp",
      profile: "/src/assets/profile/50px-KOF2002_Seth_Face.png",
      altura: "1.93 m",
      peso: "92 kg",
    },
    {
      id: 10,
      nome: "Mai Shiranui",
      imagem: "/src/assets/personagens/Mai_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_Japan.webp",
      profile: "/src/assets/profile/50px-KOF2002_Mai_Face.png",
      altura: "1.64 m",
      peso: "50 kg",
    },
    {
      id: 11,
      nome: "Clark Still",
      imagem: "/src/assets/personagens/Clark02_stance.gif",
      localNascimento: "/src/assets/pais/Flag_of_the_United_States.webp",
      profile: "/src/assets/profile/50px-KOF2002_Clark_Face.png",
      altura: "1.87 m",
      peso: "105 kg",
    },
    {
      id: 12,
      nome: "Leona Heidern",
      imagem: "/src/assets/personagens/Leona02_stance.gif",
      localNascimento: "",
      profile: "/src/assets/profile/50px-KOF2002_Leona_Face.png",
      altura: "1.76 m",
      peso: "66 kg",
    },
  ];

  const [personagemSelecionado, setPersonagemSelecionado] = useState(
    personagensKOF2002[0]
  );

  return (
    <div className="w-full h-screen items-center justify-start flex flex-col bg-blue-500">
        <img src="src/assets/Logo_King_of_Fighters.png" alt="" className="w-50 mt-5"/>
      <div className="flex m-5 md:w-4/5 xl:w-2/6 h-[400px]">
        <div className="md:w-3/5 xl:w-3/5 h-full flex items-center justify-center">
          <img
            src={personagemSelecionado.imagem}
            alt={personagemSelecionado.nome}
             className="object-contain max-h-full w-[90%]"
          />
        </div>

        <div className="md:w-1/2 xl:w-2/5 h-full flex flex-col items-start justify-center gap-3 p-5">
          <h2 className="text-3xl">{personagemSelecionado.nome}</h2>

          <div className="flex gap-2 items-center">
            <h3 className="bg-yellow-300 text-black p-1 rounded">
              Nacionalidade
            </h3>
            {personagemSelecionado.localNascimento ? (
              <img
                src={personagemSelecionado.localNascimento}
                alt="Local"
                className="h-6"
              />
            ) : (
              <span className="text-white">Desconhecido</span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <h3 className="bg-yellow-300 text-black p-1 rounded">Altura</h3>
            <h3>{personagemSelecionado.altura}</h3>
          </div>

          <div className="flex items-center gap-1">
            <h3 className="bg-yellow-300 text-black p-1 rounded">Peso</h3>
            <h3>{personagemSelecionado.peso}</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 bg-gray-800 p-3">
        {personagensKOF2002.map((personagem) => {
          return (
            <div className="bg-black w-30 hover:border-red-500 hover:border-5 rounded">
              <button
                onClick={() => setPersonagemSelecionado(personagem)}
                className="cursor-pointer"
              >
                <img
                  src={personagem.profile}
                  alt={personagem.nome}
                  className="w-30 h-auto object-cover"
                />
              </button>
            </div>
          );
        })}
      </div>
      
    </div>
  );
};

export default Home;

{
  /* <div className="bg-red-400 flex p-10 m-5">
        <img src="/src/assets/personagens/Iori_stance.gif" alt="" />
        <div className="flex flex-col bg-amber-600 items-start justify-start gap-3">
          <h2 className="text-3xl">Iori Yagami</h2>
          <div className="flex gap-2 items-center">
            <h3 className="bg-yellow-300 text-black p-1 rounded">
              Local de nascimento
            </h3>
            <img src="/src/assets/pais/Flag_of_Japan.webp" alt="" />
          </div>
          <div className="flex items-center gap-1">
            <h3 className="bg-yellow-300 text-black p-1 rounded">Altura</h3>
            <h3>182 cm</h3>
          </div>
          <div className="flex items-center gap-1">
            <h3 className="bg-yellow-300 text-black p-1 rounded">Peso</h3>
            <h3>79 kg</h3>
          </div>
        </div>
      </div> */
}
