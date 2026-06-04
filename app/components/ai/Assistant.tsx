"use client";

import { useState } from "react";
import ChatButton from "./chatbutton";
import ChatModal from "./chatmodal";
export default function Assistant() {
  const [isOpen, setIsOpen] =
    useState(false);

  return (
    <>
      <ChatButton
        onClick={() => setIsOpen(true)}
      />

      <ChatModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}