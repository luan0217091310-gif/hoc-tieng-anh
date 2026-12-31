/** Lựa chọn sai của người học, đặt trong ngoặc kép; câu đã có dấu kết thì không thêm dấu chấm nữa. */
export const Picked = ({ lead, text, why, className = "" }: { lead: string; text: string; why: string; className?: string }) => (
  <p className={className}><span className="font-semibold">{lead} “<span lang="en">{text}</span>”{/[.?!]$/.test(text) ? "" : "."}</span> {why}</p>
);
