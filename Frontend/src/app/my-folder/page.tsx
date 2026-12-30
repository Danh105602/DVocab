"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Sparkles, Plus, ChevronRight } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { useDVocab } from "@/context/DVocabContext";
import { deckUrl } from "@/lib/routes";

export default function MyFolderPage() {
  const { allDecks, setShowCreateDeck, setShowSmartImport } = useDVocab();

  const myCustomDecks = useMemo(
    () => allDecks.filter((d) => d.visibility !== "Official"),
    [allDecks]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#7aa2f7]">Thư mục của bạn</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Các bộ từ vựng bạn tự biên soạn hoặc sao chép về để học riêng.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSmartImport(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#243451] hover:bg-[#3b66f5] border border-[#3d5b8c] text-[#93b8fa] hover:text-white text-sm font-semibold cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Nhập thông minh (Đoạn văn / CSV)
          </button>
          <button
            type="button"
            onClick={() => setShowCreateDeck(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Tạo bộ từ mới
          </button>
        </div>
      </div>

      {myCustomDecks.length === 0 ? (
        <div className="p-10 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center space-y-3">
          <p className="text-zinc-300 font-medium">Bạn chưa có bộ từ cá nhân nào.</p>
          <p className="text-xs text-zinc-400">
            Nhấn &quot;Tạo bộ từ mới&quot; hoặc vào một bộ từ chính thức rồi bấm &quot;Lưu vào thư mục&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {myCustomDecks.map((d) => (
            <Link
              key={d.id}
              href={deckUrl(d.languageCode, d.id)}
              className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <FlagIcon code={d.languageCode} />
                <div>
                  <div className="font-bold text-white text-sm">{d.title}</div>
                  <div className="text-xs text-zinc-400">
                    {d.levelTag} · {d.wordCount} thẻ
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
