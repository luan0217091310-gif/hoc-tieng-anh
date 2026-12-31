import { wordsA1 } from "./a1/tu-dien.ts";
import { advancedWords } from "./c1-words.ts";
import { podcastWords } from "./podcast/dictionary.ts";
import { lessonWords3 } from "./tu-dien-bai-3.ts";
import { roleplayWords } from "./tu-dien-dong-vai.ts";
import { ieltsWords } from "./tu-dien-ielts.ts";
import { toeicWords } from "./toeic/tu-dien-de-2.ts";
import { toeicWords3 } from "./toeic/tu-dien-de-3.ts";
import { toeicWords4 } from "./toeic/tu-dien-de-4.ts";
import { toeicWords5 } from "./toeic/tu-dien-de-5.ts";
import { toeicWords6 } from "./toeic/tu-dien-de-6.ts";
import { toeicWords7 } from "./toeic/tu-dien-de-7.ts";
import { toeicWords8 } from "./toeic/tu-dien-de-8.ts";
import { toeicWords9 } from "./toeic/tu-dien-de-9.ts";
import { toeicWords10 } from "./toeic/tu-dien-de-10.ts";
import { toeicWords11 } from "./toeic/tu-dien-de-11.ts";
import { toeicWords12 } from "./toeic/tu-dien-de-12.ts";
import { A_D } from "./tu-dien-1.ts";
import { E_O } from "./tu-dien-2.ts";
import { P_Z } from "./tu-dien-3.ts";
import { VSTEP_DICT } from "./tu-dien-vstep.ts";
import { storyWords } from "./truyen/dictionary.ts";

export const POS = {
  mt: "mạo từ", tt: "tính từ", gt: "giới từ", trt: "trạng từ", "đt": "động từ", dt: "danh từ", "đtừ": "đại từ", lt: "liên từ", "số": "số từ", tht: "thán từ",
} as const;
export type Pos = keyof typeof POS;

export const DICTIONARY = new Map<string, { pos: Pos; vi: string }>();
for (const line of `${A_D}${E_O}${P_Z}${VSTEP_DICT}${storyWords}${podcastWords}${advancedWords}${toeicWords}${toeicWords3}${toeicWords4}${toeicWords5}${toeicWords6}${toeicWords7}${toeicWords8}${toeicWords9}${toeicWords10}${toeicWords11}${toeicWords12}${lessonWords3}${roleplayWords}${ieltsWords}${wordsA1}`.split("\n")) {
  const [word, pos, vi] = line.split("|");
  if (word && !DICTIONARY.has(word.toLowerCase())) DICTIONARY.set(word.toLowerCase(), { pos: pos as Pos, vi });
}

/** Dạng bất quy tắc: từ gốc rồi tới các dạng của nó. */
export const IRREGULAR = new Map(`
be am is are was were been being
have has had having
do does did done doing
go goes went gone
become became
begin began begun
bend bent
break broke broken
bring brought
build built
buy bought
catch caught
choose chose chosen
come came
dig dug
draw drew drawn
drink drank
drive drove driven
eat ate eaten
fall fell fallen
feel felt
fight fought
find found
fly flew flown
forget forgot forgotten
freeze froze frozen
get got gotten
give gave given
grow grew grown
hear heard
hide hid
hold held
keep kept
know knew known
lead led
leave left
lend lent
let let
lie lay lain lying
lay laid
light lit
lose lost
make made
mean meant
meet met
pay paid
put put putting
read read
ride rode ridden
ring rang rung
rise rose risen
run ran
say said
see saw seen
sell sold
send sent
shake shook shaken
show shown
sing sang sung
sink sank sunk
sit sat
sleep slept
speak spoke spoken
spend spent
split split
stand stood
steal stole stolen
sweep swept
swim swam swum
take took taken
undertake undertook undertaken
teach taught
tell told
think thought
throw threw thrown
understand understood
wake woke woken
wear wore worn
win won
write wrote written
man men
woman women
child children
foot feet
person persons
life lives
wife wives
leaf leaves
loaf loaves
shelf shelves
half halves
I i
good better best
bad worse worst
apologize apologise apologised
realize realise realised
neighbor neighbour neighbours
`.trim().split("\n").flatMap((line) => {
  const [base, ...forms] = line.split(" ");
  return forms.filter((f) => f !== base).map((f): [string, string] => [f, base.toLowerCase()]);
}));

