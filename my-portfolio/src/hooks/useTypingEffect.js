import { useEffect, useState } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

export default function useTypingEffect(
  words = [],
  { typingSpeed = 80, deletingSpeed = 45, pause = 1400 } = {}
) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return undefined;

    if (reducedMotion) {
      setText(words[0] || "");
      return undefined;
    }

    const current = words[index % words.length];
    const doneTyping = !deleting && text === current;
    const doneDeleting = deleting && text === "";

    let timeout;

    if (doneTyping) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (doneDeleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          const next = deleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1);
          setText(next);
        },
        deleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [
    words,
    index,
    text,
    deleting,
    typingSpeed,
    deletingSpeed,
    pause,
    reducedMotion,
  ]);

  return text;
}
