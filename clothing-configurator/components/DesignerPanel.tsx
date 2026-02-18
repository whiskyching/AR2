'use client';

import { useState, useCallback } from 'react';
import { Plus, Type, Image as ImageIcon, Trash2 } from 'lucide-react';
import type { DesignElement } from '@/lib/types';

interface DesignerPanelProps {
  design: DesignElement[];
  onDesignChange: (design: DesignElement[]) => void;
}

export function DesignerPanel({ design, onDesignChange }: DesignerPanelProps) {
  const [textInput, setTextInput] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const addText = useCallback(() => {
    if (!textInput.trim()) return;
    const newEl: DesignElement = {
      id: `el-${Date.now()}`,
      type: 'text',
      content: textInput.trim(),
      x: 0.1,
      y: 0.1,
      width: 0.8,
      height: 0.3,
      rotation: 0,
      color: '#1a1a1a',
      fontSize: 24,
    };
    onDesignChange([...design, newEl]);
    setTextInput('');
  }, [textInput, design, onDesignChange]);

  const addImage = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        const newEl: DesignElement = {
          id: `el-${Date.now()}`,
          type: 'image',
          content: dataUrl,
          x: 0.1,
          y: 0.1,
          width: 0.8,
          height: 0.6,
          rotation: 0,
        };
        onDesignChange([...design, newEl]);
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    },
    [design, onDesignChange]
  );

  const removeElement = useCallback(
    (id: string) => {
      onDesignChange(design.filter((el) => el.id !== id));
      setSelectedId(null);
    },
    [design, onDesignChange]
  );

  const updateElement = useCallback(
    (id: string, updates: Partial<DesignElement>) => {
      onDesignChange(
        design.map((el) => (el.id === id ? { ...el, ...updates } : el))
      );
    },
    [design, onDesignChange]
  );

  return (
    <div className="space-y-6 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
      <h3 className="font-semibold text-lg">加入設計元素</h3>

      <div className="flex gap-2">
        <input
          type="text"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addText()}
          placeholder="輸入文字（例如：公司名稱、標語）"
          className="flex-1 rounded-lg border border-stone-300 px-4 py-2 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
        />
        <button
          onClick={addText}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-white hover:bg-amber-600"
        >
          <Type className="h-4 w-4" />
          加入
        </button>
      </div>

      <div>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-stone-300 py-4 transition hover:border-amber-500 hover:bg-amber-50/50">
          <ImageIcon className="h-5 w-5 text-stone-500" />
          <span>上傳圖片（PNG、JPG、SVG）</span>
          <input
            type="file"
            accept="image/*"
            onChange={addImage}
            className="hidden"
          />
        </label>
      </div>

      {design.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-stone-600">設計元素</h4>
          {design.map((el) => (
            <div
              key={el.id}
              onClick={() => setSelectedId(selectedId === el.id ? null : el.id)}
              className={`flex items-center justify-between rounded-lg border p-3 ${
                selectedId === el.id
                  ? 'border-amber-500 bg-amber-50'
                  : 'border-stone-200'
              }`}
            >
              <div className="min-w-0 flex-1">
                {el.type === 'text' ? (
                  <p className="truncate font-medium">{el.content}</p>
                ) : (
                  <p className="truncate text-sm text-stone-500">圖片</p>
                )}
              </div>
              {el.type === 'text' && (
                <input
                  type="number"
                  value={el.fontSize || 24}
                  onChange={(e) =>
                    updateElement(el.id, {
                      fontSize: parseInt(e.target.value) || 24,
                    })
                  }
                  onClick={(e) => e.stopPropagation()}
                  className="mr-2 w-16 rounded border px-2 py-1 text-sm"
                />
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeElement(el.id);
                }}
                className="rounded p-1 text-red-500 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-stone-500">
        提示：刺繡建議使用簡潔的線條與文字，複雜圖案可能需額外報價。
      </p>
    </div>
  );
}