export const EXTRA = `
goal|dt|mục tiêu
act|đt|hành động; đóng vai
overwhelming|tt|quá nhiều, choáng ngợp
overwhelm|đt|làm choáng ngợp
disappointing|tt|đáng thất vọng
glance|dt|cái nhìn lướt qua
bear|đt|chịu đựng; con gấu
basis|dt|cơ sở, nền tảng
lift|đt|nâng lên; thang máy
cent|dt|xu, một phần trăm đô la
impressive|tt|gây ấn tượng, ấn tượng
candidate|dt|ứng viên
path|dt|lối đi, con đường nhỏ
walker|dt|người đi bộ
fee|dt|phí, lệ phí
concern|dt|điều lo ngại
unnecessary|tt|không cần thiết
ignore|đt|bỏ qua, lờ đi
drug|dt|thuốc; ma túy
reduce|đt|giảm bớt
symptom|dt|triệu chứng
majority|dt|phần lớn, đa số
evidence|dt|bằng chứng
discouraging|tt|làm nản lòng
gallery|dt|phòng trưng bày
tenth|tt|thứ mười
flatter|đt|khen, tâng bốc
committee|dt|ủy ban, ban
current|tt|hiện tại
commitment|dt|cam kết, việc đã nhận
role|dt|vai trò
deserve|đt|xứng đáng
undermine|đt|làm suy yếu
underline|đt|gạch chân; nhấn mạnh
undertake|đt|nhận làm, đảm nhận
toilet|dt|nhà vệ sinh
grandparent|dt|ông bà
abroad|trt|ở nước ngoài
forget|đt|quên
freeze|đt|đóng băng
lend|đt|cho mượn
sing|đt|hát
steal|đt|ăn cắp
win|đt|thắng
fly|đt|bay
fight|đt|đánh nhau, chống lại
split|đt|chia ra, tách ra
an|mt|một (trước nguyên âm)
put|đt|đặt, để
shopper|dt|người mua sắm
swimmer|dt|người bơi
fully|trt|hoàn toàn
partner|dt|đối tác, bạn cùng nhóm
offer|đt|mời, đề nghị; ưu đãi
cannot|đt|không thể
thing|dt|điều, vật
grandmother|dt|bà
grandfather|dt|ông
daughter|dt|con gái
son|dt|con trai
husband|dt|chồng
cousin|dt|anh chị em họ
feeling|dt|cảm giác, cảm xúc
nothing|đtừ|không có gì
setting|dt|phần cài đặt
per|gt|mỗi
invest|đt|đầu tư
owner|dt|người chủ
gladness|dt|niềm vui
shoulder|dt|vai
earn|đt|kiếm được (tiền)
found|đt|thành lập
crooked|tt|cong, vẹo
southeast|dt|đông nam
asia|dt|châu Á
press|đt|ấn; báo chí
auto|dt|ô tô (trong tên tiệm)
science|dt|khoa học
repeat|đt|lặp lại
frost|dt|sương giá
lower|đt|hạ xuống
raise|đt|tăng lên; đợt tăng lương
stride|dt|bước dài
lantern|dt|đèn lồng
hilltop|dt|đỉnh đồi
riverside|dt|bờ sông
wow|tht|ồ, chà
reserve|đt|đặt chỗ trước
goodbye|tht|tạm biệt
practise|đt|luyện tập
quit|đt|bỏ, nghỉ việc
`;
for (const line of EXTRA.trim().split("\n")) {
  const [word, pos, vi] = line.split("|");
  DICTIONARY.set(word, { pos: pos as Pos, vi });
}
// “found” hay gặp nhất là quá khứ của “find”; “founded” mới là thành lập.
DICTIONARY.set("founded", { pos: "đt", vi: "thành lập (found)" });
DICTIONARY.delete("found");
