const EXACT_TEXT_MAP = {
  "Create Project": "创建项目",
  "Import Data": "导入数据",
  "Settings": "设置",
  "General": "通用",
  "Labeling": "标注",
  "Machine Learning": "机器学习",
  "Storage": "存储",
  "Danger Zone": "危险操作",
  "Export": "导出",
  "Projects": "项目",
  "Organization": "组织",
  "People": "成员",
  "Save": "保存",
  "Cancel": "取消",
  "Delete": "删除",
  "Edit": "编辑",
  "Close": "关闭",
  "Back": "返回",
  "Next": "下一步",
  "Done": "完成",
  "Copied": "已复制",
  "Search": "搜索",
  "Required": "必填",
  "Optional": "可选",
  "Loading...": "加载中...",
  "No data": "暂无数据",
  "No projects yet": "暂无项目",
  "Label Studio": "标注平台",
  "Export timed out": "导出超时",
  "Recommended options:": "建议操作：",
};

const PARTIAL_REPLACEMENTS = [
  ["Create", "创建"],
  ["Import", "导入"],
  ["Export", "导出"],
  ["Project", "项目"],
  ["Projects", "项目"],
  ["Settings", "设置"],
  ["Storage", "存储"],
  ["Machine Learning", "机器学习"],
  ["General", "通用"],
  ["Labeling", "标注"],
  ["People", "成员"],
  ["Organization", "组织"],
  ["Error", "错误"],
  ["Warning", "警告"],
  ["Success", "成功"],
  ["Failed", "失败"],
  ["Loading", "加载中"],
  ["Save", "保存"],
  ["Delete", "删除"],
  ["Edit", "编辑"],
  ["Cancel", "取消"],
  ["Close", "关闭"],
  ["Search", "搜索"],
  ["Copy", "复制"],
  ["URL", "链接"],
];

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "CODE", "PRE", "NOSCRIPT", "TEXTAREA"]);

function translateText(text) {
  if (!text || !/[A-Za-z]/.test(text)) return text;

  const trimmed = text.trim();
  if (!trimmed) return text;

  const exact = EXACT_TEXT_MAP[trimmed];
  if (exact) {
    return text.replace(trimmed, exact);
  }

  let next = text;
  for (const [from, to] of PARTIAL_REPLACEMENTS) {
    next = next.replaceAll(from, to);
  }
  return next;
}

function translateTextNode(node) {
  const parent = node.parentElement;
  if (!parent || SKIP_TAGS.has(parent.tagName)) return;

  const next = translateText(node.nodeValue ?? "");
  if (next !== node.nodeValue) {
    node.nodeValue = next;
  }
}

function translateAttributes(root) {
  const elements = root.querySelectorAll?.("[title],[placeholder],[aria-label]");
  if (!elements) return;

  elements.forEach((el) => {
    ["title", "placeholder", "aria-label"].forEach((attr) => {
      const value = el.getAttribute(attr);
      if (!value) return;
      const next = translateText(value);
      if (next !== value) {
        el.setAttribute(attr, next);
      }
    });
  });
}

function translateTree(root = document.body) {
  if (!root) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    translateTextNode(current);
    current = walker.nextNode();
  }

  translateAttributes(root);

  if (document.title) {
    document.title = translateText(document.title);
  }
}

export function initChineseRuntimeTranslation() {
  document.documentElement.lang = "zh-CN";

  const nativeConfirm = window.confirm.bind(window);
  window.confirm = (message) => nativeConfirm(translateText(String(message ?? "")));

  const scheduleTranslate = () => {
    if (scheduleTranslate.pending) return;
    scheduleTranslate.pending = true;
    requestAnimationFrame(() => {
      scheduleTranslate.pending = false;
      translateTree();
    });
  };
  scheduleTranslate.pending = false;

  translateTree();

  const observer = new MutationObserver(() => {
    scheduleTranslate();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["title", "placeholder", "aria-label"],
  });
}
