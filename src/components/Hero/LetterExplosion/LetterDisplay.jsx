export default function LetterDisplay({ word }) {
  return (
    <span aria-hidden="true" className="inline-flex whitespace-nowrap">
      {word.split("").map((char, i) => (
        <span key={i} className="letter inline-block will-change-transform">
          {char}
        </span>
      ))}
    </span>
  );
}
