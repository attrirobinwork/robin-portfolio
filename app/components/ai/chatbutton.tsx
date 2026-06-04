"use client";

import { MessageCircle } from "lucide-react";

interface Props {
  onClick: () => void;
}

export default function ChatButton({
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        items-center
        gap-3
        px-5
        py-4
        rounded-full
        bg-white
        text-black
        font-medium
        shadow-xl
      "
    >
      <MessageCircle size={20} />
      Ask Me
    </button>
  );
}