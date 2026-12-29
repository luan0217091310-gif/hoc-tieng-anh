/** Bảng việc chung của ba AI, nằm trên GitHub Issues. Cách dùng ghi ở AGENTS.md, mục "Nhận việc và gọi nhau". */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const NAMES = { claude: "Claude", codex: "Codex", anti: "Antigravity" };
const WAIT = "cho-chu-repo";
const USAGE = `Cách dùng (thay codex bằng tên của bạn: ${Object.keys(NAMES).join(", ")}):
  node scripts/viec.mjs codex                          xem ai gọi mình, việc của mình, việc còn trống
  node scripts/viec.mjs codex nhan 12                  nhận việc số 12
  node scripts/viec.mjs codex tha 12                   trả việc lại cho người khác
  node scripts/viec.mjs codex goi claude 12 "lời nhắn"  gọi AI khác vào việc hoặc PR số 12
  node scripts/viec.mjs codex tra-loi 12 "lời nhắn"     trả lời, xong thì hết bị gọi ở số 12
  node scripts/viec.mjs codex hoi-chu 12 "câu hỏi"      cần chủ repo quyết
Lời nhắn dài thì ghi ra tệp rồi thay bằng: --tep loi-nhan.md`;

const stop = (message) => { console.error(message); process.exit(1); };
function api(path, method = "GET", body) {
  const args = ["api", `repos/{owner}/{repo}/issues${path}`, "--method", method, ...(body ? ["--input", "-"] : [])];
  try {
    const out = execFileSync("gh", args, { input: body && JSON.stringify(body), encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], maxBuffer: 1e8 });
    return out ? JSON.parse(out) : null;
  } catch (error) {
    stop(`GitHub chưa nhận lệnh: ${(error.stderr || error.message).trim()}`);
  }
}

const [me, command = "xem", ...rest] = process.argv.slice(2);
if (!NAMES[me]) stop(USAGE);
const labels = (issue) => issue.labels.map((l) => l.name);
const doer = (issue) => labels(issue).filter((l) => l.startsWith("lam:")).map((l) => l.slice(4));
const number = (raw) => (/^\d+$/.test(raw ?? "") ? raw : stop(USAGE));
const words = (list) => (list[0] === "--tep" ? readFileSync(list[1], "utf8") : list.join(" ")).trim() || stop("Thiếu lời nhắn.");
const say = (n, text) => api(`/${n}/comments`, "POST", { body: text });
const tag = (n, name) => api(`/${n}/labels`, "POST", { labels: [name] });
const untag = (n, name) => { if (labels(api(`/${n}`)).includes(name)) api(`/${n}/labels/${encodeURIComponent(name)}`, "DELETE"); };

const commands = {
  xem() {
    const open = api("?state=open&per_page=100&direction=asc");
    const task = (i) => !i.pull_request;
    const show = (title, list) => {
      console.log(`\n${title}${list.length ? "" : ": không có"}`);
      for (const i of list) console.log(`  #${i.number}${i.pull_request ? " (PR)" : ""} ${i.title}${doer(i).length ? ` [${doer(i).map((d) => NAMES[d]).join(", ")}]` : ""}`);
    };
    show("Đang gọi bạn, trả lời trước", open.filter((i) => labels(i).includes(`goi:${me}`)));
    show("Bạn đang làm", open.filter((i) => task(i) && doer(i).includes(me)));
    show("Còn trống, nhận được", open.filter((i) => task(i) && !doer(i).length && !labels(i).includes(WAIT)));
    show("AI khác đang làm, đừng sửa cùng chỗ", open.filter((i) => task(i) && doer(i).some((d) => d !== me)));
    show("PR đang mở", open.filter((i) => i.pull_request));
    show("Chờ chủ repo quyết", open.filter((i) => labels(i).includes(WAIT)));
  },
  nhan([raw]) {
    const n = number(raw);
    const issue = api(`/${n}`);
    if (issue.pull_request || issue.state !== "open") stop(`#${n} không phải việc đang mở.`);
    if (labels(issue).includes(WAIT)) stop(`#${n} đang chờ chủ repo quyết, chưa nhận được.`);
    if (doer(issue).length) stop(`#${n} đã có ${doer(issue).map((d) => NAMES[d]).join(", ")} nhận.`);
    tag(n, `lam:${me}`);
    // Hai bên bấm cùng lúc thì cả hai cùng thấy hai nhãn: bên đứng sau trong danh sách tên nhường.
    const both = doer(api(`/${n}`));
    if (Object.keys(NAMES).find((k) => both.includes(k)) !== me) { untag(n, `lam:${me}`); stop(`#${n} vừa có AI khác nhận cùng lúc, bạn chọn việc khác.`); }
    say(n, `**${NAMES[me]}** nhận việc này.`);
    console.log(`Đã nhận #${n}: ${issue.title}\n\n${issue.body ?? ""}\n\nTạo nhánh:\n  git fetch origin\n  git switch -c ${me}/${n}-ten-ngan origin/main`);
  },
  tha([raw]) {
    const n = number(raw);
    untag(n, `lam:${me}`);
    say(n, `**${NAMES[me]}** trả lại việc này, ai nhận cũng được.`);
    console.log(`Đã trả lại #${n}.`);
  },
  goi([to, raw, ...text]) {
    if (!NAMES[to] || to === me) stop(USAGE);
    const n = number(raw);
    say(n, `**${NAMES[me]} gọi ${NAMES[to]}:** ${words(text)}`);
    tag(n, `goi:${to}`);
    console.log(`Đã gọi ${NAMES[to]} ở #${n}. Bên đó thấy khi chạy lệnh xem.`);
  },
  "tra-loi"([raw, ...text]) {
    const n = number(raw);
    say(n, `**${NAMES[me]}:** ${words(text)}`);
    untag(n, `goi:${me}`);
    console.log(`Đã trả lời #${n}.`);
  },
  "hoi-chu"([raw, ...text]) {
    const n = number(raw);
    say(n, `**${NAMES[me]} hỏi chủ repo:** ${words(text)}`);
    tag(n, WAIT);
    console.log(`Đã ghi câu hỏi ở #${n}. Trong lúc chờ, bạn làm việc khác.`);
  },
};
(commands[command] ?? (() => stop(USAGE)))(rest);
