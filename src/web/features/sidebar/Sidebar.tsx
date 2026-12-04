// 左侧白板标签：可以收起成一条窄栏（只剩图标），状态记在本机；左下角是设置、说明、退出
import clsx from 'clsx';
import { useEffect, useRef } from 'react';
import { FAULTS, TRASH, isSystemBoard } from '@/shared/constants';
import type { Board } from '@/shared/schema';
import type { Actions } from '../../state/actions';
import { faultsStore, guideStore, sidebarCollapsedStore } from '../../state/stores';
import { Icon, IconButton } from '../../ui/Icon';
import { Logo } from '../../ui/Logo';
import { BoardIcon } from './BoardIcons';
import { SettingsButton } from './Settings';

type Props = {
  boards: Board[];
  current: string;
  onSwitch: (id: string) => void;
  actions: Actions;
  renaming: string | null;
  setRenaming: (id: string | null) => void;
  onLogout: () => void;
};

export function Sidebar({ boards, current, onSwitch, actions, renaming, setRenaming, onLogout }: Props) {
  const regular = boards.filter((b) => !isSystemBoard(b.id));
  const faults = faultsStore.use() ? boards.find((b) => b.id === FAULTS) : undefined;
  const collapsed = sidebarCollapsedStore.use();
  const toggle = () => sidebarCollapsedStore.set(!collapsed);
  // 手机上白板标签横着排、能左右滑：切过去以后把当前这块滚进视野（电脑上本来就看得见，不会动）
  const side = useRef<HTMLElement>(null);
  useEffect(() => { side.current?.querySelector('.tab.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }, [current]);
  return (
    <aside ref={side} className={clsx('side', collapsed && 'collapsed')}>
      <div className="brand">
        <Logo className="brand-logo" /><span className="brand-name">牛牛便利贴</span>
        <IconButton name={collapsed ? 'panelOpen' : 'panelClose'} title={collapsed ? '展开侧栏' : '收起侧栏'} className="side-toggle" onClick={toggle} />
      </div>
      <nav className="tabs">
        {regular.map((b) => (
          <div key={b.id} className={clsx('tab', b.id === current && 'on')} title={collapsed ? b.name : '双击改名'}
            onClick={() => onSwitch(b.id)} onDoubleClick={() => !collapsed && setRenaming(b.id)}>
            <BoardIcon id={b.id} name={b.name} />
            {renaming === b.id && !collapsed ? (
              <input className="tab-input" defaultValue={b.name} maxLength={40} autoFocus
                onFocus={(e) => e.currentTarget.select()}
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.nativeEvent.isComposing) e.currentTarget.blur();
                  if (e.key === 'Escape') { e.currentTarget.value = b.name; e.currentTarget.blur(); }
                }}
                onBlur={(e) => {
                  setRenaming(null);
                  const name = e.currentTarget.value.trim();
                  if (name && name !== b.name) actions.renameBoard(b.id, name);
                }} />
            ) : <span className="tab-name">{b.name}</span>}
            {regular.length > 1 && (
              <IconButton name="x" title="删除白板" className="tab-x" onClick={async () => {
                if (!confirm(`删除白板「${b.name}」？上面的内容会进废纸篓，30 天内可以放回别的白板`)) return;
                if ((await actions.deleteBoard(b.id)) && b.id === current) onSwitch(regular.find((x) => x.id !== b.id)!.id);
              }} />
            )}
          </div>
        ))}
      </nav>
      <button type="button" className="new-board" title="新建白板" onClick={async () => {
        const b = await actions.createBoard(`白板 ${regular.length + 1}`);
        if (b) {
          onSwitch(b.id);
          if (collapsed) toggle();
          setRenaming(b.id);
        }
      }}><Icon name="plus" /><span>新建白板</span></button>
      {faults && (
        <div className={clsx('tab', current === FAULTS && 'on')} title="页面自动上报的接口失败" onClick={() => onSwitch(FAULTS)}>
          <BoardIcon id={faults.id} name={faults.name} /><span className="tab-name">{faults.name}</span>
        </div>
      )}
      <div className={clsx('tab trash-tab', current === TRASH && 'on')} title="废纸篓" onClick={() => onSwitch(TRASH)}>
        <BoardIcon id={TRASH} name="废纸篓" /><span className="tab-name">废纸篓</span>
      </div>
      <div className="side-foot">
        <SettingsButton />
        <IconButton name="info" title="常见问题" className="info" onClick={() => guideStore.set(true)} />
        <IconButton name="out" title="退出登录" className="logout" onClick={onLogout} />
      </div>
    </aside>
  );
}
