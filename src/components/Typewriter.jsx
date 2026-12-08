import { useEffect, useState } from 'react';

export default function Typewriter({
  words = [],
  typeSpeed = 70,
  deleteSpeed = 45,
  delaySpeed = 1800,
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setWordIndex(0);
    setText('');
    setIsDeleting(false);
  }, [words]);

  useEffect(() => {
    if (!words.length) return;
    const currentWord = words[wordIndex % words.length];

    let timer;
    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delaySpeed);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, text.length - 1)
        : currentWord.slice(0, text.length + 1);
      timer = setTimeout(
        () => setText(nextText),
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, delaySpeed]);

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <span className="ml-0.5 inline-block w-[2px] h-[1.1em] bg-primary animate-pulse" />
    </span>
  );
}
