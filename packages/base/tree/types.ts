/**
 * Tree / TreeNode 共用的数据结构与工具方法
 *
 * 节点唯一标识(nodeKey)的取值规则:
 * 1. 优先使用节点数据上的 `nodeKey` 字段(字符串或数字);
 * 2. 没有提供 `nodeKey` 时回退到 `label`。
 *
 * Tree 与 TreeNode 必须使用同一套规则, 否则展开/收起状态无法互通。
 */

export interface TreeNodeData {
  /** 节点文案 */
  label: string;
  /** 节点唯一标识, 缺省时使用 label */
  nodeKey?: string | number;
  /** 子节点 */
  children?: TreeNodeData[];
  /** 是否禁用 */
  disabled?: boolean;
}

/** 计算节点的唯一标识 */
export function getNodeKey(node: TreeNodeData): string {
  if (node && node.nodeKey !== undefined && node.nodeKey !== null && node.nodeKey !== '') {
    return String(node.nodeKey);
  }
  return String(node?.label ?? '');
}

/** 收集某个节点自身 + 所有后代的标识 */
export function collectNodeKeys(node: TreeNodeData): string[] {
  const keys: string[] = [getNodeKey(node)];
  const children = node?.children ?? [];
  for (const child of children) {
    keys.push(...collectNodeKeys(child));
  }
  return keys;
}

/** 收集所有拥有子节点的节点标识(用于 defaultExpandAll) */
export function collectExpandableKeys(nodes: TreeNodeData[]): string[] {
  const keys: string[] = [];
  const walk = (list: TreeNodeData[]) => {
    for (const node of list ?? []) {
      if (node?.children?.length) {
        keys.push(getNodeKey(node));
        walk(node.children);
      }
    }
  };
  walk(nodes ?? []);
  return keys;
}
