import { htmlEscape } from "./html";

const URL_CORS_DOCS = "https://labelstud.io/guide/storage.html#Troubleshoot-CORS-and-access-problems";
const URL_TAGS_DOCS = "https://labelstud.io/tags";

export default {
  DONE: "完成！",
  NO_COMP_LEFT: "没有更多标注了",
  NO_NEXT_TASK: "当前任务已全部完成！",
  NO_ACCESS: "你没有权限访问这个任务",

  CONFIRM_TO_DELETE_ALL_REGIONS: "请确认你要删除所有已标注区域",

  // Tree validation messages
  ERR_REQUIRED: ({ modelName, field }) => {
    return `<b>${modelName}</b> 必须包含属性 <b>${field}</b>`;
  },

  ERR_UNKNOWN_TAG: ({ modelName, field, value }) => {
    return `名称为 <b>${value}</b> 的标签未注册，由 <b>${modelName}#${field}</b> 引用。`;
  },

  ERR_TAG_NOT_FOUND: ({ modelName, field, value }) => {
    return `配置中不存在名称为 <b>${value}</b> 的标签，由 <b>${modelName}#${field}</b> 引用。`;
  },

  ERR_TAG_UNSUPPORTED: ({ modelName, field, value, validType }) => {
    return `<b>${modelName}</b> 的属性 <b>${field}</b> 无效：引用了标签 <b>${value}</b>，但 <b>${modelName}</b> 只能控制 <b>${[]
      .concat(validType)
      .join(", ")}</b>`;
  },

  ERR_PARENT_TAG_UNEXPECTED: ({ validType, value }) => {
    return `标签 <b>${value}</b> 必须是以下标签之一的子标签：<b>${[].concat(validType).join(", ")}</b>。`;
  },

  ERR_BAD_TYPE: ({ modelName, field, validType }) => {
    return `标签 <b>${modelName}</b> 的属性 <b>${field}</b> 类型无效。有效类型为：<b>${validType}</b>。`;
  },

  ERR_INTERNAL: ({ value }) => {
    return `内部错误。请查看浏览器控制台获取更多信息，重试或联系开发者。<br/>${value}`;
  },

  ERR_GENERAL: ({ value }) => {
    return value;
  },

  // Object loading errors
  URL_CORS_DOCS,
  URL_TAGS_DOCS,

  ERR_LOADING_AUDIO({ attr, url, error }) {
    return (
      <div data-testid="error:audio">
        <p>
          加载音频时出错。请检查任务中的 <code>{attr}</code> 字段。
        </p>
        <p>技术说明：{error}</p>
        <p>链接：{htmlEscape(url)}</p>
      </div>
    );
  },

  ERR_LOADING_S3({ attr, url }) {
    return `
    <div>
      <p>
        从 <code>${attr}</code> 字段加载链接时出现问题。
        请求参数无效。
        如果你正在使用 S3，请确认已填写正确的 Bucket 区域。
      </p>
      <p>链接：<code><a href="${encodeURI(url)}" target="_blank" rel="noreferrer">${htmlEscape(url)}</a></code></p>
    </div>`;
  },

  ERR_LOADING_CORS({ attr, url }) {
    return `
    <div>
      <p>
        从 <code>${attr}</code> 字段加载链接时出现问题。
        很可能是静态资源服务端的 CORS 配置导致。
        <a href="${URL_CORS_DOCS}" target="_blank">点击查看详情。</a>
      </p>
      <p>
        同时请确认：
        <ul>
          <li>链接有效</li>
          <li>网络可访问</li>
        </ul>
      </p>
      <p>链接：<code><a href="${encodeURI(url)}" target="_blank" rel="noreferrer">${htmlEscape(url)}</a></code></p>
    </div>`;
  },

  ERR_LOADING_HTTP({ attr, url, error }) {
    return `
    <div data-testid="error:http">
      <p>
        从 <code>${attr}</code> 字段加载链接时出现问题
      </p>
      <p>
        建议检查：
        <ul>
          <li>链接是否有效</li>
          <li>链接协议与服务协议是否一致（例如 https 对 https）</li>
          <li>
            静态资源服务端是否存在 CORS 配置问题，
            <a href=${URL_CORS_DOCS} target="_blank">点此了解更多</a>
          </li>
        </ul>
      </p>
      <p>
        技术说明：<code>${error}</code>
        <br />
        链接：<code><a href="${encodeURI(url)}" target="_blank" rel="noreferrer">${htmlEscape(url)}</a></code>
      </p>
    </div>`;
  },
};
