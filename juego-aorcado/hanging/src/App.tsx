import { useEffect, useState } from 'react';
import './App.css'
import HangImage from './components/HangImage';
import { letters } from './helpers/letters';
import { getRandomWord } from './helpers/getRandomWord';

function App() {

  const [word, setWord] = useState(getRandomWord());
  const [hiddenWord, setHiddenWord] = useState("_ ".repeat(word.length));
  const [attempts, setAttempts] = useState(0);
  const [lose, setLose] = useState(false);
  const [won, setWon] = useState(false);

  useEffect(()=>{
    if(attempts>=9){
      setLose(true);
    }
  },[attempts]);


  useEffect(()=>{
    const currentHiddenWord = hiddenWord.split(' ').join('');
    if(currentHiddenWord===word){
      setWon(true);
    }
  }, [hiddenWord])


  const handleCheckLetter = (letter:string)=>{
    if(lose) return;
    if(won) return;

    if(!word.includes(letter)){
      setAttempts(Math.min(attempts + 1,9));
      return;
    }

    const hiddenWordArray = hiddenWord.split(' ');

    for(let i =0; i<word.length;i++){
      if(word[i]===letter){
        hiddenWordArray[i]=letter;
      }
    }
    setHiddenWord(hiddenWordArray.join(' '));


  }

  const newGame =()=>{
    const newWord = getRandomWord();
    setWord(newWord);
    setHiddenWord("_ ".repeat(newWord.length));
    setAttempts(0);
    setLose(false);
    setWon(false);
  }

  return (
    <>
      {/* Imágenes */}
      <HangImage imageNumber={attempts} />

      {/* Palabra oculta */}
      <h3>{hiddenWord}</h3>

      {/* Mensaje si perdio */}
      {lose ? <h2>Perdió {word}</h2> : ""}
      {/* Mensaje si ganó */}
      {won ? <h2>Felicidades, usted ganó</h2> : ""}

      {/* Contador de intentors */}
      <h3>Intentos: {attempts}</h3>

      {/* Botones de Letras */}
      {letters.map((letter) => (
        <button onClick={() => handleCheckLetter(letter)} key={letter}>
          {letter}
        </button>
      ))}
      <br />
      <button onClick={newGame}>¿Jugar de Nuevo?</button>
    </>
  );
}

export default App
