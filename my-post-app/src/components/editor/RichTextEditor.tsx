"use client";

import dynamic from "next/dynamic";

type Props = {
  value: string;
  onChange: (val: string) => void;
};

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function RichTextEditor({ value, onChange }: Props) {
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["blockquote", "code-block"],
      [{ align: [] }],
      ["link", "image"],
      ["clean"],
    ],
  };

  return (
    <div className="rounded border">
      <ReactQuill value={value} onChange={onChange} modules={modules} theme="snow" />
    </div>
  );
}
