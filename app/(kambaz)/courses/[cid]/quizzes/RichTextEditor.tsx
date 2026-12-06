"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function RichTextEditor({
  id,
  value,
  onChange,
}: {
  id?: string;
  value: string;
  onChange: (html: string) => void;
}) {
  return (
    <ReactQuill
      id={id}
      theme="snow"
      value={value}
      onChange={onChange}
      className="mb-4 bg-white"
    />
  );
}
