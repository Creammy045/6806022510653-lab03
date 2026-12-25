// ฟอร์มเพิ่มอุปกรณ์
//
// CP3
//   - เขียน interface AddFormProps ที่มี onAdd: (name: string) => boolean
//   - useState เก็บชื่อที่กำลังพิมพ์
//   - <input> ใส่ทั้ง value และ onChange
//   - <form onSubmit={...}> เรียก e.preventDefault() ก่อน แล้วเรียก onAdd(name)
//     ได้ true (เพิ่มสำเร็จ) จึงล้างช่อง
//   - ปุ่มส่งฟอร์มชื่อ "เพิ่ม"

import { useState } from "react";
import type { FormEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = name.trim();

    // ตรวจสอบชื่อว่าง
    if (!trimmedName) {
      setMessage("กรุณากรอกชื่ออุปกรณ์");
      return;
    }

    // เพิ่มอุปกรณ์
    const success = onAdd(trimmedName);

    if (success) {
      setName("");
      setMessage("");
    } else {
      setMessage("ไม่สามารถเพิ่มอุปกรณ์ได้");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ชื่ออุปกรณ์"
      />

      <button type="submit">เพิ่ม</button>

      {message && <p role="alert">{message}</p>}
    </form>
  );
}

