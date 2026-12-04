// 便利贴正文：react-markdown + GFM（待办列表）+ 换行保留；不渲染原文里的 HTML。
// 每个块都带上它在原文里的起始行号和行数（data-line / data-lines）：勾待办、从某一行拉线都靠它定位。
// 指向同一块白板上元素的链接 [标题](/id) 是引用：点了让那张卡片闪动，连线也从这个链接画出去
import { createContext, createElement, useContext, useEffect, useRef, useState, type ComponentProps } from 'react';
import ReactMarkdown, { type Components, type ExtraProps } from 'react-markdown';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';
import { parseRef, refKey } from '@/shared/refs';
import type { NoteItem, PatchItem } from '@/shared/schema';
import type { PatchOpt } from '../../state/actions';
import { allTasksDone, continueTask, normalizeBareTasks, toggleTaskLine } from '@/shared/todo';
import { sharePath } from '../../api/client';
import { useMobile } from '../../lib/hooks';
import { jumpTo } from '../../state/stores';
import { Scroll } from '../../ui/Scroll';

const LineCtx = createContext<number | null>(null);
const ToggleCtx = createContext<((line: number, checked: boolean) => void) | null>(null);
/** 便利贴在哪块白板：引用只在这块白板里找 */
const BoardCtx = createContext('');

function TaskBox(props: ComponentProps<'input'>) {
  const line = useContext(LineCtx);
  const toggle = useContext(ToggleCtx);
  // 不渲染原文里的 HTML，所以这里的 input 只会是 GFM 待办的勾选框
  return (
    <input type="checkbox" checked={!!props.checked} disabled={!toggle || line === null}
      onChange={(e) => line !== null && toggle?.(line, e.target.checked)}
      onClick={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()} />
  );
}

const lineProps = (node: ExtraProps['node']) => {
  const pos = node?.position;
  return pos ? { 'data-line': pos.start.line - 1, 'data-lines': pos.end.line - pos.start.line + 1 } : {};
};
const block = (tag: string) => ({ node, ...p }: ExtraProps & Record<string, unknown>) => createElement(tag, { ...p, ...lineProps(node) });

function Link({ href, children, ...p }: ComponentProps<'a'>) {
  const boardId = useContext(BoardCtx);
  const ref = href ? parseRef(href) : null;
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();
  if (!ref) return <a {...p} href={href} target="_blank" rel="noopener noreferrer" onClick={stop} onDoubleClick={stop}>{children}</a>;
  return (
    // 地址写成分享链接：按着 Ctrl/Cmd 点、中键点，浏览器在新标签页打开它
    <a {...p} href={sharePath(boardId, ref.id)} className="ref" data-ref={refKey(ref)} onDoubleClick={stop} onClick={(e) => {
      e.stopPropagation();
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      // 只让目标闪，不压暗画面：要看的正是这张便利贴和它连着的卡片
      jumpTo(boardId, ref.id, false);
    }}>{children}</a>
  );
}

const components: Components = {
  a: ({ node: _n, ...p }) => <Link {...p} />,
  li: ({ node, children, ...p }) => (
    <li {...p} {...lineProps(node)}>
      <LineCtx.Provider value={node?.position ? node.position.start.line - 1 : null}>{children}</LineCtx.Provider>
    </li>
  ),
  input: ({ node: _n, ...p }) => <TaskBox {...p} />,
  ...Object.fromEntries(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre', 'tr'].map((t) => [t, block(t)])),
};

export function Markdown({ text, boardId, onToggle }: { text: string; boardId: string; onToggle?: (line: number, checked: boolean) => void }) {
  if (!text.trim()) return <p className="placeholder">空白便利贴，双击写点什么</p>;
  return (
    <BoardCtx.Provider value={boardId}>
      <ToggleCtx.Provider value={onToggle ?? null}>
        <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]} components={components}>{normalizeBareTasks(text)}</ReactMarkdown>
      </ToggleCtx.Provider>
    </BoardCtx.Provider>
  );
}

/** 便利贴卡片的正文：看的时候渲染 markdown（能勾待办），编辑时换成编辑框；待办全勾完了给一个「丢入废纸篓」 */
export function NoteContent({ item, editing, setEditing, readOnly, patch, onThrow }: {
  item: NoteItem;
  editing: boolean;
  setEditing: (on: boolean) => void;
  /** 废纸篓里：只能看 */
  readOnly: boolean;
  patch: (p: PatchItem, o?: PatchOpt) => void;
  onThrow: () => void;
}) {
  /** 上次没存上的字：编辑框带着它重新打开 */
  const [unsaved, setUnsaved] = useState<string | null>(null);
  if (editing) {
    return <NoteEditor initial={unsaved ?? item.text} saved={item.text} onDone={(text) => {
      setEditing(false);
      setUnsaved(null);
      // 卡片上先显示新的；没存上时界面退回原文，刚写的放回编辑框，字不丢
      if (text !== null && text !== item.text) patch({ text, baseRev: item.rev }, { onFail: () => { setUnsaved(text); setEditing(true); } });
    }} />;
  }
  return (
    <>
      <Scroll className="md" onDoubleClick={() => !readOnly && setEditing(true)}>
        <Markdown text={item.text} boardId={item.boardId} onToggle={readOnly ? undefined : (line, checked) => patch({ text: toggleTaskLine(item.text, line, checked), baseRev: item.rev })} />
      </Scroll>
      {!readOnly && allTasksDone(item.text) && (
        <button type="button" className="throw" onClick={(e) => { e.stopPropagation(); onThrow(); }}>🎉 全部完成 · 丢入废纸篓</button>
      )}
    </>
  );
}

/** 用浏览器自己的编辑命令改文字，这样 Ctrl+Z 还能撤回；不支持时直接改值 */
function replaceRange(ta: HTMLTextAreaElement, from: number, to: number, insert: string) {
  ta.setSelectionRange(from, to);
  const ok = insert ? document.execCommand('insertText', false, insert) : from === to || document.execCommand('delete');
  if (!ok) ta.setRangeText(insert, from, to, 'end');
}

/** saved 是存着的那份：和它不一样就亮「未保存」。没存上、带着刚写的字重新打开时，initial 和它不同 */
export function NoteEditor({ initial, saved = initial, onDone }: { initial: string; saved?: string; onDone: (text: string | null) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const finished = useRef(false);
  /** 改过还没存：编辑框下面亮出「未保存」和保存按钮 */
  const [dirty, setDirty] = useState(initial !== saved);
  // 手机上收起键盘就是失焦、自动保存，用不着按钮
  const mobile = useMobile();
  // 失焦后是稍等一下才提交的，等的时候可能重渲染过：提交时用最新的 onDone
  const done = useRef(onDone);
  done.current = onDone;
  const finish = (text: string | null) => {
    if (finished.current) return;
    finished.current = true;
    done.current(text);
  };
  const autosize = () => {
    const ta = ref.current!;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 480)}px`;
  };
  useEffect(() => {
    const ta = ref.current!;
    autosize();
    ta.focus();
    ta.setSelectionRange(ta.value.length, ta.value.length);
  }, []);
  return (
    <>
    <textarea ref={ref} className="editor" defaultValue={initial}
      placeholder={'写点什么……\n支持 **粗体**、`代码`、[名称](链接)、- [ ] 待办\nCtrl+Enter 保存，Esc 取消'}
      onInput={(e) => { autosize(); setDirty(e.currentTarget.value !== saved); }}
      onKeyDown={(e) => {
        const ta = e.currentTarget;
        if (e.key === 'Escape') { e.preventDefault(); finish(null); }
        else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); finish(ta.value); }
        // 待办那一行按回车：下一行自动续一个待办（输入法选字时的回车不算）
        else if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.nativeEvent.isComposing && ta.selectionStart === ta.selectionEnd) {
          const r = continueTask(ta.value, ta.selectionStart);
          if (!r) return;
          e.preventDefault();
          replaceRange(ta, r.from, r.to, r.insert);
          autosize();
          setDirty(ta.value !== saved);
        }
      }}
      // 点工具栏按钮也会先失焦；稍等一下，让按钮的点击先跑完
      onBlur={(e) => { const v = e.currentTarget.value; setTimeout(() => { if (document.activeElement !== ref.current) finish(v); }, 120); }}
    />
    {dirty && (
      <div className="unsaved">
        <span>未保存</span>
        {/* 按下时不让编辑框失焦，免得和「点外面保存」抢 */}
        {!mobile && <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={(e) => { e.stopPropagation(); finish(ref.current!.value); }}>保存</button>}
      </div>
    )}
    </>
  );
}
